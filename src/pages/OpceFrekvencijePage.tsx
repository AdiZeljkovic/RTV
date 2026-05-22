import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

export function OpceFrekvencijePage() {
  const predajnici = [
    { no: 1, mjesto: 'Bihać', lokacija: 'Brekovica', naziv: 'FTV', freq: '615,25', kanal: 39 },
    { no: 2, mjesto: 'Mostar', lokacija: 'Fortica', naziv: 'FTV', freq: '189,25', kanal: 7 },
    { no: 3, mjesto: 'Goražde', lokacija: 'H. Brdo', naziv: 'FTV', freq: '647,25', kanal: 43 },
    { no: 4, mjesto: 'Sarajevo', lokacija: 'Hum', naziv: 'FTV', freq: '719,25', kanal: 52 },
    { no: 5, mjesto: 'Tuzla', lokacija: 'Ilinčica', naziv: 'FTV', freq: '711,25', kanal: 51 },
    { no: 6, mjesto: 'Zenica', lokacija: 'Lisac', naziv: 'FTV', freq: '615,25', kanal: 39 },
    { no: 7, mjesto: 'Konjic', lokacija: 'Lisin', naziv: 'FTV', freq: '735,25', kanal: 54 },
    { no: 8, mjesto: 'Cazin', lokacija: 'V. Gomila', naziv: 'FTV', freq: '679,25', kanal: 47 },
    { no: 9, mjesto: 'Travnik', lokacija: 'Vlašić', naziv: 'FTV', freq: '535,25', kanal: 29 },
  ];

  const radioFrekvencije = [
    { no: 1, lokacija: 'VLAŠIĆ', freq: '89,3' },
    { no: 2, lokacija: 'VELIKA GOMILA', freq: '95,7' },
    { no: 3, lokacija: 'HADŽIĆA BRDO', freq: '99,5' },
    { no: 4, lokacija: 'LISIN', freq: '94,5' },
    { no: 5, lokacija: 'HUM', freq: '95,7' },
    { no: 6, lokacija: 'LIPIK', freq: '98,9' },
    { no: 7, lokacija: 'FORTECA', freq: '91,7' },
    { no: 8, lokacija: 'JABLANICA', freq: '90,0' },
    { no: 9, lokacija: 'TUZLA', freq: '88,5' },
    { no: 10, lokacija: 'ČAPLJINA C.B.', freq: '89,1' },
    { no: 11, lokacija: 'GRADAČAC', freq: '103,5' },
    { no: 12, lokacija: 'KLADANJ', freq: '94,5' },
    { no: 13, lokacija: 'DREŽNICA', freq: '95,7' },
    { no: 14, lokacija: 'NEUM', freq: '102,5' },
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
              Frekvencije
            </h1>
            <p className="text-xl text-slate-500 font-medium leading-relaxed max-w-3xl">
              Mreža predajnika i repetitora FTV-a i Radija FBiH na području Federacije BiH.
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="prose prose-slate max-w-none prose-table:border prose-td:border-l prose-td:border-slate-200 prose-td:px-4 prose-td:py-2 prose-th:px-4 prose-th:py-2 prose-th:bg-slate-100 prose-th:border-l prose-th:border-slate-200">
            
            <h2 className="text-2xl font-bold mt-8 mb-6 text-blue-900">Predajnici FTV-a</h2>
            
            <div className="overflow-x-auto mb-10 border border-slate-200 rounded-xl">
              <table className="w-full text-left m-0 border-collapse">
                <thead>
                  <tr>
                    <th>Redni broj</th>
                    <th>Mjesto</th>
                    <th>Lokacija</th>
                    <th>Naziv stanice</th>
                    <th>f (MHz)</th>
                    <th>Kanal</th>
                  </tr>
                </thead>
                <tbody>
                  {predajnici.map((p) => (
                    <tr key={p.no} className="border-b border-slate-100 last:border-0 hover:bg-slate-50">
                      <td>{p.no}</td>
                      <td className="font-medium text-slate-900">{p.mjesto}</td>
                      <td>{p.lokacija}</td>
                      <td>{p.naziv}</td>
                      <td className="font-mono text-slate-600">{p.freq}</td>
                      <td className="font-mono font-bold text-slate-700">{p.kanal}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p className="font-medium text-slate-700 mb-12 italic border-l-4 border-blue-500 bg-blue-50 p-4 rounded-r-lg">
              Šire područje zapadne Hercegovine servisira predajnik Biokovo na kanalu 39 (615.25 MHz). Na području FBIH aktivno je i preko 90 repetitora za prijenos signala FTV-a.
            </p>

            <h2 className="text-2xl font-bold mt-10 mb-6 text-blue-900">Emisioni objekti Radija Federacije BiH</h2>
            
            <div className="overflow-x-auto border border-slate-200 rounded-xl mb-12">
              <table className="w-full text-left m-0 border-collapse">
                <thead>
                  <tr>
                    <th>Redni broj</th>
                    <th>Lokacija</th>
                    <th>Emisiona frekvencija (MHz)</th>
                  </tr>
                </thead>
                <tbody>
                  {radioFrekvencije.map((r) => (
                    <tr key={r.no} className="border-b border-slate-100/50 last:border-0 hover:bg-slate-50">
                      <td>{r.no}</td>
                      <td className="font-medium text-slate-900">{r.lokacija}</td>
                      <td className="font-mono text-slate-600">{r.freq}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}
