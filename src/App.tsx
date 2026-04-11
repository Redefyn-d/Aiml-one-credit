import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowRight, Github, ExternalLink, Terminal, Database, Layout,
  Menu, X, Linkedin, Mail, ChevronDown, ArrowUpRight,
  MapPin, Circle, ArrowLeft, Cpu, Globe, Sparkles, Layers, BarChart3
} from 'lucide-react';

// ─── Utility: Detect touch devices ───
const isTouchDevice = () =>
  typeof window !== 'undefined' &&
  ('ontouchstart' in window || navigator.maxTouchPoints > 0);

// ─── Custom Cursor (desktop only) ───
const CustomCursor = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const updateMousePosition = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.tagName.toLowerCase() === 'a' ||
        target.tagName.toLowerCase() === 'button' ||
        target.closest('a') ||
        target.closest('button') ||
        target.closest('.hover-trigger')
      ) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };
    window.addEventListener('mousemove', updateMousePosition);
    window.addEventListener('mouseover', handleMouseOver);
    return () => {
      window.removeEventListener('mousemove', updateMousePosition);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, []);

  return (
    <>
      <motion.div
        className="cursor-dot"
        animate={{ x: mousePosition.x, y: mousePosition.y, scale: isHovering ? 0 : 1 }}
        transition={{ type: 'tween', ease: 'backOut', duration: 0.1 }}
      />
      <motion.div
        className="cursor-outline"
        animate={{
          x: mousePosition.x, y: mousePosition.y,
          scale: isHovering ? 1.5 : 1,
          borderColor: isHovering ? 'rgba(255,107,107,0.8)' : 'rgba(255,107,107,0.4)',
          backgroundColor: isHovering ? 'rgba(255,107,107,0.08)' : 'transparent',
        }}
        transition={{ type: 'tween', ease: 'backOut', duration: 0.15 }}
      />
    </>
  );
};

// ─── Navbar ───
const Navbar = ({ onNavigate }: { onNavigate?: () => void }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  const navLinks = [
    { label: 'Work', action: () => document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' }) },
    { label: 'Capabilities', action: () => document.getElementById('capabilities')?.scrollIntoView({ behavior: 'smooth' }) },
    { label: 'Experience', action: () => document.getElementById('experience')?.scrollIntoView({ behavior: 'smooth' }) },
    { label: 'Contact', action: () => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }) },
  ];

  const handleClick = (action: () => void) => {
    setMobileOpen(false);
    action();
    onNavigate?.();
  };

  return (
    <>
      <nav className="fixed top-0 w-full z-50 flex justify-between items-center px-4 sm:px-6 md:px-12 py-4 md:py-6 mix-blend-difference">
        <a href="#" onClick={(e) => { e.preventDefault(); window.history.pushState({}, '', '/'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="text-xl md:text-2xl font-black font-display tracking-tighter text-white hover-trigger">
          LV<span className="text-accent">.</span>
        </a>
        <div className="hidden md:flex gap-10 text-[10px] uppercase tracking-[0.25em] font-medium text-white/40">
          {navLinks.map(link => (
            <button key={link.label} onClick={() => handleClick(link.action)} className="hover:text-white transition-colors hover-trigger">{link.label}</button>
          ))}
        </div>
        <button
          onClick={() => setMobileOpen(true)}
          className="md:hidden p-2 text-white/60 hover:text-white transition-colors hover-trigger"
          aria-label="Open menu"
        >
          <Menu className="w-5 h-5" />
        </button>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/80 z-50 md:hidden"
              onClick={() => setMobileOpen(false)}
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed right-0 top-0 bottom-0 w-64 bg-[#0a0a0a] border-l border-white/10 z-50 md:hidden flex flex-col"
            >
              <div className="flex justify-between items-center p-4 border-b border-white/10">
                <span className="text-sm font-display font-bold text-white">Menu</span>
                <button onClick={() => setMobileOpen(false)} className="p-2 text-white/60 hover:text-white hover-trigger" aria-label="Close menu">
                  <X className="w-5 h-5" />
                </button>
              </div>
              <nav className="flex flex-col p-4 gap-1">
                {navLinks.map(link => (
                  <button
                    key={link.label}
                    onClick={() => handleClick(link.action)}
                    className="px-4 py-3 text-left text-sm font-mono uppercase tracking-wider text-white/60 hover:text-white hover:bg-white/5 rounded transition-colors"
                  >
                    {link.label}
                  </button>
                ))}
              </nav>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

// ─── Hero ─
const Hero = () => {
  return (
    <header className="min-h-screen flex items-center px-6 md:px-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-grid opacity-30"></div>

      <div className="relative z-10 w-full max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-8 flex items-center gap-4"
        >
          <span className="w-12 h-[1px] bg-accent"></span>
          <span className="text-accent font-mono text-xs uppercase tracking-widest">Software Engineer / BE CSE (AIML)</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="font-display text-6xl md:text-[10vw] font-black leading-[0.85] tracking-tighter uppercase italic glass-text"
        >
          LOKESH <br /> VERMA
        </motion.h1>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="mt-12 md:mt-24 flex flex-col md:flex-row gap-8 md:gap-24 items-start md:items-center"
        >
          <p className="max-w-md text-lg md:text-xl font-light text-text-muted leading-relaxed border-l border-white/10 pl-6">
            Self-driven student building <span className="text-white italic font-medium">IoT and SaaS products</span>. Looking for an internship where clean code and ownership matter.
          </p>

          <div className="flex gap-6">
            <div className="flex flex-col gap-2">
              <span className="font-mono text-[10px] text-white/30 uppercase tracking-widest">Location</span>
              <span className="font-mono text-sm text-white/80">India</span>
            </div>
            <div className="flex flex-col gap-2">
              <span className="font-mono text-[10px] text-white/30 uppercase tracking-widest">Status</span>
              <span className="font-mono text-sm text-accent">Available for Internship</span>
            </div>
          </div>
        </motion.div>
      </div>

      <div className="absolute bottom-12 right-12 md:right-24 font-mono text-[10px] text-white/20 tracking-widest uppercase rotate-90 origin-bottom-right">
        Scroll to explore
      </div>
    </header>
  );
};

// ─── Domain Data ───
const domains = [
  {
    id: '01',
    name: 'AI / ML',
    tagline: 'Teaching machines to understand',
    icon: <Sparkles className="w-5 h-5" />,
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=2670&auto=format&fit=crop',
    description: 'From content pipelines that restructure podcasts into social threads to classifiers that read sentiment — I build AI that does actual work, not just demos.',
    projects: [
      {
        title: 'PodXThreads',
        subtitle: 'AI SaaS Pipeline',
        description: 'Automated conversion of podcast/video segments into X threads. Engineered a content pipeline that restructures subtitles into hooks and threads while preserving key insights.',
        tech: ['TypeScript', 'React', 'Python', 'Supabase'],
        links: { live: '#', repo: '#' }
      },
      {
        title: 'AI Content Classifier',
        subtitle: 'NLP / Classification',
        description: 'Built an ML model to classify and tag content based on sentiment and topic. Integrated with a dashboard for real-time content moderation.',
        tech: ['Python', 'scikit-learn', 'React', 'Flask'],
        links: { repo: '#' }
      }
    ]
  },
  {
    id: '02',
    name: 'IoT / Embedded',
    tagline: 'Code that touches the physical world',
    icon: <Cpu className="w-5 h-5" />,
    image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=2670&auto=format&fit=crop',
    description: 'There\'s something special about writing C code that makes an LED blink or a sensor report water levels. I build the full stack — from the firmware on the board to the dashboard in the browser.',
    projects: [
      {
        title: 'River AI',
        subtitle: 'Water Monitoring System',
        description: 'IoT water monitoring system streaming sensor data into MySQL. Features a real-time alert engine for threshold breaches and a web dashboard for visualization.',
        tech: ['Raspberry Pi', 'C', 'Python', 'MySQL'],
        links: { live: '#', repo: '#' }
      },
      {
        title: 'Smart Agriculture Sensor',
        subtitle: 'Environmental Monitoring',
        description: 'Deployed soil moisture and temperature sensors across farmland. Data collected and visualized on a real-time dashboard for precision farming.',
        tech: ['Arduino', 'LoRa', 'Node.js', 'React'],
        links: { repo: '#' }
      }
    ]
  },
  {
    id: '03',
    name: 'Enterprise / SaaS',
    tagline: 'Tools people actually use',
    icon: <Layers className="w-5 h-5" />,
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2615&auto=format&fit=crop',
    description: 'Enterprise software doesn\'t have to be ugly. I build dashboards, CRMs, and workflow tools that people enjoy opening every morning — because they make their job easier, not harder.',
    projects: [
      {
        title: 'Satellite Dashboard',
        subtitle: 'Digital Farming Platform',
        description: 'Real-time satellite monitoring dashboard for digital farming teams. Includes an Enterprise Management System to track projects and automated workflows.',
        tech: ['React', 'TypeScript', 'Tailwind', 'REST APIs'],
        links: { live: '#', repo: '#' }
      },
      {
        title: 'CRM Platform',
        subtitle: 'Customer Management',
        description: 'Built a full-featured CRM with contact management, deal tracking, and automated email sequences. Integrated with third-party APIs for enrichment.',
        tech: ['React', 'Node.js', 'PostgreSQL', 'Redis'],
        links: { repo: '#' }
      }
    ]
  },
  {
    id: '04',
    name: 'Web / Full-Stack',
    tagline: 'From blank page to shipped product',
    icon: <Globe className="w-5 h-5" />,
    image: 'https://images.unsplash.com/photo-1547658719-da2b51169166?q=80&w=2564&auto=format&fit=crop',
    description: 'End-to-end development is where I feel most at home. Database schema to pixel-perfect UI, deployment config to error handling — I own the whole chain.',
    projects: [
      {
        title: 'Portfolio Platform',
        subtitle: 'Developer Portfolios',
        description: 'A portfolio platform for developers to showcase their work. Features project cards, skill tags, and a minimal document-style aesthetic.',
        tech: ['React', 'TypeScript', 'Tailwind', 'Vite'],
        links: { live: '#', repo: '#' }
      },
      {
        title: 'Link-in-Bio Tool',
        subtitle: 'Personal Branding',
        description: 'A customizable link-in-bio tool for developers. Features theme customization, analytics, and social integrations.',
        tech: ['Next.js', 'TypeScript', 'MongoDB', 'Tailwind'],
        links: { live: '#', repo: '#' }
      }
    ]
  }
];

// ─── Route helpers ───
const domainSlugs: Record<string, string> = {
  'ai-ml': '01',
  'iot-embedded': '02',
  'enterprise-saas': '03',
  'web-fullstack': '04',
};

const slugToDomain = (slug: string) => {
  const id = domainSlugs[slug];
  if (!id) return null;
  return domains.find(d => d.id === id) || null;
};

const domainToSlug = (domain: typeof domains[0]) => {
  const entry = Object.entries(domainSlugs).find(([, v]) => v === domain.id);
  return entry ? entry[0] : null;
};

const getCurrentRoute = () => {
  if (typeof window === 'undefined') return null;
  const path = window.location.pathname;
  const match = path.match(/^\/work\/([\w-]+)$/);
  if (match) {
    return slugToDomain(match[1]);
  }
  return null;
};

const pushRoute = (slug: string | null) => {
  if (typeof window === 'undefined') return;
  const newUrl = slug ? `/work/${slug}` : '/';
  window.history.pushState({ domain: slug }, '', newUrl);
};

const capabilitiesData = [
  {
    id: '01',
    title: 'Languages',
    desc: 'The tools I think in. From low-level C to high-level Python.',
    skills: ['Java', 'Python', 'C', 'TypeScript', 'SQL']
  },
  {
    id: '02',
    title: 'Frontend',
    desc: 'Where pixels meet logic. Interfaces that feel alive.',
    skills: ['React', 'Tailwind', 'HTML/CSS', 'JavaScript', 'Framer Motion']
  },
  {
    id: '03',
    title: 'Backend / Systems',
    desc: 'The machinery underneath. APIs, databases, and firmware.',
    skills: ['Node.js', 'REST APIs', 'MySQL', 'Linux', 'Raspberry Pi']
  },
  {
    id: '04',
    title: 'Workflow',
    desc: 'How I move from idea to deployment without losing my mind.',
    skills: ['Git/GitHub', 'Docker', 'Supabase', 'Vite', 'VS Code']
  }
];

const experienceData = [
  {
    year: 'Jul 2025 — Oct 2025',
    role: 'Software Engineering Intern',
    company: 'Digital Farming & Enterprise',
    desc: 'Built a satellite monitoring dashboard to visualize land and crop data in real time. Developed an Enterprise Management System to track projects and tasks, reducing manual tracking. Designed automated workflows that speeded up task handling.'
  },
  {
    year: '2023 — Present',
    role: 'BE CSE (AIML)',
    company: 'University',
    desc: '3rd year student focusing on Artificial Intelligence and Machine Learning. Strong foundation in Data Structures & Algorithms, building scalable SaaS and IoT products.'
  }
];

const skillColors = [
  'bg-blue-400', 'bg-purple-400', 'bg-cyan-400', 'bg-rose-400',
  'bg-amber-400', 'bg-green-400', 'bg-pink-400', 'bg-indigo-400',
];

// ─── Section Heading ───
const SectionHeading = ({ title, subtitle }: { title: string; subtitle?: string }) => (
  <div className="flex items-center gap-4 md:gap-6 mb-8 md:mb-16">
    <h2 className="font-display text-2xl sm:text-3xl md:text-5xl font-black italic uppercase tracking-tighter">
      {title}
    </h2>
    <div className="h-[1px] flex-grow bg-white/10"></div>
    {subtitle && (
      <span className="font-mono text-[10px] text-white/30 uppercase tracking-widest whitespace-nowrap hidden sm:block">
        {subtitle}
      </span>
    )}
  </div>
);

// ─── Work Section (Accordion Style) ───
const Work = ({ onSelectDomain }: { onSelectDomain: (domain: typeof domains[0]) => void }) => (
  <section id="work" className="py-16 sm:py-24 md:py-32 px-4 sm:px-6 md:px-12 relative">
    <div className="absolute inset-0 bg-grid opacity-10"></div>
    <div className="max-w-[1400px] mx-auto relative z-10">
      <SectionHeading title="Selected Work" subtitle={`${domains.length} Domains`} />

      <div className="flex flex-col lg:flex-row gap-4 h-auto lg:h-[600px]">
        {domains.map((domain, index) => (
          <DomainPanel
            key={domain.id}
            domain={domain}
            index={index}
            onClick={() => onSelectDomain(domain)}
          />
        ))}
      </div>
    </div>
  </section>
);

// ─── Domain Panel ───
const DomainPanel = ({
  domain,
  index,
  onClick,
}: {
  domain: typeof domains[0];
  index: number;
  onClick: () => void;
}) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 1024);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  return (
    <motion.div
      className="relative border border-white/10 bg-surface overflow-hidden group hover-trigger cursor-pointer"
      animate={{
        flex: isHovered || isMobile ? (isMobile ? 1 : 3) : 1,
      }}
      transition={{ type: 'spring', stiffness: 200, damping: 30 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={onClick}
    >
      <div
        className="absolute inset-0 bg-cover bg-center opacity-15 group-hover:opacity-30 transition-opacity duration-700"
        style={{ backgroundImage: `url(${domain.image})` }}
      />
      {isHovered && <div className="scanline"></div>}

      <div className="relative z-10 p-5 sm:p-6 md:p-8 flex flex-col h-full justify-between" style={{ minHeight: isMobile ? '200px' : undefined }}>
        <div className="flex justify-between items-start">
          <span className="font-display text-4xl md:text-6xl font-black italic text-white/10 group-hover:text-accent/20 transition-colors">
            {domain.id}
          </span>
          <div className="p-2.5 md:p-3 border border-white/10 rounded-full bg-black/50 backdrop-blur-sm">
            {domain.icon}
          </div>
        </div>

        <div className="mt-auto">
          <p className="font-mono text-[10px] text-accent uppercase tracking-widest mb-2">
            {domain.tagline}
          </p>
          <h3 className="font-display text-xl sm:text-2xl md:text-3xl font-black italic uppercase tracking-tighter mb-3">
            {domain.name}
          </h3>

          <motion.div
            className="overflow-hidden"
            animate={{
              height: isHovered && !isMobile ? 'auto' : 0,
              opacity: isHovered && !isMobile ? 1 : (isMobile ? 1 : 0),
            }}
            transition={{ duration: 0.4 }}
          >
            <p className="text-xs sm:text-sm text-text-muted leading-relaxed max-w-md mb-5">
              {domain.description}
            </p>
            <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-white/40">
              View Projects
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </div>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
};

// ─── Domain Detail Page ───
const DomainDetail = ({
  domain,
  onBack,
}: {
  domain: typeof domains[0];
  onBack: () => void;
}) => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <div className="min-h-screen">
      {/* Top bar */}
      <div className="fixed top-0 w-full z-50 bg-bg/80 backdrop-blur-md border-b border-white/10">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 md:px-12 py-4 flex items-center justify-between">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-sm text-white/50 hover:text-white transition-colors hover-trigger"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="font-mono text-[10px] uppercase tracking-widest">Back to Work</span>
          </button>
          <span className="font-display text-lg font-black italic uppercase tracking-tighter">
            {domain.name}
          </span>
          <div className="w-20" /> {/* Spacer for centering */}
        </div>
      </div>

      {/* Hero */}
      <section className="pt-24 sm:pt-28 md:pt-32 px-4 sm:px-6 md:px-12 pb-12 sm:pb-16 md:pb-20 border-b border-white/10">
        <div className="max-w-[1400px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8"
          >
            <div className="md:col-span-7">
              <span className="font-mono text-[10px] text-accent uppercase tracking-[0.3em] mb-3 block">{domain.id}</span>
              <h1 className="font-display text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-black italic uppercase tracking-tighter mb-4 md:mb-6">
                {domain.name}
              </h1>
              <p className="text-sm sm:text-base text-text-muted leading-relaxed max-w-xl">
                {domain.description}
              </p>
            </div>
            <div className="md:col-span-5 flex flex-col justify-end">
              <p className="font-mono text-[10px] text-white/30 uppercase tracking-widest mb-2">Projects in this domain</p>
              <p className="font-display text-5xl md:text-7xl font-black italic text-accent">{domain.projects.length}</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Projects */}
      <section className="px-4 sm:px-6 md:px-12 py-12 sm:py-16 md:py-20">
        <div className="max-w-[1400px] mx-auto">
          <div className="space-y-4 md:space-y-6">
            {domain.projects.map((project, idx) => (
              <motion.article
                key={project.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="group border border-white/10 bg-surface hover:border-white/20 transition-colors"
              >
                <div className="p-5 sm:p-6 md:p-8">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-4">
                    <div>
                      <p className="font-mono text-[10px] text-accent uppercase tracking-widest mb-1.5">
                        {project.subtitle}
                      </p>
                      <h3 className="font-display text-xl sm:text-2xl md:text-3xl font-black italic uppercase tracking-tighter group-hover:text-accent transition-colors">
                        {project.title}
                      </h3>
                    </div>
                    <div className="flex gap-3 flex-shrink-0">
                      {project.links.live && (
                        <a
                          href={project.links.live}
                          className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest text-white/40 hover:text-accent transition-colors hover-trigger"
                        >
                          Live <ArrowUpRight className="w-3 h-3" />
                        </a>
                      )}
                      {project.links.repo && (
                        <a
                          href={project.links.repo}
                          className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest text-white/40 hover:text-accent transition-colors hover-trigger"
                        >
                          Repo <ArrowUpRight className="w-3 h-3" />
                        </a>
                      )}
                    </div>
                  </div>
                  <p className="text-xs sm:text-sm text-text-muted leading-relaxed max-w-2xl mb-5">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {project.tech.map(t => (
                      <span
                        key={t}
                        className="px-2.5 py-1 border border-white/10 text-[10px] font-mono uppercase tracking-wider text-white/50"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

// ─── Capabilities Section ───
const Capabilities = () => (
  <section id="capabilities" className="py-16 sm:py-24 md:py-32 px-4 sm:px-6 md:px-12 relative border-t border-white/10">
    <div className="absolute inset-0 bg-grid opacity-10"></div>
    <div className="max-w-6xl mx-auto relative z-10">
      <SectionHeading title="Capabilities" subtitle="Skills & Tools" />

      <div className="space-y-10 md:space-y-16">
        {capabilitiesData.map((cat, idx) => (
          <motion.div
            key={cat.id}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.5, delay: idx * 0.05 }}
            className="flex flex-col md:flex-row gap-4 md:gap-8 md:items-start"
          >
            <div className="md:w-48 flex-shrink-0">
              <div className="font-mono text-[10px] text-accent mb-1">{cat.id}</div>
              <h3 className="font-display text-xl md:text-2xl font-black uppercase italic">{cat.title}</h3>
            </div>
            <p className="md:w-56 text-xs sm:text-sm text-text-muted flex-shrink-0">{cat.desc}</p>
            <div className="flex flex-wrap gap-2">
              {cat.skills.map((skill, i) => (
                <span
                  key={skill}
                  className="flex items-center gap-1.5 px-3 py-1.5 border border-white/10 text-xs font-mono text-white/60 hover:text-white hover:border-white/20 transition-colors hover-trigger"
                >
                  <span className={`w-1.5 h-1.5 rounded-full ${skillColors[i % skillColors.length]}`}></span>
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

// ─── Experience Section ───
const Experience = () => (
  <section id="experience" className="py-32 px-6 md:px-12 relative border-t border-white/10">
    <div className="max-w-[1400px] mx-auto relative z-10">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
        <div className="md:col-span-4">
          <h2 className="font-display text-4xl md:text-6xl font-black italic uppercase tracking-tighter sticky top-32">
            Runtime <br /> History
          </h2>
        </div>
        <div className="md:col-span-8 flex flex-col gap-0">
          {[
            { year: 'JUL 2025 - OCT 2025', role: 'Software Engineering Intern', company: 'Digital Farming & Enterprise', desc: 'Built a satellite monitoring dashboard to visualize land and crop data in real time. Developed an Enterprise Management System to track projects and tasks, reducing manual tracking. Designed automated workflows that speeded up task handling.' },
            { year: '2023 - PRESENT', role: 'BE CSE (AIML)', company: 'University', desc: '3rd year student focusing on Artificial Intelligence and Machine Learning. Strong foundation in Data Structures & Algorithms, building scalable SaaS and IoT products.' }
          ].map((job, idx) => (
            <div key={idx} className="relative pl-8 md:pl-0 border-l border-white/10 md:border-none hover-trigger group">
              <div className="md:grid md:grid-cols-4 gap-8 items-start">
                <div className="md:col-span-1 font-mono text-[10px] text-accent uppercase tracking-widest mb-4 md:mb-0 pt-2 relative">
                  <div className="absolute left-[-37px] md:left-auto md:-right-[21px] top-2 w-2 h-2 bg-bg border border-accent group-hover:bg-accent transition-colors z-10"></div>
                  {job.year}
                </div>
                <div className="md:col-span-3 pb-16 md:border-l md:border-white/10 md:pl-12 relative">
                  <h3 className="font-display text-2xl md:text-4xl font-black italic uppercase tracking-tighter mb-2 text-white/70 group-hover:text-white transition-colors">{job.role}</h3>
                  <p className="font-mono text-xs text-accent uppercase tracking-widest mb-6">{job.company}</p>
                  <p className="font-sans text-sm text-text-muted leading-relaxed max-w-lg">{job.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

// ─── Manifesto ───
const Manifesto = () => {
  return (
    <section id="manifesto" className="py-40 px-6 md:px-12 bg-[#e5e5e5] text-[#050505] relative overflow-hidden flex items-center justify-center min-h-screen">
      <div className="absolute inset-0 bg-grid opacity-5" style={{ filter: 'invert(1)' }}></div>

      {/* Animated Marquee Background */}
      <div className="absolute inset-0 flex flex-col justify-center overflow-hidden opacity-[0.03] pointer-events-none z-0">
        <motion.div
          animate={{ x: [0, -1000] }}
          transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
          className="whitespace-nowrap font-display font-black text-[20vw] uppercase italic leading-none"
        >
          BUILD SHIP REPEAT BUILD SHIP REPEAT BUILD SHIP REPEAT
        </motion.div>
        <motion.div
          animate={{ x: [-1000, 0] }}
          transition={{ repeat: Infinity, duration: 25, ease: "linear" }}
          className="whitespace-nowrap font-serif font-black text-[20vw] uppercase italic leading-none"
        >
          HARDWARE SOFTWARE HARDWARE SOFTWARE HARDWARE SOFTWARE
        </motion.div>
      </div>

      <div className="max-w-6xl mx-auto relative z-10 text-center py-24">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1 }}
          className="flex flex-col items-center justify-center gap-6 md:gap-8"
        >
          <div className="text-4xl md:text-6xl lg:text-7xl leading-[1.2] tracking-tighter">
            <span className="font-sans font-light tracking-normal">I don't just </span>
            <span className="font-mono text-3xl md:text-5xl bg-[#050505] text-[#e5e5e5] px-4 py-2 uppercase mx-2 inline-block -rotate-3 hover:rotate-0 transition-transform duration-300 hover-trigger">code.</span>
          </div>

          <div className="text-6xl md:text-8xl lg:text-9xl leading-[1.1]">
            <span className="font-serif italic font-black text-accent">I connect</span>
          </div>

          <div className="text-5xl md:text-7xl lg:text-9xl leading-[1.1]">
            <span className="font-display font-black uppercase tracking-tighter underline decoration-8 underline-offset-[16px]">worlds.</span>
          </div>

          <div className="text-3xl md:text-5xl lg:text-6xl leading-[1.3] mt-8 flex flex-wrap justify-center items-center gap-x-4 gap-y-2">
            <span className="font-sans font-light">where </span>
            <span className="font-mono font-bold text-accent bg-[#050505]/5 px-3 py-1 rounded-sm">silicon</span>
            <span className="font-sans font-light"> meets </span>
            <span className="font-serif italic font-bold text-5xl md:text-7xl lg:text-8xl">software</span>
          </div>

          <div className="text-2xl md:text-4xl leading-[1.1] mt-4">
            <span className="font-display font-medium uppercase tracking-widest opacity-50">and nothing breaks</span>
          </div>

          <div className="mt-4">
            <span className="font-display font-black italic text-7xl md:text-9xl lg:text-[12rem] uppercase tracking-tighter text-transparent hover-trigger transition-all duration-500 hover:text-[#050505]" style={{ WebkitTextStroke: '2px #050505' }}>
              Ever.
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

// ─── Footer ───
const Footer = () => (
  <footer id="contact" className="relative border-t border-white/10">
    {/* Marquee */}
    <div className="overflow-hidden border-b border-white/10 py-3">
      <div className="flex whitespace-nowrap">
        <div className="marquee-track flex gap-8 text-[10px] font-mono uppercase tracking-[0.3em] text-white/20">
          {Array(4).fill(null).map((_, i) => (
            <span key={i} className="flex gap-8 flex-shrink-0">
              <span>Silicon</span><span className="text-accent">•</span>
              <span>Software</span><span className="text-accent">•</span>
              <span>Ship</span><span className="text-accent">•</span>
              <span>Silicon</span><span className="text-accent">•</span>
              <span>Software</span><span className="text-accent">•</span>
              <span>Ship</span><span className="text-accent">•</span>
            </span>
          ))}
        </div>
      </div>
    </div>

    <div className="px-4 sm:px-6 md:px-12 py-12 sm:py-16 md:py-20">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Circle className="w-2 h-2 text-green-400 fill-green-400 animate-pulse" />
              <span className="font-mono text-[10px] uppercase tracking-widest text-white/40">Operational</span>
            </div>
            <p className="font-mono text-xs text-white/30">
              Based in India.<br />Crafting digital experiences.
            </p>
          </div>

          <div className="sm:col-span-1 lg:col-span-2 lg:text-right">
            <p className="font-mono text-[10px] uppercase tracking-widest text-white/30 mb-4">Let's Talk</p>
            <a
              href="mailto:lokeshverma0609@gmail.com"
              className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black italic tracking-tighter hover:text-accent transition-colors inline-block"
            >
              Got a problem<br />I can solve?
            </a>
          </div>
        </div>

        <div className="mt-12 sm:mt-16 pt-6 border-t border-white/10 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div className="flex gap-3">
            {[
              { icon: <Github className="w-4 h-4" />, href: 'https://github.com/Redefyn-d', label: 'GitHub' },
              { icon: <Linkedin className="w-4 h-4" />, href: 'https://www.linkedin.com/in/lokesh-verma17', label: 'LinkedIn' },
              { icon: <Mail className="w-4 h-4" />, href: 'mailto:lokeshverma0609@gmail.com', label: 'Email' },
            ].map(link => (
              <a
                key={link.label}
                href={link.href}
                target={link.href.startsWith('http') ? '_blank' : undefined}
                rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                className="p-2.5 border border-white/10 hover:border-accent hover:text-accent transition-all hover-trigger"
                aria-label={link.label}
              >
                {link.icon}
              </a>
            ))}
          </div>
          <div className="flex flex-col sm:flex-row gap-2 sm:gap-6 font-mono text-[10px] text-white/20 uppercase tracking-widest">
            <span>&copy; 2026 Lokesh Verma</span>
            <span>Built with React + Vite</span>
          </div>
        </div>
      </div>
    </div>
  </footer>
);

// ─── App ───
export default function App() {
  const [selectedDomain, setSelectedDomain] = useState<typeof domains[0] | null>(() => getCurrentRoute());

  useEffect(() => {
    // Handle browser back/forward
    const handlePopState = () => {
      setSelectedDomain(getCurrentRoute());
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const handleSelectDomain = (domain: typeof domains[0]) => {
    const slug = domainToSlug(domain);
    if (slug) {
      pushRoute(slug);
      setSelectedDomain(domain);
    }
  };

  const handleBack = () => {
    pushRoute(null);
    setSelectedDomain(null);
    setTimeout(() => {
      document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  const handleNavClick = () => {
    if (selectedDomain) {
      pushRoute(null);
      setSelectedDomain(null);
    }
  };

  return (
    <div className="relative min-h-screen selection:bg-accent/30 selection:text-white">
      <div className="bg-noise"></div>
      <CustomCursor />

      {!selectedDomain && <Navbar onNavigate={handleNavClick} />}

      <AnimatePresence mode="wait">
        {selectedDomain ? (
          <motion.div
            key="detail"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <DomainDetail domain={selectedDomain} onBack={handleBack} />
            <Footer />
          </motion.div>
        ) : (
          <motion.div
            key="home"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <main>
              <Hero />
              <Work onSelectDomain={handleSelectDomain} />
              <Capabilities />
              <Experience />
              <Manifesto />
            </main>
            <Footer />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
