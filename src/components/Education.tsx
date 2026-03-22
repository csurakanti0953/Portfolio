"use client";

import { motion } from "framer-motion";

const degrees = [
  {
    degree: "Master of Science in Computer Science",
    institution: "Florida Atlantic University – Boca Raton, FL",
    date: "Aug 2023 - May 2025",
    gpa: "3.9/4.0"
  },
  {
    degree: "Bachelor of Technology in Computer Science",
    institution: "Vignana Bharathi Institute of Technology – Hyderabad, India",
    date: "June 2018 – June 2022",
    gpa: "3.7/4.0"
  }
];

const certifications = [
  "AWS Certified Developer – Associate",
  "Oracle Certified Professional, Java SE 11 Developer",
  "Advanced Django REST Framework Certification",
  "Data bricks Certified Associate Developer – Apache Spark",
  "REST API Design & Development – Postman"
];

export default function Education() {
  return (
    <section className="py-24 md:py-32 bg-zinc-950 px-6 relative overflow-hidden">
      {/* Background ambient glow */}
      <div className="absolute bottom-0 left-0 w-[800px] h-[600px] bg-purple-900/10 blur-[150px] rounded-full pointer-events-none" />

      <div className="container mx-auto max-w-5xl relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20">
        
        {/* Education column */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-black text-white mb-10 tracking-tight uppercase">
            Education
          </h2>
          <div className="space-y-6">
            {degrees.map((edu, i) => (
              <div key={i} className="bg-gradient-to-br from-white/5 to-transparent border border-white/10 p-8 rounded-3xl hover:border-purple-500/30 transition-colors shadow-2xl">
                <h3 className="text-xl md:text-2xl font-bold text-white mb-2 leading-tight">{edu.degree}</h3>
                <p className="text-purple-300 font-medium text-sm md:text-base mb-6">{edu.institution}</p>
                <div className="flex justify-between items-center text-zinc-400 text-sm font-mono border-t border-white/10 pt-4">
                  <span>{edu.date}</span>
                  <span className="bg-purple-500/10 text-purple-300 px-3 py-1 rounded-full border border-purple-500/20 font-bold">
                    GPA: {edu.gpa}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Certifications column */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <h2 className="text-4xl md:text-5xl font-black text-white mb-10 tracking-tight uppercase">
            Licenses & <span className="text-purple-400">Certs</span>
          </h2>
          <div className="space-y-4">
            {certifications.map((cert, i) => (
              <motion.div 
                key={i}
                whileHover={{ scale: 1.02, x: 8 }}
                className="flex items-center p-5 bg-white/[0.03] border border-white/10 rounded-2xl cursor-default transition-all shadow-lg hover:bg-white/[0.08] hover:border-indigo-500/30"
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-500/20 to-purple-500/20 border border-indigo-500/30 flex items-center justify-center mr-5 shrink-0 shadow-inner">
                  <svg className="w-6 h-6 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <span className="text-zinc-200 font-medium md:text-lg leading-snug">{cert}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  );
}
