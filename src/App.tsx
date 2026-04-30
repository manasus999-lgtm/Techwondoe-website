/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { ArrowRight, Menu, ArrowUpRight, Globe, Smartphone, Server, Cloud, Cpu, Shield, Layout, Database, Heart, Code, Clock } from "lucide-react";
import { useState, useEffect } from "react";
import { CaseStudy } from "./components/CaseStudy";

// --- Components ---

const Typewriter = ({ words }: { words: string[] }) => {
  const [index, setIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [speed, setSpeed] = useState(150);

  useEffect(() => {
    const handleTyping = () => {
      const currentWord = words[index];
      if (isDeleting) {
        setDisplayText(currentWord.substring(0, displayText.length - 1));
        setSpeed(50);
      } else {
        setDisplayText(currentWord.substring(0, displayText.length + 1));
        setSpeed(150);
      }

      if (!isDeleting && displayText === currentWord) {
        setTimeout(() => setIsDeleting(true), 2000);
      } else if (isDeleting && displayText === "") {
        setIsDeleting(false);
        setIndex((prev) => (prev + 1) % words.length);
      }
    };

    const timer = setTimeout(handleTyping, speed);
    return () => clearTimeout(timer);
  }, [displayText, isDeleting, index, words, speed]);

  return (
    <span className="relative">
      <span className="gradient-text italic font-serif pr-1">{displayText}</span>
      <motion.span
        animate={{ opacity: [0, 1, 0] }}
        transition={{ repeat: Infinity, duration: 0.8 }}
        className="inline-block w-[2px] h-[0.8em] bg-accent ml-1 align-middle"
      />
    </span>
  );
};

const Navbar = ({ theme = 'light' }: { theme?: 'light' | 'dark' }) => {
  const [scrolled, setScrolled] = useState(false);
  const isDark = theme === 'dark';

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 left-0 w-full z-50 px-8 md:px-16 py-2.5 flex justify-between items-center transition-all duration-500 ${scrolled ? (isDark ? 'bg-ink/30 backdrop-blur-3xl border-b border-white/10' : 'bg-white/10 backdrop-blur-3xl border-b border-white/5') : 'bg-transparent'}`}>
      <div className={`text-2xl font-bold tracking-tighter transition-colors duration-500 ${isDark ? 'text-canvas' : 'text-ink'}`}>
        techwondoe<span className="text-accent">.</span>
      </div>
      
        <nav className="hidden md:flex items-center space-x-1">
          {["Work", "Approach", "Capabilities", "Insights", "Contact"].map((item) => (
            <a 
              key={item} 
              href={`#${item.toLowerCase()}`} 
              className={`nav-link relative group flex items-center gap-2 overflow-hidden px-4 transition-all duration-300 ${
                isDark 
                  ? 'text-canvas/70 hover:text-ink hover:bg-canvas' 
                  : 'text-ink hover:text-canvas hover:bg-ink'
              }`}
            >
              <motion.span 
                className="w-1.5 h-1.5 rounded-full gradient-bg opacity-0 scale-0 transition-all duration-300 group-hover:opacity-100 group-hover:scale-100"
              />
              {item}
            </a>
          ))}
        </nav>

      <div className="flex items-center gap-4">
        <button className={`hidden md:flex items-center space-x-3 pl-6 pr-2 py-2 rounded-full transition-all duration-300 group ${isDark ? 'bg-canvas text-ink hover:bg-white' : 'bg-ink hover:bg-black text-canvas'}`}>
          <span className="text-sm font-medium">Start a project</span>
          <div className="w-8 h-8 rounded-full gradient-bg flex items-center justify-center text-ink">
            <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:-rotate-45" />
          </div>
        </button>
        <button className={`md:hidden transition-colors duration-500 ${isDark ? 'text-canvas' : 'text-ink'}`}>
          <Menu className="w-6 h-6" />
        </button>
      </div>
    </header>
  );
};

const Hero = () => {
  const words = ["precision", "clarity", "systems", "reliability"];

  return (
    <section className="relative px-8 md:px-16 pt-40 pb-20 flex flex-col justify-center min-h-[70vh] overflow-hidden">
      <div className="blur-circle w-[400px] h-[400px] bg-accent/20 -top-40 -right-20" />
      <div className="blur-circle w-[500px] h-[500px] bg-accent-alt/20 -bottom-40 right-[10%]" />
      
      <motion.div 
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 max-w-7xl"
      >
        <h1 className="font-serif text-[clamp(48px,10vw,160px)] leading-[1.05] tracking-tighter text-ink">
          Engineered with <br className="hidden md:block"/>
          <Typewriter words={words} /><br className="hidden md:block"/>
          built for scale.
        </h1>
      </motion.div>
    </section>
  );
};

const Intro = () => {
  return (
    <section className="px-8 md:px-16 py-24 border-t border-ink/10">
        <div 
          className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start max-w-7xl mx-auto"
        >
          <p 
            className="font-serif text-[clamp(20px,2vw,28px)] italic leading-tight text-ink max-w-[30ch]"
          >
            We are a digital product studio that believes deeply in the craft of software. We partner with ambitious organizations to design, build, and scale exceptional digital experiences.
          </p>
            <div 
              className="flex md:justify-end"
            >
            <div className="grid gap-2">
              <span className="mono">Currently Partnering With</span>
              <span className="font-serif text-2xl tracking-tight text-ink">12 teams across 4 continents</span>
            </div>
          </div>
        </div>
    </section>
  );
};

const Marquee = () => {
  const items = ["Kōwhai Bank", "Pōhutukawa Health", "Tui Logistics", "Moa Studios", "Kākā Insurance", "Ruru AI"];
  return (
    <section className="py-12 border-t border-b border-ink/10 overflow-hidden bg-canvas relative">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-center gap-4 mb-10 px-4">
        <span className="mono text-[10px]">TRUSTED BY 40+ TEAMS</span>
        <div className="hidden md:flex items-center gap-4">
          <div className="w-1 h-1 rounded-full bg-sand/40" />
          <span className="mono text-[10px]">FINTECH</span>
          <div className="w-1 h-1 rounded-full bg-sand/40" />
          <span className="mono text-[10px]">HEALTH</span>
          <div className="w-1 h-1 rounded-full bg-sand/40" />
          <span className="mono text-[10px]">CLIMATE</span>
        </div>
      </div>
      <div className="marquee-container">
        <div className="marquee-content animate-marquee">
          {[...items, ...items, ...items].map((item, i) => (
            <div key={i} className="flex items-center gap-10">
              <span className="font-serif">{item}</span>
              <div className="w-3 h-3 rounded-full gradient-bg" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Stats = () => {
  const stats = [
    { val: "120+", label: "Projects Shipped" },
    { val: "97%", label: "Client Retention" },
    { val: "4.9", label: "Clutch Rating" },
    { val: "9yr", label: "Average Tenure", superscript: "yr" },
  ];

  return (
    <section className="px-8 md:px-16 py-24">
      <div 
        className="max-w-7xl mx-auto mb-16"
      >
        <h2 className="mono">(01) BY THE NUMBERS</h2>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 border-t border-b border-ink/10 max-w-7xl mx-auto">
        {stats.map((stat, i) => (
          <div 
            key={i} 
            className={`p-12 flex flex-col justify-center items-center text-center ${i !== stats.length - 1 ? 'border-r border-ink/10' : ''} ${i < 2 ? 'border-b md:border-b-0 md:border-r border-ink/10' : ''}`}
          >
             <span className="font-serif text-[clamp(56px,7vw,112px)] leading-none tracking-tighter mb-4 text-ink">
               {stat.superscript ? (
                 <>9<span className="text-[0.4em] align-top italic font-normal text-sand">yr</span></>
               ) : stat.val}
             </span>
             <span className="mono text-[10px]">{stat.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
};

const Approach = () => {
  const principles = [
    {
      num: "01",
      label: "CARE",
      icon: <Heart className="w-5 h-5" />,
      title: "Kindness",
      accent: "driven",
      desc: "The best products are built by teams who care — about each other, about the craft, and about the people they're building for. Kindness is our default operating system.",
      metrics: [
        { label: "PSYCHOLOGICAL SAFETY", val: "ALWAYS" },
        { label: "CODE REVIEW SLA", val: "< 4H" }
      ]
    },
    {
      num: "02",
      label: "BUILD",
      icon: <Code className="w-5 h-5" />,
      title: "Engineering",
      accent: "excellence",
      desc: "Type-safe codebases. Observable systems. Tests that matter. We treat engineering like a craft — durable, reviewed, and honest. No heroics, no hidden debt.",
      metrics: [
        { label: "TYPED END-TO-END", val: "100%" },
        { label: "TEST COVERAGE FLOOR", val: "85%" }
      ]
    },
    {
      num: "03",
      label: "SHIP",
      icon: <Clock className="w-5 h-5" />,
      title: "Delivery",
      accent: "excellence",
      desc: "Weekly demos. Shipped increments. Predictable velocity. We make delivery a feature — so your team and your stakeholders always know where a thing stands.",
      metrics: [
        { label: "WEEKLY SHIPPABLE", val: "DEMO FRI" },
        { label: "POST-INCIDENT REVIEWS", val: "BLAMELESS" }
      ]
    }
  ];

  return (
    <section id="approach" className="px-8 md:px-16 py-32 bg-ink text-canvas border-t border-white/10">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <span className="mono text-sand mb-8 block">(02) APPROACH</span>
          <h2 className="font-serif text-[clamp(64px,9vw,110px)] leading-[1.1] tracking-tighter text-canvas">
            Three principles we don't<br/>
            <span className="italic text-sand/80">compromise on.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-white/5 border border-white/5 rounded-[32px] md:rounded-[40px] overflow-hidden">
          {principles.map((p, i) => (
            <div 
              key={i}
              className="group relative bg-ink p-10 md:p-14 transition-all duration-500 hover:bg-white/[0.02] flex flex-col min-h-[620px]"
            >
              <div className="flex justify-between items-center mono mb-16 text-[10px]">
                <span>{p.num} / PRINCIPLE</span>
                <span className="text-sand group-hover:text-accent transition-colors">— {p.label}</span>
              </div>
              
              <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center mb-16 gradient-bg-subtle-hover text-white/40">
                <div className="transition-transform duration-500 group-hover:scale-110 gradient-icon-hover">
                  {p.icon}
                </div>
              </div>

              <h3 className="font-sans text-[44px] md:text-[56px] font-medium leading-[1.1] tracking-tighter mb-8 text-canvas">
                {p.title} <br/><span className="font-serif italic text-sand group-hover:text-canvas transition-colors duration-500">{p.accent}</span>
              </h3>
              
              <p className="font-sans text-[15px] md:text-[16px] leading-relaxed text-sand group-hover:text-canvas/80 transition-colors duration-500 mb-16 max-w-[32ch]">
                {p.desc}
              </p>

              <div className="mt-auto pt-8 border-t border-dashed border-white/10 space-y-6">
                {p.metrics.map((m, j) => (
                  <div key={j} className="flex justify-between items-center mono text-[10px]">
                    <span className="text-sand">{m.label}</span>
                    <span className="text-canvas gradient-icon-hover">{m.val}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Work = ({ onNavigate }: { onNavigate: () => void }) => {
  return (
    <section id="work" className="px-8 md:px-16 py-32 bg-canvas">
      <div className="max-w-7xl mx-auto mb-24 flex flex-col md:flex-row md:items-end justify-between items-start gap-8">
        <div>
          <span className="mono mb-8 block text-sand">(03) SELECTED WORK</span>
          <h2 className="font-serif text-[clamp(64px,9vw,110px)] leading-[1.1] tracking-tighter text-ink">
            Recent partnerships,<br/>
            <span className="italic text-sand">in motion.</span>
          </h2>
        </div>
        <button className="flex items-center gap-2 px-8 py-4 bg-ink text-canvas rounded-full text-sm font-medium hover:bg-black transition-all group">
          View all work
          <ArrowRight className="w-4 h-4 transition-transform group-hover:-rotate-45" />
        </button>
      </div>

      <div className="max-w-7xl mx-auto space-y-32">
        {/* Project 001 */}
        <div className="border-t border-ink/10 w-full mb-16"></div>
        <article 
          className="grid grid-cols-1 md:grid-cols-12 items-stretch project-article-group group"
        >
          <div className="md:col-span-5 md:col-start-1 flex flex-col justify-center p-12 md:p-16 order-2 md:order-1">
            <div className="space-y-8">
              <div className="space-y-4">
                <span className="mono block text-sand">001 / FINTECH · AUCKLAND</span>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full border border-ink/10 flex items-center justify-center">
                    <Database className="w-5 h-5 text-ink" />
                  </div>
                  <h3 className="case-title">Kōwhai</h3>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  <span className="mono text-ink">ACTIVE</span>
                </div>
              </div>
              <div className="space-y-6">
                <p className="font-sans text-base text-[#47464a] leading-relaxed">
                  Rebuilt a 12-year-old banking core into a real-time, event-driven platform. Launched across web and mobile with a shared design system and a ground-up security model.
                </p>
                <div className="case-tags flex flex-wrap gap-2 mb-6">
                  {["CORE API", "MOBILE", "DESIGN SYSTEM", "SOC 2"].map(tag => (
                    <span key={tag} className="px-3 py-1.5 border border-ink/10 rounded-full mono text-[9px]">{tag}</span>
                  ))}
                </div>
                <div 
                  onClick={onNavigate}
                  className="border-b border-ink/20 pb-1 w-fit mono text-[10px] group-hover:gradient-text transition-all duration-300 cursor-pointer font-bold"
                >
                  VIEW CASE STUDY
                </div>
              </div>
            </div>
          </div>
          <div className="md:col-span-7 md:col-start-6 order-1 md:order-2">
             <div className="h-full min-h-[400px] overflow-hidden relative">
              <video autoPlay loop muted playsInline className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.02]">
                <source src="https://cdn.sanity.io/files/r115idoc/production/30ab902babfe7397956632ad0b5deaa2552449c2.mp4" type="video/mp4" />
              </video>
            </div>
          </div>
        </article>

        {/* Project 002 */}
        <div className="border-t border-ink/10 w-full mb-16"></div>
        <article 
          className="flex flex-col project-article-group group"
        >
          <div className="w-full aspect-[21/9] overflow-hidden relative">
            <video autoPlay loop muted playsInline className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.02]">
              <source src="https://cdn.sanity.io/files/r115idoc/production/7028764a1d1c4a517737b4386cccab5938780411.mp4" type="video/mp4" />
            </video>
          </div>
          <div className="p-12 md:p-16 flex flex-col md:flex-row justify-between items-start md:items-end gap-12 group-hover:text-ink">
            <div className="space-y-4">
              <span className="mono text-[#6E6A64]">002 / HEALTH · SYDNEY</span>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full border border-ink/10 flex items-center justify-center">
                  <Shield className="w-5 h-5 text-ink" />
                </div>
                <h3 className="case-title">Pōhutukawa</h3>
              </div>
              <div className="flex items-center mt-2">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 mr-2"></div>
                <span className="mono text-ink">ACTIVE</span>
              </div>
            </div>
            <div className="max-w-md md:text-right space-y-6">
               <p className="font-sans text-base text-[#47464a] leading-relaxed">
                Designed and shipped a RAG-based clinical triage product with audited reasoning, human-in-the-loop review and evaluation pipelines running 24/7.
              </p>
              <div className="case-tags flex flex-wrap gap-2 md:justify-end">
                {["AI / RAG", "HEALTH TECH", "HIPAA", "EVALS"].map(tag => (
                  <span key={tag} className="px-3 py-1.5 border border-ink/10 rounded-full mono text-[9px]">{tag}</span>
                ))}
              </div>
               <div 
                onClick={onNavigate}
                className="border-b border-ink/20 pb-1 w-fit mono text-[10px] group-hover:gradient-text transition-all duration-300 cursor-pointer font-bold md:ml-auto"
               >
                VIEW CASE STUDY
               </div>
            </div>
          </div>
        </article>

        {/* Project 003 */}
        <div className="border-t border-ink/10 w-full mb-16"></div>
        <article 
          className="grid grid-cols-1 md:grid-cols-12 items-stretch project-article-group group"
        >
          <div className="md:col-span-7 order-1">
            <div className="h-full min-h-[400px] overflow-hidden relative">
               <video autoPlay loop muted playsInline className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.02]">
                <source src="https://cdn.sanity.io/files/r115idoc/production/bc33bf0d5a34af84fcc49ed6f25ac5f568436b10.mp4" type="video/mp4" />
              </video>
            </div>
          </div>
          <div className="md:col-span-5 p-12 md:p-16 flex flex-col justify-center order-2">
            <div className="space-y-8">
              <div className="space-y-4">
                <span className="mono block text-sand">003 / LOGISTICS · SINGAPORE</span>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full border border-ink/10 flex items-center justify-center">
                    <Cloud className="w-5 h-5 text-ink" />
                  </div>
                  <h3 className="case-title">Tui</h3>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  <span className="mono text-ink">ACTIVE</span>
                </div>
              </div>
              <p className="font-sans text-base text-[#47464a] leading-relaxed">
                Replaced three legacy systems with one event-sourced orchestration layer. Shipped weekly for 9 months with zero production incidents post-cutover.
              </p>
              <div className="case-tags flex flex-wrap gap-2">
                {["EVENT SOURCING", "GCP", "NEXT.JS", "TYPESCRIPT"].map(tag => (
                  <span key={tag} className="px-3 py-1.5 border border-ink/10 rounded-full mono text-[9px]">{tag}</span>
                ))}
              </div>
               <div 
                onClick={onNavigate}
                className="border-b border-ink/20 pb-1 w-fit mono text-[10px] group-hover:gradient-text transition-all duration-300 cursor-pointer font-bold"
               >
                VIEW CASE STUDY
               </div>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
};

const Capabilities = () => {
  const items = [
    { num: "01", icon: <Globe className="w-6 h-6" />, title: "Web Platforms", desc: "Next.js, Remix, TypeScript, edge-rendered. Performance-first product surfaces." },
    { num: "02", icon: <Smartphone className="w-6 h-6" />, title: "Mobile Apps", desc: "React Native and native iOS/Android development. Fluid interactions." },
    { num: "03", icon: <Server className="w-6 h-6" />, title: "API Design", desc: "GraphQL, REST, gRPC. Resilient, strongly-typed contracts for scale." },
    { num: "04", icon: <Cloud className="w-6 h-6" />, title: "Cloud Infra", desc: "AWS, GCP, Terraform. Infrastructure as code, automated and secure." },
    { num: "05", icon: <Cpu className="w-6 h-6" />, title: "AI & Agents", desc: "LLMs, RAG, custom agents. Productionizing AI with eval pipelines." },
    { num: "06", icon: <Shield className="w-6 h-6" />, title: "Security", desc: "SOC 2, HIPAA, zero-trust architectures built in from day one." },
    { num: "07", icon: <Layout className="w-6 h-6" />, title: "Design Systems", desc: "Tailwind, Storybook, Radix. Consistent, accessible component libraries." },
    { num: "08", icon: <Database className="w-6 h-6" />, title: "Data Eng", desc: "Pipelines, warehouses, dbt. Making sense of scale." },
  ];

  return (
    <section id="capabilities" className="px-8 md:px-16 py-32 border-t border-ink/10 bg-canvas">
      <div className="max-w-7xl mx-auto">
        <div className="mb-24 flex flex-col md:flex-row justify-between md:items-end gap-12">
          <div>
            <span className="mono mb-8 block text-sand">(04) CAPABILITIES</span>
            <h2 className="font-serif text-[clamp(64px,9vw,110px)] leading-[1.1] tracking-[-0.04em] text-ink">
              The full stack,<br/><span className="italic text-sand">one partner.</span>
            </h2>
          </div>
        </div>

        <div className="capability-grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 rounded-3xl overflow-hidden">
          {items.map((item, i) => (
        <div 
          key={i}
          className="capability-card p-10 min-h-[360px] group"
        >
              <div className="capability-content space-y-8">
                <span className="mono text-[#8C8881]">{item.num}</span>
                <div className="w-16 h-16 rounded-2xl flex items-center justify-center transition-all duration-500 bg-transparent gradient-bg-subtle-hover text-sand">
                  <div className="gradient-icon-hover">
                    {item.icon}
                  </div>
                </div>
                <h3 className="font-serif text-[28px] leading-tight text-ink transition-colors">{item.title}</h3>
                <p className="font-sans text-[15px] text-[#6E6A64] leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Blog = ({ onNavigate }: { onNavigate: () => void }) => {
  const posts = [
    {
      tag: "ENGINEERING",
      date: "APR 2026",
      readTime: "8 MIN READ",
      title: "Kindness is a performance multiplier.",
      desc: "We ran the numbers across four years of sprint data. The teams that scored highest on kindness also shipped 34% more features. Here's what we found.",
    },
    {
      tag: "AI",
      date: "MAR 2026",
      readTime: "12 MIN READ",
      title: "The evaluation-first LLM stack.",
      desc: "Before you ship a model, ship the eval harness. A pragmatic playbook for moving LLM features from demo to production without losing your mind.",
    },
    {
      tag: "DELIVERY",
      date: "FEB 2026",
      readTime: "6 MIN READ",
      title: "Why we demo every Friday, without fail.",
      desc: "A single 30-minute ritual that compounded into 97% on-time delivery across 12 projects.",
    }
  ];

  return (
    <section className="px-8 md:px-16 py-32 bg-canvas overflow-hidden">
      <div className="max-w-7xl mx-auto mb-24 flex flex-col md:flex-row justify-between items-start md:items-end gap-12 relative">
        <div 
          className="space-y-8"
        >
          <span className="mono text-sand">(06) FIELD NOTES</span>
          <h2 className="font-serif text-[clamp(64px,9vw,110px)] leading-[1.1] tracking-tighter text-ink">
            Writing from the <br/>
            <span className="italic text-sand">workshop floor.</span>
          </h2>
        </div>
        <button className="flex items-center gap-2 px-8 py-4 bg-ink text-canvas rounded-full text-sm font-medium hover:bg-black transition-all group">
          All writing
          <ArrowRight className="w-4 h-4 transition-transform group-hover:-rotate-45" />
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto">
        {posts.map((post, i) => (
          <article 
            key={i}
            onClick={onNavigate}
            className="group cursor-pointer bg-white rounded-[32px] p-8 border border-ink/5 shadow-sm hover:shadow-lg hover:border-accent/10 transition-all duration-500 hover:-translate-y-1 h-full flex flex-col"
          >
            <div className="aspect-[1.4] rounded-2xl overflow-hidden mb-8 bg-sand/10 relative">
               {/* SVG Placeholders matched to screenshot style */}
               {i === 0 && (
                 <div className="absolute inset-0 flex items-center justify-center p-12">
                   <div className="w-full h-full bg-[#E5EBE4] rounded-xl flex items-center justify-center gap-4">
                      {[1,2,3,4].map(n => (
                        <div key={n} className="flex flex-col items-center gap-2">
                           <div className="w-4 h-4 rounded-full bg-ink" />
                           <div className={`w-8 h-12 rounded-t-lg transition-transform duration-500 group-hover:scale-y-110 origin-bottom ${n === 1 ? 'bg-[#3E5C76]' : n === 2 ? 'bg-[#00A896]' : n === 3 ? 'bg-[#3E5C76]' : 'bg-[#D2A24A]'}`} />
                        </div>
                      ))}
                   </div>
                 </div>
               )}
               {i === 1 && (
                 <div className="absolute inset-0 bg-[#0F0F0F] rounded-xl m-4 p-8 font-mono text-[9px] text-canvas/40 overflow-hidden">
                   <div className="flex gap-1.5 mb-4">
                     <div className="w-1.5 h-1.5 rounded-full bg-red-500/50" />
                     <div className="w-1.5 h-1.5 rounded-full bg-yellow-500/50" />
                     <div className="w-1.5 h-1.5 rounded-full bg-green-500/50" />
                   </div>
                   <div className="space-y-1 transition-transform duration-500 group-hover:-translate-y-4">
                     <div className="text-[#FF5555]">import</div>
                     <div className="pl-4">{"{ router }"}</div>
                     <div className="text-[#FF5555]">from</div>
                     <div className="pl-4">'.'</div>
                     <div className="h-4" />
                     <div className="text-[#55FF55]">const</div>
                     <div className="pl-4">orders = router.route(</div>
                     <div className="pl-8 text-yellow-500">'/orders/:id'</div>
                     <div className="pl-4">)</div>
                   </div>
                 </div>
               )}
               {i === 2 && (
                 <div className="absolute inset-0 flex items-center justify-center bg-[#F0F2F5]">
                    <div className="relative w-40 h-28 bg-white rounded-lg shadow-inner flex items-center justify-center overflow-hidden transition-transform duration-500 group-hover:scale-105">
                       <div className="absolute top-4 left-4 w-8 h-10 bg-[#FFAC1C] rotate-[-5deg]" />
                       <div className="absolute top-2 left-14 w-8 h-12 bg-[#31C48D] rotate-[5deg]" />
                       <div className="absolute top-6 left-24 w-8 h-10 bg-[#FF5A3D] rotate-[-8deg]" />
                       <div className="absolute top-10 left-10 w-8 h-10 bg-[#D3E4FD] rotate-[10deg]" />
                       <div className="absolute top-12 left-20 w-8 h-6 bg-[#FAC628] rotate-[-2deg]" />
                       <div className="absolute top-14 left-28 w-8 h-10 bg-[#76A9FA] rotate-[15deg]" />
                       <div className="w-12 h-12 rounded-full bg-black/90 z-10 group-hover:scale-125 transition-transform duration-500" />
                    </div>
                 </div>
               )}
            </div>

            <div className="flex items-center gap-4 mb-6">
              <span className="mono text-[8px] bg-ink text-canvas px-2.5 py-1 rounded-full">{post.tag}</span>
              <span className="mono text-[8px] text-sand">{post.date} · {post.readTime}</span>
            </div>

            <h3 className="font-serif text-2xl md:text-3xl leading-tight text-ink mb-6 group-hover:text-accent transition-colors duration-300">
              {post.title}
            </h3>

            <p className="font-sans text-[15px] text-[#6E6A64] leading-relaxed mb-10 flex-grow">
              {post.desc}
            </p>

            <div className="mt-auto border-t border-ink/5 pt-6 flex items-center gap-2 mono text-[9px] group-hover:gradient-text transition-all font-bold duration-300">
              READ ESSAY →
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

const Testimonials = () => {
  const testimonials = [
    { 
      letter: "A", 
      name: "Amelia Rowe", 
      role: "VP ENGINEERING · KŌWHAI BANK", 
      text: <>"They shipped <span className="gradient-text">faster than our in-house team</span> and left behind a codebase my <span className="italic text-sand">engineers actually wanted to work in.</span>"</>
    },
    { 
      letter: "T", 
      name: "Tane Harwood", 
      role: "CTO · PŌHUTUKAWA HEALTH", 
      text: <>"What surprised me wasn't the engineering — <span className="italic text-sand">it was the care.</span> Every handoff, every review. These are partners."</>
    },
    { 
      letter: "P", 
      name: "Priya Nair", 
      role: "CEO · TUI LOGISTICS", 
      text: <>"We moved from quarterly heroics to <span className="gradient-text">weekly boring releases</span>. Our investors noticed before our customers did."</>
    },
    { 
      letter: "M", 
      name: "Marcus Lee", 
      role: "FOUNDER · MOA", 
      text: <>"Techwondoe felt less like a vendor and more like <span className="italic text-sand">a senior team that had been with us for years.</span>"</>
    }
  ];

  return (
    <section className="px-8 md:px-16 py-32 bg-ink text-canvas border-t border-white/10">
      <div className="max-w-7xl mx-auto text-left space-y-24">
        <div 
          className="space-y-8"
        >
          <span className="mono text-sand">(05) VOICES</span>
          <h2 className="font-serif text-[clamp(64px,9vw,110px)] leading-[1.1] tracking-tighter text-canvas">
            What partners<br/>
            <span className="italic text-sand">actually say.</span>
          </h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-white/10 border border-white/10 rounded-[40px] overflow-hidden">
          {testimonials.map((t, i) => (
            <div 
              key={i} 
              className="bg-ink p-12 md:p-16 text-left flex flex-col justify-between min-h-[400px]"
            >
              <p className="font-serif text-3xl md:text-4xl tracking-tight leading-tight text-canvas">
                {t.text}
              </p>
              <div className="flex items-center gap-4 pt-12">
                <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center font-serif text-xl border border-white/10 text-canvas">
                  {t.letter}
                </div>
                <div>
                  <div className="font-medium text-sm text-canvas">{t.name}</div>
                  <div className="mono text-[10px] text-sand">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const CTA = () => {
  return (
    <section className="px-8 md:px-16 py-32 md:py-48 bg-canvas border-t border-ink/10 flex flex-col items-center justify-center text-center">
      <div 
        className="max-w-5xl flex flex-col items-center justify-center"
      >
        <h2 className="font-serif text-[clamp(64px,12vw,160px)] leading-[1.1] tracking-tighter mb-16 text-ink">
          Let's build <br/>
          something <br/>
          <span className="gradient-text italic">worth shipping.</span>
        </h2>
        <button className="flex items-center gap-4 pl-8 pr-2 py-2 bg-ink rounded-full group hover:bg-black transition-all shadow-xl">
          <span className="text-canvas font-medium text-base">hello@techwondoe.com</span>
          <div className="w-10 h-10 rounded-full gradient-bg flex items-center justify-center text-ink transform transition-transform group-hover:rotate-[-45deg]">
            <ArrowRight className="w-5 h-5" />
          </div>
        </button>
      </div>
    </section>
  );
};

const Footer = () => {
  const sections = [
    { title: "SERVICES", links: ["Web Platforms", "Mobile Apps", "AI Agents", "Design Systems"] },
    { title: "COMPANY", links: ["Work", "Approach", "Insights", "Careers"] },
    { title: "CONNECT", links: ["LinkedIn", "Twitter", "GitHub"] },
    { title: "CONTACT", links: ["hello@techwondoe.com"] }
  ];

  return (
    <footer className="px-8 md:px-16 py-24 bg-ink text-canvas border-t border-white/5">
      <div className="max-w-7xl mx-auto space-y-24">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 md:gap-16">
          {sections.map((section, i) => (
            <div key={i} className="space-y-10">
              <h4 className="mono text-[#6E6A64] text-[10px] tracking-[0.15em]">{section.title}</h4>
              <ul className="space-y-5">
                {section.links.map(link => (
                  <li key={link}>
                    <a href="#" className="font-sans text-[clamp(16px,1.2vw,20px)] text-[#A09D98] hover:text-white transition-colors duration-300 block">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="pt-16 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex gap-12">
             <span className="mono text-[10px] text-sand">© 2026 techwondoe studio</span>
             <span className="mono text-[10px] text-sand">Engineered with kindness</span>
          </div>
          <div className="flex gap-8 mono text-[10px] text-sand">
            <a href="#" className="hover:text-white transition-colors">PRIVACY</a>
            <a href="#" className="hover:text-white transition-colors">TERMS</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  const [headerTheme, setHeaderTheme] = useState<'light' | 'dark'>('light');
  const [view, setView] = useState<'home' | 'case-study'>('home');

  useEffect(() => {
    if (view !== 'home') return;
    
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const theme = entry.target.getAttribute('data-header-theme');
            if (theme) setHeaderTheme(theme as 'light' | 'dark');
          }
        });
      },
      { 
        threshold: [0, 0.1, 0.5], 
        rootMargin: '-2% 0px -95% 0px' 
      }
    );

    document.querySelectorAll('[data-header-theme]').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  if (view === 'case-study') {
    return (
      <motion.div 
        initial={{ opacity: 0 }} 
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        <CaseStudy onBack={() => {
          setView('home');
          window.scrollTo(0, 0);
        }} />
        <Footer />
      </motion.div>
    );
  }

  return (
    <div className="min-h-screen">
      <svg className="sr-only" aria-hidden="true">
        <defs>
          <linearGradient id="icon-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FF5A3D" />
            <stop offset="100%" stopColor="#FAC628" />
          </linearGradient>
        </defs>
      </svg>
      <Navbar theme={headerTheme} />
      <main>
        <div data-header-theme="light"><Hero /></div>
        <div data-header-theme="light"><Intro /></div>
        <div data-header-theme="light"><Marquee /></div>
        <div data-header-theme="light"><Stats /></div>
        <div data-header-theme="dark"><Approach /></div>
        <div data-header-theme="light"><Work onNavigate={() => {
          setView('case-study');
          window.scrollTo(0, 0);
        }} /></div>
        <div data-header-theme="light"><Capabilities /></div>
        <div data-header-theme="dark"><Testimonials /></div>
        <div data-header-theme="light"><Blog onNavigate={() => {
          setView('case-study');
          window.scrollTo(0, 0);
        }} /></div>
        <div data-header-theme="light"><CTA /></div>
      </main>
      <Footer />
    </div>
  );
}
