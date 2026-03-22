"use client";

import { motion } from "framer-motion";

const projects = [
  { id: 1, title: "Global Stock Processing", category: "Java 21 / Microservices", img: "/projects/global_stock_processing.png" },
  { id: 2, title: "Wealth Management Platform", category: "Spring Boot / Angular", img: "/projects/wealth_management.png" },
  { id: 3, title: "Quote Chain APIs", category: "Spring Cloud / Eureka", img: "/projects/quote_chain_apis.png" },
  { id: 4, title: "Payment Instruction Engine", category: "Event-Driven / Jenkins", img: "/projects/payment_engine.png" },
];

export default function Projects() {
  return (
    <section className="relative min-h-screen bg-zinc-950 py-32 px-6 overflow-hidden">
      {/* Background ambient glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-[500px] bg-indigo-500/20 blur-[150px] rounded-full pointer-events-none opacity-50" />
      
      <div className="container mx-auto relative z-10 max-w-7xl">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="mb-20"
        >
          <h2 className="text-4xl md:text-6xl font-black tracking-tighter text-white mb-6 uppercase">Selected Works</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {projects.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, delay: i * 0.15, ease: "easeOut" }}
              className="group relative rounded-3xl overflow-hidden border border-white/5 bg-white/5 backdrop-blur-xl transition-all duration-500 hover:bg-white/10 hover:border-white/20 hover:-translate-y-2 cursor-pointer shadow-2xl"
            >
              <div className={`w-full aspect-[4/3] bg-zinc-900 border-b border-white/5 relative flex items-center justify-center overflow-hidden`}>
                <img src={project.img} alt={project.title} className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:scale-105 group-hover:opacity-100 transition-all duration-1000 ease-out" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-80 group-hover:opacity-40 transition-opacity duration-700 pointer-events-none" />
              </div>
              <div className="absolute bottom-0 inset-x-0 p-8 bg-gradient-to-t from-black/90 via-black/60 to-transparent">
                <p className="text-indigo-300 text-xs md:text-sm font-semibold mb-2 uppercase tracking-widest">{project.category}</p>
                <h3 className="text-2xl md:text-4xl font-bold text-white group-hover:text-indigo-100 transition-colors duration-300 drop-shadow-lg">{project.title}</h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
