import React, { useState, useEffect } from 'react';
import { 
  User, Briefcase, Award, GraduationCap, Mail, Phone, MapPin, 
  CheckCircle2, ExternalLink, Download, Menu, X, ChevronRight,
  ShieldCheck, Zap, Activity, Code2, Database, Globe
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Experience from './components/Experience';
import About from './components/About';

const Section = ({ title, icon: Icon, children, id }) => (
  <motion.section 
    id={id}
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.6 }}
    className="py-16 px-4 md:px-8 max-w-6xl mx-auto"
  >
    <div className="flex items-center gap-3 mb-10">
      <div className="p-2 bg-primary/10 text-primary rounded-lg">
        <Icon size={28} />
      </div>
      <h2 className="section-title !mb-0">{title}</h2>
    </div>
    {children}
  </motion.section>
);


const SkillPill = ({ label }) => (
  <motion.span 
    whileHover={{ scale: 1.05 }}
    className="pill"
  >
    {label}
  </motion.span>
);

const App = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [formStatus, setFormStatus] = useState({ state: 'idle', message: '' });

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setFormStatus({ state: 'submitting', message: '' });
    const formData = new FormData(e.target);

    try {
      const res = await fetch("https://formsubmit.co/ajax/abdulhameed18477@gmail.com", {
        method: "POST",
        body: formData
      });
      const data = await res.json();
      
      if (data.success) {
        setFormStatus({ state: 'success', message: "Message sent successfully! I'll get back to you soon." });
        e.target.reset(); // clear form
      } else {
        setFormStatus({ state: 'error', message: "Oops! Something went wrong. Please try again later." });
      }
    } catch (error) {
      setFormStatus({ state: 'error', message: "Network error. Please check your connection and try again." });
    }
  };

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Experience', href: '#experience' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact', href: '#contact' }
  ];

  const skills = [
    "AWS Connect", "JIRA", "Azure DevOps", "Zephyr", "Tricentis Tosca", 
    "Functional Testing", "Regression Testing", "Integration Testing", 
    "API Testing", "UAT", "Smoke Testing", "Sanity Testing", 
    "Performance Testing", "Agile", "SDLC", "STLC", 
    "Insurance Domain", "Contact Center Domain"
  ];

  return (
    <div className="min-h-screen font-sans selection:bg-primary selection:text-white overflow-x-hidden">
      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white/80 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-5'}`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-4"
          >
            <img 
              src="/ha.jpeg" 
              alt="Abdul Hameed A" 
              className="w-10 h-10 rounded-full object-cover object-top border-2 border-primary shadow-sm" 
            />
            <div className="flex items-center gap-2">
              <a 
                href="https://www.linkedin.com/in/abdul-hameed2706" 
                target="_blank" 
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="text-slate-400 hover:text-blue-600 transition-colors"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
              </a>
              <a 
                href="https://mail.google.com/mail/?view=cm&fs=1&to=abdulhameed18477@gmail.com" 
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Email"
                className="text-slate-400 hover:text-primary transition-colors"
              >
                <Mail size={20} />
              </a>
            </div>
          </motion.div>

          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href}
                className="text-sm font-medium text-slate-600 hover:text-primary transition-colors"
              >
                {link.name}
              </a>
            ))}
            <a 
              href="/ABDULHAMEED_RESUME.pdf" 
              download="Abdul_Hameed_Resume.pdf"
              className="bg-primary text-white px-6 py-2.5 rounded-full text-sm font-semibold hover:bg-dark-blue transition-all flex items-center gap-2 shadow-lg shadow-primary/20"
            >
              <Download size={16} />
              Resume
            </a>
          </div>

          <button className="md:hidden text-dark-blue" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-white border-b border-slate-100 overflow-hidden"
            >
              <div className="flex flex-col p-6 gap-4">
                {navLinks.map((link) => (
                  <a 
                    key={link.name} 
                    href={link.href}
                    onClick={() => setIsMenuOpen(false)}
                    className="text-lg font-medium text-slate-600"
                  >
                    {link.name}
                  </a>
                ))}
                <a 
                  href="/ABDULHAMEED_RESUME.pdf" 
                  download="Abdul_Hameed_Resume.pdf"
                  className="bg-primary text-white px-6 py-3 rounded-xl text-center font-bold mt-4 flex items-center justify-center gap-2 shadow-lg shadow-primary/20"
                >
                  <Download size={18} />
                  Download Resume
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6 max-w-7xl mx-auto overflow-hidden">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            
            <h1 className="text-5xl md:text-7xl font-extrabold text-dark-blue leading-[1.1] mb-6">
              ABDUL <br />
              <span className="text-primary">HAMEED A</span>
            </h1>
            <p className="text-xl text-slate-500 mb-8 max-w-md font-medium">
              Ensuring high-quality software through structured testing and automation.
            </p>
            <div className="flex flex-wrap gap-4">
              <a 
                href="#contact"
                className="bg-primary text-white px-8 py-4 rounded-2xl font-bold hover:bg-dark-blue transition-all shadow-xl shadow-primary/20 flex items-center gap-3 group"
              >
                Contact me
                <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
          </motion.div>

          {/* Dashboard Inspired Cards */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="grid grid-cols-2 gap-4 relative"
          >
            <div className="col-span-2 card p-6 bg-dark-blue text-white overflow-hidden relative group">
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <ShieldCheck size={120} />
              </div>
              <div className="relative z-10">
                <p className="text-slate-400 text-sm font-medium mb-1 uppercase tracking-wider">Current Role</p>
                <h3 className="text-2xl font-bold">Software Engineer - QA</h3>
                <p className="text-primary-light mt-2 flex items-center gap-2">
                  <Activity size={16} />
                  Active in Automation & IVR Testing
                </p>
              </div>
            </div>

            <div className="card p-6 border-l-4 border-l-primary">
              <div className="p-2 bg-primary/10 text-primary rounded-lg w-fit mb-4">
                <Zap size={24} />
              </div>
              <h4 className="text-3xl font-bold text-dark-blue">4+</h4>
              <p className="text-slate-500 text-sm font-medium">Years Experience</p>
            </div>

            <div className="card p-6 border-l-4 border-l-accent">
              <div className="p-2 bg-accent/10 text-accent rounded-lg w-fit mb-4">
                <Award size={24} />
              </div>
              <h4 className="text-lg font-bold text-dark-blue leading-tight">ISTQB</h4>
              <p className="text-slate-500 text-sm font-medium">Certified Tester</p>
            </div>

            <div className="card p-6 flex flex-col justify-center items-center text-center">
              <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mb-3">
                <CheckCircle2 size={24} />
              </div>
              <p className="font-bold text-dark-blue">Agile</p>
              <p className="text-xs text-slate-500 font-medium uppercase tracking-tight">Practitioner</p>
            </div>
            
            <div className="card p-6 flex flex-col justify-center items-center text-center">
              <div className="w-12 h-12 bg-amber-100 text-amber-600 rounded-full flex items-center justify-center mb-3">
                <Code2 size={24} />
              </div>
              <p className="font-bold text-dark-blue">Automation</p>
              <p className="text-xs text-slate-500 font-medium uppercase tracking-tight">Expert</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <About id="about" />

      {/* Skills Section */}
      <Section title="Expertise & Tools" icon={Zap} id="skills">
        <div className="card p-8">
          <div className="flex flex-wrap gap-3">
            {skills.map((skill) => (
              <SkillPill key={skill} label={skill} />
            ))}
          </div>
        </div>
      </Section>

      {/* Experience Section */}
      <Experience id="experience" />

      {/* Projects / Highlights */}
      <Section title="Work Highlights" icon={Activity} id="projects">
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { 
              title: "Automation Testing", 
              desc: "Implementation of robust automation suites using Tricentis Tosca to increase test coverage.", 
              icon: Zap,
              tags: ["Tosca", "DEX", "CI/CD"]
            },
            { 
              title: "Amazon Connect", 
              desc: "Specialized testing for IVR & Contact Flow logic in Amazon Connect environments.", 
              icon: Globe,
              tags: ["IVR", "AWS", "Contact Flow"]
            },
            { 
              title: "API Testing", 
              desc: "Validating backend integrations and data flow between services using modern tools.", 
              icon: Database,
              tags: ["REST", "JSON", "Integrations"]
            }
          ].map((project, idx) => (
            <motion.div 
              key={idx}
              whileHover={{ y: -5 }}
              className="card p-6 group"
            >
              <div className="w-12 h-12 bg-primary/10 text-primary rounded-xl flex items-center justify-center mb-5 group-hover:bg-primary group-hover:text-white transition-all">
                <project.icon size={24} />
              </div>
              <h3 className="text-xl font-bold text-dark-blue mb-3">{project.title}</h3>
              <p className="text-slate-500 text-sm mb-6 leading-relaxed">
                {project.desc}
              </p>
              <div className="flex flex-wrap gap-2 mt-auto">
                {project.tags.map(tag => (
                  <span key={tag} className="text-[10px] font-bold uppercase tracking-wider bg-slate-100 px-2 py-0.5 rounded-md text-slate-500">
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Certifications & Education */}
      <div className="bg-slate-100/50 py-10">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12">
          <Section title="Certifications" icon={Award}>
            <div className="space-y-4">
              {[
                "ISTQB Certified Tester (Foundation Level)",
                "Amazon Connect Training (Udemy)",
                "Agile & Scrum (IBM)",
                "Tricentis Tosca Certifications (AS1, AS2, TDS1, TDS2)"
              ].map((cert, idx) => (
                <div key={idx} className="flex items-center gap-3 bg-white p-4 rounded-xl shadow-sm border border-slate-100">
                  <CheckCircle2 size={20} className="text-emerald-500 flex-shrink-0" />
                  <span className="font-medium text-slate-700">{cert}</span>
                </div>
              ))}
            </div>
          </Section>

          <Section title="Education" icon={GraduationCap}>
            <div className="card p-8 border-t-4 border-t-primary">
              <h3 className="text-xl font-bold text-dark-blue">Bachelor of Engineering (EEE)</h3>
              <p className="text-primary font-semibold mt-1">Dr N.G.P Institute of Technology</p>
              <div className="flex justify-between items-center mt-6">
                <span className="text-sm text-slate-500">2017 – 2021</span>
                <span className="bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full text-sm font-bold">
                  CGPA: 7.7
                </span>
              </div>
            </div>
          </Section>
        </div>
      </div>

      {/* Contact Section */}
      <Section title="Get In Touch" icon={Mail} id="contact">
        <div className="grid md:grid-cols-2 gap-12">
          <div>
            <p className="text-lg text-slate-600 mb-10">
              I'm currently open to new opportunities and collaborations. Feel free to reach out through any of these channels.
            </p>
            <div className="space-y-6">
              {[
                { icon: Mail, label: "Email", value: "abdulhameed18477@gmail.com", href: "https://mail.google.com/mail/?view=cm&fs=1&to=abdulhameed18477@gmail.com", target: "_blank", rel: "noopener noreferrer" },
                { icon: Phone, label: "Phone", value: "+91 7904136186", href: "tel:+917904136186" },
                { icon: MapPin, label: "Location", value: "Coimbatore, Tamil Nadu", href: "#" }
              ].map((item, idx) => (
                <a 
                  key={idx} 
                  href={item.href}
                  target={item.target || "_self"}
                  rel={item.rel || ""}
                  className="flex items-center gap-5 group"
                >
                  <div className="w-12 h-12 bg-white rounded-2xl shadow-sm border border-slate-100 flex items-center justify-center text-slate-400 group-hover:text-primary group-hover:border-primary/30 transition-all">
                    <item.icon size={22} />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">{item.label}</p>
                    <p className="text-lg font-semibold text-dark-blue group-hover:text-primary transition-colors">{item.value}</p>
                  </div>
                </a>
              ))}
            </div>
          </div>
          
          <div className="card p-8">
            <form 
              onSubmit={handleFormSubmit}
              className="space-y-4"
            >
              {/* FormSubmit configurations */}
              <input type="hidden" name="_subject" value="New Contact Message from Portfolio!" />
              <input type="hidden" name="_template" value="table" />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm font-semibold text-slate-600 ml-1">Name</label>
                  <input 
                    type="text" 
                    id="name"
                    name="name" 
                    required 
                    placeholder="Your Name" 
                    className="w-full bg-slate-50 border border-slate-100 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all" 
                    disabled={formStatus.state === 'submitting'}
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-semibold text-slate-600 ml-1">Email</label>
                  <input 
                    type="email" 
                    id="email"
                    name="email" 
                    required 
                    placeholder="Your Email" 
                    className="w-full bg-slate-50 border border-slate-100 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all" 
                    disabled={formStatus.state === 'submitting'}
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label htmlFor="message" className="text-sm font-semibold text-slate-600 ml-1">Message</label>
                <textarea 
                  id="message"
                  name="message" 
                  required 
                  rows="4" 
                  placeholder="Your Message" 
                  className="w-full bg-slate-50 border border-slate-100 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all resize-none"
                  disabled={formStatus.state === 'submitting'}
                ></textarea>
              </div>
              
              {formStatus.message && (
                <div className={`p-4 rounded-xl text-sm font-semibold ${formStatus.state === 'success' ? 'bg-emerald-50 text-emerald-600 border border-emerald-100' : 'bg-red-50 text-red-600 border border-red-100'}`}>
                  {formStatus.message}
                </div>
              )}

              <button 
                type="submit" 
                disabled={formStatus.state === 'submitting'}
                className="w-full bg-dark-blue text-white font-bold py-4 rounded-xl hover:bg-primary transition-all shadow-lg shadow-dark-blue/10 disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {formStatus.state === 'submitting' ? (
                  <>
                    <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Sending...
                  </>
                ) : (
                  'Send Message'
                )}
              </button>
            </form>
          </div>
        </div>
      </Section>

      {/* Footer */}
      <footer className="py-12 border-t border-slate-100 bg-white">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-slate-400 font-medium">
            © 2026 Abdul Hameed A. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            {/* LinkedIn */}
            <a 
              href="https://www.linkedin.com/in/abdul-hameed2706" 
              target="_blank" 
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="p-2.5 rounded-xl bg-slate-100 text-slate-500 hover:bg-blue-600 hover:text-white transition-all duration-200"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
              </svg>
            </a>
            {/* GitHub */}
            <a 
              href="https://github.com/Abdul-Hameed27199" 
              target="_blank" 
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="p-2.5 rounded-xl bg-slate-100 text-slate-500 hover:bg-slate-800 hover:text-white transition-all duration-200"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
              </svg>
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
