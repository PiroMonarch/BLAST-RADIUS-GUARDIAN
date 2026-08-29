const fs = require('fs');

let db = fs.readFileSync('src/components/Dashboard.tsx', 'utf8');

// 1. Fix getRiskColor
const getRiskColorRegex = /const getRiskColor = \(risk: string\) => \{[\s\S]*?\};/;
const newRiskColor = `const getRiskColor = (risk: string) => {
    switch (risk) {
      case 'CRITICAL': return 'text-white bg-[#FF00FF] border-black border-2 shadow-[2px_2px_0_0_#ffffff] px-2 rounded-none font-display uppercase tracking-widest font-bold';
      case 'HIGH': return 'text-white bg-[#ff4500] border-black border-2 shadow-[2px_2px_0_0_#ffffff] px-2 rounded-none font-display uppercase tracking-widest font-bold';
      case 'MEDIUM': return 'text-black bg-[#ffea00] border-black border-2 shadow-[2px_2px_0_0_#ffffff] px-2 rounded-none font-display uppercase tracking-widest font-bold';
      case 'LOW': return 'text-black bg-[#00FF9F] border-black border-2 shadow-[2px_2px_0_0_#ffffff] px-2 rounded-none font-display uppercase tracking-widest font-bold';
      default: return 'text-white bg-zinc-600 border-black border-2 shadow-[2px_2px_0_0_#ffffff] px-2 rounded-none font-display uppercase tracking-widest font-bold';
    }
  };`;
db = db.replace(getRiskColorRegex, newRiskColor);

// 2. Fix the Violation banner
const violationRegex = /className="bg-rose-500\/5 border border-rose-500\/20 rounded-xl p-5 flex items-start"[\s\S]*?<ShieldAlert className="w-6 h-6 text-rose-500 mr-4 flex-shrink-0 mt-0.5" \/>\s*<div>\s*<h4 className="text-rose-500 font-bold mb-1\.5 text-sm uppercase tracking-wider">Boundary Violation Detected<\/h4>\s*<p className="text-rose-200\/80 text-sm leading-relaxed">\{selectedWf\.details\.violation\}<\/p>/;
const newViolation = `className="bg-[#111110] border-2 border-[#FF00FF] shadow-[4px_4px_0_0_#FF00FF] rounded-none p-5 flex items-start"
                  >
                    <ShieldAlert className="w-6 h-6 text-[#FF00FF] mr-4 flex-shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-[#FF00FF] font-display font-extrabold mb-1.5 text-sm uppercase tracking-wider">Boundary Violation Detected</h4>
                      <p className="text-white text-sm leading-relaxed font-mono">{selectedWf.details.violation}</p>`;
db = db.replace(violationRegex, newViolation);

// 3. Fix the diff lines
db = db.replace(/bg-rose-500\/\[0\.02\]/g, 'bg-[#FF00FF]/10');
db = db.replace(/text-rose-500 font-mono font-bold/g, 'text-[#FF00FF] font-mono font-bold');
db = db.replace(/text-lime-400 font-mono font-bold/g, 'text-[#00FF9F] font-mono font-bold');
db = db.replace(/text-rose-400\/80/g, 'text-[#FF00FF]');
db = db.replace(/text-lime-400\/80/g, 'text-[#00FF9F]');

// 4. Fix diff badges
const diffViolationBadge = /<div className="bg-rose-500\/10 border border-rose-500\/20 text-rose-400 text-\[10px\] uppercase font-bold tracking-wider px-2 py-1 rounded flex items-center">/;
const newDiffViolationBadge = `<div className="bg-[#FF00FF] text-white border-2 border-black shadow-[2px_2px_0_0_#ffffff] text-[10px] uppercase font-bold tracking-wider px-2 py-1 rounded-none flex items-center font-display">`;
db = db.replace(diffViolationBadge, newDiffViolationBadge);

const diffSafeBadge = /<div className="text-lime-400\/70 text-\[10px\] uppercase tracking-wider font-bold px-2 py-1 flex items-center">/;
const newDiffSafeBadge = `<div className="bg-[#00FF9F] text-black border-2 border-black shadow-[2px_2px_0_0_#ffffff] text-[10px] uppercase tracking-wider font-bold px-2 py-1 flex items-center rounded-none font-display">`;
db = db.replace(diffSafeBadge, newDiffSafeBadge);

// 5. Fix diff reason expander
const diffReasonRegex = /<div className="bg-rose-950\/30 border-l-2 border-rose-500 p-3 rounded-r text-\[13px\] text-rose-200\/90 font-medium">/;
const newDiffReason = `<div className="bg-[#111110] border-l-4 border-[#FF00FF] p-3 rounded-none text-[13px] text-white font-mono">`;
db = db.replace(diffReasonRegex, newDiffReason);

fs.writeFileSync('src/components/Dashboard.tsx', db);
console.log('patched extra colors');
