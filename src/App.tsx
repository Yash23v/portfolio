/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, useScroll, useSpring, AnimatePresence } from 'motion/react';
import { 
  Github, 
  Linkedin, 
  Instagram, 
  Mail, 
  Phone, 
  ChevronRight, 
  ArrowUpRight, 
  Download, 
  Menu, 
  X,
  ExternalLink,
  Award,
  BookOpen,
  Code2,
  Database,
  BrainCircuit
} from 'lucide-react';

// --- Components ---

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Education', href: '#education' },
    { name: 'Experience', href: '#experience' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${scrolled ? 'bg-brand-white/80 backdrop-blur-md py-4' : 'bg-transparent py-8'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-xl font-serif font-bold tracking-tighter cursor-pointer"
        >
          YASH<span className="text-brand-gray font-sans font-light">.V</span>
        </motion.div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-10">
          {navLinks.map((link, i) => (
            <motion.a
              key={link.name}
              href={link.href}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="text-xs uppercase tracking-widest font-medium hover:text-brand-gray transition-colors relative group"
            >
              {link.name}
              <span className="absolute -bottom-1 left-0 w-0 h-px bg-brand-black transition-all group-hover:w-full"></span>
            </motion.a>
          ))}
          <MagneticButton>
            <motion.button
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-brand-black text-brand-white px-6 py-2.5 rounded-full text-xs uppercase tracking-widest font-semibold hover:bg-zinc-800 transition-all shadow-lg shadow-black/10"
            >
              Resume
            </motion.button>
          </MagneticButton>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-brand-white border-b border-brand-light-gray md:hidden"
          >
            <div className="flex flex-col p-8 space-y-6">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href} 
                  onClick={() => setIsOpen(false)}
                  className="text-2xl font-serif text-center"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const MagneticButton = ({ children, className }: { children: React.ReactNode, className?: string }) => {
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouse = (e: React.MouseEvent) => {
    const { clientX, clientY, currentTarget } = e;
    const { left, top, width, height } = currentTarget.getBoundingClientRect();
    const centerX = left + width / 2;
    const centerY = top + height / 2;
    const x = (clientX - centerX) * 0.5;
    const y = (clientY - centerY) * 0.5;
    setPosition({ x, y });
  };

  const reset = () => setPosition({ x: 0, y: 0 });

  return (
    <motion.div
      onMouseMove={handleMouse}
      onMouseLeave={reset}
      animate={{ x: position.x, y: position.y }}
      transition={{ type: "spring", stiffness: 150, damping: 15, mass: 0.1 }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

const TextReveal = ({ text, className }: { text: string, className?: string }) => {
  const words = text.split(" ");
  return (
    <div className={`overflow-hidden flex flex-wrap ${className}`}>
      {words.map((word, i) => (
        <motion.span
          key={i}
          initial={{ y: "100%" }}
          whileInView={{ y: 0 }}
          viewport={{ once: true }}
          transition={{
            duration: 0.8,
            delay: i * 0.05,
            ease: [0.22, 1, 0.36, 1]
          }}
          className="mr-[0.25em] inline-block"
        >
          {word}
        </motion.span>
      ))}
    </div>
  );
};

const SectionHeader = ({ title, subtitle, number }: { title: string, subtitle?: string, number: string }) => (
  <div className="flex flex-col space-y-4 mb-16 md:mb-24">
    <div className="flex items-center space-x-4">
      <motion.span 
        initial={{ opacity: 0, x: -10 }}
        whileInView={{ opacity: 1, x: 0 }}
        className="font-mono text-xs tracking-tighter text-brand-gray"
      >
        {number}
      </motion.span>
      <motion.div 
        initial={{ width: 0 }}
        whileInView={{ width: 48 }}
        className="h-px bg-brand-light-gray"
      />
    </div>
    <TextReveal text={title} className="text-4xl md:text-7xl font-serif tracking-tight leading-none uppercase" />
    {subtitle && (
      <motion.p 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="text-brand-gray text-sm md:text-base font-light max-w-lg"
      >
        {subtitle}
      </motion.p>
    )}
  </div>
);

const SkillCard = ({ name, icon: Icon, percentage }: { name: string, icon: any, percentage: number }) => (
  <motion.div 
    whileHover={{ y: -5 }}
    className="bg-white p-8 rounded-2xl border border-brand-light-gray flex flex-col items-center space-y-6 hover:shadow-xl hover:shadow-black/5 transition-all w-full"
  >
    <div className="w-16 h-16 rounded-full bg-brand-white flex items-center justify-center text-brand-black border border-brand-light-gray">
      <Icon size={28} strokeWidth={1.5} />
    </div>
    <div className="flex flex-col items-center space-y-2">
      <h3 className="text-sm uppercase tracking-widest font-bold">{name}</h3>
      <div className="w-32 bg-brand-light-gray h-1 rounded-full relative overflow-hidden">
        <motion.div 
          initial={{ width: 0 }}
          whileInView={{ width: `${percentage}%` }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="absolute top-0 left-0 h-full bg-brand-black"
        />
      </div>
      <span className="font-mono text-xs text-brand-gray">{percentage}% Proficiency</span>
    </div>
  </motion.div>
);

const TimelineItem = ({ year, title, subtitle, description, organization }: any) => (
  <div className="grid grid-cols-1 md:grid-cols-4 py-12 border-b border-brand-light-gray group relative overflow-hidden">
    <div className="md:col-span-1 mb-4 md:mb-0">
      <span className="font-serif italic text-2xl md:text-3xl text-brand-gray opacity-40 group-hover:opacity-100 group-hover:text-brand-black transition-all">
        {year}
      </span>
    </div>
    <div className="md:col-span-3 flex flex-col space-y-4">
      <div className="flex justify-between items-start">
        <h3 className="text-xl md:text-3xl font-serif tracking-tight uppercase group-hover:translate-x-2 transition-transform duration-500">
          {title}
        </h3>
        <ArrowUpRight className="text-brand-light-gray group-hover:text-brand-black transition-colors" />
      </div>
      <div className="flex flex-wrap gap-4">
        <span className="text-xs uppercase tracking-widest bg-brand-white px-3 py-1 border border-brand-light-gray rounded-full">
          {organization}
        </span>
        <span className="text-xs uppercase tracking-widest text-brand-gray mt-1">
          {subtitle}
        </span>
      </div>
      <p className="text-brand-gray font-light text-sm md:text-base leading-relaxed max-w-2xl">
        {description}
      </p>
    </div>
  </div>
);

const CustomCursor = () => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.closest('button, a, .cursor-pointer')) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseover', handleMouseOver);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, []);

  return (
    <motion.div
      className="fixed top-0 left-0 w-8 h-8 rounded-full border border-brand-black pointer-events-none z-[9999] hidden md:block"
      animate={{
        x: mousePos.x - 16,
        y: mousePos.y - 16,
        scale: isHovering ? 2 : 1,
        backgroundColor: isHovering ? "rgba(0,0,0,0.05)" : "transparent"
      }}
      transition={{ type: "spring", damping: 30, stiffness: 400, mass: 0.5 }}
    />
  );
};

// --- Main App ---

export default function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div className="min-h-screen bg-brand-white font-sans text-brand-black smooth-scroll selection:bg-brand-black selection:text-white md:cursor-none">
      <CustomCursor />
      
      {/* Background Texture */}
      <div className="fixed inset-0 pointer-events-none z-0 opacity-[0.03] mix-blend-multiply">
        <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
          <filter id="noiseFilter">
            <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" stitchTiles="stitch" />
          </filter>
          <rect width="100%" height="100%" filter="url(#noiseFilter)" />
        </svg>
      </div>

      <Navbar />
      
      {/* Scroll Progress Indicator */}
      <motion.div 
        className="fixed top-0 left-0 right-0 h-1 bg-brand-black z-[100] origin-[0%]"
        style={{ scaleX }}
      />

      <main>
        {/* --- Hero Section --- */}
        <section className="relative min-h-screen flex flex-col items-center justify-between py-12 md:py-24 px-6 overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-5">
            <div className="absolute inset-0 bg-[radial-gradient(#000_1px,transparent_1px)] [background-size:20px_20px]"></div>
          </div>

          <div className="flex-1 flex flex-col items-center justify-center w-full">
            <motion.div 
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 text-center flex flex-col items-center space-y-6 md:space-y-8"
            >
              {/* Elegant Profile Frame */}
              <div className="relative group perspective-1000">
                <motion.div 
                  initial={{ scale: 0.8, rotateX: 20 }}
                  animate={{ scale: 1, rotateX: 0 }}
                  transition={{ duration: 1.2, delay: 0.2 }}
                  className="w-40 h-52 md:w-52 md:h-64 bg-brand-light-gray rounded-[2rem] overflow-hidden grayscale hover:grayscale-0 transition-all duration-700 border-[8px] border-white shadow-2xl relative flex items-center justify-center font-serif text-3xl text-zinc-300"
                >
                   <img 
                    src="" 
                    alt="V Yash Chhajer - Computer Science Student Portfolio"
                    className="w-full h-full object-cover absolute inset-0 opacity-0"
                  />
                  <span className="italic select-none">YC</span>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none"></div>
                </motion.div>
                {/* Animated Rings */}
                <div className="absolute -inset-4 border border-brand-light-gray rounded-[2.5rem] -z-10 animate-pulse"></div>
              </div>

              <div className="space-y-3 md:space-y-4">
                <motion.p 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5 }}
                  className="font-mono text-[10px] md:text-xs uppercase tracking-[0.4em] text-brand-gray"
                >
                  CSE Undergrad & Developer
                </motion.p>
                <h1 className="text-5xl md:text-[7.5rem] font-serif tracking-tighter leading-[0.9] uppercase">
                  V Yash <br/> Chhajer
                </h1>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8 }}
                  className="flex items-center justify-center space-x-6 text-brand-gray"
                >
                  <a href="https://github.com/Yash23v" target="_blank" className="hover:text-brand-black transition-colors"><Github size={18} /></a>
                  <a href="https://www.linkedin.com/in/yash-chhajer-v" target="_blank" className="hover:text-brand-black transition-colors"><Linkedin size={18} /></a>
                  <a href="https://www.instagram.com/yash_xxv_" target="_blank" className="hover:text-brand-black transition-colors"><Instagram size={18} /></a>
                  <a href="mailto:yashchhajer23@gmail.com" className="hover:text-brand-black transition-colors"><Mail size={18} /></a>
                </motion.div>
              </div>
              
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5 }}
            className="relative flex flex-col items-center space-y-2 z-20 mt-8"
          >
            <span className="text-[10px] uppercase tracking-[0.3em] text-brand-gray">Scroll to explore</span>
            <div className="w-px h-12 bg-brand-light-gray overflow-hidden">
              <motion.div 
                animate={{ y: [0, 48, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                className="w-full h-1/2 bg-brand-black"
              />
            </div>
          </motion.div>
        </section>

        {/* --- About Section --- */}
        <section id="about" className="py-24 md:py-48 px-6 max-w-7xl mx-auto">
          <SectionHeader 
            number="01" 
            title="Design. Code. Evolve."
            subtitle="Building robust digital solutions with a focus on DSA and modern web technologies."
          />
          
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-start">
            <div className="md:col-span-7 flex flex-col space-y-8">
              <p className="text-2xl md:text-4xl font-serif leading-tight">
                I am a motivated and self-driven individual aspiring to grow in the tech industry. My current focus lies in mastering <span className="italic">Data Structures, Algorithms</span>, and <span className="underline underline-offset-8">Modern Web Development</span>.
              </p>
              <p className="text-brand-gray text-lg md:text-xl font-light max-w-2xl leading-relaxed">
                Based in Chennai, I am currently exploring the depths of computer science, building intuitive user interfaces, and solving complex problems through elegant code. I believe in the power of continuous learning and aim to contribute to projects that push the boundaries of innovation.
              </p>
              <div className="pt-8">
                 <MagneticButton className="inline-block">
                   <button className="flex items-center space-x-4 group">
                      <div className="w-12 h-12 rounded-full border border-brand-black flex items-center justify-center group-hover:bg-brand-black group-hover:text-brand-white transition-all">
                        <Download size={18} />
                      </div>
                      <span className="text-xs uppercase tracking-[0.2em] font-bold">Download Full CV</span>
                   </button>
                 </MagneticButton>
              </div>
            </div>
            
            <div className="md:col-span-5 space-y-12 pl-0 md:pl-12 border-l border-brand-light-gray">
               <div className="space-y-4">
                  <h4 className="font-mono text-[10px] uppercase tracking-[0.3em] text-brand-gray">Current Focus</h4>
                  <p className="text-xl font-serif italic">AI/ML Engineering & Web Ecosystems</p>
               </div>
               <div className="space-y-4">
                  <h4 className="font-mono text-[10px] uppercase tracking-[0.3em] text-brand-gray">Interests</h4>
                  <p className="text-xl font-serif">Deep Coding, Abstract Design, Algorithm Optimization</p>
               </div>
               <div className="space-y-4">
                  <h4 className="font-mono text-[10px] uppercase tracking-[0.3em] text-brand-gray">Location</h4>
                  <p className="text-xl font-serif">Chennai, India // GMT+5:30</p>
               </div>
            </div>
          </div>
        </section>

        {/* --- Skills Section --- */}
        <section id="skills" className="py-24 md:py-48 bg-brand-white px-6">
          <div className="max-w-7xl mx-auto">
            <SectionHeader 
              number="02" 
              title="Intelligence & Systems"
              subtitle="My technical toolkit is centered around powerful backend logic and emerging AI technologies."
            />
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              <SkillCard 
                name="Python" 
                icon={Code2} 
                percentage={80} 
              />
              <SkillCard 
                name="MySQL" 
                icon={Database} 
                percentage={75} 
              />
              <SkillCard 
                name="AI/ML" 
                icon={BrainCircuit} 
                percentage={50} 
              />
            </div>
          </div>
        </section>

        {/* --- Education & Experience --- */}
        <section id="education" className="py-24 md:py-48 px-6 max-w-7xl mx-auto overflow-hidden">
          <SectionHeader 
            number="03" 
            title="Curriculum & Trajectory"
            subtitle="A timeline of my academic journey and leadership experiences."
          />
          
          <div className="mt-12">
            <TimelineItem 
              year="2025 — Present"
              title="Bachelor of Engineering"
              organization="Saveetha Engineering College"
              subtitle="Computer Science & Engineering // 1st Year"
              description="Focusing on fundamentals of computing, advanced mathematics, and system design. Maintaining a CGPA of 8.6 while actively participating in departmental initiatives."
            />
            <TimelineItem 
              year="2023"
              title="Student Council Member"
              organization="Leadership Representative"
              subtitle="Academic Governance"
              description="Served as a vocal advocate for student interests, organized school-level events, and cultivated leadership skills through peer management and collaborative planning."
            />
          </div>
        </section>

        {/* --- Certifications & Achievements --- */}
        <section className="py-24 md:py-32 bg-brand-black text-brand-white px-6">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-24 items-center">
              <div>
                <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-zinc-500 mb-6 block">Recognition</span>
                <h2 className="text-4xl md:text-6xl font-serif leading-tight uppercase mb-8">
                  Verified <br/> Professional <br/> Growth.
                </h2>
                <div className="space-y-6">
                  {[
                    "Machine Learning Foundations — AWS",
                    "Generative AI Fundamental — AWS",
                    "Cloud 101 Exploration — AWS"
                  ].map((cert, idx) => (
                    <motion.div 
                      key={idx}
                      whileHover={{ x: 10 }}
                      className="flex items-center space-x-4 group cursor-pointer"
                    >
                      <div className="w-8 h-8 rounded-full bg-zinc-800 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all">
                        <Award size={14} />
                      </div>
                      <span className="text-sm md:text-lg font-light group-hover:font-medium transition-all">{cert}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-8">
                <div className="p-10 border border-zinc-800 rounded-3xl flex flex-col justify-between h-48 hover:bg-zinc-900 transition-all">
                  <span className="text-5xl font-serif">03</span>
                  <span className="text-[10px] uppercase tracking-widest text-zinc-500">Major <br/> Certifications</span>
                </div>
                <div className="p-10 border border-zinc-800 rounded-3xl flex flex-col justify-between h-48 hover:bg-zinc-900 transition-all">
                  <span className="text-5xl font-serif">1+</span>
                  <span className="text-[10px] uppercase tracking-widest text-zinc-500">Years <br/> Experience</span>
                </div>
                <div className="p-10 border border-zinc-800 rounded-3xl flex flex-col justify-between h-48 hover:bg-zinc-900 transition-all">
                  <span className="text-5xl font-serif">8.6</span>
                  <span className="text-[10px] uppercase tracking-widest text-zinc-500">Current <br/> CGPA</span>
                </div>
                <div className="p-10 border border-zinc-800 rounded-3xl flex flex-col justify-between h-48 hover:bg-zinc-900 transition-all">
                   <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-black">
                     <ArrowUpRight size={20} />
                   </div>
                   <span className="text-[10px] uppercase tracking-widest text-zinc-500">Constant <br/> Learning</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* --- Contact Section --- */}
        <section id="contact" className="py-24 md:py-48 px-6 max-w-7xl mx-auto">
           <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
              <div className="md:col-span-5 flex flex-col justify-between space-y-12">
                <SectionHeader 
                  number="04" 
                  title="Collaborate."
                  subtitle="Let's build something exceptional together."
                />
                
                <div className="space-y-8">
                   <div className="flex items-center space-x-6 group">
                      <div className="w-14 h-14 rounded-full border border-brand-light-gray flex items-center justify-center group-hover:bg-brand-black group-hover:text-brand-white transition-all">
                        <Mail size={20} />
                      </div>
                      <div>
                        <p className="text-[10px] uppercase tracking-widest text-brand-gray mb-1">Send an Email</p>
                        <a href="mailto:yashchhajer23@gmail.com" className="text-xl md:text-2xl font-serif hover:underline">yashchhajer23@gmail.com</a>
                      </div>
                   </div>
                   <div className="flex items-center space-x-6 group">
                      <div className="w-14 h-14 rounded-full border border-brand-light-gray flex items-center justify-center group-hover:bg-brand-black group-hover:text-brand-white transition-all">
                        <Phone size={20} />
                      </div>
                      <div>
                        <p className="text-[10px] uppercase tracking-widest text-brand-gray mb-1">Direct Call</p>
                        <a href="tel:+919171888239" className="text-xl md:text-2xl font-serif hover:underline">+91 91718 88239</a>
                      </div>
                   </div>
                </div>
              </div>
              
              <div className="md:col-span-7 bg-white p-8 md:p-16 rounded-[2.5rem] border border-brand-light-gray">
                 <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div className="space-y-2">
                        <label className="text-[10px] uppercase tracking-widest font-bold ml-1">Your Name</label>
                        <input type="text" placeholder="John Doe" className="w-full bg-transparent border-b border-brand-light-gray py-4 focus:outline-none focus:border-brand-black transition-all" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] uppercase tracking-widest font-bold ml-1">Email Address</label>
                        <input type="email" placeholder="john@example.com" className="w-full bg-transparent border-b border-brand-light-gray py-4 focus:outline-none focus:border-brand-black transition-all" />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] uppercase tracking-widest font-bold ml-1">Project Details</label>
                      <textarea rows={4} placeholder="Briefly describe your enquiry..." className="w-full bg-transparent border-b border-brand-light-gray py-4 focus:outline-none focus:border-brand-black transition-all resize-none"></textarea>
                    </div>
                    <MagneticButton>
                      <button className="w-full bg-brand-black text-brand-white py-6 rounded-2xl text-xs uppercase tracking-[0.3em] font-bold hover:bg-zinc-800 transition-all flex items-center justify-center space-x-4 shadow-xl shadow-black/20">
                        <span>Send Enquiry</span>
                        <ChevronRight size={16} />
                      </button>
                    </MagneticButton>
                 </form>
              </div>
           </div>
        </section>
      </main>

      {/* --- Footer --- */}
      <footer className="py-24 border-t border-brand-light-gray px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center space-y-12 md:space-y-0">
          <div className="flex flex-col items-center md:items-start space-y-4">
            <h2 className="text-3xl font-serif italic tracking-tighter">YASH.</h2>
            <p className="text-[10px] uppercase tracking-widest text-brand-gray">© 2024 Yash Chhajer Portfolio. All Rights Reserved.</p>
          </div>
          
          <div className="flex space-x-8">
            <a href="https://github.com/Yash23v" target="_blank" className="font-mono text-[10px] uppercase tracking-widest hover:text-brand-gray transition-colors">GitHub</a>
            <a href="www.linkedin.com/in/yash-chhajer-v" target="_blank" className="font-mono text-[10px] uppercase tracking-widest hover:text-brand-gray transition-colors">LinkedIn</a>
            <a href="https://www.instagram.com/yash_xxv_" target="_blank" className="font-mono text-[10px] uppercase tracking-widest hover:text-brand-gray transition-colors">Instagram</a>
          </div>

          <div className="flex flex-col items-center md:items-end space-y-2">
             <div className="flex items-center space-x-2">
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                <span className="text-[10px] uppercase tracking-widest font-bold">Available for new projects</span>
             </div>
             <p className="text-[10px] text-brand-gray">Designed with Intent in Chennai</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
