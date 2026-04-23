import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Briefcase, Award, Users } from 'lucide-react';

const About = ({ id }) => {
  return (
    <section id={id} className="py-24 px-6 relative overflow-hidden">

      {/* Background decorative elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 left-10 w-3 h-3 bg-blue-300 rounded-full opacity-30" />
        <div className="absolute top-40 right-20 w-2 h-2 bg-blue-400 rounded-full opacity-20" />
        <div className="absolute bottom-32 left-1/4 w-4 h-4 bg-blue-200 rounded-full opacity-25" />
        <div className="absolute top-1/3 right-1/3 w-2 h-2 bg-purple-300 rounded-full opacity-20" />
        <div className="absolute bottom-20 right-16 w-3 h-3 bg-blue-300 rounded-full opacity-30" />
      </div>

      <div className="max-w-6xl mx-auto">

        {/* Section heading */}
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-blue-600 font-bold tracking-widest text-sm uppercase px-4 py-1 bg-blue-50 rounded-full border border-blue-100"
          >
            Who I Am
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-6 text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight"
          >
            Professional <span className="text-blue-600">Summary</span>
          </motion.h2>
        </div>

        {/* Card + Image composite */}
        <div className="flex justify-center items-center w-full max-w-6xl mx-auto lg:pr-32">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="relative flex flex-col items-center lg:block w-full"
          >

            {/* ─── Left: Content Card ─── */}
            <div className="relative w-full bg-white rounded-3xl shadow-xl overflow-hidden flex z-0">

              {/* Vertical blue accent bar */}
              <div className="w-1.5 lg:w-2 min-h-full bg-gradient-to-b from-blue-600 via-blue-500 to-purple-500 flex-shrink-0 rounded-l-3xl" />

              {/* Card content */}
              <div className="p-8 pb-20 lg:pb-14 lg:p-14 lg:pr-48 flex-1">

                <h3 className="text-2xl font-bold text-slate-900 mb-6">
                  About Me
                </h3>

                <div className="space-y-4 text-slate-600 leading-relaxed text-[16px] max-w-3xl">
                  <p>
                    Highly skilled Software Engineer with{' '}
                    <span className="text-blue-600 font-bold">4 years</span>{' '}
                    of expertise in Automation Testing. Demonstrates a proven
                    track record in designing and implementing efficient testing
                    strategies to ensure high-quality software products.
                  </p>
                  <p>
                    Proficient in various programming languages and experienced
                    with Agile methodologies. Passionate about continuously
                    learning and adapting to new technologies.
                  </p>
                  <p>
                    Possesses strong communication and teamwork skills, enabling
                    effective collaboration with cross-functional teams to deliver
                    successful projects on time.
                  </p>
                </div>

                {/* Highlight chips */}
                <div className="mt-8 flex flex-wrap gap-3">
                  {[
                    { icon: Briefcase, label: '4+ Years Experience' },
                    { icon: Award, label: 'ISTQB Certified' },
                    { icon: Users, label: 'Agile Practitioner' },
                  ].map((item) => (
                    <div
                      key={item.label}
                      className="flex items-center gap-2 px-4 py-2 bg-blue-50 text-blue-700 rounded-full text-sm font-semibold border border-blue-100"
                    >
                      <item.icon size={16} />
                      {item.label}
                    </div>
                  ))}
                </div>

              </div>
            </div>

            {/* ─── Right: Profile Image (overlapping) ─── */}
            <motion.div
              initial={{ opacity: 0, scale: 0.85 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2, ease: 'easeOut' }}
              className="relative z-10 -mt-16 lg:mt-0 lg:absolute lg:top-1/2 lg:right-0 lg:transform lg:-translate-y-1/2 lg:translate-x-1/2 flex-shrink-0 flex justify-center"
            >
              {/* Soft glow behind */}
              <div className="absolute inset-0 m-auto w-52 h-52 lg:w-64 lg:h-64 bg-blue-400/20 rounded-full blur-3xl pointer-events-none" />

              {/* Gradient border ring */}
              <div className="relative p-[5px] rounded-full bg-gradient-to-br from-blue-600 via-blue-400 to-purple-500 shadow-2xl shadow-blue-300/30">
                {/* White inner ring */}
                <div className="p-[4px] rounded-full bg-white">
                  <img
                    src="/ha.jpeg"
                    alt="Abdul Hameed A"
                    className="w-48 h-48 lg:w-60 lg:h-60 rounded-full object-cover object-top block"
                  />
                </div>
              </div>


            </motion.div>

          </motion.div>
        </div>

      </div>
    </section>
  );
};

export default About;
