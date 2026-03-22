"use client";

import { motion, MotionValue, useTransform } from "framer-motion";

interface OverlayProps {
  progress?: MotionValue<number>;
}

export default function Overlay({ progress }: OverlayProps) {
  // If progress isn't injected, we can't animate correctly, but we'll handle gracefully
  
  // Section 1: 0% -> center. 
  const opacity1 = useTransform(progress || new MotionValue(0), [0, 0.15, 0.25], [1, 1, 0]);
  const y1 = useTransform(progress || new MotionValue(0), [0, 0.25], [0, -100]);

  // Section 2: 30% -> left. 
  const opacity2 = useTransform(progress || new MotionValue(0), [0.2, 0.35, 0.45, 0.55], [0, 1, 1, 0]);
  const x2 = useTransform(progress || new MotionValue(0), [0.2, 0.35, 0.45, 0.55], [-100, 0, 0, -50]);

  // Section 3: 60% -> right. 
  const opacity3 = useTransform(progress || new MotionValue(0), [0.55, 0.65, 0.85, 0.95], [0, 1, 1, 0]);
  const x3 = useTransform(progress || new MotionValue(0), [0.55, 0.65, 0.85, 0.95], [100, 0, 0, 50]);

  if (!progress) return null;

  return (
    <div className="absolute inset-0 pointer-events-none z-10 flex flex-col justify-center container mx-auto px-6 max-w-7xl">
      
      {/* 0% Section - Center */}
      <motion.div 
        style={{ opacity: opacity1, y: y1 }}
        className="absolute inset-x-0 top-1/2 -translate-y-1/2 flex flex-col items-center justify-center p-6"
      >
        <h1 className="text-5xl md:text-8xl font-black tracking-tighter text-white drop-shadow-2xl text-center uppercase leading-tight">
          CHANDRASHEKHAR<br/>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-zinc-200 to-zinc-500 font-bold text-4xl md:text-6xl tracking-tight">Java Backend Developer.</span>
        </h1>
      </motion.div>

      {/* 30% Section - Left */}
      <motion.div 
        style={{ opacity: opacity2, x: x2 }}
        className="absolute inset-y-0 left-0 lg:left-12 flex items-center justify-start p-6 md:p-12 w-full md:w-2/3"
      >
        <h2 className="text-4xl md:text-7xl font-bold tracking-tight text-white drop-shadow-2xl max-w-3xl leading-snug">
          I build scalable<br/>
          <span className="italic font-serif text-zinc-300">enterprise applications.</span>
        </h2>
      </motion.div>

      {/* 60% Section - Right */}
      <motion.div 
        style={{ opacity: opacity3, x: x3 }}
        className="absolute inset-y-0 right-0 lg:right-12 flex items-center justify-end p-6 md:p-12 w-full md:w-2/3"
      >
        <h2 className="text-4xl md:text-7xl font-bold tracking-tight text-white drop-shadow-2xl text-right max-w-3xl leading-snug">
          Powering distributed<br/>
          <span className="text-transparent bg-clip-text bg-gradient-to-l from-indigo-300 to-purple-400">cloud systems.</span>
        </h2>
      </motion.div>

    </div>
  );
}
