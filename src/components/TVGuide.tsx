import { TV_PROGRAM } from '../data';
import { Tv, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export function TVGuide() {
  return (
    <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#004e99] to-[#002244] shadow-xl border border-blue-400/20 text-white">
      {/* Decorative TV Icon blur in background */}
      <div className="absolute -left-10 -bottom-10 text-white/5 rotate-[-15deg] pointer-events-none">
         <Tv className="w-64 h-64" />
      </div>

      <div className="relative z-10 p-5 border-b border-white/10 bg-black/10 flex justify-between items-center backdrop-blur-sm">
        <div className="flex items-center gap-2">
          <Tv className="w-5 h-5 text-blue-300" />
          <h3 className="font-bold text-white tracking-wide">TV Program danas</h3>
        </div>
        <Link to="/tv-program" className="text-xs font-bold text-blue-200 hover:text-white flex items-center transition-colors">
          Kompletan program <ChevronRight className="w-3 h-3 ml-1" />
        </Link>
      </div>
      
      <div className="relative z-10 divide-y divide-white/10">
        {TV_PROGRAM.map(show => (
          <div key={show.id} className="flex items-center gap-4 p-4 hover:bg-white/5 transition-colors cursor-pointer group">
            <span className={`font-mono text-lg font-bold w-14 text-right transition-colors ${show.isLive ? 'text-red-400' : 'text-blue-300 group-hover:text-blue-200'}`}>
              {show.time}
            </span>
            <span className={`font-semibold text-sm transition-colors ${show.isLive ? 'text-white' : 'text-blue-50 group-hover:text-white'}`}>
              {show.name}
            </span>
            {show.isLive && (
              <span className="ml-auto bg-red-500/20 text-red-300 text-[10px] uppercase font-black px-2 py-1 rounded border border-red-500/30 shadow-[0_0_10px_rgba(239,68,68,0.3)] animate-pulse">
                Uživo
              </span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
