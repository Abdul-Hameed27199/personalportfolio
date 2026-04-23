import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Briefcase, Calendar, MapPin, X, CheckCircle2, ArrowRight } from 'lucide-react';

const experiences = [
  {
    id: 1,
    title: "Software Engineer - QA",
    company: "P3Fusion Inc",
    location: "Coimbatore",
    duration: "Dec 2025 – Present",
    details: [
      "Tested Amazon Connect contact center solutions",
      "Functional testing of IVR, call flows, routing logic",
      "Tested voice, chat, callback features",
      "Integration testing with AWS Lambda, S3, DynamoDB",
      "Defect tracking using JIRA",
      "End-to-end testing of complex workflows"
    ]
  },
  {
    id: 2,
    title: "Software Engineer - QA",
    company: "Expleo Solution Limited",
    location: "Pune",
    duration: "Jan 2023 – May 2024",
    details: [
      "Automation testing using Tricentis Tosca",
      "CI/CD integration for automated test execution",
      "Agile collaboration with cross-functional teams",
      "DEX (Distributed Execution) setup and management",
      "Comprehensive test planning and execution"
    ]
  },
  {
    id: 3,
    title: "Associate Software Engineer - QA",
    company: "Expleo Solution Limited",
    location: "Pune",
    duration: "Jul 2021 – Dec 2022",
    details: [
      "Test case design and execution based on requirements",
      "Functional, regression, and integration testing",
      "Effective defect tracking and reporting",
      "Usage of TQL (Tosca Query Language) for data retrieval"
    ]
  }
];

/* ─── Static grid card ─── */
const ExperienceCard = ({ experience, onClick }) => (
  <div
    onClick={onClick}
    className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100 cursor-pointer group hover:shadow-xl hover:border-blue-200 hover:-translate-y-2 transition-all duration-300 flex flex-col justify-between min-h-[280px]"
  >
    <div>
      <div className="w-14 h-14 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300">
        <Briefcase size={28} />
      </div>
      <h3 className="text-2xl font-bold text-slate-900 leading-tight">
        {experience.title}
      </h3>
      <p className="mt-2 font-semibold text-blue-600 text-lg">
        {experience.company}
      </p>
    </div>

    <div className="mt-8 flex items-center justify-between">
      <div className="flex items-center gap-2 text-slate-500 font-medium text-sm">
        <Calendar size={16} />
        {experience.duration}
      </div>
      <div className="p-2 bg-slate-50 rounded-full text-slate-400 group-hover:bg-blue-50 group-hover:text-blue-600 transition-all">
        <ArrowRight size={20} />
      </div>
    </div>
  </div>
);

/* ─── Modal popup ─── */
const ExperienceModal = ({ experience, onClose }) => {
  // Close on Escape key
  useEffect(() => {
    const handleEsc = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [onClose]);

  // Lock body scroll
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = 'unset'; };
  }, []);

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 md:p-10">
      {/* Backdrop */}
      <motion.div
        className="fixed inset-0 bg-black/40 backdrop-blur-sm"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
        onClick={onClose}
      />

      {/* Modal */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 10 }}
        transition={{ duration: 0.25, ease: 'easeOut' }}
        className="relative z-10 w-full max-w-3xl bg-white rounded-[2.5rem] shadow-2xl overflow-hidden flex flex-col md:flex-row max-h-[90vh]"
      >
        {/* Left — Blue info panel */}
        <div className="md:w-[38%] bg-blue-600 p-8 md:p-12 text-white flex flex-col justify-between overflow-hidden relative flex-shrink-0">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-32 -mt-32 blur-3xl pointer-events-none" />

          <div className="relative z-10">
            <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mb-8">
              <Briefcase size={32} />
            </div>
            <h3 className="text-2xl md:text-3xl font-bold leading-tight mb-2">
              {experience.title}
            </h3>
            <p className="text-lg font-medium text-blue-100">
              {experience.company}
            </p>
          </div>

          <div className="mt-10 space-y-3 relative z-10">
            <div className="flex items-center gap-3 text-blue-100 font-medium text-sm">
              <Calendar size={18} />
              {experience.duration}
            </div>
            <div className="flex items-center gap-3 text-blue-100 font-medium text-sm">
              <MapPin size={18} />
              {experience.location}
            </div>
          </div>
        </div>

        {/* Right — Responsibilities */}
        <div className="md:w-[62%] p-8 md:p-12 overflow-y-auto">
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-5 right-5 p-2 bg-slate-100 hover:bg-slate-200 rounded-full text-slate-500 hover:text-slate-700 transition-colors z-20"
            aria-label="Close"
          >
            <X size={22} />
          </button>

          <h4 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-6">
            Core Responsibilities
          </h4>

          <ul className="space-y-4">
            {experience.details.map((detail, idx) => (
              <motion.li
                key={idx}
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.2, delay: idx * 0.04 }}
                className="flex items-start gap-4 text-slate-600 leading-relaxed"
              >
                <div className="mt-0.5 min-w-[22px] h-[22px] rounded-full bg-blue-50 flex items-center justify-center text-blue-600 flex-shrink-0">
                  <CheckCircle2 size={15} />
                </div>
                {detail}
              </motion.li>
            ))}
          </ul>
        </div>
      </motion.div>
    </div>
  );
};

/* ─── Main section ─── */
const Experience = ({ id }) => {
  const [selectedId, setSelectedId] = useState(null);
  const activeExperience = experiences.find((e) => e.id === selectedId);

  return (
    <section id={id} className="py-24 px-6 bg-slate-50/50">
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-blue-600 font-bold tracking-widest text-sm uppercase px-4 py-1 bg-blue-50 rounded-full border border-blue-100"
          >
            My Professional Path
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="mt-6 text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight"
          >
            Experience <span className="text-blue-600">&</span> Impact
          </motion.h2>
        </div>

        {/* Static Grid — never shifts */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {experiences.map((exp) => (
            <ExperienceCard
              key={exp.id}
              experience={exp}
              onClick={() => setSelectedId(exp.id)}
            />
          ))}
        </div>
      </div>

      {/* Portal-style Modal — completely outside grid flow */}
      <AnimatePresence>
        {selectedId && activeExperience && (
          <ExperienceModal
            experience={activeExperience}
            onClose={() => setSelectedId(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
};

export default Experience;
