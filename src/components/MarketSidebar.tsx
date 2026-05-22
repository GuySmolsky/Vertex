import { TrendingUp, TrendingDown } from "lucide-react";
import clsx from "clsx";

const mockMarkets = [
  { symbol: "S&P 500", value: "5,234.18", change: "+0.84%", up: true },
  { symbol: "NQ 100", value: "18,332.40", change: "+1.12%", up: true },
  { symbol: "VIX", value: "12.84", change: "-4.20%", up: false },
  { symbol: "GOLD", value: "2,184.30", change: "+0.45%", up: true },
  { symbol: "US10Y", value: "4.214%", change: "-0.02%", up: false },
  { symbol: "EUR/USD", value: "1.0842", change: "-0.15%", up: false },
  { symbol: "BTC", value: "68,432.00", change: "+2.30%", up: true },
];

export default function MarketSidebar() {
  return (
    <aside className="hidden lg:flex fixed left-0 top-0 h-screen w-64 border-r border-white/10 bg-black/40 backdrop-blur-3xl z-40 flex-col">
      <div className="p-8 border-b border-white/10">
        <h3 className="text-xs uppercase tracking-widest text-slate-500 font-semibold mb-1">Live Markets</h3>
        <div className="flex items-center gap-2 text-green-400 text-sm">
          <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
          Market Open
        </div>
      </div>
      
      <div className="flex-1 overflow-hidden relative">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background z-10 pointer-events-none" />
        
        {/* Ticker Animation Container */}
        <div className="animate-ticker pt-4">
          {/* Double the list to create a seamless loop */}
          {[...mockMarkets, ...mockMarkets, ...mockMarkets].map((market, i) => (
            <div key={`${market.symbol}-${i}`} className="px-8 py-4 border-b border-white/5 hover:bg-white/5 transition-colors cursor-default">
              <div className="flex justify-between items-center mb-1">
                <span className="font-semibold text-white tracking-wide">{market.symbol}</span>
                {market.up ? (
                  <TrendingUp className="w-4 h-4 text-green-400" />
                ) : (
                  <TrendingDown className="w-4 h-4 text-red-400" />
                )}
              </div>
              <div className="flex justify-between items-baseline">
                <span className="text-slate-300 font-mono text-sm">{market.value}</span>
                <span className={clsx(
                  "font-mono text-xs font-medium",
                  market.up ? "text-green-400" : "text-red-400"
                )}>
                  {market.change}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </aside>
  );
}
