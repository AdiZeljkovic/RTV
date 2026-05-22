import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

export function OpceUpravniOdborPage() {
  return (
    <div className="flex flex-col min-h-screen relative overflow-hidden bg-white">
      <section className="bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-16">
          <div className="flex flex-col gap-6">
            <Link to="/" className="text-blue-600 hover:text-blue-800 flex items-center gap-2 font-medium w-fit transition-colors rounded-lg hover:bg-blue-50 py-1.5 px-3 -ml-3">
              <ArrowLeft className="w-4 h-4" /> Povratak
            </Link>
            <h1 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight leading-[1.1]">
              Upravni odbor RTVFBiH
            </h1>
            <p className="text-xl text-slate-500 font-medium leading-relaxed max-w-3xl">
              Informacije, saopštenja i menadžment Radio-televizije Federacije Bosne i Hercegovine.
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="prose prose-slate prose-lg max-w-none prose-a:text-blue-600 hover:prose-a:text-blue-500">
            
            <div className="bg-slate-100 p-6 rounded-2xl mb-12">
               <ul className="space-y-4 m-0 list-none p-0">
                  <li className="m-0"><a href="#" className="font-bold flex items-center gap-2 no-underline hover:underline">Poslovnik o radu UORTVFBiH</a></li>
                  <li className="m-0"><a href="#" className="font-bold flex items-center gap-2 no-underline hover:underline">Javni konkurs/natječaj za izbor generalnog direktora RTVFBiH</a></li>
               </ul>
            </div>

            <h2 className="text-2xl font-bold mt-10 mb-4 text-blue-900">Saopštenje za javnost UO RTVFBiH</h2>
            <p>
              Upravni odbor RTV Federacije BiH je na 8. redovnoj sjednici izabrao Bakira Hadžiomerovića za novog generalnog direktora ovog javnog servisa na mandat od pet godina. Sjednica je održana u Mostaru, a članovi UO RTV FBiH su bili jednoglasni u ocjeni kako je Hadžiomerović bio najbolji kandidat na provedenom javnom konkursu. Upravni odbor je bodovao menadžersko iskustvo, poznavanje rada medija, predstavljeni plan rada te dojmove s intervjua.
            </p>
            <p>
              Hadžiomerović je poznato medijsko ime, radio je dugi niz godina na RTV FBiH, a u međuvremenu je bio i menadžer.
            </p>
            <p>
              Upravni odbor RTV FBiH je uvjeren da će imati uspješnu saradnju sa novim generalnim direktorom u vođenju ove kuće i ostvarivanju njezine misije da bude profesionalan i savremen javni servis u službi svih građana BiH.
            </p>
            <div className="mt-8">
              <strong>Daniela Gogić</strong><br />
              <span className="text-slate-500">Predsjednica UO RTV FBiH</span>
            </div>

            <hr className="my-10 border-slate-200" />

            <h2 className="text-2xl font-bold mt-10 mb-4 text-blue-900">Članovi UORTVFBiH</h2>
            <p>
              Na osnovu Ukaza o proglašenju odluke o imenovanju članova Upravnog odbora Radio-televizije Federacije Bosne i Hercegovine i Odluke o imenovanju članova Upravnog odbora Radio-televizije Federacije Bosne i Hercegovine („Službene novine Federacije BiH broj 33/25“ od 07.05.2025.g.) imenovani su članovi Upravnog odbora Radio-televizije Federacije Bosne i Hercegovine u sastavu:
            </p>

            <ul className="space-y-3 mt-6">
               <li><strong>Daniela Gogić</strong>, predsjedavajuća, iz reda srpskog naroda, na mandatni period od tri godine</li>
               <li><strong>Medina Mujić</strong>, članica, iz reda bošnjačkog naroda, na mandatni period od četiri godine</li>
               <li><strong>Zoran Krešić</strong>, član, iz reda hrvatskog naroda, na mandatni period od jedne godine</li>
               <li><strong>Adnan Huskić</strong>, član, iz reda ostalih, na mandatni period od dvije godine</li>
            </ul>

          </div>
        </div>
      </section>
    </div>
  );
}
