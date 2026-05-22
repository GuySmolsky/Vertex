"use client";

import { useEffect, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export default function YieldVisualizer() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const pathLength = useTransform(scrollYProgress, [0, 1], [0.2, 1]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [0.3, 0.8]);
  const y = useTransform(scrollYProgress, [0, 1], [0, 200]);

  return (
    <div ref={containerRef} className="w-full h-full flex items-center justify-center opacity-30">
      <motion.svg
        viewBox="0 0 1000 500"
        className="w-[120%] h-auto absolute right-[-20%] bottom-[-20%]"
        style={{ y }}
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="yieldGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#D4AF37" stopOpacity="0" />
            <stop offset="50%" stopColor="#E5C86C" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#B39129" stopOpacity="1" />
          </linearGradient>
          <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="8" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>
        
        {/* Background Grid */}
        <g stroke="rgba(255,255,255,0.05)" strokeWidth="1">
          {Array.from({ length: 10 }).map((_, i) => (
            <line key={`h-${i}`} x1="0" y1={i * 50} x2="1000" y2={i * 50} />
          ))}
          {Array.from({ length: 20 }).map((_, i) => (
            <line key={`v-${i}`} x1={i * 50} y1="0" x2={i * 50} y2="500" />
          ))}
        </g>

        {/* The Yield Line */}
        <motion.path
          d="M0 450 C 150 400, 250 450, 400 300 S 600 350, 750 150 S 900 100, 1000 50"
          fill="none"
          stroke="url(#yieldGradient)"
          strokeWidth="6"
          filter="url(#glow)"
          style={{ pathLength, opacity }}
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 2, ease: "easeInOut" }}
        />
        
        {/* Fill Under Line */}
        <motion.path
          d="M0 450 C 150 400, 250 450, 400 300 S 600 350, 750 150 S 900 100, 1000 50 L 1000 500 L 0 500 Z"
          fill="url(#yieldGradient)"
          opacity="0.1"
          style={{ opacity: useTransform(scrollYProgress, [0, 1], [0.05, 0.2]) }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.1 }}
          transition={{ duration: 2, delay: 0.5 }}
        />
      </motion.svg>
    </div>
  );
}
