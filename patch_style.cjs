const fs = require('fs');

// 1. Update index.html
let html = fs.readFileSync('index.html', 'utf8');
if (!html.includes('fonts.googleapis.com')) {
  html = html.replace('</head>', `  <link rel="preconnect" href="https://fonts.googleapis.com">\n    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>\n    <link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;700&family=Manrope:wght@400;500;600;700;800&family=Syne:wght@500;700;800&display=swap" rel="stylesheet">\n  </head>`);
  fs.writeFileSync('index.html', html);
}

// 2. Update index.css
let css = fs.readFileSync('src/index.css', 'utf8');
if (!css.includes('--font-sans')) {
  css = css.replace('@import "tailwindcss";', `@import "tailwindcss";\n\n@theme {\n  --font-sans: 'Manrope', sans-serif;\n  --font-display: 'Syne', sans-serif;\n  --font-mono: 'JetBrains Mono', monospace;\n}\n\nbody {\n  background-color: #111110;\n}`);
  fs.writeFileSync('src/index.css', css);
}

// 3. Update LandingPage.tsx
let lp = fs.readFileSync('src/components/LandingPage.tsx', 'utf8');
lp = lp.replace(/bg-\[\#030712\]/g, 'bg-[#111110]');
lp = lp.replace(/bg-\[\#050A14\]/g, 'bg-[#161615]');
lp = lp.replace(/cyan-900\/10/g, 'zinc-900/50');
lp = lp.replace(/cyan-950\/40/g, 'lime-400/10');
lp = lp.replace(/cyan-950\/50/g, 'lime-400/10');
lp = lp.replace(/cyan-800\/60/g, 'lime-400/30');
lp = lp.replace(/cyan-800/g, 'lime-400/50');
lp = lp.replace(/cyan-400/g, 'lime-400');
lp = lp.replace(/cyan-300/g, 'lime-300');
lp = lp.replace(/cyan-500/g, 'lime-400');
lp = lp.replace(/text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-emerald-400/g, 'text-[#ccff00]');
lp = lp.replace(/text-4xl font-bold/g, 'text-4xl font-display font-bold');
lp = lp.replace(/text-5xl md:text-7xl font-extrabold/g, 'text-5xl md:text-7xl font-display font-extrabold');
lp = lp.replace(/text-3xl font-bold/g, 'text-3xl font-display font-bold');
lp = lp.replace(/font-bold text-xl/g, 'font-extrabold font-display text-2xl');
lp = lp.replace(/BRG<span className="text-cyan-500">\.<\/span>/g, 'BRG<span className="text-[#ccff00]">.</span>');

// Gen Z buttons Landing Page
lp = lp.replace(/px-5 py-2.5 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold rounded-md transition-colors text-sm uppercase tracking-wider/g, 'px-5 py-2.5 bg-[#ccff00] text-black font-extrabold font-display rounded-none border-2 border-[#ccff00] shadow-[4px_4px_0_0_#ffffff] hover:translate-y-0.5 hover:translate-x-0.5 hover:shadow-[2px_2px_0_0_#ffffff] transition-all text-sm uppercase tracking-wider');

lp = lp.replace(/px-8 py-4 bg-white hover:bg-slate-200 text-black font-bold rounded-lg transition-all text-sm uppercase tracking-widest shadow-\[0_0_40px_-10px_rgba\(34,211,238,0.3\)\]/g, 'px-8 py-4 bg-[#ccff00] text-black font-display font-extrabold rounded-none border-2 border-white shadow-[6px_6px_0_0_#ffffff] hover:translate-y-1 hover:translate-x-1 hover:shadow-[2px_2px_0_0_#ffffff] transition-all text-sm uppercase tracking-widest');

lp = lp.replace(/px-8 py-4 bg-slate-900 hover:bg-slate-800 border border-slate-700 text-white font-bold rounded-lg transition-all text-sm uppercase tracking-widest flex items-center gap-2/g, 'px-8 py-4 bg-[#ff00ff] text-white font-display font-extrabold rounded-none border-2 border-white shadow-[6px_6px_0_0_#ffffff] hover:translate-y-1 hover:translate-x-1 hover:shadow-[2px_2px_0_0_#ffffff] transition-all text-sm uppercase tracking-widest flex items-center gap-2');

lp = lp.replace(/bg-emerald-950\/50/g, 'bg-[#ccff00]/10');
lp = lp.replace(/emerald-950/g, 'lime-400/20');
lp = lp.replace(/emerald-800/g, 'lime-400/40');
lp = lp.replace(/emerald-400/g, 'lime-400');
lp = lp.replace(/emerald-300/g, 'lime-300');

lp = lp.replace(/bg-rose-600 hover:bg-rose-500 text-white rounded/g, 'bg-[#ff00ff] text-white rounded-none border-2 border-white shadow-[4px_4px_0_0_#ffffff] hover:translate-y-0.5 hover:translate-x-0.5 hover:shadow-[2px_2px_0_0_#ffffff]');
fs.writeFileSync('src/components/LandingPage.tsx', lp);

// 4. Update Dashboard.tsx
let db = fs.readFileSync('src/components/Dashboard.tsx', 'utf8');
db = db.replace(/bg-\[\#0A0A0A\]/g, 'bg-[#111110]');
db = db.replace(/bg-\[\#0C0C0C\]/g, 'bg-[#161615]');
db = db.replace(/bg-\[\#0F0F0F\]/g, 'bg-[#1a1a19]');
db = db.replace(/text-blue-500/g, 'text-[#ccff00]');
db = db.replace(/text-blue-400/g, 'text-[#ccff00]');
db = db.replace(/border-blue-500/g, 'border-[#ccff00]');
db = db.replace(/bg-blue-900/g, 'bg-[#ccff00]/20');
db = db.replace(/text-blue-100/g, 'text-[#ccff00]');
db = db.replace(/emerald-500/g, 'lime-400');
db = db.replace(/emerald-400/g, 'lime-400');

// Neo-brutalist buttons in Dashboard
db = db.replace(/bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 hover:border-zinc-700/g, 'bg-[#ff00ff] text-white border-2 border-white rounded-none shadow-[4px_4px_0_0_#ffffff] hover:translate-y-0.5 hover:shadow-[2px_2px_0_0_#ffffff]');
db = db.replace(/bg-blue-500 text-white hover:bg-blue-600 rounded-lg transition-colors text-sm font-semibold shadow-lg shadow-blue-500\/20/g, 'bg-[#ccff00] text-black border-2 border-white rounded-none shadow-[4px_4px_0_0_#ffffff] hover:translate-y-0.5 hover:translate-x-0.5 hover:shadow-[2px_2px_0_0_#ffffff] transition-all text-sm font-display font-bold uppercase tracking-wider');
db = db.replace(/bg-rose-500\/10 hover:bg-rose-500\/20 border border-rose-500\/20 text-rose-500 rounded-lg transition-colors text-sm font-semibold/g, 'bg-[#111110] text-[#ff00ff] border-2 border-[#ff00ff] rounded-none shadow-[4px_4px_0_0_#ff00ff] hover:translate-y-0.5 hover:translate-x-0.5 hover:shadow-[2px_2px_0_0_#ff00ff] transition-all text-sm font-display font-bold uppercase tracking-wider');

// Sidebar active states
db = db.replace(/bg-zinc-900\/50 text-zinc-100 border-zinc-800/g, 'bg-[#ccff00] text-black border-2 border-white shadow-[4px_4px_0_0_#ffffff] font-bold rounded-none');
db = db.replace(/rounded-lg border shadow-sm transition-colors text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900\/30 border-transparent/g, 'rounded-none border-2 shadow-sm transition-colors text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900/30 border-transparent hover:border-zinc-600');
db = db.replace(/w-full flex items-center px-4 py-2\.5/g, 'w-full flex items-center px-4 py-3 font-display tracking-wide uppercase text-sm');

// Typography headers
db = db.replace(/text-lg font-medium text-zinc-100/g, 'text-xl font-display font-bold text-zinc-100 uppercase tracking-widest');
db = db.replace(/font-bold text-lg tracking-wider/g, 'font-display font-extrabold text-2xl tracking-widest');
db = db.replace(/ARMOR<span className="text-\[\#ccff00\]">IQ<\/span>/g, 'ARMOR<span className="text-[#ff00ff]">IQ</span>');

// Risk Colors Function
const oldRisk = `const getRiskColor = (risk: string) => {
    switch (risk) {
      case 'CRITICAL': return 'text-rose-500 bg-rose-500/10 border-rose-500/20';
      case 'HIGH': return 'text-orange-500 bg-orange-500/10 border-orange-500/20';
      case 'MEDIUM': return 'text-amber-500 bg-amber-500/10 border-amber-500/20';
      case 'LOW': return 'text-emerald-500 bg-emerald-500/10 border-emerald-500/20';
      default: return 'text-zinc-500 bg-zinc-500/10 border-zinc-500/20';
    }
  };`;
const newRisk = `const getRiskColor = (risk: string) => {
    switch (risk) {
      case 'CRITICAL': return 'text-white bg-[#ff00ff] border-black border-2 shadow-[2px_2px_0_0_#ffffff] px-2 font-display uppercase tracking-widest font-bold';
      case 'HIGH': return 'text-white bg-[#ff4500] border-black border-2 shadow-[2px_2px_0_0_#ffffff] px-2 font-display uppercase tracking-widest font-bold';
      case 'MEDIUM': return 'text-black bg-[#ffea00] border-black border-2 shadow-[2px_2px_0_0_#ffffff] px-2 font-display uppercase tracking-widest font-bold';
      case 'LOW': return 'text-black bg-[#ccff00] border-black border-2 shadow-[2px_2px_0_0_#ffffff] px-2 font-display uppercase tracking-widest font-bold';
      default: return 'text-white bg-zinc-600 border-black border-2 shadow-[2px_2px_0_0_#ffffff] px-2 font-display uppercase tracking-widest font-bold';
    }
  };`;
db = db.replace(oldRisk, newRisk);

fs.writeFileSync('src/components/Dashboard.tsx', db);
console.log('patched styles');
