import React from 'react';
import { Mail, Phone, User, RadioReceiver } from 'lucide-react';

export function RadioContactPage() {
  return (
    <div className="flex flex-col min-h-screen relative overflow-hidden bg-white">
      {/* HEADER SECTION */}
      <section className="bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <div className="flex items-center gap-3 mb-4">
                 <div className="bg-blue-600 text-white p-3 rounded-2xl shadow-sm">
                   <RadioReceiver className="w-8 h-8" />
                 </div>
                 <h1 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight leading-[1.1]">
                   Kontakt.
                 </h1>
              </div>
              <p className="text-lg md:text-xl text-slate-500 font-medium leading-relaxed">
                Stupite u kontakt sa redakcijama i uredništvom Radija Federacije Bosne i Hercegovine.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CONTENT SECTION */}
      <section className="py-12 md:py-16 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <ContactCard title="RADIO FEDERALNE BiH">
              <ContactItem icon={<User />} label="direktor:" text="Jara Orozović" />
              <ContactItem icon={<Mail />} text="jara.orozovic@rtvfbih.ba" />
              <ContactItem icon={<Phone />} text="+387 (0)33 455 102" />
              
              <div className="space-y-4 mt-6 pt-4 border-t border-slate-100 text-sm">
                <div>
                  <strong className="text-blue-600">1. Informativni program</strong>
                  <div className="text-slate-600 mt-1">radiof2@rtvfbih.ba</div>
                </div>
                <div>
                  <strong className="text-blue-600">2. Zabavno-edukativni program</strong>
                  <div className="text-slate-600 mt-1">Ljiljana Simić • ljiljana.simic@rtvfbih.ba • +387 (0)33 455 135</div>
                </div>
                <div>
                  <strong className="text-blue-600">3. Dokumentarno-dramski program</strong>
                  <div className="text-slate-600 mt-1">Selma Dizdar-Cerović • selmadc@rtvfbih.ba • +387 (0)33 455 152</div>
                </div>
                <div>
                  <strong className="text-blue-600">4. Muzički program</strong>
                  <div className="text-slate-600 mt-1">muzicka.rf@rtvfbih.ba • +387 (0)33 453 230</div>
                </div>
              </div>
            </ContactCard>
          </div>
        </div>
      </section>
    </div>
  );
}

function ContactCard({ title, children }: { title: string, children: React.ReactNode }) {
  return (
    <div className={`bg-white rounded-2xl p-6 shadow-sm border border-slate-100 hover:shadow-md transition-shadow`}>
      <h3 className="font-bold text-slate-800 border-b-2 border-slate-100 pb-3 mb-4">{title}</h3>
      <div className="space-y-4">
         {children}
      </div>
    </div>
  );
}

function ContactItem({ icon, label, text, children }: { icon: React.ReactNode, label?: string, text?: string, children?: React.ReactNode }) {
  return (
    <div className="flex items-start gap-3 text-slate-600 text-sm">
      <div className="w-4 h-4 mt-0.5 text-blue-500 shrink-0">
        {icon && React.cloneElement(icon as React.ReactElement, { size: 16 })}
      </div>
      <div>
        {label && <span className="opacity-80 block mb-0.5">{label}</span>}
        {text && <span className="font-medium text-slate-700">{text}</span>}
        {children && <div className="font-medium text-slate-700">{children}</div>}
      </div>
    </div>
  );
}
