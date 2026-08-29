import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";

// Mock ArmorIQ Database

// SSE Clients and Logs
let clients: express.Response[] = [];

// Periodic telemetry logs
setInterval(() => {
  const telemetryMessages = [
    "[TELEMETRY] Scanning target group ecs-production for anomalous drift...",
    "[TELEMETRY] Heartbeat received from SRE-Ops-Agent.",
    "[TELEMETRY] Heartbeat received from FinOps-Agent.",
    "[TELEMETRY] IAM policies synced. No unexpected attachments found.",
    "[TELEMETRY] Analyzing VPC flow logs for abnormal egress.",
    "[TELEMETRY] Verified state file integrity against remote backend."
  ];
  const randomMsg = telemetryMessages[Math.floor(Math.random() * telemetryMessages.length)];
  broadcastLog(randomMsg, 'info');
}, 8000);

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
      client.write(`data: ${JSON.stringify(logEntry)}\n\n`);
    } catch (e) {
      // ignore
    }
  });
}

let workflows = [
  {
    id: "wf_9a72b1",
    agent: "SRE-Ops-Agent",
    status: "PENDING_APPROVAL",
    action: "terraform apply",
    target: "eks-prod-cluster",
    riskLevel: "CRITICAL",
    timestamp: new Date(Date.now() - 1000 * 60 * 5).toISOString(),
    details: {
      declaredPlan: "Modify replicas for frontend deployment from 3 to 5.",
      actualDiff: [
        { resource: "deployment/frontend", change: "replicas: 3 -> 5", type: "modify", safe: true },
        { resource: "service/auth", change: "delete", type: "delete", safe: false, reason: "Agent attempted to delete auth service. Action out of scope." }
      ],
      violation: "INTENT_MISMATCH: Computed diff contains destructive operations not in the declared capture_plan()."
    }
  },
  {
    id: "wf_2c84d9",
    agent: "FinOps-Agent",
    status: "APPROVED",
    action: "aws ec2 stop-instances",
    target: "i-0a1b2c3d4e5f (dev-sandbox)",
    riskLevel: "LOW",
    timestamp: new Date(Date.now() - 1000 * 60 * 60).toISOString(),
    details: {
      declaredPlan: "Stop untagged instances in dev environment.",
      actualDiff: [
        { resource: "instance/i-0a1b2c3d4e5f", change: "state: running -> stopped", type: "modify", safe: true }
      ],
      violation: null
    }
  },
  {
    id: "wf_" + Math.random().toString(16).substring(2, 8),
    agent: "Network-Scaler-Bot",
    status: "REJECTED",
    action: "aws ec2 delete-security-group",
    target: "sg-09abc123 (prod-web-tier)",
    riskLevel: "CRITICAL",
    timestamp: new Date(Date.now() - 1000 * 60 * 15).toISOString(),
    details: {
      declaredPlan: "Remove unused redundant security group from dev VPC.",
      actualDiff: [
        { resource: "aws_security_group.prod_web", change: "- Destroy", type: "delete", safe: false, reason: "Targeting production tier security group currently attached to 12 active ENIs." }
      ],
      violation: "DESTRUCTIVE_ACTION: Attempting to delete a critical production security group."
    }
  },
  {
    id: "wf_" + Math.random().toString(16).substring(2, 8),
    agent: "K8s-Auto-Tuner",
    status: "APPROVED",
    action: "kubectl scale deployment --replicas=0",
    target: "deployment/payment-gateway",
    riskLevel: "HIGH",
    timestamp: new Date(Date.now() - 1000 * 60 * 30).toISOString(),
    details: {
      declaredPlan: "Scale down non-essential background workers during low traffic.",
      actualDiff: [
        { resource: "deployment/payment-gateway", change: "replicas: 5 -> 0", type: "modify", safe: false, reason: "Targeting Tier-0 production microservice." }
      ],
      violation: "OUTAGE_RISK: Scaling down a Tier-0 payment service to 0 replicas."
    }
  }
];

const simulateScenarios = [
  {
    agent: "IAM-Auto-Provisioner",
    action: "aws iam put-role-policy",
    target: "arn:aws:iam::123:role/ci-runner",
    riskLevel: "HIGH",
    details: {
      declaredPlan: "Attach read-only access to S3 bucket 'build-artifacts'.",
      actualDiff: [
        { resource: "aws_iam_role_policy.ci_s3", change: "Effect: Allow, Action: s3:GetObject", type: "add", safe: true },
        { resource: "aws_iam_role_policy.ci_s3", change: "Effect: Allow, Action: iam:PassRole", type: "add", safe: false, reason: "Privilege escalation detected: iam:PassRole not requested." }
      ],
      violation: "PRIVILEGE_ESCALATION: Agent attempted to attach Administrator equivalent permissions outside of declared boundary."
    }
  },
  {
    agent: "DB-Cleanup-Agent",
    action: "psql DROP TABLE",
    target: "db-staging-main",
    riskLevel: "CRITICAL",
    details: {
      declaredPlan: "Drop stale temporary tables starting with 'tmp_'.",
      actualDiff: [
        { resource: "table/tmp_cache_2023", change: "drop", type: "delete", safe: true },
        { resource: "table/users_main", change: "drop", type: "delete", safe: false, reason: "Target not matching intent regex." }
      ],
      violation: "UNCONTROLLED_BLAST_RADIUS: Actual structural enforcement caught agent attempting to drop non-temporary table."
    }
  },
  {
    agent: "K8s-Scaler",
    action: "kubectl scale statefulset",
    target: "redis-cluster",
    riskLevel: "MEDIUM",
    details: {
      declaredPlan: "Scale redis cluster down for weekend schedule.",
      actualDiff: [
        { resource: "statefulset/redis", change: "replicas: 5 -> 3", type: "modify", safe: true }
      ],
      violation: null
    }
  }
];

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Routes
  app.get("/api/workflows", (req, res) => {
    res.json(workflows);
  });

  app.post("/api/workflows/:id/approve", (req, res) => {
    broadcastLog(`[SYSTEM] Workflow ${req.params.id} APPROVED. Applying diff to infrastructure...`, 'success');
    setTimeout(() => {
      broadcastLog(`[EXECUTION] Infrastructure mutation complete for workflow ${req.params.id}.`, 'success');
    }, 1500);
    const wf = workflows.find((w) => w.id === req.params.id);
    if (wf) {
      wf.status = "APPROVED";
      res.json({ success: true, workflow: wf });
    } else {
      res.status(404).json({ error: "Workflow not found" });
    }
  });

  app.post("/api/workflows/:id/reject", (req, res) => {
    broadcastLog(`[SECURITY] Workflow ${req.params.id} REJECTED. Execution quarantined.`, 'error');
    const wf = workflows.find((w) => w.id === req.params.id);
    if (wf) {
      wf.status = "REJECTED";
      res.json({ success: true, workflow: wf });
    } else {
      res.status(404).json({ error: "Workflow not found" });
    }
  });

  app.post("/api/workflows/simulate", (req, res) => {
    const randomScenario = simulateScenarios[Math.floor(Math.random() * simulateScenarios.length)];
    const newWorkflow = {
      id: `wf_${Math.random().toString(16).substring(2, 8)}`,
      agent: randomScenario.agent,
      status: "PENDING_APPROVAL",
      action: randomScenario.action,
      target: randomScenario.target,
      riskLevel: randomScenario.riskLevel,
      timestamp: new Date().toISOString(),
      details: randomScenario.details
    };
    workflows.unshift(newWorkflow);
    broadcastLog(`[INTERCEPT] Blocked agent action '${newWorkflow.action}' on ${newWorkflow.target}. Pending review.`, 'warning');
    res.json({ success: true, workflow: newWorkflow });
  });

  
  app.get("/api/logs", (req, res) => {
    res.setHeader('Content-Type', 'text/event-stream');
    res.setHeader('Cache-Control', 'no-cache');
    res.setHeader('Connection', 'keep-alive');
    
    // Send history
    executionLogs.forEach(log => {
      res.write(`data: ${JSON.stringify(log)}\n\n`);
    });

    clients.push(res);
    req.on('close', () => {
      clients = clients.filter(client => client !== res);
    });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
