import type { Article, TVShow } from './types';

export const CORPORATE_INFO: Article[] = [
  {
    id: '1',
    title: 'Jesenja šema RTVFBiH: Više domaćeg igranog programa i novih dokumentarnih serijala',
    summary: 'RTVFBiH od 1. oktobra kreće sa novom programskom šemom koja donosi brojna osvježenja, uključujući tri nove domaće serije.',
    category: 'Program',
    imageUrl: 'https://images.unsplash.com/photo-1598899134739-24c46f58b8c0?auto=format&fit=crop&q=80&w=1000',
    timestamp: '21.05.2026',
    isFeatured: true
  },
  {
    id: '2',
    title: 'Javni poziv: Nabavka reportažnih kola za potrebe produkcije',
    category: 'Javne nabavke',
    imageUrl: 'https://images.unsplash.com/photo-1533743983669-94fa5c4338ec?auto=format&fit=crop&q=80&w=600',
    timestamp: '20.05.2026'
  },
  {
    id: '3',
    title: 'Saopštenje Poslovodnog odbora o digitalizaciji',
    category: 'Saopštenje',
    imageUrl: 'https://images.unsplash.com/photo-1551818255-e6e10975bc17?auto=format&fit=crop&q=80&w=600',
    timestamp: '19.05.2026'
  },
  {
    id: '4',
    title: 'Konkurs: Prijem u radni odnos za poziciju TV snimatelja',
    category: 'Konkursi',
    imageUrl: 'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&q=80&w=600',
    timestamp: '18.05.2026'
  },
  {
    id: '5',
    title: 'Uspješan završetak projekta rekonstrukcije glavnog radijskog studija',
    category: 'Tehnika',
    imageUrl: 'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&q=80&w=600',
    timestamp: '15.05.2026'
  },
  {
    id: '6',
    title: 'Godišnji izvještaj o radu RTVFBiH usvojen na sjednici',
    category: 'Izvještaji',
    imageUrl: 'https://images.unsplash.com/photo-1555848962-6e79363ec58f?auto=format&fit=crop&q=80&w=600',
    timestamp: '10.05.2026'
  }
];

export const TV_PROGRAM: TVShow[] = [
  { id: 't1', name: 'Vijesti', time: '14:00' },
  { id: 't2', name: 'Federacija Danas', time: '17:00' },
  { id: 't3', name: 'Dnevnik 2', time: '19:30', isLive: true },
  { id: 't4', name: 'Mreža', time: '20:10' },
  { id: 't5', name: 'Sport', time: '21:00' },
];

export interface FullTVShow extends TVShow {
  description?: string;
  category: 'Informativni' | 'Zabavni' | 'Sport' | 'Film/Serija' | 'Dokumentarni' | 'Dječiji';
  durationMinutes: number;
}

export const FULL_TV_PROGRAM_TODAY: FullTVShow[] = [
  { id: 'f1', name: 'Dobro jutro, BiH', time: '07:00', durationMinutes: 180, category: 'Zabavni', description: 'Jutarnji program sa aktuelnim temama, gostima i servisnim informacijama.' },
  { id: 'f2', name: 'Vijesti', time: '10:00', durationMinutes: 15, category: 'Informativni' },
  { id: 'f3', name: 'Dokumentarni program', time: '10:15', durationMinutes: 45, category: 'Dokumentarni', description: 'Priroda i društvo: Ljepote rijeke Une.' },
  { id: 'f4', name: 'Dnevnik 1', time: '12:00', durationMinutes: 30, category: 'Informativni', description: 'Centralna informativna emisija u podne.' },
  { id: 'f5', name: 'Sport', time: '12:30', durationMinutes: 15, category: 'Sport' },
  { id: 'f6', name: 'Lud, zbunjen, normalan', time: '13:00', durationMinutes: 60, category: 'Film/Serija', description: 'Domaća humoristična serija, epizoda 142.' },
  { id: 'f7', name: 'Vijesti', time: '15:00', durationMinutes: 15, category: 'Informativni', isLive: true },
  { id: 'f8', name: 'Dječiji program', time: '15:15', durationMinutes: 45, category: 'Dječiji' },
  { id: 'f9', name: 'Federacija danas', time: '17:00', durationMinutes: 60, category: 'Informativni', description: 'Pregled najvažnijih događaja iz Federacije BiH.' },
  { id: 'f10', name: 'Dnevnik 2', time: '19:30', durationMinutes: 40, category: 'Informativni', description: 'Centralna informativna emisija, najvažnije vijesti dana.' },
  { id: 'f11', name: 'Mreža', time: '20:10', durationMinutes: 50, category: 'Informativni', description: 'Politički magazin sa dubinskim analizama i reportažama.' },
  { id: 'f12', name: 'Sport', time: '21:00', durationMinutes: 15, category: 'Sport' },
  { id: 'f13', name: 'Filmski program', time: '21:15', durationMinutes: 120, category: 'Film/Serija', description: 'Holivudski blokbaster, triler sezona.' }
];

export const FULL_RADIO_PROGRAM_TODAY: FullTVShow[] = [
  { id: 'r1', name: 'Jutro uz Radio FBiH', time: '06:00', durationMinutes: 240, category: 'Zabavni', description: 'Buđenje uz najbolju muziku, servisne informacije i kratke vijesti.' },
  { id: 'r2', name: 'Vijesti', time: '10:00', durationMinutes: 10, category: 'Informativni' },
  { id: 'r3', name: 'Muzički program', time: '10:10', durationMinutes: 50, category: 'Zabavni' },
  { id: 'r4', name: 'Emisija o kulturi', time: '11:00', durationMinutes: 60, category: 'Dokumentarni', description: 'Osvrt na kulturna dešavanja u Bosni i Hercegovini.' },
  { id: 'r5', name: 'Centralne vijesti', time: '12:00', durationMinutes: 15, category: 'Informativni' },
  { id: 'r6', name: 'Domaći hitovi', time: '12:15', durationMinutes: 45, category: 'Zabavni' },
  { id: 'r7', name: 'Popodne sa vama', time: '13:00', durationMinutes: 120, category: 'Zabavni', isLive: true, description: 'Interaktivna emisija sa slušaocima, gostima i muzikom.' },
  { id: 'r8', name: 'Dnevnik Radija FBiH', time: '15:00', durationMinutes: 30, category: 'Informativni', description: 'Centralna informativna radio emisija.' },
  { id: 'r9', name: 'Sportski magazin', time: '15:30', durationMinutes: 30, category: 'Sport' },
  { id: 'r10', name: 'Rock muzika', time: '16:00', durationMinutes: 120, category: 'Zabavni' },
  { id: 'r11', name: 'Večernji dnevnik', time: '18:00', durationMinutes: 20, category: 'Informativni' },
  { id: 'r12', name: 'Večernje note', time: '18:20', durationMinutes: 100, category: 'Zabavni' },
  { id: 'r13', name: 'Noćni program', time: '20:00', durationMinutes: 240, category: 'Zabavni', description: 'Opuštajuća noćna muzika i tematski razgovori.' }
];
