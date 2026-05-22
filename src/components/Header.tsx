import { Menu, Search, PlayCircle, Facebook, Twitter, Instagram, Youtube, CloudRainWind } from 'lucide-react';
import { Link } from 'react-router-dom';
import { LegacyLogo } from './Logo';

export function Header() {
  return (
    <header className="flex flex-col w-full shadow-lg z-50 sticky top-0 font-sans">
      {/* Top Utility Bar (White Canvas for the Brand) */}
      <div className="bg-white text-slate-800 w-full border-b border-blue-600/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 sm:py-4 flex justify-between items-center">
          <Link to="/">
            <LegacyLogo className="h-12 sm:h-16 lg:h-20" />
          </Link>
          
          {/* Contextual Utility / Sister Networks */}
          <div className="hidden lg:flex items-center gap-6">
            <div className="flex items-center gap-3 text-[11px] font-bold text-slate-500 tracking-wider uppercase">
              <span className="flex items-center gap-1.5"><CloudRainWind className="w-3.5 h-3.5 text-blue-500"/> 24°C</span>
              <span className="w-1 h-1 rounded-full bg-slate-300"></span>
              <span>Sarajevo</span>
              <span className="w-1 h-1 rounded-full bg-slate-300"></span>
              <span>21.05.2026.</span>
              <span className="flex items-center bg-slate-100 text-slate-700 px-2 py-1 rounded-md font-mono tracking-tight font-bold">
                 14:57
              </span>
            </div>

            <div className="h-5 w-px bg-slate-200"></div>

            <div className="flex items-center gap-3 text-slate-400">
               <a href="#" className="hover:text-[#1877F2] transition-colors"><Facebook className="w-4 h-4" /></a>
               <a href="#" className="hover:text-[#1DA1F2] transition-colors"><Twitter className="w-4 h-4" /></a>
               <a href="#" className="hover:text-[#E4405F] transition-colors"><Instagram className="w-4 h-4" /></a>
               <a href="#" className="hover:text-[#FF0000] transition-colors"><Youtube className="w-4 h-4" /></a>
            </div>
            
            <div className="h-5 w-px bg-slate-200"></div>
            
            <div className="flex gap-2">
              <a href="#" className="text-[11px] font-black text-slate-400 hover:text-blue-700 transition-colors py-1 px-3 rounded-md hover:bg-blue-50 tracking-widest">BHRT</a>
              <a href="#" className="text-[11px] font-black text-slate-400 hover:text-blue-700 transition-colors py-1 px-3 rounded-md hover:bg-blue-50 tracking-widest">RTRS</a>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation Ribbon (Legacy Blue) */}
      <div className="bg-[#0056b3] text-white w-full border-t border-blue-400/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-12 sm:h-14 flex items-center justify-between">
          
          {/* Horizontal Navigation Links */}
          <nav className="flex gap-4 sm:gap-8 text-xs sm:text-sm font-semibold tracking-wide h-full items-center">
            <Link to="/" className="h-full flex items-center border-b-4 border-white pt-1">Start</Link>
            <Link to="/ftv" className="h-full flex items-center border-b-4 border-transparent hover:border-blue-300 opacity-90 hover:opacity-100 transition-all">FTV</Link>
            <Link to="/tv-program" className="h-full flex items-center border-b-4 border-transparent hover:border-blue-300 opacity-90 hover:opacity-100 transition-all hidden sm:flex">TV Program</Link>
            <div className="relative group h-full flex items-center">
              <Link to="/radio-fbih" className="h-full flex items-center border-b-4 border-transparent group-hover:border-blue-300 opacity-90 group-hover:opacity-100 transition-all cursor-pointer">
                Radio FBiH
              </Link>
              <div className="absolute top-full left-0 bg-white shadow-lg rounded-xl flex-col hidden group-hover:flex w-48 border border-slate-100 z-50 text-slate-800">
                <Link to="/radio-fbih" className="px-4 py-3 hover:bg-slate-50 font-semibold border-b border-slate-100 transition-colors">Frekvencije</Link>
                <Link to="/radio-program" className="px-4 py-3 hover:bg-slate-50 font-semibold border-b border-slate-100 transition-colors">Radio program</Link>
                <Link to="/radio-fbih/kontakt" className="px-4 py-3 hover:bg-slate-50 font-semibold transition-colors">Kontakt</Link>
              </div>
            </div>
            <div className="relative group h-full hidden md:flex items-center">
              <span className="h-full flex items-center border-b-4 border-transparent group-hover:border-blue-300 opacity-90 group-hover:opacity-100 transition-all cursor-pointer whitespace-nowrap">
                Opće informacije
              </span>
              <div className="absolute top-full left-0 bg-white shadow-lg rounded-xl flex-col hidden group-hover:flex w-56 border border-slate-100 z-50 text-slate-800">
                <Link to="/opce-informacije/historijat" className="px-4 py-3 hover:bg-slate-50 font-semibold border-b border-slate-100 transition-colors">Historijat</Link>
                <Link to="/opce-informacije/upravni-odbor" className="px-4 py-3 hover:bg-slate-50 font-semibold border-b border-slate-100 transition-colors">Upravni odbor RTVFBiH</Link>
                <Link to="/opce-informacije/frekvencije" className="px-4 py-3 hover:bg-slate-50 font-semibold border-b border-slate-100 transition-colors">Frekvencije</Link>
                <Link to="/opce-informacije/obavijesti" className="px-4 py-3 hover:bg-slate-50 font-semibold border-b border-slate-100 transition-colors">Obavijesti i konkursi</Link>
                <Link to="/opce-informacije/opci-akti" className="px-4 py-3 hover:bg-slate-50 font-semibold transition-colors">Opći akti</Link>
              </div>
            </div>
            <Link to="/marketing" className="h-full flex items-center border-b-4 border-transparent hover:border-blue-300 opacity-90 hover:opacity-100 transition-all hidden lg:flex whitespace-nowrap">Marketing</Link>
            <Link to="/" className="h-full flex items-center border-b-4 border-transparent hover:border-blue-300 opacity-90 hover:opacity-100 transition-all hidden lg:flex whitespace-nowrap">Javne nabavke</Link>
            <Link to="/" className="h-full flex items-center border-b-4 border-transparent hover:border-blue-300 opacity-90 hover:opacity-100 transition-all hidden sm:flex text-yellow-400 whitespace-nowrap">Teletekst</Link>
          </nav>

          {/* Action Callouts */}
          <div className="flex items-center gap-2 sm:gap-4">
            <button className="hidden sm:flex items-center gap-2 bg-red-600 hover:bg-red-500 text-white px-4 py-1.5 rounded-full text-xs font-bold transition-all shadow-md">
              <Youtube className="w-4 h-4" /> FTV YouTube
            </button>
            <button className="p-2 hover:bg-white/10 rounded-full transition-colors text-blue-100 hover:text-white">
              <Search className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>
            <button className="p-2 hover:bg-white/10 rounded-full transition-colors text-blue-100 hover:text-white lg:hidden">
              <Menu className="w-5 h-5 sm:w-6 sm:h-6" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
