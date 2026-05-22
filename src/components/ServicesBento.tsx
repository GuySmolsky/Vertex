"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowUpRight, BarChart2, Shield, Globe2, Briefcase } from "lucide-react";
import clsx from "clsx";

const services = [
  {
    title: "Portfolio Architecture",
    description: "Bespoke investment strategies constructed with mathematical precision and fundamental insight.",
    icon: BarChart2,
    colSpan: "md:col-span-2",
  },
  {
    title: "Risk Mitigation",
    description: "Advanced hedging techniques ensuring capital preservation in volatile markets.",
    icon: Shield,
    colSpan: "md:col-span-1",
  },
  {
    title: "Global Markets Access",
    description: "Direct lines to emerging markets and exclusive private equity opportunities.",
    icon: Globe2,
    colSpan: "md:col-span-1",
  },
  {
    title: "Corporate Advisory",
    description: "Strategic M&A and capital restructuring for ultra-high-net-worth enterprises.",
    icon: Briefcase,
    colSpan: "md:col-span-2",
  },
];

export default function ServicesBento() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });

  return (
    <div 
      ref={containerRef}
      className="grid grid-cols-1 md:grid-cols-3 gap-6"
    >
      {services.map((service, index) => (
        <motion.div
          key={service.title}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.7, delay: index * 0.15, ease: [0.21, 0.47, 0.32, 0.98] }}
          className={clsx(
            "group relative p-8 rounded-3xl glass-panel overflow-hidden cursor-pointer",
            "hover:-translate-y-2 transition-transform duration-500",
            service.colSpan
          )}
        >
          {/* Hover Gradient Effect */}
          <div className="absolute inset-0 bg-gold/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          
          <div className="relative z-10 h-full flex flex-col">
            <div className="p-3 bg-white/5 w-fit rounded-xl border border-white/10 mb-8 text-gold group-hover:scale-110 transition-transform duration-500">
              <service.icon className="w-6 h-6" />
            </div>
            
            <div className="mt-auto">
              <h3 className="text-2xl font-display font-semibold mb-3 text-white group-hover:text-gold transition-colors">
                {service.title}
              </h3>
              <p className="text-slate-400 font-light leading-relaxed max-w-[90%]">
                {service.description}
              </p>
            </div>

            <div className="absolute top-8 right-8 text-white/20 group-hover:text-gold group-hover:rotate-45 transition-all duration-500">
              <ArrowUpRight className="w-6 h-6" />
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
