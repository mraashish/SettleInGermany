/**
 * Dresden: hand-written city page, researched with the City Research Playbook on 27 Nov 2026.
 *
 * dresden.de refused automated reading for its procedure pages, so registration and the
 * foreigners' office for students link to the official pages and a map search, and say so.
 * No readable WG-room figure, so the budget uses the Germany average.
 * Research notes and open items: docs in the project (dresden-research.md).
 */
import type { City, Source } from '../types';
import { mapSearch } from './cities';
import { SB } from './cityBerlin';
import { L, S } from './util';

export const DRESDEN_CHECKED = '2026-11-27';

export const SD = {
  registration: { title: 'Landeshauptstadt Dresden — Wohnung an- und ummelden', url: 'https://www.dresden.de/de/rathaus/dienstleistungen/Wohnung-an-und-ummelden.php' },
  studyPermit: { title: 'Landeshauptstadt Dresden — Aufenthaltserlaubnis zum Studium', url: 'https://www.dresden.de/de/rathaus/dienstleistungen/abh/ba/studium.php' },
  welcomeCenter: { title: 'Dresden Welcome Center — Contact', url: 'https://welcome.dresden.de/en/contact.php' },
  reregistration: { title: 'TU Dresden — Re-registration and semester fee', url: 'https://tu-dresden.de/studium/im-studium/studienorganisation/rueckmeldung' },
  ticket: { title: 'StuRa TU Dresden — Semester ticket', url: 'https://www.stura.tu-dresden.de/en/semesterticket' },
  dormZellescher: { title: 'DAAD — Studentenwerk Dresden, Wohnheim Zellescher Weg 41', url: 'https://www.daad.de/en/studying-in-germany/living-in-germany/accommodation-finder/detail/wohnheim-zellescher-weg-41-dresden/?df-id=457' },
  counselling: { title: 'Landeshauptstadt Dresden — Beratungsstellen, April 2024 (PDF)', url: 'https://www.dresden.de/media/pdf/sozialamt/asyl/newsletter/2024-Beratungsstellen.pdf' },
  waste: { title: 'Landeshauptstadt Dresden — Abfälle trennen und entsorgen 2026 (PDF)', url: 'https://www.dresden.de/media/pdf/abfallwirtschaft/IB_Abfaelle_trennen_und_entsorgen_2026_deutsch.pdf' },
} satisfies Record<string, Source>;

const placesDresden: NonNullable<City['places']> = [
  { kind: 'cityHall', name: 'Neues Rathaus Dresden', mapUrl: mapSearch('Neues Rathaus Dresden') },
  { kind: 'immigration', name: 'Ausländerbehörde Dresden', url: SD.studyPermit.url, mapUrl: mapSearch('Ausländerbehörde Dresden') },
  { kind: 'church', name: 'Frauenkirche Dresden', mapUrl: mapSearch('Frauenkirche Dresden') },
  { kind: 'tourist', name: 'Tourist-Information Dresden', mapUrl: mapSearch('Tourist-Information Dresden') },
  { kind: 'station', name: 'Dresden Hauptbahnhof', url: 'https://www.bahn.de/', mapUrl: mapSearch('Dresden Hauptbahnhof') },
  { kind: 'airport', name: 'Dresden Airport (DRS)', mapUrl: mapSearch('Dresden Airport') },
  { kind: 'bank', name: 'Ostsächsische Sparkasse Dresden', mapUrl: mapSearch('Ostsächsische Sparkasse Dresden') },
  { kind: 'bank', name: 'Volksbank Dresden-Bautzen', mapUrl: mapSearch('Volksbank Dresden-Bautzen Dresden') },
];

export const dresdenCity: City = {
  slug: 'dresden',
  name: 'Dresden',
  lastVerified: DRESDEN_CHECKED,
  facts: [
    { label: L('Room in a shared flat (WG), warm rent', 'साझा फ्ल्याट (WG) मा कोठा, वार्म भाडा', 'साझा फ़्लैट (WG) में कमरा, वार्म किराया'), value: L('no local survey figure — Germany average about €516 a month (empirica, winter semester 2026/27); dorm rooms start at about €252', 'स्थानीय सर्वेक्षण तथ्यांक छैन — जर्मनीको औसत महिनामा करिब €५१६ (empirica, जाडो सेमेस्टर २०२६/२७); छात्रावास कोठा करिब €२५२ देखि', 'कोई स्थानीय सर्वे आंकड़ा नहीं — जर्मनी का औसत हर महीने लगभग €516 (empirica, शीतकालीन सेमेस्टर 2026/27); हॉस्टल कमरे लगभग €252 से') },
    { label: L('Semester fee, TU Dresden', 'सेमेस्टर शुल्क, TU Dresden', 'सेमेस्टर फ़ीस, TU Dresden'), value: L('€361.00 (winter 2026/27), incl. Deutschland-Semesterticket €226.80', '€३६१.०० (जाडो २०२६/२७), Deutschland-Semesterticket €२२६.८० सहित', '€361.00 (शीतकालीन 2026/27), Deutschland-Semesterticket €226.80 सहित') },
    { label: L('Studentenwerk dorms', 'Studentenwerk छात्रावास', 'Studentenwerk हॉस्टल'), value: L('room in a shared flat €252–286, apartment €304–360 a month (Zellescher Weg 41); deposit €300', 'साझा फ्ल्याटमा कोठा €२५२–२८६, अपार्टमेन्ट महिनाको €३०४–३६० (Zellescher Weg 41); धरौटी €३००', 'साझा फ़्लैट में कमरा €252–286, अपार्टमेंट हर महीने €304–360 (Zellescher Weg 41); जमानत €300') },
    { label: L('Deutschlandticket', 'Deutschlandticket', 'Deutschlandticket'), value: L('€63 a month · €66.80 from 2027', 'महिनाको €६३ · २०२७ देखि €६६.८०', 'हर महीने €63 · 2027 से €66.80') },
  ],
  appointments: [
    {
      title: L('Citizens’ office · Bürgerbüro', 'नागरिक कार्यालय · Bürgerbüro', 'नागरिक कार्यालय · Bürgerbüro'),
      body: L(
        'Register at a Bürgerbüro of the city of Dresden within 2 weeks of moving in. Bring your passport and the Wohnungsgeberbestätigung from your landlord. We could not read the city’s booking details automatically yet: open the official page for appointments.',
        'सरेको २ हप्ताभित्र Dresden सहरको कुनै Bürgerbüro मा दर्ता गर्नुहोस्। राहदानी र घरधनीबाट Wohnungsgeberbestätigung ल्याउनुहोस्। सहरको समय लिने विवरण हामीले अझै पढ्न सकेका छैनौं: समयका लागि आधिकारिक पृष्ठ खोल्नुहोस्।',
        'घर बदलने के 2 हफ़्ते के भीतर Dresden शहर के किसी Bürgerbüro में पंजीकरण करें। पासपोर्ट और मकान मालिक से Wohnungsgeberbestätigung लाएं। शहर की बुकिंग जानकारी हम अभी पढ़ नहीं पाए: अपॉइंटमेंट के लिए आधिकारिक पेज खोलें।',
      ),
      url: SD.registration.url,
    },
    {
      title: L('Foreigners’ office · Ausländerbehörde', 'विदेशी कार्यालय · Ausländerbehörde', 'विदेशी कार्यालय · Ausländerbehörde'),
      body: L(
        'The city of Dresden’s foreigners’ office handles study permits; register your address first and apply before your visa ends. The office page for students is linked here; we could not confirm its address, fees or waiting time yet. The Dresden Welcome Center (Theaterstraße 13–15, akzess@dresden.de) is part of the same office but serves skilled workers, researchers and PhD candidates, and books appointments 6–8 weeks ahead.',
        'Dresden सहरको विदेशी कार्यालयले पढाइ अनुमति हेर्छ; पहिले ठेगाना दर्ता गर्नुहोस् र भिसा सकिनुअघि आवेदन दिनुहोस्। विद्यार्थीका लागि कार्यालयको पृष्ठ यहाँ लिङ्क गरिएको छ; ठेगाना, शुल्क वा प्रतीक्षा अझै पुष्टि भएको छैन। Dresden Welcome Center (Theaterstraße 13–15, akzess@dresden.de) यही कार्यालयको भाग हो तर दक्ष कामदार, अनुसन्धानकर्ता र PhD का लागि हो, र ६–८ हप्ता पछिको समय दिन्छ।',
        'Dresden शहर का विदेशी कार्यालय पढ़ाई के परमिट देखता है; पहले पता पंजीकृत करें और वीज़ा ख़त्म होने से पहले आवेदन करें। छात्रों के लिए कार्यालय का पेज यहां लिंक है; पता, फ़ीस या इंतज़ार अभी पुष्ट नहीं हुआ। Dresden Welcome Center (Theaterstraße 13–15, akzess@dresden.de) इसी कार्यालय का हिस्सा है, पर कुशल कामगारों, शोधकर्ताओं और PhD के लिए है, और 6–8 हफ़्ते आगे के अपॉइंटमेंट देता है।',
      ),
      url: SD.studyPermit.url,
    },
  ],
  community: [
    {
      name: 'Caritas Dresden — Migrationsberatung and Jugendmigrationsdienst',
      kind: L('Migration advice', 'आप्रवासन सल्लाह', 'प्रवासन सलाह'),
      description: L('Free migration counselling for adults (MBE) and for young people aged 12–27 (JMD), at the Caritas counselling centre (city list, April 2024).', 'वयस्क (MBE) र १२–२७ वर्षका युवा (JMD) का लागि निःशुल्क आप्रवासन परामर्श, Caritas परामर्श केन्द्रमा (सहर सूची, अप्रिल २०२४)।', 'वयस्कों (MBE) और 12–27 साल के युवाओं (JMD) के लिए मुफ़्त प्रवासन परामर्श, Caritas परामर्श केंद्र में (शहर सूची, अप्रैल 2024)।'),
      address: 'Canalettostraße 10, 01307 Dresden',
      url: SD.counselling.url,
    },
    {
      name: 'CABANA Ökumenisches Informationszentrum — Migrationsberatung (MBE)',
      kind: L('Migration advice', 'आप्रवासन सल्लाह', 'प्रवासन सलाह'),
      description: L('Free migration counselling for adults, next to the Kreuzkirche (4th floor).', 'वयस्कका लागि निःशुल्क आप्रवासन परामर्श, Kreuzkirche को छेउमा (चौथो तल्ला)।', 'वयस्कों के लिए मुफ़्त प्रवासन परामर्श, Kreuzkirche के पास (चौथी मंज़िल)।'),
      address: 'Kreuzstraße 7, 01067 Dresden',
      url: SD.counselling.url,
    },
  ],
  places: placesDresden,
  budget: [
    { label: L('Rent (room in a shared flat, Germany average)', 'भाडा (साझा फ्ल्याटमा कोठा, जर्मनीको औसत)', 'किराया (साझा फ़्लैट में कमरा, जर्मनी का औसत)'), value: 516 },
    { label: L('Health insurance (student rate, example TK)', 'स्वास्थ्य बीमा (विद्यार्थी दर, उदाहरण TK)', 'स्वास्थ्य बीमा (छात्र दर, उदाहरण TK)'), value: 141 },
    { label: L('Food, transport, study materials and everyday costs (BAföG basic need)', 'खाना, यातायात, पढाइ सामग्री र दैनिक खर्च (BAföG आधारभूत आवश्यकता)', 'खाना, परिवहन, पढ़ाई का सामान और रोज़मर्रा का ख़र्च (BAföG मूल ज़रूरत)'), value: 475 },
    { label: L('Broadcasting fee (per flat)', 'प्रसारण शुल्क (प्रति फ्ल्याट)', 'प्रसारण शुल्क (प्रति फ़्लैट)'), value: 18 },
  ],
  sources: [SD.registration, SD.studyPermit, SD.welcomeCenter, SD.reregistration, SD.ticket, SD.dormZellescher, SD.counselling, SD.waste, SB.empiricaWinter, S.tkStudents, S.bafoegNeeds, S.rundfunkPayment],
};
