import { RadioReceiver, Activity } from 'lucide-react';

export function RadioFBiHPage() {
  const frequencies = [
    { title: 'Vlašić', freq: '89,3 MHz', coverage: 'Pokriva FM signalom skoro cijelo područje općina: Bosanski Brod, Derventa, Srbac, Bosanski Šamac, Modriča, Odžak, Orašje, Pelagićevo, Doboj, Tešanj, Prnjavor, Laktaši, Lukavac, Banovići, Trnovo, Vitez, Novi Travnik, Busovača, Kiseljak, Zenica, Kakanj, Visoko, Sarajevo (šire), Ilijaš, Bugojno...' },
    { title: 'Majevica (Lipik)', freq: '98,9 MHz', coverage: 'Pokriva veći dio općina Srebrenik, Lukavac, Živinice i manji dio općina Tuzla, Brčko, Bijeljina, Lopare, Banovići, Gračanica, Gradačac, Šekovići, Kalesija, Ugljevik, Teočak, Čelić i Kladanj.' },
    { title: 'Velika Gomila', freq: '95,7 MHz', coverage: 'Pokriva općinu Cazin, veći dio općina Bihać, Velika Kladuša, Bužim, Sanski Most, Bosanska Krupa, te manji dio općine Bosanski Petrovac.' },
    { title: 'Fortica', freq: '91,7 MHz', coverage: 'Pokriva grad Mostar i dijelove općina Čitluk, Široki Brijeg i Čapljina.' },
    { title: 'Hadžića Brdo', freq: '99,5 MHz', coverage: 'Pokriva općinu Goražde i dijelove općina Rogatica, Višegrad, Rudo, Čajniće, Foča.' },
    { title: 'Hum', freq: '95,7 MHz', coverage: 'Pokriva područje Grada Sarajeva (Stari Grad, Centar, Novi Grad, Novo Sarajevo) i općine Ilidža, Vogošća, Ilijaš, kao i dijelove općina Trnovo, Visoko i Hadžići.' },
    { title: 'Lisin', freq: '94,5 MHz', coverage: 'Pokriva veći dio općina Konjic, Jablanica, kao i manji dio općina Hadžići, Visoko, Vareš i Prozor.' },
    { title: 'Jablanica', freq: '90,0 MHz', coverage: 'Pokriva veći dio općine Jablanica i dio općine Konjic.' },
    { title: 'Tuzla Ilinčica', freq: '88,5 MHz', coverage: 'Pokriva veći dio općine Tuzla i dio općina Živinice, Kalesija, Lukavac, Banovići.' },
    { title: 'Čapljina', freq: '89,1 MHz', coverage: 'Pokriva područje općine Čapljina, kao i dijelove općina Ljubuški, Čitluk, Stolac, Neum, Posušje.' },
    { title: 'Gradačac', freq: '103,5 MHz', coverage: 'Pokriva područje općina Gradačac, Bosanski Šamac, Orašje, Pelagićevo, kao i dijelove općina Srebrenik, Modriča, Odžak, Distrikt Brčko.' },
    { title: 'Kladanj', freq: '94,5 MHz', coverage: 'Pokriva veći dio općine Kladanj, kao dijelove općina Vlasenica, Šekovići, Živinice, Olovo.' },
    { title: 'Drežnica', freq: '95,7 MHz', coverage: 'Pokriva dio grada Mostara na sjeveru (Potoci, Drežnica, Grabovica).' },
    { title: 'Neum', freq: '102,5 MHz', coverage: 'Pokriva šire područje Neuma.' },
    { title: 'Tušnica', freq: '92,5 MHz', coverage: 'Pokriva općine Livno, Tomislavgrad, Kupres, Glamoč, Bosansko Grahovo i dijelove općina Posušje i Grude.' }
  ];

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
                   Radio FBiH.
                 </h1>
              </div>
              <p className="text-lg md:text-xl text-slate-500 font-medium leading-relaxed">
                Frekvencije i FM signalom pokrivena područja općina.
              </p>
            </div>
            
            <div className="flex-shrink-0">
               <div className="bg-blue-50 border border-blue-100 text-blue-700 font-bold px-6 py-3 rounded-2xl shadow-sm flex items-center gap-3">
                 <Activity className="w-5 h-5" /> Uživo na frekvencijama
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* CONTENT SECTION */}
      <section className="py-12 md:py-16 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          <div className="mb-10 max-w-4xl">
             <h2 className="text-2xl font-bold text-slate-900 mb-4">FM signalom pokrivamo sljedeća područja općina</h2>
             <p className="text-slate-600">Dati su emisioni objekti sa kojih se emitira FM program Radija Federacije BiH, sa emisionim frekvencijama, kao i područja koja ti emisioni objekti pokrivaju.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {frequencies.map((item, idx) => (
              <div key={idx} className="bg-slate-50 rounded-2xl p-6 border border-slate-200 hover:border-blue-300 transition-colors shadow-sm group">
                <div className="flex items-start justify-between mb-4">
                  <h3 className="font-bold text-xl text-slate-900 leading-tight pr-4">{item.title}</h3>
                  <span className="font-mono font-bold text-blue-600 bg-blue-100 px-3 py-1 rounded-lg text-sm shrink-0 shadow-sm border border-blue-200">
                    {item.freq}
                  </span>
                </div>
                <div className="w-10 h-1 bg-gradient-to-r from-blue-400 to-transparent mb-4 rounded-full"></div>
                <p className="text-slate-600 text-sm leading-relaxed">
                  {item.coverage}
                </p>
              </div>
            ))}
          </div>

        </div>
      </section>
    </div>
  );
}
