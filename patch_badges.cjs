const fs = require('fs');

let db = fs.readFileSync('src/components/Dashboard.tsx', 'utf8');

// Replace sidebar badges (lines ~161-163)
db = db.replace(
  '{wf.status === "PENDING_APPROVAL" && <span className="flex items-center text-[11px] uppercase font-bold text-amber-500"><span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse mr-1.5"></span> Pending</span>}',
  '{wf.status === "PENDING_APPROVAL" && <span className="flex items-center text-[11px] uppercase font-display font-bold tracking-widest text-black bg-[#00FFFF] px-2 py-0.5 border-2 border-black shadow-[2px_2px_0_0_#ffffff]"><span className="w-1.5 h-1.5 rounded-full bg-black animate-pulse mr-1.5"></span> Pending</span>}'
);
db = db.replace(
  '{wf.status === "APPROVED" && <span className="flex items-center text-[11px] uppercase font-bold text-lime-400"><Check className="w-3.5 h-3.5 mr-1" /> Approved</span>}',
  '{wf.status === "APPROVED" && <span className="flex items-center text-[11px] uppercase font-display font-bold tracking-widest text-black bg-[#00FF9F] px-2 py-0.5 border-2 border-black shadow-[2px_2px_0_0_#ffffff]"><Check className="w-3 h-3 mr-1 text-black" /> Active</span>}'
);
db = db.replace(
  '{wf.status === "REJECTED" && <span className="flex items-center text-[11px] uppercase font-bold text-rose-500"><X className="w-3.5 h-3.5 mr-1" /> Rejected</span>}',
  '{wf.status === "REJECTED" && <span className="flex items-center text-[11px] uppercase font-display font-bold tracking-widest text-white bg-[#FF00FF] px-2 py-0.5 border-2 border-black shadow-[2px_2px_0_0_#ffffff]"><X className="w-3 h-3 mr-1 text-white" /> Quarantined</span>}'
);


// Replace detail pane badges (lines ~221-229)
db = db.replace(
  '{selectedWf.status === "APPROVED" && (\n                      <div className="px-4 py-2.5 bg-lime-400/10 border border-lime-400/20 text-lime-400 rounded-lg flex items-center text-sm font-medium">\n                        <Check className="w-4 h-4 mr-2" /> Executed on Execution Plane\n                      </div>\n                    )}',
  '{selectedWf.status === "APPROVED" && (\n                      <div className="px-4 py-2.5 bg-[#00FF9F] border-2 border-black shadow-[4px_4px_0_0_#ffffff] text-black rounded-none flex items-center text-sm font-display font-bold uppercase tracking-wider">\n                        <Check className="w-5 h-5 mr-2" /> Execution Active\n                      </div>\n                    )}'
);

db = db.replace(
  '{selectedWf.status === "REJECTED" && (\n                      <div className="px-4 py-2.5 bg-rose-500/10 border border-rose-500/20 text-rose-400 rounded-lg flex items-center text-sm font-medium">\n                        <X className="w-4 h-4 mr-2" /> Execution Blocked\n                      </div>\n                    )}',
  '{selectedWf.status === "REJECTED" && (\n                      <div className="px-4 py-2.5 bg-[#FF00FF] border-2 border-black shadow-[4px_4px_0_0_#ffffff] text-white rounded-none flex items-center text-sm font-display font-bold uppercase tracking-wider">\n                        <X className="w-5 h-5 mr-2" /> Quarantined / Blocked\n                      </div>\n                    )}'
);

// Replace Audit History badges (lines ~381-384)
// <span className={`inline-flex items-center px-2 py-1 rounded text-[10px] font-bold uppercase border ${wf.status === 'APPROVED' ? 'text-lime-400 border-lime-400/20 bg-lime-400/10' : 'text-rose-500 border-rose-500/20 bg-rose-500/10'}`}>
const oldAuditBadge = `<span className={\`inline-flex items-center px-2 py-1 rounded text-[10px] font-bold uppercase border \${wf.status === 'APPROVED' ? 'text-lime-400 border-lime-400/20 bg-lime-400/10' : 'text-rose-500 border-rose-500/20 bg-rose-500/10'}\`}>
                          {wf.status === 'APPROVED' ? <Check className="w-3 h-3 mr-1"/> : <X className="w-3 h-3 mr-1"/>}
                          {wf.status}
                        </span>`;

const newAuditBadge = `<span className={\`inline-flex items-center px-2 py-1 rounded-none text-[10px] font-display tracking-widest font-bold uppercase border-2 border-black shadow-[2px_2px_0_0_#ffffff] \${wf.status === 'APPROVED' ? 'text-black bg-[#00FF9F]' : 'text-white bg-[#FF00FF]'}\`}>
                          {wf.status === 'APPROVED' ? <Check className="w-3 h-3 mr-1 text-black"/> : <X className="w-3 h-3 mr-1 text-white"/>}
                          {wf.status === 'APPROVED' ? 'Active' : 'Quarantined'}
                        </span>`;

db = db.replace(oldAuditBadge, newAuditBadge);

fs.writeFileSync('src/components/Dashboard.tsx', db);
console.log('patched badges');
