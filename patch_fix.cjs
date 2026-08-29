const fs = require('fs');

let db = fs.readFileSync('src/components/Dashboard.tsx', 'utf8');

// 1. Fix the import
db = db.replace('import { useState, useEffect } from "react";', 'import { useState, useEffect, useRef } from "react";');

// 2. Add the state variables
const targetState = /const \[currentView, setCurrentView\] = useState\<'dashboard' \| 'execution' \| 'audit'\>\('dashboard'\);/;
const newState = `const [currentView, setCurrentView] = useState<'dashboard' | 'execution' | 'audit'>('dashboard');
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

db = db.replace(targetState, newState);

fs.writeFileSync('src/components/Dashboard.tsx', db);
console.log('Fixed types');
