import { motion } from "motion/react";
import { ArrowLeft, Database, Users, Calendar, CheckCircle2 } from "lucide-react";
import { useState, useEffect, useRef } from "react";

const sections = [
  { id: "brief", label: "The brief" },
  { id: "approach", label: "Our approach" },
  { id: "tech", label: "Tech stack" },
  { id: "outcomes", label: "Outcomes" },
  { id: "voice", label: "Client voice" },
];

export const CaseStudy = ({ onBack }: { onBack: () => void }) => {
  const [activeSection, setActiveSection] = useState("brief");
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.5, rootMargin: "-10% 0px -70% 0px" }
    );

    sections.forEach((section) => {
      const el = document.getElementById(section.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="bg-canvas min-h-screen">
      {/* Navigation / Header */}
      <header className="px-8 md:px-16 py-12">
        <button 
          onClick={onBack}
          className="flex items-center gap-2 mono text-[10px] text-sand hover:text-ink transition-colors mb-20 group"
        >
          <ArrowLeft className="w-3 h-3 transition-transform group-hover:-translate-x-1" />
          BACK TO HOME
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-start max-w-7xl mx-auto">
          <div className="md:col-span-7">
            <div className="flex flex-wrap gap-2 mb-8">
              {["FINTECH", "AUCKLAND", "CORE API", "MOBILE", "DESIGN SYSTEM"].map((tag, i) => (
                <span key={tag} className="flex items-center gap-2 px-3 py-1.5 border border-ink/10 rounded-full mono text-[9px]">
                  {tag}
                  {i === 0 && <span className="w-1 h-1 rounded-full bg-sand/40" />}
                </span>
              ))}
            </div>

            <h1 className="font-serif text-[clamp(48px,8vw,100px)] leading-[0.95] tracking-tighter text-ink mb-12">
              Kōwhai banking <br/> super-app.
            </h1>

            <p className="font-sans text-[clamp(18px,1.5vw,24px)] text-[#47464a] leading-relaxed max-w-[36ch]">
              Rebuilt a 12-year-old banking core into a real-time, event-driven platform. Launched across web and mobile with a shared design system and a ground-up security model.
            </p>
          </div>

          <div className="md:col-span-5 space-y-8">
            <div className="aspect-[4/3] rounded-[32px] overflow-hidden bg-ink relative p-8">
               {/* Mock Mobile UI */}
               <div className="absolute inset-0 flex items-center justify-center">
                 <div className="w-[180px] h-[360px] bg-white rounded-[24px] border-[6px] border-[#222] shadow-2xl relative overflow-hidden">
                    <div className="w-16 h-4 bg-ink rounded-b-xl mx-auto mb-4" />
                    <div className="px-4 space-y-4">
                      <div className="w-full h-20 bg-blue-600 rounded-xl p-3">
                         <div className="w-12 h-2 bg-white/30 rounded mb-2" />
                         <div className="w-20 h-3 bg-white rounded mb-4" />
                         <div className="flex justify-end">
                            <div className="w-4 h-4 rounded-full bg-white" />
                         </div>
                      </div>
                      {[1,2,3,4].map(i => (
                        <div key={i} className="flex items-center gap-3">
                           <div className="w-3 h-3 rounded-full bg-emerald-400" />
                           <div className="flex-1 space-y-1">
                              <div className="w-10 h-1.5 bg-ink/20 rounded" />
                              <div className="w-full h-1.5 bg-ink/10 rounded" />
                           </div>
                           <div className="w-8 h-2 bg-blue-100 rounded" />
                        </div>
                      ))}
                    </div>
                 </div>
               </div>
               <div className="absolute top-8 right-8 w-20 h-20 rounded-full bg-emerald-900/40 blur-xl" />
               <div className="absolute bottom-4 left-4 w-32 h-32 rounded-full bg-blue-900/20 blur-2xl" />
            </div>

            <div className="bg-[#E9E5DE] rounded-[32px] p-10 grid grid-cols-2 gap-y-10 border border-ink/5">
              <div>
                <span className="mono text-[8px] text-sand block mb-3 uppercase tracking-wider">Engagement</span>
                <span className="font-sans font-medium text-lg text-ink">12 months</span>
              </div>
              <div>
                <span className="mono text-[8px] text-sand block mb-3 uppercase tracking-wider">Team</span>
                <span className="font-sans font-medium text-lg text-ink">6 engineers · 1 designer</span>
              </div>
              <div>
                <span className="mono text-[8px] text-sand block mb-3 uppercase tracking-wider">Started</span>
                <span className="font-sans font-medium text-lg text-ink">Jan 2025</span>
              </div>
              <div>
                <span className="mono text-[8px] text-sand block mb-3 uppercase tracking-wider">Status</span>
                <span className="font-sans font-medium text-lg text-ink">Ongoing</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <div className="px-8 md:px-16 pb-32">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-12 relative">
          
          {/* Sticky Sidebar */}
          <aside className="md:col-span-3 hidden md:block">
            <div className="sticky top-32">
              <span className="mono text-[10px] text-sand block mb-10">ON THIS PAGE</span>
              <nav className="flex flex-col gap-6">
                {sections.map(s => (
                  <button
                    key={s.id}
                    onClick={() => scrollToSection(s.id)}
                    className={`flex items-center gap-4 text-left transition-all duration-300 ${activeSection === s.id ? 'text-ink' : 'text-sand hover:text-ink'}`}
                  >
                    <div className={`w-[2px] h-10 transition-colors duration-500 ${activeSection === s.id ? 'bg-accent' : 'bg-transparent'}`} />
                    <span className="font-sans text-[15px] font-medium">{s.label}</span>
                  </button>
                ))}
              </nav>
            </div>
          </aside>

          {/* Content Body */}
          <div className="md:col-span-9 space-y-48">
            
            {/* The Brief */}
            <section id="brief" className="space-y-12">
              <h2 className="font-serif text-[clamp(44px,5vw,72px)] leading-none tracking-tighter text-ink mt-[-10px]">The brief</h2>
              <div className="space-y-8">
                <p className="font-serif text-[clamp(24px,2.5vw,40px)] leading-[1.2] tracking-tight text-ink">
                  Kōwhai came to us with a twelve-year-old core, a modern front end bolted on top, and a team too small to keep both running. They needed a partner who could take on the deep work without disrupting live traffic.
                </p>
                <div className="max-w-[80ch] space-y-6 font-sans text-lg text-[#47464a] leading-relaxed">
                  <p>
                    We spent the first two weeks embedded with their engineering team, reading code and sitting in on standups. No slides, no proposals. Just listening. What we found: the monolith wasn't the problem. The deployment pipeline was. Six hours to roll out a single change had created a culture where nobody wanted to change anything.
                  </p>
                </div>
              </div>
            </section>

            {/* Our Approach */}
            <section id="approach" className="space-y-12">
              <h2 className="font-serif text-[clamp(44px,5vw,72px)] leading-none tracking-tighter text-ink">Our approach</h2>
              <div className="space-y-12">
                <p className="max-w-[80ch] font-sans text-lg text-[#47464a] leading-relaxed">
                  We ran the engagement in three tracks, intentionally overlapping so no one team became a bottleneck:
                </p>
                <ul className="space-y-8">
                  {[
                    { title: "Platform track", desc: "rebuild CI/CD and observability from scratch, in a week, so every future change ships safely." },
                    { title: "Product track", desc: "extract the highest-leverage domains into services, event-sourced, with contract tests against the legacy core." },
                    { title: "Design track", desc: "a token-driven design system shared across web, mobile and email. One source of truth." }
                  ].map((item, i) => (
                    <li key={i} className="flex gap-4 items-start">
                      <div className="w-1.5 h-1.5 rounded-full bg-ink mt-2.5 shrink-0" />
                      <p className="font-sans text-lg text-[#47464a] leading-relaxed">
                        <strong className="text-ink">{item.title}</strong> — {item.desc}
                      </p>
                    </li>
                  ))}
                </ul>

                {/* Diagram Mockup */}
                <div className="aspect-video rounded-[40px] bg-[#0E0E10] p-12 overflow-hidden relative">
                   <div className="absolute inset-0 opacity-20 pointer-events-none" 
                    style={{ backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)', backgroundSize: '60px 60px' }} 
                   />
                   <div className="relative h-full flex flex-col justify-center items-center gap-20">
                      <div className="flex gap-20">
                        <div className="w-32 h-16 rounded-lg border border-blue-500/50 flex items-center justify-center gap-3 bg-blue-500/10">
                          <div className="w-2 h-2 rounded-full bg-blue-500" />
                          <span className="mono text-[10px] text-white">Client</span>
                        </div>
                        <div className="w-32 h-16 rounded-lg border border-emerald-500/50 flex items-center justify-center gap-3 bg-emerald-500/10">
                          <div className="w-2 h-2 rounded-full bg-emerald-500" />
                          <span className="mono text-[10px] text-white">Edge</span>
                        </div>
                        <div className="w-32 h-16 rounded-lg border border-indigo-500/50 flex items-center justify-center gap-3 bg-indigo-500/10">
                          <div className="w-2 h-2 rounded-full bg-indigo-500" />
                          <span className="mono text-[10px] text-white">Gateway</span>
                        </div>
                      </div>
                      <div className="flex gap-20">
                         <div className="w-32 h-16 rounded-lg border border-amber-500/50 flex items-center justify-center gap-3 bg-amber-500/10">
                          <div className="w-2 h-2 rounded-full bg-amber-500" />
                          <span className="mono text-[10px] text-white">Services</span>
                        </div>
                        <div className="w-32 h-16 rounded-lg border border-rose-500/50 flex items-center justify-center gap-3 bg-rose-500/10">
                          <div className="w-2 h-2 rounded-full bg-rose-500" />
                          <span className="mono text-[10px] text-white">Queue</span>
                        </div>
                        <div className="w-32 h-16 rounded-lg border border-blue-500/50 flex items-center justify-center gap-3 bg-blue-500/10">
                          <div className="w-2 h-2 rounded-full bg-blue-500" />
                          <span className="mono text-[10px] text-white">Store</span>
                        </div>
                      </div>
                   </div>
                   <div className="absolute bottom-8 left-8 mono text-[8px] text-canvas/40 tracking-[0.2em]">
                     FIGURE 1 · TARGET ARCHITECTURE · YEAR 1
                   </div>
                </div>

                <div className="flex gap-12 items-start py-12">
                   <div className="w-1 h-32 bg-accent shrink-0" />
                   <p className="font-serif text-[40px] leading-tight tracking-tight text-ink">
                    Three parallel tracks, one shared weekly demo. By week six, the team was shipping twice a day without drama.
                   </p>
                </div>

                <div className="space-y-6">
                  <h3 className="font-serif text-3xl text-ink">Design system, shipped early</h3>
                  <p className="max-w-[80ch] font-sans text-lg text-[#47464a] leading-relaxed">
                    We shipped the design system in week three — a deliberate choice. It gave every downstream team a shared vocabulary and removed weeks of pixel-arguing later on. By month four, every new product surface used it by default.
                  </p>
                </div>
              </div>
            </section>

            {/* Tech Stack */}
            <section id="tech" className="space-y-12">
              <h2 className="font-serif text-[clamp(44px,5vw,72px)] leading-none tracking-tighter text-ink">Tech stack</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                  { title: "TypeScript", sub: "END-TO-END" },
                  { title: "Next.js · RN", sub: "WEB · MOBILE" },
                  { title: "AWS · CDK", sub: "CLOUD · IAC" }
                ].map((item, i) => (
                  <div key={i} className="p-10 rounded-[32px] bg-[#E9E5DE] border border-ink/5">
                    <h4 className="font-serif text-4xl mb-6 text-ink">{item.title}</h4>
                    <span className="mono text-[8px] text-sand">{item.sub}</span>
                  </div>
                ))}
              </div>
              <p className="max-w-[80ch] font-sans text-lg text-[#47464a] leading-relaxed">
                 We standardised on TypeScript across the stack, used Next.js for the web app and React Native for mobile, and infrastructure-as-code with AWS CDK. Everything is typed end-to-end via tRPC. Observability is via OpenTelemetry into Honeycomb.
              </p>
            </section>

            {/* Outcomes */}
            <section id="outcomes" className="space-y-12">
              <h2 className="font-serif text-[clamp(44px,5vw,72px)] leading-none tracking-tighter text-ink">Outcomes</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
                {[
                  { title: "2.4M", sub: "CUSTOMERS" },
                  { title: "99.99%", sub: "UPTIME" },
                  { title: "9mo", sub: "0→1" }
                ].map((item, i) => (
                  <div key={i} className="p-10 rounded-[32px] bg-[#E9E5DE] border border-ink/5">
                    <h4 className="font-serif text-[clamp(40px,4vw,56px)] mb-6 text-ink">{item.title}</h4>
                    <span className="mono text-[8px] text-sand uppercase tracking-wider">{item.sub}</span>
                  </div>
                ))}
              </div>

               {/* Dashboard Mockup */}
               <div className="aspect-[16/10] rounded-[40px] bg-white p-8 overflow-hidden relative shadow-sm border border-ink/5">
                  <div className="flex h-full gap-8">
                     <div className="w-48 space-y-6 pt-4 border-r border-ink/5">
                        <div className="w-16 h-4 bg-ink/60 rounded" />
                        <div className="w-full h-8 bg-blue-600/10 border-l-2 border-blue-600 px-3 flex items-center justify-between">
                            <div className="w-12 h-2 bg-blue-600" />
                            <div className="w-3 h-1 bg-blue-600/50" />
                        </div>
                        {[1,2,3,4].map(i => (
                           <div key={i} className="w-16 h-3 bg-ink/40 rounded ml-4" />
                        ))}
                     </div>
                     <div className="flex-1 space-y-8">
                        <div className="flex justify-between items-start">
                           <div className="space-y-2">
                             <div className="w-32 h-6 bg-ink rounded" />
                             <div className="w-48 h-3 bg-ink/20 rounded" />
                           </div>
                           <div className="w-20 h-10 bg-ink rounded-full" />
                        </div>
                        <div className="grid grid-cols-3 gap-4">
                           {[1,2,3].map(i => (
                             <div key={i} className="p-4 border border-ink/5 rounded-xl space-y-4">
                                <div className="w-12 h-2 bg-ink/30 rounded" />
                                <div className="w-16 h-6 bg-ink rounded" />
                                <div className="w-8 h-1 bg-emerald-500 rounded" />
                             </div>
                           ))}
                        </div>
                        <div className="flex-1 bg-blue-50/50 rounded-2xl relative p-6">
                           <svg viewBox="0 0 400 150" className="w-full h-32 overflow-visible">
                             <path d="M0 140 L50 120 L100 130 L150 90 L200 110 L250 50 L300 10 L350 40 L400 20" fill="none" stroke="blue" strokeWidth="2" />
                             <path d="M0 140 L50 120 L100 130 L150 90 L200 110 L250 50 L300 10 L350 40 L400 20 L400 150 L0 150 Z" fill="rgba(0,0,255,0.05)" />
                           </svg>
                           <div className="absolute top-6 right-6 space-y-4">
                             {[1,2,3,4,5].map(i => (
                               <div key={i} className="flex items-center gap-3">
                                 <div className={`w-2.5 h-2.5 rounded-full ${i === 1 ? 'bg-blue-500' : i === 2 ? 'bg-emerald-400' : i === 3 ? 'bg-amber-400' : i === 4 ? 'bg-rose-400' : 'bg-indigo-400'}`} />
                                 <div className="w-12 h-1.5 bg-ink rounded" />
                               </div>
                             ))}
                           </div>
                        </div>
                     </div>
                  </div>
                  <div className="absolute bottom-8 left-8">
                     <span className="px-4 py-2 bg-ink/70 text-canvas mono text-[8px] rounded-full backdrop-blur-sm tracking-[0.2em]">
                       FIGURE 2 · PRODUCTION DASHBOARD · 7-DAY VIEW
                     </span>
                  </div>
               </div>

              <p className="max-w-[80ch] font-sans text-lg text-[#47464a] leading-relaxed">
                 The platform went live on schedule with zero production incidents in the first 90 days. The legacy core is still running, but now behind an adapter layer — retired one domain at a time on their own cadence, not ours.
              </p>
            </section>

            {/* Client Voice */}
            <section id="voice" className="space-y-12">
              <h2 className="font-serif text-[clamp(44px,5vw,72px)] leading-none tracking-tighter text-ink">Client voice</h2>
              <div className="bg-ink rounded-[48px] p-16 md:p-24 text-canvas relative overflow-hidden group transition-all duration-700 hover:shadow-2xl">
                 <div className="relative z-10 space-y-16">
                    <blockquote className="font-serif text-[ clamp(32px,4vw,56px) ] leading-[1.1] tracking-tight max-w-[18ch]">
                      "They shipped faster than our in-house team and left behind a codebase my engineers actually wanted to work in. A year on, our velocity is still accelerating — not decaying."
                    </blockquote>
                    
                    <div className="flex items-center gap-6">
                       <div className="w-16 h-16 rounded-full bg-gradient-to-br from-orange-400 to-amber-600 flex items-center justify-center text-ink font-serif text-2xl shadow-lg transition-transform duration-500 group-hover:scale-110">
                         A
                       </div>
                       <div>
                         <div className="mono text-[11px] tracking-widest mb-1 text-canvas">AMELIA ROWE</div>
                         <div className="mono text-[9px] text-sand flex items-center gap-2">
                           VP ENGINEERING <span className="w-1 h-1 rounded-full bg-white/20" /> KŌWHAI
                         </div>
                       </div>
                    </div>
                 </div>
                 {/* Decorative element */}
                 <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] aspect-square bg-white/[0.02] rounded-full blur-3xl pointer-events-none" />
              </div>
            </section>

          </div>
        </div>
      </div>
    </div>
  );
};
