import { ArrowLeft, FileText } from 'lucide-react';
import { Link } from 'react-router-dom';

export function OpceObavijestiPage() {
  const obavijesti = [
    { title: 'Javni poziv, Interni revizor-ekonomist', type: 'Javni poziv' },
    { title: 'Poslovnik, Interni revizor poslovanja-ekonomista', type: 'Poslovnik' },
    { title: 'Javni poziv, Samostalni računovođa-Glavni knjigovođa', type: 'Javni poziv' },
    { title: 'Poslovnik, Samostalni računovođa-glavni knjigovođa', type: 'Poslovnik' },
    { title: 'Javni poziv, Knjigovođa-Računovodstveni tehničar', type: 'Javni poziv' },
    { title: 'Poslovnik, knjigovodstvo, tehničar', type: 'Poslovnik' },
    { title: 'Tehnički sekretar', type: 'Odluka' },
    { title: 'Poslovnik, tehnički sekretar', type: 'Poslovnik' },
  ];

  return (
    <div className="flex flex-col min-h-screen relative overflow-hidden bg-white">
      <section className="bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-16">
          <div className="flex flex-col gap-6">
            <Link to="/" className="text-blue-600 hover:text-blue-800 flex items-center gap-2 font-medium w-fit transition-colors rounded-lg hover:bg-blue-50 py-1.5 px-3 -ml-3">
              <ArrowLeft className="w-4 h-4" /> Povratak
            </Link>
            <h1 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight leading-[1.1]">
              Obavijesti i konkursi
            </h1>
            <p className="text-xl text-slate-500 font-medium leading-relaxed max-w-3xl">
              Javni pozivi, konkursi i obavještenja Javnog RTV servisa.
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid gap-4">
            {obavijesti.map((item, idx) => (
               <div key={idx} className="bg-white border border-slate-200 p-6 rounded-2xl hover:shadow-md hover:border-blue-300 transition-all flex items-start gap-4">
                  <div className="bg-blue-50 p-3 rounded-xl text-blue-600 shrink-0 mt-1">
                     <FileText className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-slate-800 mb-2 leading-snug">
                       <a href="#" className="hover:text-blue-600 hover:underline">{item.title}</a>
                    </h3>
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-500 bg-slate-100 px-2 py-1 rounded-md">
                       {item.type}
                    </span>
                  </div>
               </div>
            ))}
          </div>

        </div>
      </section>
    </div>
  );
}
