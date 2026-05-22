import { FULL_RADIO_PROGRAM_TODAY } from '../data';
import { Tv, Play, Calendar, Search, ChevronRight, Radio } from 'lucide-react';
import { useState } from 'react';

export function RadioProgramPage() {
  const [activeDay, setActiveDay] = useState('Četvrtak');
  const days = ['Ponedjeljak', 'Utorak', 'Srijeda', 'Četvrtak', 'Petak', 'Subota', 'Nedjelja'];

  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-br from-[#004e99] to-[#002244] text-white relative overflow-hidden">
      {/* Decorative Radio Icon blur in background */}
      <div className="absolute top-1/4 right-0 text-white/5 rotate-[-15deg] pointer-events-none translate-x-1/3">
         <Radio className="w-[800px] h-[800px]" />
      </div>

      <section className="relative z-10 border-b border-white/10 bg-black/10 backdrop-blur-sm pt-8 pb-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="flex flex-col md:flex-row md:items-center gap-4">
                <div className="bg-blue-600/20 p-3 rounded-2xl border border-blue-500/30 w-fit">
                   <Radio className="w-8 h-8 text-blue-300" />
                </div>
                <h1 className="text-3xl md:text-4xl font-black text-white tracking-tight">
                  Radio Program
                </h1>
              </div>
              
              <div className="flex items-center gap-2 text-blue-200 text-sm font-medium bg-white/5 border border-white/10 px-4 py-2.5 rounded-xl shadow-sm backdrop-blur-md w-fit">
                <Calendar className="w-4 h-4 text-blue-300" />
                Danas: 21. Maj 2026.
              </div>
            </div>

            {/* Days Selector */}
            <div className="flex items-center gap-2 overflow-x-auto scrollbar-hide pt-2">
              {days.map((day) => (
                <button 
                  key={day}
                  onClick={() => setActiveDay(day)}
                  className={`whitespace-nowrap px-6 py-2.5 rounded-xl text-sm font-bold transition-all ${
                    activeDay === day
                    ? 'bg-blue-600 text-white shadow-md shadow-blue-900/50 border border-blue-500' 
                    : 'bg-white/5 text-blue-100 border border-white/10 hover:border-white/30 hover:bg-white/10'
                  }`}
                >
                  {day}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CONTENT SECTION */}
      <section className="relative z-10 py-8 flex-1">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-black/20 rounded-3xl shadow-2xl border border-white/10 overflow-hidden backdrop-blur-md">
              <div className="divide-y divide-white/5">
                {FULL_RADIO_PROGRAM_TODAY.map((show, idx) => (
                  <div key={show.id} className="group relative">
                    {/* Current show highlight */}
                    {show.isLive && (
                      <div className="absolute inset-y-0 left-0 w-1 bg-red-500 z-10 shadow-[0_0_10px_rgba(239,68,68,0.8)]"></div>
                    )}

                    <div className={`relative z-10 flex flex-col md:flex-row md:items-center p-6 gap-6 transition-colors ${show.isLive ? 'bg-white/5' : 'hover:bg-white/5'}`}>
                      
                      {/* Time Column */}
                      <div className="flex md:flex-col items-center gap-3 md:gap-1 md:w-28 shrink-0 justify-between md:justify-start">
                        <span className={`font-mono text-3xl font-black transition-colors ${show.isLive ? 'text-red-400' : 'text-blue-300 group-hover:text-blue-200'}`}>
                          {show.time}
                        </span>
                        {show.isLive ? (
                          <span className="bg-red-500/20 text-red-300 border border-red-500/30 text-[10px] uppercase font-black px-2.5 py-1 rounded-md animate-pulse shadow-[0_0_10px_rgba(239,68,68,0.3)]">
                            Uživo
                          </span>
                        ) : (
                          <span className="text-blue-200/50 text-xs font-bold font-mono bg-white/5 px-2.5 py-1 rounded-md">
                            {show.durationMinutes} min
                          </span>
                        )}
                      </div>

                      {/* Content Column */}
                      <div className="flex-1 min-w-0 flex flex-col justify-center">
                         <div className="flex items-center gap-3 mb-1.5">
                            <span className="text-xs font-bold uppercase tracking-wider text-blue-200 bg-white/10 px-2 py-0.5 rounded">
                              {show.category}
                            </span>
                         </div>
                         <h3 className={`text-xl font-bold tracking-tight mb-2 transition-colors ${show.isLive ? 'text-white' : 'text-blue-50 group-hover:text-white'}`}>
                           {show.name}
                         </h3>
                         {show.description && (
                           <p className="text-blue-200/70 text-sm leading-relaxed max-w-2xl">
                             {show.description}
                           </p>
                         )}
                      </div>

                      {/* Actions */}
                      <div className="hidden sm:flex items-center gap-3 shrink-0">
                        {show.isLive ? (
                          <button className="flex items-center gap-2 bg-red-600 hover:bg-red-500 text-white px-5 py-2.5 rounded-full text-sm font-bold transition-all shadow-md shadow-red-900/50">
                            <Play className="w-4 h-4 fill-current" /> Slušaj
                          </button>
                        ) : (
                          <button className="w-10 h-10 rounded-full border border-white/20 text-blue-200 flex items-center justify-center hover:bg-white/10 hover:text-white hover:border-white/40 transition-colors">
                            <ChevronRight className="w-5 h-5" />
                          </button>
                        )}
                      </div>

                    </div>
                  </div>
                ))}
              </div>
            </div>
        </div>
      </section>
    </div>
  );
}
