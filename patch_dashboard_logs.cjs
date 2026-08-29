const fs = require('fs');

let db = fs.readFileSync('src/components/Dashboard.tsx', 'utf8');

// Import useEffect and useState if not there
if (!db.includes('useEffect')) {
  // It should already have React hooks imported if it uses useState
}

// 1. Add state for logs inside Dashboard component
const stateRegex = /const \[currentView, setCurrentView\] = useState\('dashboard'\);/;
const newState = `const [currentView, setCurrentView] = useState('dashboard');
  const [logs, setLogs] = useState<{id: string, timestamp: string, message: string, type: string}[]>([]);
  const endOfLogsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const eventSource = new EventSource('/api/logs');
    eventSource.onmessage = (event) => {
      try {
        const newLog = JSON.parse(event.data);
        setLogs(prev => {
          if (prev.find(l => l.id === newLog.id)) return prev;
          return [...prev, newLog];
        });
      } catch (e) {}
    };
    return () => eventSource.close();
  }, []);

  useEffect(() => {
    endOfLogsRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [logs]);
`;
// Note: need to make sure useRef is imported. Let's just import it at the top.
db = db.replace(stateRegex, newState);
db = db.replace(/import React, \{ useState \} from 'react';/, "import React, { useState, useEffect, useRef } from 'react';");

// 2. Replace hardcoded logs with dynamic logs
const executionViewRegex = /<div className="flex-1 overflow-y-auto bg-black p-4 rounded font-mono text-xs text-green-400 space-y-2 border border-zinc-900">[\s\S]*?<\/div>\s*<\/div>\s*<\/div>/;
const newExecutionView = `<div className="flex-1 overflow-y-auto bg-[#111110] p-5 font-mono text-xs text-white space-y-2 border-2 border-[#ccff00] shadow-[inset_0_0_20px_rgba(204,255,0,0.05)]">
                {logs.length === 0 && <p className="text-zinc-500">// Connecting to telemetry stream...</p>}
                {logs.map((log) => (
                  <p key={log.id} className={\`break-all leading-relaxed \${
                    log.type === 'error' ? 'text-[#FF00FF]' : 
                    log.type === 'success' ? 'text-[#00FF9F]' : 
                    log.type === 'warning' ? 'text-[#ffea00]' : 
                    'text-[#ccff00]'
                  }\`}>
                    <span className="opacity-50 mr-3">[{new Date(log.timestamp).toLocaleTimeString()}]</span>
                    {log.message}
                  </p>
                ))}
                <div ref={endOfLogsRef} />
              </div>
            </div>
          </div>`;

db = db.replace(executionViewRegex, newExecutionView);

fs.writeFileSync('src/components/Dashboard.tsx', db);
console.log('Dashboard logs patched');
