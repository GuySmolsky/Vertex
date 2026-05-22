import { ArrowRight } from "lucide-react";
import YieldVisualizer from "@/components/YieldVisualizer";
import ServicesBento from "@/components/ServicesBento";
import MarketSidebar from "@/components/MarketSidebar";
import StatsSection from "@/components/StatsSection";

export default function Home() {
  return (
    <main className="relative min-h-screen bg-background">
      {/* Sticky Sidebar */}
      <MarketSidebar />

      <div className="relative z-10 w-full pl-0 lg:pl-64">
        {/* Navigation */}
        <nav className="absolute top-0 left-0 w-full flex justify-between items-center px-8 py-6 z-50">
          <div className="font-display font-bold text-xl tracking-wide text-white">
            VERTEX <span className="text-gold">CAPITAL</span>
          </div>
          <button className="group relative px-6 py-2 bg-white/5 backdrop-blur-md border border-white/10 rounded-full overflow-hidden transition-all hover:bg-white/10">
            <span className="relative z-10 flex items-center gap-2 text-sm font-medium tracking-wide">
              Request Invitation
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </span>
            <div className="absolute inset-0 bg-gold-gradient opacity-0 group-hover:opacity-20 transition-opacity duration-300" />
            <div className="absolute inset-0 -translate-x-full group-hover:animate-[shimmer_1.5s_infinite] bg-gradient-to-r from-transparent via-white/10 to-transparent" />
          </button>
        </nav>

        {/* Hero Section */}
        <section className="relative min-h-screen flex flex-col justify-center px-8 pt-24 pb-12 overflow-hidden">
          <div className="max-w-4xl relative z-10">
            <div className="overflow-hidden mb-6">
              <h1 className="font-display font-bold text-5xl md:text-7xl lg:text-8xl tracking-tight leading-[1.1] text-white">
                YOUR FUTURE,<br />
                <span className="text-transparent bg-clip-text bg-gold-gradient">ARCHITECTED.</span>
              </h1>
            </div>
            <p className="text-slate-400 text-xl md:text-2xl max-w-2xl font-light leading-relaxed">
              Elite Wealth Management for the Digital Age. Precise, data-driven, and relentlessly focused on your growth.
            </p>
          </div>
          
          {/* Background Yield Visualizer */}
          <div className="absolute inset-0 z-0 opacity-50">
            <YieldVisualizer />
          </div>
        </section>

        {/* The Numbers Section */}
        <StatsSection />

        {/* Services Bento Grid */}
        <section className="py-32 px-8">
          <div className="max-w-6xl mx-auto">
            <h2 className="font-display text-3xl md:text-4xl font-semibold mb-12">Our Expertise</h2>
            <ServicesBento />
          </div>
        </section>

        {/* Location Section */}
        <section className="py-32 px-8 relative overflow-hidden bg-slate-900/50 border-t border-white/5">
          <div className="max-w-6xl mx-auto relative z-10 text-center">
            <h2 className="font-display text-4xl md:text-5xl font-bold mb-6">Headquartered in Wall Street, New York.</h2>
            <p className="text-slate-400 text-lg max-w-xl mx-auto mb-10">
              Operating at the center of global finance, providing unparalleled access and insights.
            </p>
            <button className="px-8 py-4 bg-white text-background font-medium rounded-full hover:bg-gold transition-colors">
              Contact Our Office
            </button>
          </div>
        </section>
      </div>
    </main>
  );
}
