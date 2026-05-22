import { CloudRainWind, FileText, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";

export function MediaWidgets() {
  return (
    <div className="space-y-6">
      {/* Vremenska Prognoza Widget */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#0055a4] to-[#003366] shadow-xl border border-blue-400/20 text-white">
        <div className="absolute -right-6 -bottom-6 text-white/5 pointer-events-none">
          <CloudRainWind className="w-48 h-48" />
        </div>

        <div className="relative z-10 p-5 border-b border-white/10 bg-black/10 flex justify-between items-center backdrop-blur-sm">
          <div className="flex items-center gap-2">
            <CloudRainWind className="w-5 h-5 text-blue-300" />
            <h3 className="font-bold text-white tracking-wide">
              Vrijeme danas
            </h3>
          </div>
          <Link
            to="#"
            className="text-xs font-bold text-blue-200 hover:text-white flex items-center transition-colors"
          >
            Detaljno <ChevronRight className="w-3 h-3 ml-1" />
          </Link>
        </div>

        <div className="relative z-10 p-6 flex items-center justify-between">
          <div>
            <div className="text-5xl font-black tracking-tighter mb-1">
              24<span className="text-3xl text-blue-300">°C</span>
            </div>
            <div className="text-blue-100 font-medium">Sarajevo</div>
          </div>
          <div className="text-right">
            <div className="text-sm font-semibold text-blue-200 mb-1">
              Pretežno oblačno
            </div>
            <div className="text-xs text-blue-300">Vjetar: 12 km/h</div>
            <div className="text-xs text-blue-300">Vlažnost: 65%</div>
          </div>
        </div>
      </div>

      {/* Teletekst Widget */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#004e99] to-[#002244] shadow-xl border border-blue-400/20 text-white">
        <div className="absolute -right-6 -bottom-6 text-white/5 pointer-events-none">
          <FileText className="w-48 h-48" />
        </div>

        <div className="relative z-10 p-5 border-b border-white/10 bg-black/10 flex justify-between items-center backdrop-blur-sm">
          <div className="flex items-center gap-2">
            <FileText className="w-5 h-5 text-blue-300" />
            <h3 className="font-bold text-white tracking-wide">Teletekst</h3>
          </div>
          <Link
            to="#"
            className="text-xs font-bold text-blue-200 hover:text-white flex items-center transition-colors"
          >
            Otvori <ChevronRight className="w-3 h-3 ml-1" />
          </Link>
        </div>

        <div className="relative z-10 p-6 border-b border-white/5 hover:bg-white/5 transition-colors cursor-pointer group">
          <div className="flex items-center justify-between mb-2">
            <span className="bg-red-500 text-white text-[10px] font-black uppercase px-2 py-0.5 rounded">
              Ažurirano
            </span>
            <span className="font-mono text-sm text-blue-200 group-hover:text-white transition-colors">
              Strana 100
            </span>
          </div>
          <h4 className="font-bold text-lg leading-tight group-hover:text-blue-100 transition-colors">
            Pregled najvažnijih vijesti, sportskih rezultata i servisnih
            informacija.
          </h4>
        </div>
      </div>
    </div>
  );
}
