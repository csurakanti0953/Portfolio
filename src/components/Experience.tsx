"use client";

import { motion } from "framer-motion";

const experiences = [
  {
    company: "US Bank",
    location: "Minneapolis, MN",
    role: "Java Backend Developer",
    date: "Jan 2024 – Present",
    points: [
      "Designed and developed event-driven, cloud-native microservices using Spring Boot, processing high-volume global stock plans.",
      "Implemented publish-subscribe flows using ActiveMQ and Azure Service Bus with dead-letter queue and idempotency mechanisms.",
      "Built resilient RESTful APIs with pagination, global exception handling, and JWT role-based authentication.",
      "Developed robust Spring Batch jobs with chunk processing for bulk financial data, reducing processing time."
    ]
  },
  {
    company: "Harman Connected Services",
    location: "Bengaluru, India",
    role: "Java Backend Developer",
    date: "Apr 2022 – Jul 2023",
    points: [
      "Built Spring Boot microservices to unify wealth management applications supporting user accounts across partner firms.",
      "Implemented OAuth2-based authentication and role-based authorization using Spring Security.",
      "Applied resiliency patterns like circuit breakers and fault tolerance in distributed microservice environments.",
      "Deployed interactive React and Angular dashboards on AWS S3 with CloudFront for scalable static hosting."
    ]
  },
  {
    company: "Deutsche Bank",
    location: "Bengaluru, India",
    role: "Backend Developer",
    date: "Jan 2021 – Mar 2022",
    points: [
      "Deployed Quote Chain REST API enhancements using Java and Spring Boot microservices.",
      "Enabled microservices discovery using Spring Cloud Config Server and Eureka Server.",
      "Delivered Angular dashboards visualizing AML alerts, anomaly clusters, and transaction risks.",
      "Developed comprehensive unit tests using JUnit and Mockito, resolving critical production defects."
    ]
  },
  {
    company: "Freelance & Academic Projects",
    location: "Remote",
    role: "Software Engineer",
    date: "2019 – 2020",
    points: [
      "Developed Spring Boot microservices for payment instruction processing across multiple workflow stages.",
      "Created unit and integration tests using JUnit, Mockito, and Cucumber for critical payment flows.",
      "Supported CI/CD automation using Jenkins and Git enabling continuous integration."
    ]
  }
];

export default function Experience() {
  return (
    <section className="py-24 md:py-32 bg-zinc-950 px-6 relative">
      <div className="absolute top-1/2 right-0 w-[600px] h-[600px] bg-indigo-900/10 blur-[150px] rounded-full pointer-events-none" />
      
      <div className="container mx-auto max-w-5xl relative z-10">
        <motion.h2 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-black text-white mb-16 tracking-tighter uppercase"
        >
          Professional <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-500">Experience</span>
        </motion.h2>

        <div className="space-y-12 border-l-2 border-zinc-800/80 pl-8 ml-4 md:ml-0">
          {experiences.map((exp, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              className="relative"
            >
              {/* Timeline dot */}
              <div className="absolute -left-[41px] top-1.5 w-5 h-5 bg-gradient-to-br from-indigo-400 to-purple-600 rounded-full border-4 border-zinc-950 shadow-[0_0_15px_rgba(99,102,241,0.6)]" />
              
              <div className="bg-white/[0.03] border border-white/10 rounded-3xl p-6 md:p-8 backdrop-blur-md hover:bg-white/[0.06] hover:border-indigo-500/30 transition-all duration-300 shadow-2xl">
                <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-6">
                  <div>
                    <h3 className="text-2xl font-black text-white tracking-tight">{exp.role}</h3>
                    <p className="text-indigo-300 font-semibold text-lg mt-1">{exp.company} <span className="text-zinc-500 text-sm ml-2 font-normal">({exp.location})</span></p>
                  </div>
                  <div className="mt-4 md:mt-0 text-zinc-300 font-mono text-sm border border-zinc-700 bg-zinc-900 px-4 py-2 rounded-full inline-block self-start shadow-inner">
                    {exp.date}
                  </div>
                </div>
                
                <ul className="space-y-3 text-zinc-400 font-light text-[15px] leading-relaxed">
                  {exp.points.map((point, idx) => (
                    <li key={idx} className="flex items-start">
                      <span className="text-indigo-500/70 mr-3 mt-1 shrink-0">✦</span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
