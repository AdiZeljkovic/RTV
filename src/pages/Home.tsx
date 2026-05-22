import { NewsSection } from "../components/NewsSection";
import { MediaWidgets } from "../components/MediaWidgets";
import { TVGuide } from "../components/TVGuide";
import {
  ChevronRight,
  PlaySquare,
  Briefcase,
  FileText,
  Megaphone,
  Users,
  Radio,
  ExternalLink,
  Mic,
  Volume2,
  Maximize,
  Play,
} from "lucide-react";
import { Link } from "react-router-dom";

export function Home() {
  return (
    <div className="flex flex-col">
      {/* 1. HERO SECTION - Full width corporate identity */}
      <section className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-16 flex flex-col md:flex-row items-center gap-10 lg:gap-16">
          <div className="flex-1 space-y-6">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight leading-[1.1]">
              Uvijek uz vas.
              <br className="hidden md:block" />
              <span className="text-blue-700">Vaša televizija i radio.</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-500 font-medium max-w-2xl text-pretty leading-relaxed">
              Radio-televizija Federacije Bosne i Hercegovine svakodnevno donosi
              provjerene informacije, kvalitetan domaći program i sadržaje od
              javnog značaja.
            </p>
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 pt-4">
              <a
                href="https://federalna.ba"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-blue-700 hover:bg-blue-800 text-white font-bold px-6 py-3.5 rounded-xl shadow-lg shadow-blue-700/20 transition-all flex items-center gap-2 w-full sm:w-auto justify-center"
              >
                Portal federalna.ba <ExternalLink className="w-4 h-4" />
              </a>
              <Link
                to="/tv-program"
                className="bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 font-bold px-6 py-3.5 rounded-xl transition-all shadow-sm flex items-center gap-2 w-full sm:w-auto justify-center"
              >
                TV Program danas
              </Link>
            </div>
          </div>

          <div className="flex-1 w-full">
            {/* Federalni Radio Player Visual */}
            <div className="relative aspect-[4/3] sm:aspect-video md:aspect-[4/3] lg:aspect-[1.5] flex flex-col rounded-[2rem] overflow-hidden shadow-2xl flex-shrink-0 border block border-[#2c84ed] group bg-gradient-to-br from-[#1A6FE5] via-[#4AB5FB] to-[#71CAFE]">
              {/* Concentric ripples */}
              <div className="absolute inset-0 overflow-hidden mix-blend-overlay opacity-40">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[200%] h-[200%]">
                  {[...Array(15)].map((_, i) => (
                    <div
                      key={i}
                      className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white"
                      style={{
                        width: `${(i + 1) * 60}px`,
                        height: `${(i + 1) * 60}px`,
                        opacity: 1 - i * 0.05,
                      }}
                    />
                  ))}
                </div>
              </div>

              {/* 3D background F styling */}
              <div className="absolute inset-y-0 right-0 w-3/4 flex items-center justify-end translate-x-1/4 opacity-80 pointer-events-none drop-shadow-[0_20px_20px_rgba(0,0,0,0.15)]">
                <div className="text-[350px] leading-none font-black text-[#CEEEFF] italic transform -skew-x-12 mix-blend-soft-light">
                  F
                </div>
              </div>

              {/* Central Text & Button */}
              <div className="relative flex-1 flex flex-col items-center justify-center text-center p-6 space-y-4">
                <div>
                  <div className="text-white font-medium text-xs sm:text-sm tracking-wide mb-1 opacity-90 drop-shadow-sm">
                    Radio-televizija Federacije Bosne i Hercegovine
                  </div>
                  <h2 className="text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight text-white drop-shadow-md">
                    FEDERALNI RADIO
                  </h2>
                </div>

                <div className="pt-2">
                  <button className="bg-slate-900/60 hover:bg-slate-900/80 backdrop-blur-md border border-white/20 text-white font-medium px-4 py-2 sm:px-5 sm:py-2.5 rounded-xl flex items-center gap-3 transition-colors shadow-xl group-hover:scale-105 duration-300">
                    <div className="w-6 h-6 rounded flex items-center justify-center border border-white/70">
                      <Mic className="w-3.5 h-3.5 text-white" />
                    </div>
                    <span className="tracking-widest text-sm sm:text-base">
                      UŽIVO
                    </span>
                  </button>
                </div>
              </div>

              {/* Bottom Control Bar */}
              <div className="relative h-12 bg-slate-900/60 backdrop-blur-xl flex items-center px-0 w-full mt-auto">
                <button className="h-full px-5 bg-slate-900/80 hover:bg-slate-900 text-white transition-colors flex items-center justify-center border-r-2 border-slate-700/50">
                  <Play className="w-4 h-4 fill-current ml-0.5" />
                </button>

                <div className="flex items-center gap-3 px-4 text-white text-xs font-bold tracking-widest h-full flex-1 hover:bg-white/5 transition-colors cursor-pointer">
                  <Volume2 className="w-4 h-4" />
                  <span className="opacity-90">LIVE</span>
                </div>

                <button className="h-full px-5 text-white/70 hover:text-white transition-colors flex items-center justify-center border-l-2 border-slate-700/50">
                  <Maximize className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. POSLOVNI SERVISI - Minimal Corporate */}
      <section className="bg-slate-900 py-16 lg:py-24 border-t border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight border-b-4 border-blue-600 pb-2 inline-block">
                Poslovni servisi
              </h2>
            </div>
            <p className="text-slate-400 text-base md:text-lg max-w-sm md:text-right font-medium">
              Svi servisi i ključne informacije vezane za rad RTVFBiH pritisnite
              za više detalja.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
            {[
              {
                icon: <Briefcase className="w-6 h-6" />,
                label: "Javne nabavke",
                desc: "Aktivni tenderi i arhiva prošlih nabavki",
              },
              {
                icon: <Megaphone className="w-6 h-6" />,
                label: "Marketing",
                desc: "Zvanični cjenovnici i upute za oglašavanje",
              },
              {
                icon: <FileText className="w-6 h-6" />,
                label: "Konkursi",
                desc: "Otvorena radna mjesta i mogućnosti u RTVFBiH",
              },
              {
                icon: <Users className="w-6 h-6" />,
                label: "O nama",
                link: "/ftv",
                desc: "Struktura, menadžment i zvanični impressum",
              },
            ].map((item, idx) => {
              const inner = (
                <div className="flex flex-col h-full">
                  <div className="w-14 h-14 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center text-blue-500 mb-6 group-hover:scale-110 group-hover:bg-blue-600 group-hover:text-white transition-all duration-300">
                    {item.icon}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-white font-bold text-xl tracking-tight mb-2 group-hover:text-blue-400 transition-colors">
                      {item.label}
                    </h3>
                    <p className="text-slate-400 text-sm leading-relaxed group-hover:text-slate-300 transition-colors">
                      {item.desc}
                    </p>
                  </div>
                  <div className="mt-8 flex items-center text-blue-500 text-sm font-semibold group-hover:text-blue-400">
                    Saznaj više{" "}
                    <ChevronRight className="w-4 h-4 ml-1 transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              );
              const className =
                "p-8 bg-slate-900 border border-slate-800 hover:bg-slate-800/80 hover:border-slate-700 rounded-2xl transition-all duration-300 cursor-pointer block group shadow-sm hover:shadow-xl";

              return item.link ? (
                <Link key={idx} to={item.link} className={className}>
                  {inner}
                </Link>
              ) : (
                <div key={idx} className={className}>
                  {inner}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Main Container (Saopštenja / Sidebar) */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 flex flex-col lg:flex-row gap-8 lg:gap-12 w-full min-w-0">
        {/* Left / Main Content Column */}
        <div className="flex-1 min-w-0">
          {/* News Section (Announcements) */}
          <NewsSection />
        </div>

        {/* Right Sidebar */}
        <aside className="w-full lg:w-80 flex-shrink-0 space-y-8">
          <MediaWidgets />
          <TVGuide />
        </aside>
      </main>

      {/* 4. PROGRAM HIGHLIGHTS - Premium TV Dark Background */}
      <section className="bg-gradient-to-br from-[#0c1328] via-[#111e3c] to-[#0c1328] border-t border-[#1a2b53] py-16 lg:py-24 relative overflow-hidden">
        {/* Abstract background waves / glow */}
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-blue-600/10 rounded-full blur-[120px] pointer-events-none transform translate-x-1/3 -translate-y-1/2"></div>
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-indigo-600/10 rounded-full blur-[100px] pointer-events-none transform -translate-x-1/4 translate-y-1/2"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-6">
            <div>
              <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight border-b-4 border-red-600 pb-2 inline-block">
                Izdvojene emisije
              </h2>
            </div>
            <Link
              to="/tv-program"
              className="text-sm font-bold text-white hover:text-slate-200 uppercase tracking-widest flex items-center gap-2 transition-colors group bg-white/10 hover:bg-white/20 px-5 py-3 rounded-xl backdrop-blur-sm"
            >
              Kompletan TV Program{" "}
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {[
              {
                id: 1,
                tag: "INFORMATIVNI PROGRAM",
                title: "Dnevnik 2",
                img: "https://images.unsplash.com/photo-1495020689067-958852a7765e?auto=format&fit=crop&q=80&w=600",
                time: "Svaki dan u 19:30",
              },
              {
                id: 2,
                tag: "POLITIČKI MAGAZIN",
                title: "Mreža",
                img: "https://images.unsplash.com/photo-1557004396-6d2c49c711ff?auto=format&fit=crop&q=80&w=600",
                time: "Utorak u 20:10",
              },
              {
                id: 3,
                tag: "ZABAVNI PROGRAM",
                title: "Super Recept",
                img: "https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&q=80&w=600",
                time: "Srijeda u 18:00",
              },
            ].map((item) => (
              <div
                key={item.id}
                className="group cursor-pointer flex flex-col h-full rounded-2xl transition-all"
              >
                <div className="aspect-[3/4] sm:aspect-[4/5] bg-slate-800 rounded-2xl overflow-hidden relative shadow-lg">
                  <img
                    src={item.img}
                    alt={item.title}
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-transparent"></div>
                  
                  <div className="absolute top-3 left-3 right-3 flex justify-between items-start">
                    <span className="bg-red-600 text-white text-[10px] sm:text-xs font-black uppercase tracking-widest px-2.5 py-1.5 rounded-md shadow-md">
                      {item.tag}
                    </span>
                  </div>

                  <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-5 flex flex-col justify-end">
                    <h4 className="text-white text-xl sm:text-2xl font-black leading-tight group-hover:text-red-400 transition-colors mb-2">
                      {item.title}
                    </h4>
                    <div className="flex items-center gap-2 text-slate-300 text-xs sm:text-sm font-semibold">
                      <Radio className="w-3.5 h-3.5 text-red-500" />
                      {item.time}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
