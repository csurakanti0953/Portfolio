"use client";

import { motion } from "framer-motion";

export default function Summary() {
  return (
    <section className="relative py-24 md:py-32 px-6 bg-zinc-950 overflow-hidden">
      {/* Subtle grid pattern background */}
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHBhdGggZD0iTTAgMGg0MHY0MEgweiIgZmlsbD0ibm9uZSIvPjxwYXRoIGQ9Ik0wIDM5LjVoNDBWMHptMzkuNSAwVjAlIiBzdHJva2U9InJnYmEoMjU1LDI1NSwyNTUsMC4wMykiIHN0cm9rZS13aWR0aD0iMSIvPjwvc3ZnPg==')] [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))]" />
      
      <div className="container mx-auto max-w-5xl relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-5xl font-black text-white mb-8 tracking-tight uppercase">
            Professional <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-500">Summary</span>
          </h2>
          <div className="prose prose-invert md:prose-lg max-w-none text-zinc-300 leading-relaxed font-light">
            <p className="mb-8 text-xl md:text-2xl font-medium text-white leading-snug">
              Java Developer with 4+ years of experience designing and developing scalable enterprise applications, specializing in Microservices, Event-Driven Architecture, and Cloud Infrastructure.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
              <div className="bg-white/5 border border-white/10 p-8 rounded-3xl backdrop-blur-md shadow-xl hover:bg-white/10 transition-colors">
                <h3 className="text-xl font-bold text-white mb-6 flex items-center">
                  <span className="w-8 h-8 rounded bg-indigo-500/20 text-indigo-400 flex items-center justify-center mr-3">⚒</span>
                  Core Expertise
                </h3>
                <ul className="space-y-4 font-normal text-zinc-400">
                  <li className="flex items-start"><span className="text-indigo-500 mr-2 mt-0.5">▹</span> Java (8–21), Spring Boot, Spring Cloud, REST APIs</li>
                  <li className="flex items-start"><span className="text-indigo-500 mr-2 mt-0.5">▹</span> Event-Driven Systems (Kafka, ActiveMQ, Azure Service Bus)</li>
                  <li className="flex items-start"><span className="text-indigo-500 mr-2 mt-0.5">▹</span> Database & ORM (JPA, Hibernate, Oracle, MongoDB, Cassandra)</li>
                </ul>
              </div>
              <div className="bg-white/5 border border-white/10 p-8 rounded-3xl backdrop-blur-md shadow-xl hover:bg-white/10 transition-colors">
                <h3 className="text-xl font-bold text-white mb-6 flex items-center">
                  <span className="w-8 h-8 rounded bg-purple-500/20 text-purple-400 flex items-center justify-center mr-3">☁</span>
                  Cloud & DevOps
                </h3>
                <ul className="space-y-4 font-normal text-zinc-400">
                  <li className="flex items-start"><span className="text-purple-500 mr-2 mt-0.5">▹</span> AWS (EC2, S3, RDS, Lambda, DynamoDB, CloudWatch)</li>
                  <li className="flex items-start"><span className="text-purple-500 mr-2 mt-0.5">▹</span> Containerization (Docker, Kubernetes)</li>
                  <li className="flex items-start"><span className="text-purple-500 mr-2 mt-0.5">▹</span> CI/CD & Observability (Jenkins, ELK Stack, Splunk, AppDynamics)</li>
                </ul>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
