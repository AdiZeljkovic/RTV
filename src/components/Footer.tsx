import {
  Facebook,
  Twitter,
  Instagram,
  Youtube,
  CloudRainWind,
} from "lucide-react";
import { Link } from "react-router-dom";
import { LegacyLogo } from "./Logo";

export function Footer() {
  return (
    <footer className="w-full flex flex-col font-sans border-t-4 border-[#0056b3] bg-white">
      {/* Top Section (White Canvas) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12 w-full grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="col-span-1 md:col-span-2 space-y-6">
          <Link to="/" className="inline-block">
            <LegacyLogo className="h-12 sm:h-16 h-" />
          </Link>
          <p className="text-slate-600 text-sm max-w-md leading-relaxed">
            Radio-televizija Federacije Bosne i Hercegovine. Redakcija zadržava
            pravo uređivanja komentara, a za iznesene stavove odgovornost snose
            isključivo autori.
          </p>

          <div className="flex items-center gap-4 text-slate-400">
            <a
              href="#"
              className="w-10 h-10 rounded-full border border-slate-200 flex items-center justify-center hover:bg-[#1877F2] hover:text-white hover:border-[#1877F2] transition-colors"
            >
              <Facebook className="w-4 h-4" />
            </a>
            <a
              href="#"
              className="w-10 h-10 rounded-full border border-slate-200 flex items-center justify-center hover:bg-[#1DA1F2] hover:text-white hover:border-[#1DA1F2] transition-colors"
            >
              <Twitter className="w-4 h-4" />
            </a>
            <a
              href="#"
              className="w-10 h-10 rounded-full border border-slate-200 flex items-center justify-center hover:bg-[#E4405F] hover:text-white hover:border-[#E4405F] transition-colors"
            >
              <Instagram className="w-4 h-4" />
            </a>
            <a
              href="#"
              className="w-10 h-10 rounded-full border border-slate-200 flex items-center justify-center hover:bg-[#FF0000] hover:text-white hover:border-[#FF0000] transition-colors"
            >
              <Youtube className="w-4 h-4" />
            </a>
          </div>
        </div>

        <div className="space-y-4">
          <h4 className="text-slate-900 font-bold uppercase tracking-wider text-sm mb-4">
            Navigacija
          </h4>
          <ul className="space-y-2 text-sm text-slate-600 font-medium">
            <li>
              <Link to="/ftv" className="hover:text-blue-600 transition-colors">
                FTV
              </Link>
            </li>
            <li>
              <Link
                to="/tv-program"
                className="hover:text-blue-600 transition-colors"
              >
                TV program
              </Link>
            </li>
            <li>
              <Link to="/" className="hover:text-blue-600 transition-colors">
                Radio FBiH
              </Link>
            </li>
            <li>
              <Link
                to="/"
                className="hover:text-blue-600 transition-colors text-yellow-500"
              >
                Teletekst
              </Link>
            </li>
          </ul>
        </div>

        <div className="space-y-4">
          <h4 className="text-slate-900 font-bold uppercase tracking-wider text-sm mb-4">
            Informacije
          </h4>
          <ul className="space-y-2 text-sm text-slate-600 font-medium">
            <li>
              <Link to="/" className="hover:text-blue-600 transition-colors">
                Opće informacije
              </Link>
            </li>
            <li>
              <Link to="/" className="hover:text-blue-600 transition-colors">
                Marketing
              </Link>
            </li>
            <li>
              <Link to="/" className="hover:text-blue-600 transition-colors">
                Javne nabavke
              </Link>
            </li>
            <li>
              <Link to="/" className="hover:text-blue-600 transition-colors">
                Uslovi korištenja
              </Link>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Ribbon (Legacy Blue) */}
      <div className="bg-[#0056b3] text-white w-full border-t border-blue-400/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-xs font-semibold tracking-wide opacity-90">
            © {new Date().getFullYear()} Radio-televizija Federacije Bosne i
            Hercegovine. Sva prava zadržana.
          </div>
          <div className="flex gap-4">
            <a
              href="#"
              className="text-xs font-black text-blue-200 hover:text-white transition-colors uppercase tracking-widest"
            >
              BHRT
            </a>
            <a
              href="#"
              className="text-xs font-black text-blue-200 hover:text-white transition-colors uppercase tracking-widest"
            >
              RTRS
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
