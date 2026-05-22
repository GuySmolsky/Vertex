"use client";

import { useEffect, useRef } from "react";
import { useInView, animate } from "framer-motion";

function Counter({ from = 0, to, suffix = "", duration = 2 }: { from?: number, to: number, suffix?: string, duration?: number }) {
  const nodeRef = useRef<HTMLSpanElement>(null);
  const isInView = useInView(nodeRef, { once: true, margin: "-50px" });

  useEffect(() => {
    if (isInView && nodeRef.current) {
      const controls = animate(from, to, {
        duration,
        ease: "easeOut",
        onUpdate(value) {
          if (nodeRef.current) {
            // Format number with commas and max 1 decimal place if needed
            const formatted = value % 1 !== 0 ? value.toFixed(1) : Math.round(value).toString();
            nodeRef.current.textContent = `${formatted}${suffix}`;
          }
        },
      });

      return () => controls.stop();
    }
  }, [from, to, isInView, suffix, duration]);

  return <span ref={nodeRef}>{from}{suffix}</span>;
}

export default function StatsSection() {
  return (
    <section className="py-24 px-8 border-t border-b border-white/5 bg-slate-900/20">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8 divide-y md:divide-y-0 md:divide-x divide-white/10">
        <div className="flex flex-col items-center md:items-start pt-8 md:pt-0 pb-8 md:pb-0 px-4">
          <div className="text-gold font-display text-5xl md:text-6xl font-bold mb-2">
            $<Counter to={2.4} suffix="B" />
          </div>
          <p className="text-slate-400 text-sm uppercase tracking-widest">Assets Under Management</p>
        </div>
        
        <div className="flex flex-col items-center md:items-start pt-8 md:pt-0 pb-8 md:pb-0 px-4 md:pl-12">
          <div className="text-white font-display text-5xl md:text-6xl font-bold mb-2">
            <Counter to={15} suffix="%" />
          </div>
          <p className="text-slate-400 text-sm uppercase tracking-widest">Avg. Yearly Return (10YR)</p>
        </div>
        
        <div className="flex flex-col items-center md:items-start pt-8 md:pt-0 pb-8 md:pb-0 px-4 md:pl-12">
          <div className="text-white font-display text-5xl md:text-6xl font-bold mb-2">
            <Counter to={98} suffix="%" />
          </div>
          <p className="text-slate-400 text-sm uppercase tracking-widest">Client Retention Rate</p>
        </div>
      </div>
    </section>
  );
}
