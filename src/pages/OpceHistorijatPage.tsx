import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

export function OpceHistorijatPage() {
  return (
    <div className="flex flex-col min-h-screen relative overflow-hidden bg-white">
      <section className="bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-16">
          <div className="flex flex-col gap-6">
            <Link to="/" className="text-blue-600 hover:text-blue-800 flex items-center gap-2 font-medium w-fit transition-colors rounded-lg hover:bg-blue-50 py-1.5 px-3 -ml-3">
              <ArrowLeft className="w-4 h-4" /> Povratak
            </Link>
            <h1 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight leading-[1.1]">
              Historijat
            </h1>
            <p className="text-xl text-slate-500 font-medium leading-relaxed max-w-3xl">
              Razvoj i historija Radio-televizije Federacije Bosne i Hercegovine.
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="prose prose-slate prose-lg md:prose-xl max-w-none prose-a:text-blue-600 hover:prose-a:text-blue-500">
            <p className="font-bold border-b border-slate-100 pb-4">
              <a href="#" className="no-underline">Link: DVB-T2/MPEG-4 zemaljska digitalna televizija</a>
            </p>

            <h2 className="text-2xl font-bold mt-10 mb-4 text-blue-900">Historijat Radio-televizije Federacije Bosne i Hercegovine</h2>
            <p>
              Radio-televizija Federacije Bosne i Hercegovine nastala je kao jedan segment transformacijom nekadašnje Radio-televizije Bosne i Hercegovine.
            </p>
            <p>
              Nakon potpisivanja protokola o transformaciji od strane članova Predsjedništva BiH, predstavnika sindikata RTVBiH i OHR-a, pristupilo se dugotrajnom i složenom procesu.
            </p>
            <p>
              Prvi generalni direktor RTVFBiH bio je Jasmin Duraković. Aktuelni generalni direktor RTVFBiH je Bakir Hadžiomerović.
            </p>
            
            <hr className="my-10" />

            <h2 className="text-2xl font-bold mt-10 mb-4 text-blue-900">Radio Federacije Bosne i Hercegovine</h2>
            <p>
              Zbog jednostavnijeg procesa, prvo je transformiran radijski program. Nakon kratkog perioda pripreme sheme i selekcije kadrova, 7.5.2001. godine, tačno u 06.00 sati prestao je program Radija Bosne i Hercegovine, a svoje emitovanje započeli su Radio Federacije Bosne i Hercegovine i BH Radio 1.
            </p>
            <p>
              Radio Federacije Bosne i Hercegovine svoje emitiranje programa nastavio je preko FM predajnika bivšeg Radija Bosne i Hercegovine (9 predajnika), dok je BHR1 počeo koristiti FM mrežu bivšeg Radija Fern, kao i ST predajanik u Donjim Moštrama.
            </p>
            <p>Prvi glavni i odgovorni urednik Radija Federacije Bosne i Hercegovine bio je Esad Cerović.</p>
            <p className="font-bold mt-6 mb-2">Formirano je 9 odjela/ redakcija i to:</p>
            <ul className="space-y-1 mb-8">
              <li>› <strong>Vijesti i aktuelnosti:</strong> urednica Suzana Đozo</li>
              <li>› <strong>Kontakt program:</strong> urednica Olivera Dodig</li>
              <li>› <strong>Program iz kulture:</strong> urednik Enver Dragulj</li>
              <li>› <strong>Sportski program:</strong> urednica Slavica Pecikoza</li>
              <li>› <strong>Dječiji program:</strong> urednica Zlata Jurić</li>
              <li>› <strong>Dokumentarno-dramski program:</strong> urednica Vesna Ljubić</li>
              <li>› <strong>Obrazovni program:</strong> urednica Nidžara Trbojević</li>
              <li>› <strong>Muzički program:</strong> v.d. urednika Nikša Dabović</li>
              <li>› <strong>Marketing:</strong> producent Rade Trbojević</li>
              <li>› <strong>Program "Sarajevo 202"-</strong> urednica Ljiljana Simić</li>
              <li>› <strong>Administrativna podrška:</strong> rukovodilac Alija Zaimović</li>
            </ul>

            <p>
              Prvi novinar - voditelj, čiji glas se čuo u programu Radija Federacije Bosne i Hercegovine, pripadao je Jasni Primorac, koja je vodila kontakt-blok sve do 8 sati, 7. maja 2004. godine.
            </p>
            <p>
              Federalni radio i dalje će biti medij kojem se može vjerovati. Osnovni zadatak će biti brza i tačna informacija, ali akcenat će biti stavljan na priče o životnim problemima običnih ljudi, a ne političke forume. Slijedeći višedecenijsku tradiciju Radio-Sarajeva, nastojat ćemo povezivati ljude, kulture i zajednice, te uporno ukazivati na negativnosti i zlupotrebe. Kao zaposlenici javne komunikacije, uz profesionalnu samouvjerenost i naslijeđeni dignitet radijskog talasa na kojem se emitujemo, moramo uvažavati i reakcije auditorijuma kojem se obraćamo, kao i moderne tokove u razvoju radijskog programa. Zato sve slušaoce i prijatelje pozivamo da nam se javljaju, hvale nas i kude te daju prijedloge na naše kontakt-telefone, e-mailove ili poštom.
            </p>

            <hr className="my-10" />

            <h2 className="text-2xl font-bold mt-10 mb-4 text-blue-900">Televizija Federacije Bosne i Hercegovine</h2>
            <p>
              Prvi televizijski dnevnik, s kojim je zvanično i počela raditi FTV, emitovan je 27.10.2001. godine. Urednik specijalnog i prvog TV dnevnika u 19.30 bio je Amarildo Gutić. Emisija je trajala 35 minuta.
            </p>
            <p>Urednica Informativnog programa je bila Marija Topić-Crnoja.</p>
            <p>
              Federalni televizijski program odvijao se na dva televizijska kanala (FTV1 i FTV2). Od aprila 2003. godine televizijski program je sveden na jedan.
            </p>
            <p>
              Federalna televizija nametnula se kao vodeći televizijski medij u Bosni i Hercegovini, najutjecajniji i najgledaniji. Sva istraživanja gledanosti televizijskih program potvrđivala su primat FTV-a, i to u svim vrstama programa - od informativnog, preko sportskog, do filmskog programa. Na području Bosne i Hercegovine gledanost FTV-a iznosi 28,2 %, a na teritoriji Federacije 43%. (maj 2004. godine - istraživanje agencije Mareco Index Bosnia.)
            </p>
            <p>
              Televizija Federacije Bosne i Hercegovine slijedi kontinuitet filmske produkcije nekadašnje Televizije Sarajevo, u čijoj su produkciji ili koprodukciji s domaćim producentskim kućama nastali filmovi koji se svrstavaju u red najuspješnijih filmskih projekata u historiji nekadašnje Jugoslavije. Izdvajaju se kultni filmovi Žena s krajolikom reditelja Ivice Matića, Sjećaš li se Doli Bel reditelja Emira Kusturice, Ovo malo duše Ademira Kenovića, Aleksa Šantić Aleksandra Jevđevića, Stanica običnih vozova Nenada Dizdarevića, Otac na službenom putu Emira Kusturice.
            </p>
            <p>
              I u marketinškom dijelu FTV je vodeća u Bosni i Hercegovini, s uvjerljivo najvećim udjelom, sa marketinškom potražnjom koja se svake godine povećava.
            </p>

            <hr className="my-10" />

            <h2 className="text-2xl font-bold mt-10 mb-4 text-blue-900">Radio 202</h2>
            <p>
              "Dobar dan, dragi slušaoci! Radio Sarajevo, program 202, počinje svoju prvu emisiju." Tačno u 14:30 h, 1.7.1971. na srednjem valu od 202 metra, zvanično je počelo emitiranje programa Sarajevo 202. Početak programa najavio je glavni urednik Ante Štrelov čime je Sarajevo 202 postalo 25. lokalna radiostanica u BiH. Program je emitiran iz dva bivša stana na 4. spratu u Ulici Danijela Ozme.
            </p>
            <p>
              Program, koji se u početku emitirao svaki radni dan, izuzev nedjelje, od 5:30 do 8 i od 14:30 do 17 h bio je namijenjen slušaocima na području četiri sarajevske općine i stanovnicima Pala, Ilijaša i Hadžića. Za razliku od ostalih, 202 je bila zamišljena da zabavi, informira i stvori novu ulogu radioslušalaca. Naime, slušalac je postao neposredni kreator, a ne samo pasivni objekt u programu. Gotovo sve emisije bile su koncipirane tako da je slušaocima omogućeno da se neposredno uključe u program telefonom ili razgovorom s reporterom na ulici.
            </p>
            <p>
              Osnovnu tehniku, pored telefona i reporterskih magnetofona, predstavljao je teleport (toki voki), kojim su se novinari svakodnevno služili u svojim neposrednim komuniciranjima i susretima s građanima. Prvi su se s gradskih ulica javljali Zoran Pirolić, Zekerijah Arnautović i Suad Hadžiomerović.
            </p>
            <p>
              Radio Sarajevo 202 u aprilu 1986. počeo se emitirati u stereo tehnici iz novih prostorija u RTV domu. Sedamnaest godina poslije, u novembru 2003. Radio počinje emitirati program 24 sata u okviru kojeg se emitiraju prijenosi koncerata "Uživo na 202", talk show Centralni zatvor... Pokrenuta je izdavačka djelatnost kao i web-stranica Radija.
            </p>
            <p>
              Najveći broj saradnika Radija su studenti koji uz 202 uče, usavršavaju se, a kasnije postaju nosioci novinarskih poslova u ostalim medijima.
            </p>
            <p>
              Nakon Ante Štrelova, urednici Radija bili su: Radmilo Zurovac, Miodrag Oljača, Zija Dizdarević, Zlatko Prlenda, Goranka Oljača, Ešref Hodžić, Željko Ružičić, Sanda Novosel, Ljiljana Simić i Adnan Sarajlić.
              <br />
              Radio je dobitnik Šestoaprilske nagrade Grada Sarajeva.
            </p>

            <hr className="my-10" />

            <h2 className="text-2xl font-bold mt-10 mb-4 text-blue-900">Teletekst</h2>
            <p>
              Teletekst Federalne televizije Bosne i Hercegovine je jedan od najstarijih u regiji i datira od Olimpijskih igara u Sarajevu 1984. godine.
            </p>
            <p>
              Nakon dužeg prekida teletekst je ponovo počeo raditi u oktobru 1998. godine u okviru tadašnje Televizije Bosne i Hercegovine. Prva urednica teleteksta je Muamera Dulić.
            </p>
            <p>
              Poslije transformacije 2001. godine teletekst je nastavio rad u okviru Federalne televizije BiH, a ista redakcija radi teletekst i za Televiziju Bosne i Hercegovine. Redakcija teleteksta, odnosno tadašnji Sektor online uradio je 2006. godine i prvu web stranicu RTVFBiH (www.rtvfbih.ba).
            </p>
            <p>
              Od oktobra 2011. godina počinje raditi portal www.federalna.ba.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
