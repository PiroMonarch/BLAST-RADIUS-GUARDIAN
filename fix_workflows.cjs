const fs = require('fs');
let server = fs.readFileSync('server.ts', 'utf8');

server = server.replace(
  'agent: "Network-Scaler-Bot"',
  'id: "wf_" + Math.random().toString(16).substring(2, 8),\n    agent: "Network-Scaler-Bot"'
);
server = server.replace(
  'agent: "K8s-Auto-Tuner"',
  'id: "wf_" + Math.random().toString(16).substring(2, 8),\n    agent: "K8s-Auto-Tuner"'
);

server = server.replace(
  '    action: "aws ec2 delete-security-group"',
  '    status: "REJECTED",\n    action: "aws ec2 delete-security-group"'
);

server = server.replace(
  '    action: "kubectl scale deployment --replicas=0"',
  '    status: "APPROVED",\n    action: "kubectl scale deployment --replicas=0"'
);

server = server.replace(
  '    riskLevel: "CRITICAL",\n    details:',
  '    riskLevel: "CRITICAL",\n    timestamp: new Date(Date.now() - 1000 * 60 * 15).toISOString(),\n    details:'
);

server = server.replace(
  '    riskLevel: "HIGH",\n    details:',
  '    riskLevel: "HIGH",\n    timestamp: new Date(Date.now() - 1000 * 60 * 30).toISOString(),\n    details:'
);

fs.writeFileSync('server.ts', server);
console.log('Fixed workflows');
