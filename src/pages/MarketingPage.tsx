import { ArrowLeft, User, Phone, Mail, Printer, Briefcase } from 'lucide-react';
import { Link } from 'react-router-dom';

export function MarketingPage() {
  const prodaja = [
    { name: 'EDINA HERIĆ', phone: '+387 (0)33 462 062, +387 (0)33 461 512', fax: '+387 (0)33 461 514', email: 'edina.heric@rtvfbih.ba' },
    { name: 'DALIDA SELIMOVIĆ', phone: '+387 (0)33 461 513, +387 (0)33 523 025', fax: '+387 (0)33 461 514', email: 'dalida.selimovic@rtvfbih.ba' },
    { name: 'INDIRA SOFIĆ', phone: '+387 (0)33 462 047, +387 (0)33 523 025', fax: '+387 (0)33 455 157', email: 'indira.sofic@rtvfbih.ba' },
    { name: 'ADNAN BALIĆ', phone: '+387 (0)33 461 513, +387 (0)33 523 025', fax: '+387 (0)33 455 157', email: 'adnan.balić@rtvfbih.ba' }
  ];

  return (
    <div className="flex flex-col min-h-screen relative overflow-hidden bg-slate-50">
      <section className="bg-white border-b border-slate-200 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-16">
          <div className="flex flex-col gap-6">
            <Link to="/" className="text-blue-600 hover:text-blue-800 flex items-center gap-2 font-medium w-fit transition-colors rounded-lg hover:bg-blue-50 py-1.5 px-3 -ml-3">
              <ArrowLeft className="w-4 h-4" /> Povratak
            </Link>
            <div className="flex items-center gap-4">
               <div className="bg-blue-600 p-3 rounded-2xl text-white shadow-sm">
                  <Briefcase className="w-8 h-8" />
               </div>
               <h1 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight leading-[1.1]">
                 Marketing
               </h1>
            </div>
            <p className="text-xl text-slate-500 font-medium leading-relaxed max-w-3xl border-t border-slate-100 pt-6">
              Poslovni kontakti za oglašavanje i marketinšku saradnju sa Radio-televizijom Federacije Bosne i Hercegovine.
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">
            
            {/* DIREKTOR & PLAN */}
            <div className="flex-1 space-y-8">
              
              <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-slate-200 shadow-blue-900/5">
                <h3 className="font-bold text-slate-500 uppercase tracking-wider text-sm mb-6 border-b border-slate-100 pb-3">Izvršni direktor</h3>
                <div className="flex items-start gap-5">
                   <div className="bg-slate-50 p-4 rounded-full border border-slate-100 shrink-0">
                      <User className="w-8 h-8 text-blue-600" />
                   </div>
                   <div className="space-y-3">
                      <h4 className="text-xl font-bold text-slate-900">ADNAN BILAL</h4>
                      <div className="space-y-2 text-slate-600 font-medium">
                         <div className="flex items-center gap-3">
                           <Phone className="w-4 h-4 text-slate-400 shrink-0" />
                           <span>+387 (0)33 461 512, +387 (0)33 462 441</span>
                         </div>
                         <div className="flex items-center gap-3">
                           <Printer className="w-4 h-4 text-slate-400 shrink-0" />
                           <span>fax: +387 (0)33 455 157</span>
                         </div>
                         <div className="flex items-center gap-3 text-blue-600">
                           <Mail className="w-4 h-4 text-blue-400 shrink-0" />
                           <a href="mailto:adnan.bilal@rtvfbih.ba" className="hover:underline">adnan.bilal@rtvfbih.ba</a>
                         </div>
                      </div>
                   </div>
                </div>
              </div>

              <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-slate-200">
                <h3 className="font-bold text-slate-500 uppercase tracking-wider text-sm mb-6 border-b border-slate-100 pb-3">Odjel plana i realizacije</h3>
                <div className="flex items-start gap-5">
                   <div className="bg-slate-50 p-3 rounded-full border border-slate-100 shrink-0">
                      <User className="w-6 h-6 text-slate-500" />
                   </div>
                   <div className="space-y-3">
                      <h4 className="text-lg font-bold text-slate-800">ADMIR NUMIĆ</h4>
                      <div className="space-y-2 text-slate-600 text-sm">
                         <div className="flex items-center gap-3">
                           <Phone className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                           <span>+387 (0)33 462 463</span>
                         </div>
                         <div className="flex items-center gap-3">
                           <Printer className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                           <span>fax: +387 (0)33 455 157</span>
                         </div>
                         <div className="flex items-center gap-3">
                           <Mail className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                           <a href="mailto:admir.numic@rtvfbih.ba" className="hover:text-blue-600 hover:underline transition-colors">admir.numic@rtvfbih.ba</a>
                         </div>
                      </div>
                   </div>
                </div>
              </div>

            </div>

            {/* ODJEL PRODAJE */}
            <div className="flex-[1.5]">
              <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-slate-200 h-full">
                 <h3 className="font-bold text-slate-500 uppercase tracking-wider text-sm mb-6 border-b border-slate-100 pb-3">Odjel prodaje</h3>
                 
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                   {prodaja.map((osoba, idx) => (
                     <div key={idx} className="space-y-3">
                        <div className="flex items-center gap-3 mb-2">
                           <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                           <h4 className="font-bold text-slate-800">{osoba.name}</h4>
                        </div>
                        <div className="space-y-2 text-slate-600 text-sm pl-5 border-l-2 border-slate-100">
                           <div className="flex items-start gap-3">
                             <Phone className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                             <span>{osoba.phone}</span>
                           </div>
                           <div className="flex items-start gap-3">
                             <Printer className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                             <span>fax: {osoba.fax}</span>
                           </div>
                           <div className="flex items-start gap-3">
                             <Mail className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                             <a href={`mailto:${osoba.email}`} className="hover:text-blue-600 hover:underline font-medium transition-colors">{osoba.email}</a>
                           </div>
                        </div>
                     </div>
                   ))}
                 </div>

              </div>
            </div>

          </div>

        </div>
      </section>
    </div>
  );
}
