import React from 'react';
import { Mail, Phone, MapPin, ExternalLink, User, Users, Briefcase } from 'lucide-react';

export function FTVPage() {
  return (
    <div className="flex flex-col">
      {/* 1. HERO SECTION - Full width corporate identity */}
      <section className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-16 flex flex-col md:flex-row items-center gap-10 lg:gap-16">
          <div className="flex-1 space-y-6">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight leading-[1.1]">
              Multimedijalni centar.
              <br className="hidden md:block" />
              <span className="text-blue-700">Pravo na istinu.</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-500 font-medium max-w-2xl text-pretty leading-relaxed">
              Portal federalna.ba donosi najnovije vijesti, live program i ekskluzivne sadržaje u svakom trenutku. Budite informisani, budite prvi.
            </p>
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 pt-4">
              <a
                href="https://federalna.ba"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-blue-700 hover:bg-blue-800 text-white font-bold px-6 py-3.5 rounded-xl shadow-lg shadow-blue-700/20 transition-all flex items-center gap-2 w-full sm:w-auto justify-center"
              >
                Posjetite portal federalna.ba <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div className="flex-1 w-full">
            <div className="relative aspect-[4/3] sm:aspect-video md:aspect-[4/3] lg:aspect-[1.5] flex flex-col rounded-[2rem] overflow-hidden shadow-2xl flex-shrink-0 border block border-[#2c84ed] group bg-gradient-to-br from-[#1A6FE5] via-[#4AB5FB] to-[#71CAFE]">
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

              <div className="absolute inset-y-0 right-0 w-3/4 flex items-center justify-end translate-x-1/4 opacity-80 pointer-events-none drop-shadow-[0_20px_20px_rgba(0,0,0,0.15)]">
                <div className="text-[350px] leading-none font-black text-[#CEEEFF] italic transform -skew-x-12 mix-blend-soft-light">
                  F
                </div>
              </div>

              <div className="relative flex-1 flex flex-col items-center justify-center text-center p-6 space-y-4">
                <div>
                   <div className="bg-white text-blue-700 rounded-2xl p-2 font-black text-4xl sm:text-5xl md:text-6xl leading-none italic tracking-tighter w-20 h-20 sm:w-24 sm:h-24 flex items-center justify-center shadow-lg mx-auto mb-4">
                     F
                   </div>
                  <h2 className="text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight text-white drop-shadow-md">
                    federalna.ba
                  </h2>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. IMPRESSUM SECTION - Light Theme matching Home */}
      <section className="bg-slate-50 relative py-16 md:py-24 border-t border-slate-200">
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="mb-12">
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight border-b-4 border-red-600 pb-2 inline-block">
              Impressum
            </h2>
            <p className="text-slate-500 mt-4 font-medium text-lg max-w-xl">
              Kontakt podaci, uredništva i rukovodstvo RTVFBiH.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        
        {/* Direkcija i Centrala */}
        <div className="bg-slate-900 text-white rounded-2xl p-6 shadow-xl relative overflow-hidden md:col-span-2 lg:col-span-1">
          <div className="absolute top-0 right-0 p-8 opacity-5">
             <div className="text-8xl font-black italic leading-none whitespace-nowrap">FTV</div>
          </div>
          <div className="relative z-10">
            <h3 className="font-bold text-xl mb-6 text-blue-300">Generalni direktor RTVFBiH</h3>
            <div className="space-y-4 mb-8">
              <div className="flex items-center gap-3">
                <User className="w-5 h-5 text-blue-400 shrink-0" />
                <span className="font-bold text-lg">Bakir Hadžiomerović</span>
              </div>
              <div className="flex items-center gap-3 text-slate-300">
                <Phone className="w-5 h-5 shrink-0" />
                <div className="text-sm">
                  <div>+387 (0)33 464 070</div>
                  <div>+387 (0)33 461 101</div>
                </div>
              </div>
              <div className="flex items-center gap-3 text-slate-300 text-sm">
                <Mail className="w-5 h-5 shrink-0" />
                <div>
                  <div>direkcija@rtvfbih.ba</div>
                  <div>press@rtvfbih.ba</div>
                </div>
              </div>
            </div>

            <h3 className="font-bold text-xl mb-4 text-blue-300">UO RTVFBiH</h3>
            <div className="flex items-center gap-3 text-slate-300 text-sm bg-white/5 p-4 rounded-xl">
              <Users className="w-6 h-6 shrink-0 text-blue-400" />
              <div>Daniela Gogić, Medina Mujić, Zoran Krešić, Adnan Huskić</div>
            </div>
          </div>
        </div>

        <ContactCard title="Redakcija federalna.ba">
          <ContactItem icon={<MapPin />} text="Bulevar Meše Selimovića 12, 71000 Sarajevo" />
          <ContactItem icon={<Mail />}>
            <a href="mailto:desk@rtvfbih.ba" className="hover:text-blue-600 transition-colors">desk@rtvfbih.ba</a><br/>
            <a href="mailto:redakcija@federalna.ba" className="hover:text-blue-600 transition-colors">redakcija@federalna.ba</a>
          </ContactItem>
        </ContactCard>

        <ContactCard title="Sektor za programe">
          <ContactItem icon={<User />} label="Izvršni direktor za programe:" text="Ivan Pavković" />
          <ContactItem icon={<Mail />}>
            <a href="mailto:ivan.pavkovic@rtvfbih.ba" className="hover:text-blue-600 transition-colors text-sm">ivan.pavkovic@rtvfbih.ba</a>
          </ContactItem>
          <div className="mt-6 pt-4 border-t border-slate-100">
            <h4 className="font-bold text-slate-800 text-sm mb-3">ODJEL MULTIMEDIJE</h4>
            <ContactItem icon={<User />} label="v.d. urednika:" text="Haris Suljić" />
            <ContactItem icon={<User />} label="tehnički urednik:" text="Adnan Jašarspahić" />
            <ContactItem icon={<Mail />} text="redakcija@federalna.ba" />
          </div>
        </ContactCard>

        <ContactCard title="TV Program RTVFBiH" className="md:col-span-2 lg:col-span-1">
          <ContactItem icon={<User />} label="Urednik TV programa:" text="Željko Tica" />
          <ContactItem icon={<Mail />} text="zeljko.tica@rtvfbih.ba" />
          <ContactItem icon={<Phone />} text="+387 (0)33 461 101" />
          
          <div className="space-y-4 mt-6 pt-4 border-t border-slate-100 text-sm">
            <div>
              <strong className="text-blue-700">1. Informativni program</strong>
              <div className="text-slate-600 mt-1">Mirza Huskić (urednik) • +387 (0)33 461 561</div>
            </div>
            <div>
              <strong className="text-blue-700">2. Zabavni program</strong>
              <div className="text-slate-600 mt-1">Jasmina Jokić Hajrić • jasmina.jokic@rtvfbih.ba • +387 (0)33 455 155</div>
            </div>
            <div>
              <strong className="text-blue-700">3. Dokumentarni program</strong>
              <div className="text-slate-600 mt-1">Namik Kabil • namik.kabil@rtvfbih.ba • +387 (0)33 461 516</div>
            </div>
            <div>
              <strong className="text-blue-700">4. Program za djecu i mlade</strong>
              <div className="text-slate-600 mt-1">Vanja Avdić - Čabrić • +387 (0)33 461 521</div>
            </div>
          </div>
        </ContactCard>

        <ContactCard title="Radijski Program RTVFBiH" className="md:col-span-2 lg:col-span-1">
          <ContactItem icon={<User />} label="Odgovorna urednica:" text="Jara Orozović" />
          <ContactItem icon={<Mail />} text="jara.orozovic@rtvfbih.ba" />
          <ContactItem icon={<Phone />} text="+387 (0)33 455 102" />
          
          <div className="space-y-4 mt-6 pt-4 border-t border-slate-100 text-sm">
            <div>
              <strong className="text-blue-700">1. Informativni program</strong>
              <div className="text-slate-600 mt-1">radiof2@rtvfbih.ba</div>
            </div>
            <div>
              <strong className="text-blue-700">2. Zabavno-edukativni program</strong>
              <div className="text-slate-600 mt-1">Ljiljana Simić • ljiljana.simic@rtvfbih.ba • +387 (0)33 455 135</div>
            </div>
            <div>
              <strong className="text-blue-700">3. Dokumentarno-dramski program</strong>
              <div className="text-slate-600 mt-1">Selma Dizdar-Cerović • selmadc@rtvfbih.ba • +387 (0)33 455 152</div>
            </div>
            <div>
              <strong className="text-blue-700">4. Muzički program</strong>
              <div className="text-slate-600 mt-1">muzicka.rf@rtvfbih.ba • +387 (0)33 453 230</div>
            </div>
          </div>
        </ContactCard>

        <ContactCard title="Proizvodnja i Produkcija" className="md:col-span-2 lg:col-span-1">
          <ContactItem icon={<Briefcase />} label="Glavni producent:" text="Haris Zvizdić" />
          <ContactItem icon={<Mail />} text="haris.zvizdic@rtvfbih.ba" />
          <ContactItem icon={<Phone />} text="+387 (0)33 458 769" />
          
          <div className="space-y-4 mt-6 pt-4 border-t border-slate-100 text-sm">
            <div>
              <strong className="text-blue-700">1. Odsjek za produkciju</strong>
              <div className="text-slate-600 mt-1">Ahmed Humkić (zamjenik) • ahmed.humkic@rtvfbih.ba</div>
              <div className="text-slate-600">Nedim Karalić (zamjenik) • nedim.karalic@rtvfbih.ba</div>
            </div>
            <div>
              <strong className="text-blue-700">2. Odsjek za produkcijski razvoj</strong>
              <div className="text-slate-600 mt-1">Elvir Radeljaš • elvir.radeljas@rtvfbih.ba</div>
            </div>
            <div>
              <strong className="text-blue-700">3. Odsjek za jezike</strong>
              <div className="text-slate-600 mt-1">Jasna Primorac • jasna.primorac@rtvfbih.ba</div>
            </div>
          </div>
        </ContactCard>

        {/* Ostali Sektori */}
        <ContactCard title="Sektor Marketinga">
          <ContactItem icon={<Briefcase />} label="Izvršni direktor:" text="Adnan Bilal" />
          <ContactItem icon={<Mail />} text="adnan.bilal@rtvfbih.ba" />
        </ContactCard>

        <ContactCard title="Komunikacija i Promocija">
          <ContactItem icon={<User />} label="Rukovoditeljica:" text="Adesa Kulenović" />
          <ContactItem icon={<Mail />}>
            ada.kulenovic@rtvfbih.ba<br/>press@rtvfbih.ba
          </ContactItem>
          <ContactItem icon={<Phone />} text="Tel/Fax: +387 (0)33 461 539" />
        </ContactCard>

        <ContactCard title="Ekonomsko-Finansijski Sektor">
          <ContactItem icon={<Briefcase />} label="Izvršni direktor:" text="Džemal Vatreš" />
          <ContactItem icon={<Mail />} text="dzemal.vatres@rtvfbih.ba" />
          <ContactItem icon={<Phone />} text="Tel/Fax: +387 (0)33 461 518" />
        </ContactCard>

        <ContactCard title="Odjel RTV Takse">
          <ContactItem icon={<User />} label="Rukovodilac:" text="Denis Hajdarević" />
          <ContactItem icon={<Mail />} text="denis.hajdarevic@rtvfbih.ba" />
          <ContactItem icon={<Phone />} text="Tel/Fax: +387 (0)33 464 069" />
        </ContactCard>

        <ContactCard title="Sektor Pravnih Poslova">
          <ContactItem icon={<Briefcase />} label="Izvršna direktorica:" text="Melisa Jaramaz Belenji" />
          <ContactItem icon={<Mail />} text="ps@rtvfbih.ba" />
          <ContactItem icon={<Phone />} text="Tel/Fax: +387 (0)33 455 131" />
        </ContactCard>

        <ContactCard title="Odjel za Ljudske Resurse">
          <ContactItem icon={<User />} label="Rukovodilac:" text="Marinko Jozić" />
          <ContactItem icon={<Mail />} text="ljudski.potencijali@rtvfbih.ba" />
        </ContactCard>

      </div>
        </div>
      </section>
    </div>
  );
}

// Interne komponente za čistiji kod
function ContactCard({ title, children, className = '' }: { title: string, children: React.ReactNode, className?: string }) {
  return (
    <div className={`bg-white rounded-2xl p-6 shadow-sm border border-slate-100 hover:shadow-md transition-shadow ${className}`}>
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
        {label && <span className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-0.5">{label}</span>}
        {text && <span className="font-medium text-slate-700">{text}</span>}
        {children && <div className="font-medium text-slate-700">{children}</div>}
      </div>
    </div>
  );
}
