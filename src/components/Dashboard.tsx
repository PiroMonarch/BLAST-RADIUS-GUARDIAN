import { useState, useEffect, useRef } from "react";
import { Menu, Filter, Shield, ShieldAlert, Activity, GitCommit, Check, X, Server, LayoutDashboard, History, Play, Terminal, Target } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

type DiffEntry = {
  resource: string;
  change: string;
  type: string;
  safe: boolean;
  reason?: string;
};

type Workflow = {
  id: string;
  agent: string;
  status: "PENDING_APPROVAL" | "APPROVED" | "REJECTED";
  action: string;
  target: string;
  riskLevel: "LOW" | "MEDIUM" | "HIGH" | "CRITICAL";
  timestamp: string;
  details: {
    declaredPlan: string;
    actualDiff: DiffEntry[];
    violation: string | null;
  };
};

export default function Dashboard({ onBack }: { onBack?: () => void }) {
  const [workflows, setWorkflows] = useState<Workflow[]>([]);
  const [selectedWf, setSelectedWf] = useState<Workflow | null>(null);
  const [loading, setLoading] = useState(true);
  const [currentView, setCurrentView] = useState<'dashboard' | 'execution' | 'audit'>('dashboard');

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [metrics, setMetrics] = useState({ cpu: 24, mem: 65, net: 42, netVal: 850 });

  useEffect(() => {
    const interval = setInterval(() => {
      setMetrics(prev => ({
        cpu: Math.max(10, Math.min(95, prev.cpu + (Math.random() * 10 - 5))),
        mem: Math.max(20, Math.min(90, prev.mem + (Math.random() * 4 - 2))),
        net: Math.max(10, Math.min(99, prev.net + (Math.random() * 20 - 10))),
        netVal: Math.max(100, Math.min(2000, prev.netVal + (Math.random() * 200 - 100)))
      }));
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  const [auditFilter, setAuditFilter] = useState<'ALL' | 'APPROVED' | 'REJECTED'>('ALL');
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


  const fetchWorkflows = async () => {
    try {
      const res = await fetch("/api/workflows");
      const data = await res.json();
      setWorkflows(data);
      if (!selectedWf && data.length > 0) {
        setSelectedWf(data[0]);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWorkflows();
  }, []);

  const handleAction = async (id: string, action: "approve" | "reject") => {
    try {
      await fetch(`/api/workflows/${id}/${action}`, { method: "POST" });
      fetchWorkflows();
      if (selectedWf?.id === id) {
        setSelectedWf((prev) => prev ? { ...prev, status: action === "approve" ? "APPROVED" : "REJECTED" } : null);
      }
    } catch (e) {
      console.error(e);
    }
  };

  const simulateAgent = async () => {
    try {
      const res = await fetch("/api/workflows/simulate", { method: "POST" });
      const { workflow } = await res.json();
      fetchWorkflows();
      setSelectedWf(workflow);
    } catch (e) {
      console.error(e);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-zinc-950 text-zinc-300 flex items-center justify-center">
        <Activity className="w-8 h-8 text-[#ccff00] animate-spin" />
      </div>
    );
  }

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case 'CRITICAL': return 'text-white bg-[#FF00FF] border-black border-2 shadow-[2px_2px_0_0_#ffffff] px-2 rounded-none font-display uppercase tracking-widest font-bold';
      case 'HIGH': return 'text-white bg-[#ff4500] border-black border-2 shadow-[2px_2px_0_0_#ffffff] px-2 rounded-none font-display uppercase tracking-widest font-bold';
      case 'MEDIUM': return 'text-black bg-[#ffea00] border-black border-2 shadow-[2px_2px_0_0_#ffffff] px-2 rounded-none font-display uppercase tracking-widest font-bold';
      case 'LOW': return 'text-black bg-[#00FF9F] border-black border-2 shadow-[2px_2px_0_0_#ffffff] px-2 rounded-none font-display uppercase tracking-widest font-bold';
      default: return 'text-white bg-zinc-600 border-black border-2 shadow-[2px_2px_0_0_#ffffff] px-2 rounded-none font-display uppercase tracking-widest font-bold';
    }
  };

  return (
    <div className="min-h-screen bg-[#111110] text-zinc-300 font-sans selection:bg-[#ccff00]/20 selection:text-[#ccff00] flex overflow-hidden">
      {/* Sidebar */}
      
      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 bg-black/80 z-40 md:hidden" onClick={() => setMobileMenuOpen(false)}></div>
      )}
      <aside className={`w-64 border-r border-zinc-900 bg-[#111110] flex flex-col fixed md:relative z-50 h-full transition-transform ${mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0`}>
        <div className="h-16 flex items-center px-6 border-b border-zinc-900">
          <Shield className="w-6 h-6 text-[#ccff00] mr-3" />
          <span className="font-display font-extrabold text-2xl tracking-widest text-zinc-100">ARMOR<span className="text-[#ff00ff]">IQ</span></span>
        </div>
        <nav className="flex-1 p-4 space-y-2">
          <button onClick={() => {setCurrentView('dashboard'); setMobileMenuOpen(false);}} className={`w-full flex items-center px-4 py-3 font-display tracking-wide uppercase text-sm rounded-lg border shadow-sm transition-colors ${currentView === 'dashboard' ? 'bg-[#ccff00] text-black border-2 border-white shadow-[4px_4px_0_0_#ffffff] font-bold rounded-none' : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900/30 border-transparent'}`}>
            <LayoutDashboard className={`w-4 h-4 mr-3 ${currentView === 'dashboard' ? 'text-[#ccff00]' : ''}`} /> Dashboard
          </button>
          <button onClick={() => {setCurrentView('execution'); setMobileMenuOpen(false);}} className={`w-full flex items-center px-4 py-3 font-display tracking-wide uppercase text-sm rounded-lg border shadow-sm transition-colors ${currentView === 'execution' ? 'bg-[#ccff00] text-black border-2 border-white shadow-[4px_4px_0_0_#ffffff] font-bold rounded-none' : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900/30 border-transparent'}`}>
            <Server className={`w-4 h-4 mr-3 ${currentView === 'execution' ? 'text-[#ccff00]' : ''}`} /> Execution Plane
          </button>
          <button onClick={() => {setCurrentView('audit'); setMobileMenuOpen(false);}} className={`w-full flex items-center px-4 py-3 font-display tracking-wide uppercase text-sm rounded-lg border shadow-sm transition-colors ${currentView === 'audit' ? 'bg-[#ccff00] text-black border-2 border-white shadow-[4px_4px_0_0_#ffffff] font-bold rounded-none' : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900/30 border-transparent'}`}>
            <History className={`w-4 h-4 mr-3 ${currentView === 'audit' ? 'text-[#ccff00]' : ''}`} /> Audit History
          </button>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden relative">
        {/* Subtle grid background */}
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.015] pointer-events-none mix-blend-screen"></div>
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none"></div>

        {/* Header */}
        <header className="h-16 border-b border-zinc-900 bg-[#111110]/80 backdrop-blur-md flex items-center justify-between px-4 md:px-8 relative z-10">
          <div className="flex items-center gap-2 md:gap-4">
            <button className="md:hidden text-zinc-400 p-2" onClick={() => setMobileMenuOpen(true)}>
              <Menu className="w-6 h-6" />
            </button>
            {onBack && (
              <button onClick={onBack} className="text-zinc-400 hover:text-zinc-100 transition-colors mr-4 text-sm font-medium flex items-center">
                &larr; Back
              </button>
            )}
            <h1 className="text-xl font-display font-bold text-zinc-100 uppercase tracking-widest">Blast Radius Guardian</h1>
          </div>
          <button 
            onClick={simulateAgent}
            className="group flex items-center bg-[#ff00ff] text-white border-2 border-white rounded-none shadow-[4px_4px_0_0_#ffffff] hover:translate-y-0.5 hover:shadow-[2px_2px_0_0_#ffffff] text-zinc-100 px-4 py-2 rounded-lg transition-all text-sm font-medium shadow-sm"
          >
            <Play className="w-4 h-4 md:mr-2 text-[#ccff00] group-hover:scale-110 transition-transform" /> <span className="hidden md:inline">Simulate Agent Action</span><span className="md:hidden">Simulate</span>
          </button>
        </header>

        {/* Main Content Area */}
        {currentView === 'dashboard' && (
        <div className="flex-1 flex overflow-hidden relative z-10">
          
          {/* Requests List */}
          <div className="w-[380px] border-r border-zinc-900 bg-[#161615]/80 backdrop-blur-md overflow-y-auto">
            <div className="px-5 py-4 border-b border-zinc-900 sticky top-0 bg-[#161615]/90 backdrop-blur-xl z-20">
              <h2 className="text-xs font-bold tracking-widest text-zinc-500 uppercase">Agent Operations</h2>
            </div>
            <div className="divide-y divide-zinc-900/50">
              <AnimatePresence>
                {workflows.map((wf) => (
                  <motion.div
                    key={wf.id}
                    layout
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className={`p-5 cursor-pointer transition-all ${selectedWf?.id === wf.id ? 'bg-zinc-900/40 border-l-2 border-[#ccff00]' : 'hover:bg-zinc-900/20 border-l-2 border-transparent'}`}
                    onClick={() => setSelectedWf(wf)}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-[11px] font-mono text-zinc-400 bg-zinc-900 px-2 py-1 rounded border border-zinc-800">{wf.id}</span>
                      {wf.status === "PENDING_APPROVAL" && <span className="flex items-center text-[11px] uppercase font-display font-bold tracking-widest text-black bg-[#00FFFF] px-2 py-0.5 border-2 border-black shadow-[2px_2px_0_0_#ffffff]"><span className="w-1.5 h-1.5 rounded-full bg-black animate-pulse mr-1.5"></span> Pending</span>}
                      {wf.status === "APPROVED" && <span className="flex items-center text-[11px] uppercase font-display font-bold tracking-widest text-black bg-[#00FF9F] px-2 py-0.5 border-2 border-black shadow-[2px_2px_0_0_#ffffff]"><Check className="w-3 h-3 mr-1 text-black" /> Active</span>}
                      {wf.status === "REJECTED" && <span className="flex items-center text-[11px] uppercase font-display font-bold tracking-widest text-white bg-[#FF00FF] px-2 py-0.5 border-2 border-black shadow-[2px_2px_0_0_#ffffff]"><X className="w-3 h-3 mr-1 text-white" /> Quarantined</span>}
                    </div>
                    <div className="flex items-center justify-between mb-1">
                      <h3 className="text-sm font-semibold text-zinc-100 truncate">{wf.agent}</h3>
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded border ${getRiskColor(wf.riskLevel)}`}>{wf.riskLevel}</span>
                    </div>
                    <p className="text-xs text-zinc-500 font-mono truncate">{wf.action}</p>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>

          {/* Details Pane */}
          <div className="flex-1 overflow-y-auto p-8 relative scroll-smooth">
            {selectedWf ? (
              <motion.div 
                key={selectedWf.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2 }}
                className="max-w-4xl mx-auto space-y-8"
              >
                {/* Header Section */}
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <h2 className="text-2xl font-bold text-zinc-50">{selectedWf.agent}</h2>
                      <span className="px-2.5 py-1 text-xs font-mono rounded bg-zinc-900 text-zinc-400 border border-zinc-800">
                        {selectedWf.id}
                      </span>
                      <span className={`px-2.5 py-1 text-xs font-bold rounded border ${getRiskColor(selectedWf.riskLevel)}`}>
                        {selectedWf.riskLevel} RISK
                      </span>
                    </div>
                    <div className="flex items-center text-zinc-400 font-mono text-sm mt-3">
                      <Target className="w-4 h-4 mr-2 text-zinc-500" />
                      <span>Target: <span className="text-[#ccff00]">{selectedWf.target}</span></span>
                    </div>
                  </div>
                  
                  <div className="flex-shrink-0">
                      {selectedWf.status === 'PENDING_APPROVAL' ? (
                        <div className="flex space-x-3">
                          <button 
                            onClick={() => handleAction(selectedWf.id, "reject")}
                            className="flex items-center px-4 py-2 bg-[#111110] text-[#ff00ff] border-2 border-[#ff00ff] rounded-none shadow-[4px_4px_0_0_#ff00ff] hover:translate-y-0.5 hover:translate-x-0.5 hover:shadow-[2px_2px_0_0_#ff00ff] transition-all text-sm font-display font-bold uppercase tracking-wider"
                          >
                            <X className="w-4 h-4 mr-2" /> Reject Execution
                          </button>
                          <button 
                            onClick={() => handleAction(selectedWf.id, "approve")}
                            className="flex items-center px-4 py-2 bg-[#ccff00] text-black border-2 border-white rounded-none shadow-[4px_4px_0_0_#ffffff] hover:translate-y-0.5 hover:translate-x-0.5 hover:shadow-[2px_2px_0_0_#ffffff] transition-all text-sm font-display font-bold uppercase tracking-wider"
                          >
                            <Check className="w-4 h-4 mr-2" /> Approve Plan
                          </button>
                        </div>
                      ) : (
                        <div className="flex items-center px-4 py-2 bg-[#161615] border-2 border-zinc-800 text-sm font-display font-bold uppercase tracking-widest text-zinc-400">
                          {selectedWf.status === 'APPROVED' ? (
                            <><Check className="w-4 h-4 mr-2 text-[#00FF9F]" /> Execution Approved</>
                          ) : (
                            <><X className="w-4 h-4 mr-2 text-[#FF00FF]" /> Execution Quarantined</>
                          )}
                        </div>
                      )}

                    {selectedWf.status === "APPROVED" && (
                      <div className="px-4 py-2.5 bg-[#00FF9F] border-2 border-black shadow-[4px_4px_0_0_#ffffff] text-black rounded-none flex items-center text-sm font-display font-bold uppercase tracking-wider">
                        <Check className="w-5 h-5 mr-2" /> Execution Active
                      </div>
                    )}
                    {selectedWf.status === "REJECTED" && (
                      <div className="px-4 py-2.5 bg-[#FF00FF] border-2 border-black shadow-[4px_4px_0_0_#ffffff] text-white rounded-none flex items-center text-sm font-display font-bold uppercase tracking-wider">
                        <X className="w-5 h-5 mr-2" /> Quarantined / Blocked
                      </div>
                    )}
                  </div>
                </div>

                {/* Intent Mismatch Alert */}
                {selectedWf.details.violation && selectedWf.status === "PENDING_APPROVAL" && (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="bg-[#111110] border-2 border-[#FF00FF] shadow-[4px_4px_0_0_#FF00FF] rounded-none p-5 flex items-start"
                  >
                    <ShieldAlert className="w-6 h-6 text-[#FF00FF] mr-4 flex-shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-[#FF00FF] font-display font-extrabold mb-1.5 text-sm uppercase tracking-wider">Boundary Violation Detected</h4>
                      <p className="text-white text-sm leading-relaxed font-mono">{selectedWf.details.violation}</p>
                    </div>
                  </motion.div>
                )}

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* Declared Intent */}
                  <div className="border border-zinc-800 rounded-xl bg-[#1a1a19] overflow-hidden flex flex-col">
                    <div className="bg-zinc-900/40 px-5 py-3 border-b border-zinc-800 flex items-center">
                      <GitCommit className="w-4 h-4 text-zinc-500 mr-2" />
                      <h3 className="text-xs font-semibold text-zinc-300 uppercase tracking-wider">Declared Intent <span className="text-zinc-600 lowercase tracking-normal font-mono ml-2">capture_plan()</span></h3>
                    </div>
                    <div className="p-5 font-mono text-[13px] text-zinc-300 leading-relaxed whitespace-pre-wrap flex-1">
                      {selectedWf.details.declaredPlan}
                    </div>
                  </div>
                  
                  {/* Executed Action */}
                  <div className="border border-zinc-800 rounded-xl bg-[#1a1a19] overflow-hidden flex flex-col">
                    <div className="bg-zinc-900/40 px-5 py-3 border-b border-zinc-800 flex items-center">
                      <Terminal className="w-4 h-4 text-zinc-500 mr-2" />
                      <h3 className="text-xs font-semibold text-zinc-300 uppercase tracking-wider">Command Context <span className="text-zinc-600 lowercase tracking-normal font-mono ml-2">invoke()</span></h3>
                    </div>
                    <div className="p-5 font-mono text-[13px] text-zinc-300 bg-black/40 flex-1 flex items-start">
                      <span className="text-[#ccff00] mr-3 shrink-0">$</span>
                      <span className="break-all">{selectedWf.action} {selectedWf.target}</span>
                    </div>
                  </div>
                </div>

                {/* Structural Enforcement Diff */}
                <div className="border border-zinc-800 rounded-xl bg-[#1a1a19] overflow-hidden shadow-sm">
                  <div className="bg-zinc-900/40 px-5 py-4 border-b border-zinc-800 flex items-center justify-between">
                    <h3 className="text-sm font-semibold text-zinc-200">Computed Infrastructure Diff</h3>
                    <span className="text-[10px] font-mono text-zinc-500 border border-zinc-800 px-2 py-0.5 rounded bg-zinc-900">Ground-Truth Verification</span>
                  </div>
                  <div className="flex flex-col">
                    {selectedWf.details.actualDiff.map((diff, idx) => (
                      <div key={idx} className={`p-0 flex flex-col border-b border-zinc-900/50 last:border-0 ${!diff.safe ? 'bg-[#FF00FF]/10' : ''}`}>
                        
                        <div className="flex items-start px-5 py-3">
                          {/* Diff Icon */}
                          <div className="pt-0.5 mr-4 w-5 flex justify-center shrink-0">
                             {diff.type === 'delete' ? (
                               <span className="text-[#FF00FF] font-mono font-bold">-</span>
                             ) : diff.type === 'add' ? (
                               <span className="text-[#00FF9F] font-mono font-bold">+</span>
                             ) : (
                               <span className="text-[#ccff00] font-mono font-bold">~</span>
                             )}
                          </div>
                          
                          {/* Content */}
                          <div className="flex-1 min-w-0">
                            <div className="font-mono text-[13px] text-zinc-200 mb-1 font-medium">{diff.resource}</div>
                            <div className={`font-mono text-[12px] ${diff.type === 'delete' ? 'text-[#FF00FF]' : diff.type === 'add' ? 'text-[#00FF9F]' : 'text-[#ccff00]/80'}`}>
                              {diff.change}
                            </div>
                          </div>

                          {/* Status Badge */}
                          <div className="ml-4 shrink-0 mt-0.5">
                            {!diff.safe ? (
                              <div className="bg-[#FF00FF] text-white border-2 border-black shadow-[2px_2px_0_0_#ffffff] text-[10px] uppercase font-bold tracking-wider px-2 py-1 rounded-none flex items-center font-display">
                                <X className="w-3 h-3 mr-1" /> Violation
                              </div>
                            ) : (
                              <div className="bg-[#00FF9F] text-black border-2 border-black shadow-[2px_2px_0_0_#ffffff] text-[10px] uppercase tracking-wider font-bold px-2 py-1 flex items-center rounded-none font-display">
                                <Check className="w-3 h-3 mr-1" /> Safe
                              </div>
                            )}
                          </div>
                        </div>

                        {/* Error Reason Expansion */}
                        {!diff.safe && diff.reason && (
                          <div className="px-5 pb-4 pl-14">
                            <div className="bg-[#111110] border-l-4 border-[#FF00FF] p-3 rounded-none text-[13px] text-white font-mono">
                              {diff.reason}
                            </div>
                          </div>
                        )}
                        
                      </div>
                    ))}
                  </div>
                </div>

              </motion.div>
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-zinc-600">
                <Shield className="w-16 h-16 mb-4 opacity-20" />
                <p className="font-medium">Select a workflow to view execution details</p>
              </div>
            )}
          </div>
        </div>

        )}

        
        {currentView === 'execution' && (
          <div className="flex-1 flex flex-col overflow-hidden relative z-10 p-8">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-display font-extrabold text-zinc-100 uppercase tracking-widest">Execution Plane</h2>
              <div className="flex items-center gap-4">
                 <div className="flex items-center space-x-2 text-sm font-display font-bold uppercase tracking-widest px-3 py-1 border-2 border-black bg-[#00FF9F] text-black shadow-[2px_2px_0_0_#ffffff]">
                   <span className="w-2 h-2 rounded-full bg-black animate-pulse"></span>
                   <span>Node: Online</span>
                 </div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 flex-1 min-h-0">
               {/* Left Panel: Metrics/Agents */}
               <div className="col-span-1 flex flex-col gap-6 overflow-y-auto pr-2">
                 <div className="bg-[#161615] border-2 border-zinc-800 rounded-none p-5 shadow-[4px_4px_0_0_#ffffff]">
                    <h3 className="font-display font-bold uppercase text-zinc-400 mb-4 tracking-wider text-xs">System Metrics</h3>
                    <div className="space-y-4">
                       <div>
                          <div className="flex justify-between text-xs font-mono text-zinc-300 mb-1"><span>CPU Utilization</span><span className="text-[#00FF9F]">{metrics.cpu.toFixed(1)}%</span></div>
                          <div className="w-full bg-zinc-900 h-2"><div className="bg-[#00FF9F] h-2 transition-all duration-1000" style={{width: `${metrics.cpu}%`}}></div></div>
                       </div>
                       <div>
                          <div className="flex justify-between text-xs font-mono text-zinc-300 mb-1"><span>Memory Allocation</span><span className="text-[#ccff00]">{(4.2 * (metrics.mem / 65)).toFixed(1)}GB</span></div>
                          <div className="w-full bg-zinc-900 h-2"><div className="bg-[#ccff00] h-2 transition-all duration-1000" style={{width: `${metrics.mem}%`}}></div></div>
                       </div>
                       <div>
                          <div className="flex justify-between text-xs font-mono text-zinc-300 mb-1"><span>Network I/O</span><span className="text-[#FF00FF]">{metrics.netVal.toFixed(0)} Kbps</span></div>
                          <div className="w-full bg-zinc-900 h-2"><div className="bg-[#FF00FF] h-2 transition-all duration-1000" style={{width: `${metrics.net}%`}}></div></div>
                       </div>
                    </div>
                 </div>

                 <div className="bg-[#161615] border-2 border-zinc-800 rounded-none p-5 shadow-[4px_4px_0_0_#ffffff] flex-1">
                    <h3 className="font-display font-bold uppercase text-zinc-400 mb-4 tracking-wider text-xs">Active Agents</h3>
                    <div className="space-y-3">
                       <div className="flex items-center justify-between border border-zinc-800 p-2 bg-[#111110]">
                          <span className="text-xs font-mono text-zinc-300">SRE-Ops-Agent</span>
                          <span className="w-2 h-2 rounded-full bg-[#00FF9F] animate-pulse"></span>
                       </div>
                       <div className="flex items-center justify-between border border-zinc-800 p-2 bg-[#111110]">
                          <span className="text-xs font-mono text-zinc-300">FinOps-Agent</span>
                          <span className="w-2 h-2 rounded-full bg-[#ccff00] animate-pulse"></span>
                       </div>
                       <div className="flex items-center justify-between border border-zinc-800 p-2 bg-[#111110]">
                          <span className="text-xs font-mono text-zinc-300">IAM-Auto-Provisioner</span>
                          <span className="w-2 h-2 rounded-full bg-zinc-600"></span>
                       </div>
                    </div>
                 </div>
               </div>

               {/* Right Panel: Terminal */}
               <div className="col-span-1 lg:col-span-3 bg-[#161615] border-2 border-white shadow-[8px_8px_0_0_#ffffff] p-1 flex flex-col min-h-0">
                  <div className="bg-white flex items-center px-4 py-2 border-b-2 border-black">
                     <Terminal className="w-4 h-4 text-black mr-2" />
                     <span className="font-display font-bold uppercase text-black text-xs tracking-widest">/dev/tty0 - Live Telemetry</span>
                  </div>
                  <div className="flex-1 overflow-y-auto bg-[#111110] p-5 font-mono text-[13px] text-white space-y-2.5">
                    {logs.length === 0 && <p className="text-zinc-500">// Connecting to telemetry stream...</p>}
                    {logs.map((log) => (
                      <p key={log.id} className={`break-all leading-relaxed ${
                        log.type === 'error' ? 'text-[#FF00FF]' : 
                        log.type === 'success' ? 'text-[#00FF9F]' : 
                        log.type === 'warning' ? 'text-[#ffea00]' : 
                        'text-[#ccff00]'
                      }`}>
                        <span className="opacity-50 mr-3">[{new Date(log.timestamp).toLocaleTimeString()}]</span>
                        <span className="font-bold mr-2">{log.type === 'error' ? '[FAULT]' : log.type === 'success' ? '[OK]' : log.type === 'warning' ? '[WARN]' : '[INFO]'}</span>
                        {log.message}
                      </p>
                    ))}
                    <div ref={endOfLogsRef} />
                  </div>
               </div>
            </div>
          </div>
        )}

        {currentView === 'audit' && (
          <div className="flex-1 flex flex-col overflow-hidden relative z-10 p-8">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-display font-extrabold text-zinc-100 uppercase tracking-widest">Audit Ledger</h2>
              <div className="flex gap-4">
                 <div className="bg-[#161615] border-2 border-zinc-800 px-4 py-2 flex items-center shadow-[4px_4px_0_0_#ffffff]">
                    <span className="text-xs font-display font-bold uppercase text-zinc-400 mr-2">Total Executed:</span>
                    <span className="text-lg font-mono text-[#00FF9F]">{workflows.filter(w => w.status === 'APPROVED').length}</span>
                 </div>
                 <div className="bg-[#161615] border-2 border-zinc-800 px-4 py-2 flex items-center shadow-[4px_4px_0_0_#ffffff]">
                    <span className="text-xs font-display font-bold uppercase text-zinc-400 mr-2">Quarantined:</span>
                    <span className="text-lg font-mono text-[#FF00FF]">{workflows.filter(w => w.status === 'REJECTED').length}</span>
                 </div>
              </div>
            </div>

            <div className="flex-1 bg-[#161615] border-2 border-white shadow-[8px_8px_0_0_#ffffff] overflow-hidden flex flex-col">
              <div className="bg-white px-4 py-3 border-b-2 border-black flex justify-between items-center">
                 <span className="font-display font-bold uppercase text-black tracking-widest text-sm">Immutable Execution Records</span>
                 <button 
      onClick={() => setAuditFilter(prev => prev === 'ALL' ? 'APPROVED' : prev === 'APPROVED' ? 'REJECTED' : 'ALL')}
      className="flex items-center text-xs font-bold uppercase font-display bg-black text-white px-3 py-1 hover:bg-zinc-800 transition-colors"
    >
                   <Filter className="w-3 h-3 mr-1" /> {auditFilter === 'ALL' ? 'Filter' : auditFilter === 'APPROVED' ? 'Active Only' : 'Quarantined Only'}
                 </button>
              </div>
              <div className="flex-1 overflow-y-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-[#111110] border-b-2 border-zinc-800 text-xs font-display font-bold text-zinc-400 uppercase tracking-widest">
                      <th className="px-6 py-4">Transaction ID</th>
                      <th className="px-6 py-4">Timestamp</th>
                      <th className="px-6 py-4">Agent Identifier</th>
                      <th className="px-6 py-4">Action Signature</th>
                      <th className="px-6 py-4">Risk Profile</th>
                      <th className="px-6 py-4">Final State</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y-2 divide-zinc-900 text-sm">
                    {workflows.filter(w => w.status !== 'PENDING_APPROVAL' && (auditFilter === 'ALL' || w.status === auditFilter)).map(wf => (
                      <tr key={wf.id} className="hover:bg-zinc-900/40 transition-colors">
                        <td className="px-6 py-4 font-mono text-zinc-500 text-xs">{wf.id}</td>
                        <td className="px-6 py-4 text-zinc-400 font-mono text-xs">{new Date(wf.timestamp).toLocaleString()}</td>
                        <td className="px-6 py-4 text-zinc-200 font-bold">{wf.agent}</td>
                        <td className="px-6 py-4 font-mono text-[#ccff00] text-xs break-all max-w-[200px]">{wf.action}</td>
                        <td className="px-6 py-4">
                           <span className={`px-2 py-0.5 text-[10px] font-display uppercase tracking-widest font-bold rounded-none border-2 border-black shadow-[2px_2px_0_0_#ffffff] ${wf.riskLevel === 'CRITICAL' ? 'bg-[#FF00FF] text-white' : wf.riskLevel === 'HIGH' ? 'bg-[#ff4500] text-white' : wf.riskLevel === 'MEDIUM' ? 'bg-[#ffea00] text-black' : 'bg-[#00FF9F] text-black'}`}>{wf.riskLevel}</span>
                        </td>
                        <td className="px-6 py-4">
                          <span className={`inline-flex items-center px-2 py-1 rounded-none text-[10px] font-display tracking-widest font-bold uppercase border-2 border-black shadow-[2px_2px_0_0_#ffffff] ${wf.status === 'APPROVED' ? 'text-black bg-[#00FF9F]' : 'text-white bg-[#FF00FF]'}`}>
                            {wf.status === 'APPROVED' ? <Check className="w-3 h-3 mr-1 text-black"/> : <X className="w-3 h-3 mr-1 text-white"/>}
                            {wf.status === 'APPROVED' ? 'Active' : 'Quarantined'}
                          </span>
                        </td>
                      </tr>
                    ))}
                    {workflows.filter(w => w.status !== 'PENDING_APPROVAL' && (auditFilter === 'ALL' || w.status === auditFilter)).length === 0 && (
                      <tr>
                        <td colSpan={6} className="px-6 py-12 text-center text-zinc-500 font-mono text-sm">
                          // No execution history written to ledger
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

      </main>
    </div>
  );
}
