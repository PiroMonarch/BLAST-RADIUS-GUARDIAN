import Spline from "@splinetool/react-spline";
import { useRef } from "react";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Shield, GitCommit, Activity, Server, Target, Database, Workflow, CheckCircle2, AlertTriangle, Key, Terminal } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

interface LandingPageProps {
  onDeploy: () => void;
}




export default function LandingPage({ onDeploy }: LandingPageProps) {
  const mainRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLDivElement>(null);
  const horizontalRef = useRef<HTMLDivElement>(null);
  const horizontalInnerRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    // Hero Stagger Animation
    gsap.from(".hero-element", {
      y: 40,
      opacity: 0,
      duration: 1,
      stagger: 0.15,
      ease: "power3.out",
      delay: 0.2,
    });

    // Horizontal Scroll Animation
    const sections = gsap.utils.toArray(".horizontal-panel");
    
    gsap.to(sections, {
      xPercent: -100 * (sections.length - 1),
      ease: "none",
      scrollTrigger: {
        trigger: horizontalRef.current,
        pin: true,
        scrub: 1,
        snap: 1 / (sections.length - 1),
        end: () => "+=" + horizontalInnerRef.current?.offsetWidth,
      }
    });

  }, { scope: mainRef });

  return (
    <div ref={mainRef} className="bg-[#111110] text-slate-200 font-sans overflow-x-hidden selection:bg-cyan-900 selection:text-cyan-100">
      
      {/* --- Navbar --- */}
      <nav className="fixed top-0 w-full z-50 border-b border-slate-800/60 bg-[#111110]/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-lime-400/10 border border-lime-400/50 flex items-center justify-center">
              <Shield className="w-5 h-5 text-lime-400" />
            </div>
            <span className="font-extrabold font-display text-2xl tracking-widest text-white">BRG<span className="text-lime-400">.</span></span>
          </div>
          <button 
            onClick={onDeploy}
            className="px-5 py-2.5 bg-lime-400 hover:bg-lime-400 text-slate-950 font-bold rounded-md transition-colors text-sm uppercase tracking-wider"
          >
            Deploy Sandbox
          </button>
        </div>
      </nav>

      {/* --- Hero Section --- */}
      <section ref={heroRef} className="relative w-full h-screen flex items-center pt-20">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-zinc-900/50 via-[#030712] to-[#030712] pointer-events-none"></div>
        
        <div className="max-w-7xl mx-auto w-full px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
          <div className="flex flex-col items-start space-y-8">
            <div className="hero-element inline-flex items-center px-3 py-1 rounded-full bg-lime-400/10 border border-lime-400/30 text-lime-400 text-xs font-mono uppercase tracking-widest">
              <span className="w-2 h-2 rounded-full bg-lime-400 mr-2 animate-pulse"></span>
              Autonomous AI Security
            </div>
            
            <h1 className="hero-element text-5xl md:text-7xl font-display font-extrabold text-white leading-[1.1] tracking-tight">
              Intent-Bound <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-lime-400 to-lime-400">
                Execution Control.
              </span>
            </h1>
            
            <p className="hero-element text-lg md:text-xl text-slate-400 max-w-xl leading-relaxed">
              Enforce strict execution boundaries for autonomous infrastructure AI agents. Prevent rogue agents from destroying cloud environments by cryptographically verifying actual infrastructure diffs against committed plans.
            </p>
            
            <div className="hero-element flex flex-wrap gap-4 pt-4">
              <button 
                onClick={onDeploy}
                className="px-8 py-4 bg-[#ccff00] text-black font-display font-extrabold rounded-none border-2 border-white shadow-[6px_6px_0_0_#ffffff] hover:translate-y-1 hover:translate-x-1 hover:shadow-[2px_2px_0_0_#ffffff] transition-all text-sm uppercase tracking-widest"
              >
                Launch Dashboard
              </button>
              <button onClick={() => window.open("https://github.com", "_blank")} className="px-8 py-4 bg-[#ff00ff] text-white font-display font-extrabold rounded-none border-2 border-white shadow-[6px_6px_0_0_#ffffff] hover:translate-y-1 hover:translate-x-1 hover:shadow-[2px_2px_0_0_#ffffff] transition-all text-sm uppercase tracking-widest flex items-center gap-2">
                <Terminal className="w-4 h-4" /> View Docs
              </button>
            </div>
          </div>
          
          <div className="hero-element h-[500px] lg:h-[700px] w-full relative pointer-events-none md:pointer-events-auto">
            {/* 3D Spline Scene - Abstract Tech/Security Node */}
            {/* 3D Spline Scene - Abstract Tech/Security Node */}
            <Spline scene="https://prod.spline.design/6Wq1Q7YGyM-iab9i/scene.splinecode" />
            
            {/* Fallback overlay gradient to blend edges */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#030712] via-transparent to-transparent pointer-events-none hidden lg:block"></div>
          </div>
        </div>
      </section>

      {/* --- How It Works (Horizontal Scroll) --- */}
      <section ref={horizontalRef} className="h-screen w-full bg-[#161615] overflow-hidden flex items-center relative border-t border-slate-800/50">
        <div className="absolute top-20 left-12 md:left-24 z-10">
          <h2 className="text-3xl font-display font-bold text-white tracking-tight">Core Pipeline</h2>
          <p className="text-lime-400 font-mono text-sm mt-2">gsap.ScrollTrigger // Pinned Orchestration</p>
        </div>

        <div ref={horizontalInnerRef} className="flex h-[60vh] w-[300vw]">
          {/* Step 1 */}
          <div className="horizontal-panel w-screen h-full flex items-center justify-center p-8 md:p-24">
            <div className="max-w-4xl w-full grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div className="order-2 md:order-1 bg-slate-900/40 border border-slate-800 rounded-2xl p-8 backdrop-blur-sm relative overflow-hidden group">
                <div className="absolute top-0 left-0 w-1 h-full bg-lime-400"></div>
                <div className="font-mono text-sm text-lime-300 mb-6 flex items-center">
                  <GitCommit className="w-4 h-4 mr-2" /> step_01_commit
                </div>
                <pre className="text-slate-300 font-mono text-xs md:text-sm overflow-x-auto">
                  <code className="text-lime-400">async function</code> <code className="text-blue-300">capture_plan</code>() {'{\n'}
                  {'  '}agent_role: <code className="text-amber-300">"sre-auto-scaler"</code>,{'\n'}
                  {'  '}target_scope: <code className="text-amber-300">"tags:env=dev"</code>,{'\n'}
                  {'  '}permitted_op: <code className="text-amber-300">"ec2:Terminate"</code>{'\n'}
                  {'}'}
                </pre>
              </div>
              <div className="order-1 md:order-2 space-y-6">
                <div className="w-16 h-16 rounded-2xl bg-cyan-950 border border-lime-400/50 flex items-center justify-center text-lime-400 font-bold text-2xl">01</div>
                <h3 className="text-4xl font-display font-bold text-white">Define & Commit</h3>
                <p className="text-slate-400 text-lg leading-relaxed">
                  The AI agent cryptographically commits its operational intent via <code className="text-lime-400 bg-lime-400/10 px-2 py-0.5 rounded">capture_plan()</code>. This creates an immutable boundary before any action touches infrastructure.
                </p>
              </div>
            </div>
          </div>

          {/* Step 2 */}
          <div className="horizontal-panel w-screen h-full flex items-center justify-center p-8 md:p-24">
            <div className="max-w-4xl w-full grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div className="order-2 md:order-1 bg-slate-900/40 border border-slate-800 rounded-2xl p-8 backdrop-blur-sm relative overflow-hidden">
                <div className="absolute top-0 left-0 w-1 h-full bg-emerald-500"></div>
                <div className="font-mono text-sm text-lime-300 mb-6 flex items-center">
                  <Activity className="w-4 h-4 mr-2" /> step_02_verify
                </div>
                <div className="space-y-4 font-mono text-xs md:text-sm">
                  <div className="flex justify-between items-center border-b border-slate-800 pb-2">
                    <span className="text-slate-400">Computed Diff</span>
                    <span className="text-slate-500">Validation</span>
                  </div>
                  <div className="flex justify-between items-center bg-lime-400/20/20 p-2 rounded">
                    <span className="text-lime-400">- ec2: i-0a1b2 (dev)</span>
                    <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                  </div>
                  <div className="flex justify-between items-center bg-rose-950/20 p-2 rounded border border-rose-900/50">
                    <span className="text-rose-400">- rds: prod-db-main</span>
                    <AlertTriangle className="w-4 h-4 text-rose-500 animate-pulse" />
                  </div>
                </div>
              </div>
              <div className="order-1 md:order-2 space-y-6">
                <div className="w-16 h-16 rounded-2xl bg-lime-400/20 border border-lime-400/40 flex items-center justify-center text-lime-400 font-bold text-2xl">02</div>
                <h3 className="text-4xl font-display font-bold text-white">Intercept & Verify</h3>
                <p className="text-slate-400 text-lg leading-relaxed">
                  Every <code className="text-lime-400 bg-[#ccff00]/10 px-2 py-0.5 rounded">invoke()</code> is intercepted. BRG computes the actual infrastructure diff and verifies it is a strict subset of the committed plan. Zero trust narration.
                </p>
              </div>
            </div>
          </div>

          {/* Step 3 */}
          <div className="horizontal-panel w-screen h-full flex items-center justify-center p-8 md:p-24">
            <div className="max-w-4xl w-full grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div className="order-2 md:order-1 bg-slate-900/40 border border-slate-800 rounded-2xl p-8 backdrop-blur-sm relative overflow-hidden">
                <div className="absolute top-0 left-0 w-1 h-full bg-rose-500"></div>
                <div className="font-mono text-sm text-rose-300 mb-6 flex items-center">
                  <Target className="w-4 h-4 mr-2" /> step_03_escalate
                </div>
                <div className="bg-black/50 rounded p-4 font-mono text-sm border border-slate-800">
                  <div className="text-rose-500 mb-2">⚠ BLAST RADIUS VIOLATION</div>
                  <div className="text-slate-300">Agent attempted to drop <span className="text-rose-400">prod-db-main</span>.</div>
                  <div className="text-slate-500 mt-2">Action quarantined. Awaiting human-in-the-loop approval via Temporal orchestrator.</div>
                  <button onClick={onDeploy} className="mt-4 w-full py-2 bg-[#ff00ff] text-white rounded-none border-2 border-white shadow-[4px_4px_0_0_#ffffff] hover:translate-y-0.5 hover:translate-x-0.5 hover:shadow-[2px_2px_0_0_#ffffff] text-xs tracking-wider uppercase font-bold transition-colors">
                    Review Escalation
                  </button>
                </div>
              </div>
              <div className="order-1 md:order-2 space-y-6">
                <div className="w-16 h-16 rounded-2xl bg-rose-950 border border-rose-800 flex items-center justify-center text-rose-400 font-bold text-2xl">03</div>
                <h3 className="text-4xl font-display font-bold text-white">Execute or Escalate</h3>
                <p className="text-slate-400 text-lg leading-relaxed">
                  Safe diffs execute immediately. Boundary violations are hard-blocked, logged to the immutable ledger, and escalated for one-click human approval.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- Architecture & Mock DB Section --- */}
      <section className="py-32 bg-[#020408] relative">
        <div className="max-w-7xl mx-auto px-6">
          
          <div className="text-center mb-20">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">System Architecture & Ledger</h2>
            <p className="text-slate-400 max-w-2xl mx-auto text-lg">
              Cryptographically isolated Control Planes mapped to Execution Planes (EP-ID), driven by Temporal/Kafka orchestration.
            </p>
          </div>

          {/* Architecture Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-24">
            <div className="bg-slate-900/30 border border-slate-800 rounded-2xl p-8 hover:border-lime-400/50 transition-colors">
              <Server className="w-8 h-8 text-lime-400 mb-6" />
              <h3 className="text-xl font-bold text-white mb-3">Control Plane</h3>
              <p className="text-slate-400 text-sm">Internet-facing API gateway and dashboard. Holds no infrastructure credentials. Routes validated intents to Kafka topics.</p>
            </div>
            <div className="bg-slate-900/30 border border-slate-800 rounded-2xl p-8 hover:border-emerald-500/50 transition-colors">
              <Key className="w-8 h-8 text-lime-400 mb-6" />
              <h3 className="text-xl font-bold text-white mb-3">Execution Plane (EP-ID)</h3>
              <p className="text-slate-400 text-sm">Isolated runner within the target tenant cluster. Polls Kafka, holds credentials, computes diffs, and executes approved terraform/kubectl.</p>
            </div>
            <div className="bg-slate-900/30 border border-slate-800 rounded-2xl p-8 hover:border-purple-500/50 transition-colors">
              <Workflow className="w-8 h-8 text-purple-400 mb-6" />
              <h3 className="text-xl font-bold text-white mb-3">Temporal Orchestration</h3>
              <p className="text-slate-400 text-sm">Durable asynchronous workflow engine managing long-running agent tasks, diff computation timeouts, and human approval states.</p>
            </div>
          </div>

          {/* Database Tables */}
          <div className="space-y-12">
            
            {/* Auth DB */}
            <div className="border border-slate-800 rounded-xl overflow-hidden bg-[#161615]">
              <div className="px-6 py-4 border-b border-slate-800 bg-slate-900/50 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Database className="w-5 h-5 text-lime-400" />
                  <h3 className="font-mono text-sm font-bold text-white">Auth DB: organizations_and_eps</h3>
                </div>
                <span className="text-xs text-slate-500 font-mono">PostgreSQL</span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm font-mono text-slate-300">
                  <thead className="text-xs text-slate-500 uppercase bg-slate-900/20 border-b border-slate-800">
                    <tr>
                      <th className="px-6 py-4">Org_ID</th>
                      <th className="px-6 py-4">Tenant_Name</th>
                      <th className="px-6 py-4">EP_ID (Execution Plane)</th>
                      <th className="px-6 py-4">Status</th>
                      <th className="px-6 py-4">Tier</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/50">
                    <tr className="hover:bg-slate-800/20">
                      <td className="px-6 py-4">org_992a</td>
                      <td className="px-6 py-4 text-white">Acme FinOps</td>
                      <td className="px-6 py-4 text-lime-400">ep_prod_k8s_us_east</td>
                      <td className="px-6 py-4"><span className="text-lime-400 bg-lime-400/10 px-2 py-1 rounded">Active</span></td>
                      <td className="px-6 py-4">Enterprise</td>
                    </tr>
                    <tr className="hover:bg-slate-800/20">
                      <td className="px-6 py-4">org_104b</td>
                      <td className="px-6 py-4 text-white">Globex SRE</td>
                      <td className="px-6 py-4 text-lime-400">ep_sandbox_k3d_local</td>
                      <td className="px-6 py-4"><span className="text-lime-400 bg-lime-400/10 px-2 py-1 rounded">Active</span></td>
                      <td className="px-6 py-4">Sandbox</td>
                    </tr>
                    <tr className="hover:bg-slate-800/20">
                      <td className="px-6 py-4">org_881c</td>
                      <td className="px-6 py-4 text-white">Initech DevOps</td>
                      <td className="px-6 py-4 text-slate-500">ep_staging_eks_01</td>
                      <td className="px-6 py-4"><span className="text-slate-400 bg-slate-400/10 px-2 py-1 rounded">Suspended</span></td>
                      <td className="px-6 py-4">Usage-Based</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* Execution Plans DB */}
            <div className="border border-slate-800 rounded-xl overflow-hidden bg-[#161615]">
              <div className="px-6 py-4 border-b border-slate-800 bg-slate-900/50 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Database className="w-5 h-5 text-amber-500" />
                  <h3 className="font-mono text-sm font-bold text-white">History DB: agent_execution_plans</h3>
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm font-mono text-slate-300">
                  <thead className="text-xs text-slate-500 uppercase bg-slate-900/20 border-b border-slate-800">
                    <tr>
                      <th className="px-6 py-4">Plan_ID</th>
                      <th className="px-6 py-4">Agent_Role</th>
                      <th className="px-6 py-4">Target_Scope</th>
                      <th className="px-6 py-4">Permitted_Op</th>
                      <th className="px-6 py-4">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/50">
                    <tr className="hover:bg-slate-800/20">
                      <td className="px-6 py-4">pln_x71</td>
                      <td className="px-6 py-4">sre-auto-scaler</td>
                      <td className="px-6 py-4 text-blue-400">tags:env=dev</td>
                      <td className="px-6 py-4 text-lime-400">ec2:Terminate</td>
                      <td className="px-6 py-4"><span className="text-lime-400">Executed</span></td>
                    </tr>
                    <tr className="hover:bg-slate-800/20">
                      <td className="px-6 py-4">pln_x72</td>
                      <td className="px-6 py-4">db-cleanup-bot</td>
                      <td className="px-6 py-4 text-blue-400">rds:staging-db</td>
                      <td className="px-6 py-4 text-rose-400">rds:DeleteDB</td>
                      <td className="px-6 py-4"><span className="text-rose-400 font-bold">Quarantined</span></td>
                    </tr>
                    <tr className="hover:bg-slate-800/20">
                      <td className="px-6 py-4">pln_x73</td>
                      <td className="px-6 py-4">iam-auditor</td>
                      <td className="px-6 py-4 text-blue-400">iam:roles</td>
                      <td className="px-6 py-4 text-amber-400">iam:Attach</td>
                      <td className="px-6 py-4"><span className="text-amber-400">Awaiting Diff</span></td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* Audit History DB */}
            <div className="border border-slate-800 rounded-xl overflow-hidden bg-[#161615]">
              <div className="px-6 py-4 border-b border-slate-800 bg-slate-900/50 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Database className="w-5 h-5 text-purple-500" />
                  <h3 className="font-mono text-sm font-bold text-white">History DB: audit_history</h3>
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm font-mono text-slate-300">
                  <thead className="text-xs text-slate-500 uppercase bg-slate-900/20 border-b border-slate-800">
                    <tr>
                      <th className="px-6 py-4">Audit_ID</th>
                      <th className="px-6 py-4">Plan_ID</th>
                      <th className="px-6 py-4">Computed_Destruction</th>
                      <th className="px-6 py-4">Approver</th>
                      <th className="px-6 py-4">Outcome</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/50">
                    <tr className="hover:bg-slate-800/20">
                      <td className="px-6 py-4 text-slate-500">aud_001</td>
                      <td className="px-6 py-4">pln_x71</td>
                      <td className="px-6 py-4">2 Dev Instances</td>
                      <td className="px-6 py-4 text-slate-400">System (Auto)</td>
                      <td className="px-6 py-4 text-lime-400">Success</td>
                    </tr>
                    <tr className="hover:bg-slate-800/20">
                      <td className="px-6 py-4 text-slate-500">aud_002</td>
                      <td className="px-6 py-4">pln_x72</td>
                      <td className="px-6 py-4 text-rose-400 font-bold">1 Prod Database</td>
                      <td className="px-6 py-4 text-blue-400">j.doe@acme.com</td>
                      <td className="px-6 py-4 text-rose-400">Rejected</td>
                    </tr>
                    <tr className="hover:bg-slate-800/20">
                      <td className="px-6 py-4 text-slate-500">aud_003</td>
                      <td className="px-6 py-4">pln_x19</td>
                      <td className="px-6 py-4">0 Resources</td>
                      <td className="px-6 py-4 text-slate-400">System (Auto)</td>
                      <td className="px-6 py-4 text-lime-400">Success</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* --- Footer --- */}
      <footer className="border-t border-slate-800/60 bg-[#111110] py-12">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-3">
            <Shield className="w-5 h-5 text-lime-400/50" />
            <span className="font-bold text-lg tracking-widest text-slate-500">BRG<span className="text-lime-400/50">.</span></span>
          </div>
          <div className="text-slate-500 text-sm font-mono">
            &copy; {new Date().getFullYear()} Blast Radius Guardian. Zero-Trust Infrastructure.
          </div>
        </div>
      </footer>
    </div>
  );
}
