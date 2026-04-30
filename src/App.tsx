import React, { useState, useEffect } from 'react';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Globe, 
  CheckCircle2, 
  GraduationCap, 
  User,
  ChevronRight,
  Download,
  Linkedin,
  FileText,
  ArrowRight,
  Settings,
  Database,
  BarChart3,
  Cpu,
  Menu,
  X
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Expertise', href: '#expertise' },
    { name: 'Experience', href: '#experience' },
    { name: 'Education', href: '#education' },
  ];

  return (
    <nav className={`nav-blur transition-all duration-500 py-4 ${isScrolled ? 'py-4' : 'bg-transparent border-transparent py-8'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex items-center gap-3 group cursor-pointer"
        >
          <div className="w-10 h-10 bg-slate-900 text-white rounded-xl flex items-center justify-center font-display font-black text-xl group-hover:bg-emerald-600 transition-colors">
            F
          </div>
          <span className="font-display font-black text-xl tracking-tighter text-slate-900">ABIGAIL.</span>
        </motion.div>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-10">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className="text-xs font-black uppercase tracking-widest text-slate-500 hover:text-emerald-600 transition-colors"
            >
              {link.name}
            </a>
          ))}
          <a 
            href="mailto:fremahabigail97@gmail.com"
            className="px-6 py-3 bg-slate-900 text-white text-[10px] font-black uppercase tracking-[0.2em] rounded-full hover:bg-emerald-600 transition-all shadow-xl shadow-slate-200"
          >
            Get in Touch
          </a>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-slate-900" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="absolute top-full left-0 right-0 bg-white border-b border-slate-100 p-6 md:hidden overflow-hidden"
          >
            <div className="flex flex-col gap-6">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href} 
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-sm font-black uppercase tracking-widest text-slate-900"
                >
                  {link.name}
                </a>
              ))}
              <a href="mailto:fremahabigail97@gmail.com" className="w-full py-4 bg-slate-900 text-white text-center rounded-xl font-black uppercase text-xs">
                Email Me
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const SectionHeader = ({ subtitle, title }: { subtitle: string, title: string }) => (
  <div className="mb-16">
    <span className="section-subtitle">{subtitle}</span>
    <h2 className="section-title">{title}</h2>
  </div>
);

export default function App() {
  return (
    <div className="min-h-screen bg-slate-50 scroll-smooth">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-20 pb-32 overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-slate-100 -skew-x-12 translate-x-20 hidden lg:block" />
        
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="flex items-center gap-3 mb-8">
                <div className="w-8 h-0.5 bg-emerald-500" />
                <span className="text-xs font-black uppercase tracking-[0.4em] text-emerald-600">Available for Opportunities</span>
              </div>
              <h1 className="text-6xl md:text-8xl lg:text-[10rem] font-display font-black text-slate-900 leading-[0.85] tracking-tighter mb-10">
                Technology <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-emerald-800 italic">Management.</span>
              </h1>
              <p className="text-xl md:text-2xl text-slate-500 font-light leading-relaxed max-w-xl mb-12 text-balance">
                Bridging organizational complexity with <span className="font-bold text-slate-900">technical excellence</span> and data-driven precision.
              </p>
              <div className="flex flex-wrap gap-6">
                <a href="#experience" className="px-10 py-5 bg-slate-900 text-white rounded-2xl font-black uppercase tracking-widest flex items-center gap-4 hover:bg-emerald-600 transition-all shadow-2xl shadow-slate-200">
                  Work History
                  <ArrowRight size={20} />
                </a>
                <a href="#about" className="px-10 py-5 border border-slate-200 text-slate-900 rounded-2xl font-black uppercase tracking-widest hover:border-emerald-500 hover:text-emerald-600 transition-all">
                  About Me
                </a>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.2 }}
              className="relative"
            >
              <div className="aspect-[4/5] bg-slate-900 rounded-[64px] overflow-hidden shadow-2xl group relative">
                <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/20 to-transparent" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <User size={120} className="text-white/10 group-hover:scale-110 transition-transform duration-1000" />
                </div>
                {/* Floating Tags */}
                <div className="absolute top-12 left-12 bg-white/10 backdrop-blur-md border border-white/10 p-4 rounded-2xl">
                   <div className="flex items-center gap-3">
                      <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                      <span className="text-white text-xs font-black uppercase tracking-widest">Active Operations</span>
                   </div>
                </div>
              </div>
              <div className="absolute -bottom-10 -left-10 bg-white p-10 rounded-[48px] shadow-2xl border border-slate-100 hidden md:block">
                 <div className="flex gap-12">
                   <div className="text-center">
                      <p className="text-5xl font-display font-black text-slate-900">05+</p>
                      <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mt-2">Years Exp</p>
                   </div>
                   <div className="w-px bg-slate-100" />
                   <div className="text-center">
                      <p className="text-5xl font-display font-black text-emerald-600">99%</p>
                      <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mt-2">Data Accuracy</p>
                   </div>
                 </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div className="order-2 lg:order-1">
              <SectionHeader subtitle="About Me" title="Professional Narrative" />
              <div className="text-xl text-slate-600 leading-relaxed font-light space-y-8 max-w-2xl">
                <p>
                  I am a high-performance <span className="font-bold text-slate-900 underline decoration-emerald-500/30 decoration-4 underline-offset-4">Technology Management Professional</span> specializing in the intersection of technical infrastructure and administrative operational efficiency.
                </p>
                <p>
                  Demonstrated success in architectural data management, large-scale dataset annotation, and high-level administrative coordination. Expert in bridging organizational complexity with streamlined technical systems.
                </p>
                <div className="grid grid-cols-2 gap-6 pt-6">
                  <div className="p-6 bg-slate-50 rounded-3xl border border-slate-100">
                    <MapPin className="text-emerald-600 mb-4" />
                    <h4 className="font-black text-slate-900 text-sm uppercase mb-1">Location</h4>
                    <p className="text-slate-500 text-sm">Accra, Ghana</p>
                  </div>
                  <div className="p-6 bg-slate-50 rounded-3xl border border-slate-100">
                    <Globe className="text-emerald-600 mb-4" />
                    <h4 className="font-black text-slate-900 text-sm uppercase mb-1">Focus</h4>
                    <p className="text-slate-500 text-sm">Global Operations</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="order-1 lg:order-2 grid grid-cols-2 gap-6">
               <div className="aspect-square bg-slate-100 rounded-3xl overflow-hidden relative">
                  <div className="absolute inset-0 bg-emerald-500/10 flex items-center justify-center">
                    <Cpu size={48} className="text-emerald-600/30" />
                  </div>
               </div>
               <div className="aspect-square bg-slate-900 rounded-3xl overflow-hidden relative translate-y-12">
                  <div className="absolute inset-0 flex items-center justify-center p-8">
                    <p className="text-white text-xl font-display font-black leading-tight italic">Helping businesses scale with precise data.</p>
                  </div>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Expertise Section */}
      <section id="expertise" className="py-32 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeader subtitle="My Capability" title="Core Expertise" />
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { 
                icon: Settings, 
                title: "Systems Management", 
                desc: "Enterprise-grade IT infrastructure support and system analysis for operational continuity.",
                skills: ["Infrastructure", "Analysis", "Support"]
              },
              { 
                icon: Database, 
                title: "Data Operations", 
                desc: "Specialized in large-scale data annotation for AI and architectural database management.",
                skills: ["Annotation", "Architecture", "Quality"]
              },
              { 
                icon: BarChart3, 
                title: "Admin Coordination", 
                desc: "Strategic administrative support and resource management within complex organizational units.",
                skills: ["Coordination", "Reporting", "Planning"]
              }
            ].map((item, i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -10 }}
                className="glass-card p-10 rounded-[48px]"
              >
                <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center text-emerald-600 mb-8 shadow-sm">
                  <item.icon size={32} />
                </div>
                <h3 className="text-2xl font-display font-black text-slate-900 mb-4">{item.title}</h3>
                <p className="text-slate-500 font-light mb-8 leading-relaxed italic">{item.desc}</p>
                <div className="flex flex-wrap gap-2 pt-6 border-t border-slate-100">
                  {item.skills.map(s => (
                    <span key={s} className="px-3 py-1 bg-slate-50 text-[10px] font-black uppercase tracking-widest text-slate-400 rounded-lg">
                      {s}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-32 bg-white">
        <div className="max-w-4xl mx-auto px-6">
          <SectionHeader subtitle="The Journey" title="Work History" />

          <div className="space-y-20 relative">
            <div className="absolute top-0 bottom-0 left-[21px] md:left-[23px] w-0.5 bg-slate-100" />
            
            {/* Experience Item */}
            {[
              {
                role: "Data Annotation Specialist",
                company: "Datamaker Ghana",
                period: "Feb 2022 — Present",
                location: "Accra, Ghana",
                bullets: [
                  "Architected data annotation pipelines for AI training.",
                  "Achieved 99%+ accuracy in complex dataset segmentation.",
                  "Streamlined team workflows to improve turnaround by 25%."
                ]
              },
              {
                role: "Administrative Assistant",
                company: "University of Ghana",
                period: "2019 — 2020",
                location: "Legon, Accra",
                bullets: [
                  "Lead operational support for academic records management.",
                  "Coordinated faculty schedules and high-stakes protocols.",
                  "Standardized filing systems for 10,000+ student records."
                ]
              }
            ].map((job, i) => (
              <div key={i} className="relative pl-16 group">
                <div className="absolute left-0 top-1 w-12 h-12 bg-white border-2 border-slate-100 rounded-2xl flex items-center justify-center z-10 group-hover:border-emerald-500 transition-colors">
                  <div className="w-3 h-3 bg-slate-200 rounded-full group-hover:bg-emerald-500 transition-colors" />
                </div>
                <div className="flex flex-col md:flex-row md:justify-between md:items-end gap-4 mb-8">
                  <div>
                    <h3 className="text-3xl font-display font-black text-slate-900 mb-2">{job.role}</h3>
                    <p className="text-emerald-600 font-black uppercase tracking-widest text-xs">{job.company} — {job.location}</p>
                  </div>
                  <span className="text-xs font-mono font-black text-slate-400 bg-slate-50 px-4 py-2 rounded-xl">{job.period}</span>
                </div>
                <ul className="space-y-4">
                  {job.bullets.map((bullet, idx) => (
                    <li key={idx} className="flex gap-4 text-slate-600 font-light text-lg">
                      <ChevronRight size={20} className="text-emerald-500 shrink-0 mt-1" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Case Study / Project */}
      <section className="py-32 bg-slate-900 border-y border-slate-800">
        <div className="max-w-7xl mx-auto px-6">
          <div className="bg-gradient-to-br from-slate-800 to-slate-900 p-12 lg:p-24 rounded-[64px] border border-white/5 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-[120px] -mt-20 -mr-20 group-hover:scale-125 transition-transform duration-1000" />
            
            <div className="relative z-10 grid lg:grid-cols-2 gap-20 items-center">
              <div>
                <span className="text-emerald-400 text-[10px] font-black uppercase tracking-[0.5em] mb-8 block">Project Deep-Dive</span>
                <h3 className="text-5xl md:text-7xl font-display font-black text-white leading-[0.9] tracking-tighter mb-10">
                   EHR System <br />
                   Analysis.
                </h3>
                <p className="text-xl text-slate-400 font-light leading-relaxed mb-12">
                  A comprehensive investigation into the digital transformation of healthcare data. Focusing on <span className="text-white font-bold">cryptographic security</span>, decentralized storage nodes, and database availability.
                </p>
                <div className="flex flex-wrap gap-4">
                   <div className="px-6 py-3 bg-white/5 border border-white/10 rounded-full text-white text-xs font-black uppercase tracking-widest">
                     Relational DBMS
                   </div>
                   <div className="px-6 py-3 bg-white/5 border border-white/10 rounded-full text-white text-xs font-black uppercase tracking-widest">
                     System Arch
                   </div>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                 {[
                   { label: "Research", val: "Case Study" },
                   { label: "Complexity", val: "High" },
                   { label: "Security", val: "Encryption" },
                   { label: "Status", val: "Academic" }
                 ].map((stat, i) => (
                   <div key={i} className="p-8 bg-white/5 border border-white/5 rounded-3xl flex flex-col justify-between aspect-square hover:bg-emerald-500/10 transition-colors">
                     <span className="text-[10px] font-black text-emerald-400 tracking-widest uppercase">{stat.label}</span>
                     <span className="text-2xl font-display font-black text-white">{stat.val}</span>
                   </div>
                 ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Education */}
      <section id="education" className="py-32 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeader subtitle="Credentials" title="Academic Excellence" />
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { 
                title: "BSc IT Management", 
                school: "UPSA Accra", 
                year: "2023", 
                focus: "Systems Analysis" 
              },
              { 
                title: "Diploma in IT", 
                school: "GTUC Ghana", 
                year: "2018", 
                focus: "Networking" 
              },
              { 
                title: "General Arts", 
                school: "Methodist Girls'", 
                year: "Completed", 
                focus: "Economics" 
              }
            ].map((edu, i) => (
              <div key={i} className="p-10 glass-card rounded-[48px] flex flex-col items-start group">
                 <div className="p-4 bg-slate-50 text-slate-400 rounded-2xl mb-8 group-hover:bg-emerald-600 group-hover:text-white transition-all">
                    <GraduationCap size={32} />
                 </div>
                 <h3 className="text-2xl font-display font-black text-slate-900 mb-2">{edu.title}</h3>
                 <p className="text-emerald-600 text-xs font-black uppercase tracking-widest mb-6">{edu.school} / {edu.year}</p>
                 <p className="text-sm text-slate-500 font-medium pb-8 border-b border-slate-100 w-full mb-8">Specialization: {edu.focus}</p>
                 <ArrowRight className="mt-auto text-slate-300 group-hover:text-emerald-600 group-hover:translate-x-2 transition-all" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer / Connect */}
      <footer className="bg-white pt-32 pb-20 border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-20 items-end pb-32 border-b border-slate-200">
            <div>
              <h2 className="text-6xl md:text-8xl font-display font-black text-slate-900 tracking-tighter leading-none mb-12">
                 Let's build <br />
                 <span className="text-emerald-600 italic">together.</span>
              </h2>
              <div className="flex gap-4">
                 <Linkedin className="p-2 border rounded-xl hover:bg-slate-900 hover:text-white transition-all cursor-pointer" size={40} />
                 <Mail className="p-2 border rounded-xl hover:bg-slate-900 hover:text-white transition-all cursor-pointer" size={40} />
              </div>
            </div>
            <div className="space-y-12">
               <div className="space-y-4">
                  <p className="text-[10px] font-black underline decoration-emerald-500 uppercase tracking-widest text-slate-400">Direct Contact</p>
                  <a href="mailto:fremahabigail97@gmail.com" className="text-3xl md:text-5xl font-display font-black text-slate-900 hover:text-emerald-600 transition-colors break-all block">
                    fremahabigail97@gmail.com
                  </a>
                  <a href="tel:0543817442" className="text-2xl font-bold text-slate-400 block">+233 543 817 442</a>
               </div>
               <button className="flex items-center gap-4 text-xs font-black uppercase tracking-[0.4em] text-slate-900 group">
                  Download Professional CV
                  <Download size={18} className="group-hover:translate-y-1 transition-transform" />
               </button>
            </div>
          </div>
          <div className="pt-12 flex flex-col md:flex-row justify-between items-center gap-8">
             <span className="text-xs font-black text-slate-300 uppercase tracking-widest italic">Abigail Portfolio © 2026</span>
             <div className="flex gap-8">
               {["Data Support", "Sys Analysis", "Ops Excellence"].map(tag => (
                 <span key={tag} className="text-[10px] font-black text-slate-300 uppercase tracking-widest">{tag}</span>
               ))}
             </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
