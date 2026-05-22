import { ArrowLeft, Book, Info, Calendar } from 'lucide-react';
import { Link } from 'react-router-dom';

export function OpceOpciAktiPage() {
  const akti = [
    'Zakon o Javnom radiotelevizijskom sistemu Bosne i Hercegovine',
    'Zakon o Javnom RTV servisu Federacije BiH',
    'Statut Radio-televizije Federacije Bosne i Hercegovine',
    'Uređivačka načela/principi Javnog radiotelevizijskog sistema/sustava u Bosni i Hercegovini bosanski / hrvatski / srpski',
    'Pravilnik o radu RTVFBiH',
    'Pravilnik o plaćama i naknadama radnika RTVFBiH',
    'Pravilnik o sistematizaciji radnih mjesta RTVFBiH sa prilozima (Popis radnih mjesta, Pregled radnih mjesta)',
    'Pravilnik o unutrašnjoj organizacionoj strukturi RTVFBiH'
  ];

  const planovi = [
    'Ostvareni programski plan za 2009. godinu',
    'Programski plan za 2010. godinu',
    'Programski plan za 2011. godinu'
  ];

  const revizije = [
    'Izvještaj ovlaštenog revizora o izvršenoj reviziji... 2008.',
    'Izvještaj neovisne revizije za 2009.',
    'Izvještaj neovisne revizije za 2010.',
    'Izvještaj nezavisnog revizora za 2011.',
    'Izvještaj nezavisnog revizora za 2012.',
    'Izvještaj nezavisnog revizora za 2013.',
    'Izvještaj nezavisnog revizora za 2014.',
    'Izvještaj nezavisnog revizora za 2015.',
    'Izvještaj nezavisnog revizora za 2016.',
    'Izvještaj nezavisnog revizora za 2017.',
    'Izvještaj nezavisnog revizora za 2018.',
    'Izvještaj nezavisnog revizora za 2019.',
    'Izvještaj nezavisnog revizora za 2020.',
    'Izvještaj nezavisnog revizora za 2021.',
    'Izvještaj nezavisnog revizora za 2022.',
    'Konačan izvještaj 2023.',
    'Revizorski izvještaj za 2024.'
  ];

  const izvjestaji = Array.from({length: 18}, (_, i) => {
    const year = 2007 + i;
    return `Izvještaj o radu i poslovanju za ${year}. godinu`;
  });

  return (
    <div className="flex flex-col min-h-screen relative overflow-hidden bg-slate-50">
      <section className="bg-white border-b border-slate-200 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-16">
          <div className="flex flex-col gap-6">
            <Link to="/" className="text-blue-600 hover:text-blue-800 flex items-center gap-2 font-medium w-fit transition-colors rounded-lg hover:bg-blue-50 py-1.5 px-3 -ml-3">
              <ArrowLeft className="w-4 h-4" /> Povratak
            </Link>
            <h1 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight leading-[1.1]">
              Opći akti, planovi i izvještaji
            </h1>
            <p className="text-xl text-slate-500 font-medium leading-relaxed max-w-3xl">
              Zakonska regulativa, politike i transparentni izvještaji poslovanja RTVFBiH.
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
            
            <div className="space-y-12">
              {/* Opci akti */}
              <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-slate-200">
                <div className="flex items-center gap-4 mb-6">
                  <div className="bg-indigo-100 text-indigo-600 p-3 rounded-xl"><Book className="w-6 h-6" /></div>
                  <h2 className="text-2xl font-bold text-slate-900">Opći akti</h2>
                </div>
                <ul className="space-y-3">
                  {akti.map((akt, i) => (
                    <li key={i} className="flex gap-3">
                       <span className="text-indigo-400 mt-1 shrink-0">•</span>
                       <a href="#" className="text-slate-700 hover:text-indigo-600 font-medium">{akt}</a>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Planovi */}
              <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-slate-200">
                <div className="flex items-center gap-4 mb-6">
                  <div className="bg-emerald-100 text-emerald-600 p-3 rounded-xl"><Calendar className="w-6 h-6" /></div>
                  <h2 className="text-2xl font-bold text-slate-900">Programski planovi</h2>
                </div>
                <ul className="space-y-3">
                  {planovi.map((plan, i) => (
                    <li key={i} className="flex gap-3">
                       <span className="text-emerald-400 mt-1 shrink-0">•</span>
                       <a href="#" className="text-slate-700 hover:text-emerald-600 font-medium">{plan}</a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="space-y-12">
              {/* Izvjestaji */}
              <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-slate-200">
                <div className="flex items-center gap-4 mb-6">
                  <div className="bg-amber-100 text-amber-600 p-3 rounded-xl"><Info className="w-6 h-6" /></div>
                  <h2 className="text-2xl font-bold text-slate-900">Izvještaji o radu i poslovanju</h2>
                </div>
                
                <div className="flex flex-col sm:flex-row gap-8">
                  <div className="flex-1">
                    <h3 className="font-bold text-slate-500 uppercase tracking-wider text-xs mb-4">Godišnji izvještaji RTVFBiH</h3>
                    <ul className="space-y-3">
                      {izvjestaji.slice(0, 9).map((izv, i) => (
                        <li key={i} className="text-sm">
                           <a href="#" className="text-slate-700 hover:text-blue-600 font-medium">{izv}</a>
                        </li>
                      ))}
                    </ul>
                    <ul className="space-y-3 mt-3">
                      {izvjestaji.slice(9).map((izv, i) => (
                        <li key={i} className="text-sm">
                           <a href="#" className="text-slate-700 hover:text-blue-600 font-medium">{izv}</a>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex-1">
                    <h3 className="font-bold text-slate-500 uppercase tracking-wider text-xs mb-4">Izvještaji nezavisnog revizora</h3>
                    <ul className="space-y-3">
                      {revizije.map((rev, i) => (
                        <li key={i} className="text-sm">
                           <a href="#" className="text-slate-700 hover:text-amber-600 font-medium">{rev}</a>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

              </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}
