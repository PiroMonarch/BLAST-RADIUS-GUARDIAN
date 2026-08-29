const fs = require('fs');

let server = fs.readFileSync('server.ts', 'utf8');

// We need to inject SSE logic into server.ts

const sseSetup = `
// SSE Clients and Logs
let clients: express.Response[] = [];
let executionLogs: { id: string, timestamp: string, message: string, type: string }[] = [
  { id: '1', timestamp: new Date().toISOString(), message: 'System initialized. Awaiting agent intercept...', type: 'info' }
];

function broadcastLog(message: string, type: string = 'info') {
  const logEntry = {
    id: Math.random().toString(16).substring(2, 8),
    timestamp: new Date().toISOString(),
    message,
    type
  };
  executionLogs.push(logEntry);
  if (executionLogs.length > 100) executionLogs.shift();

  clients.forEach(client => {
    try {
      client.write(\`data: \${JSON.stringify(logEntry)}\\n\\n\`);
    } catch (e) {
      // ignore
    }
  });
}
`;

// Insert after let workflows = ...
server = server.replace('let workflows = [', sseSetup + '\nlet workflows = [');

// Update /approve route
const approveRoute = `app.post("/api/workflows/:id/approve", (req, res) => {`;
const newApproveRoute = `app.post("/api/workflows/:id/approve", (req, res) => {
    broadcastLog(\`[SYSTEM] Workflow \${req.params.id} APPROVED. Applying diff to infrastructure...\`, 'success');
    setTimeout(() => {
      broadcastLog(\`[EXECUTION] Infrastructure mutation complete for workflow \${req.params.id}.\`, 'success');
    }, 1500);`;
server = server.replace(approveRoute, newApproveRoute);

// Update /reject route
const rejectRoute = `app.post("/api/workflows/:id/reject", (req, res) => {`;
const newRejectRoute = `app.post("/api/workflows/:id/reject", (req, res) => {
    broadcastLog(\`[SECURITY] Workflow \${req.params.id} REJECTED. Execution quarantined.\`, 'error');`;
server = server.replace(rejectRoute, newRejectRoute);

// Update /simulate route
const simulateRoute = `res.json({ success: true, workflow: newWorkflow });`;
const newSimulateRoute = `broadcastLog(\`[INTERCEPT] Blocked agent action '\${newWorkflow.action}' on \${newWorkflow.target}. Pending review.\`, 'warning');
    res.json({ success: true, workflow: newWorkflow });`;
server = server.replace(simulateRoute, newSimulateRoute);

// Add /api/logs route
const apiLogsRoute = `
  app.get("/api/logs", (req, res) => {
    res.setHeader('Content-Type', 'text/event-stream');
    res.setHeader('Cache-Control', 'no-cache');
    res.setHeader('Connection', 'keep-alive');
    
    // Send history
    executionLogs.forEach(log => {
      res.write(\`data: \${JSON.stringify(log)}\\n\\n\`);
    });

    clients.push(res);
    req.on('close', () => {
      clients = clients.filter(client => client !== res);
    });
  });
`;

server = server.replace('// Vite middleware for development', apiLogsRoute + '\n  // Vite middleware for development');

fs.writeFileSync('server.ts', server);
console.log('Server patched for SSE');
