/**
 * Wiesbaden: hand-written city page, researched with the City Research Playbook on 27 Nov 2026.
 *
 * No published WG-room figure exists for Wiesbaden, so the budget uses the Germany average.
 * Bürgerbüro and foreigners' office addresses are confirmed on wiesbaden.de.
 * Research notes and open items: docs in the project (wiesbaden-research.md).
 */
import type { City, Source } from '../types';
import { mapSearch } from './cities';
import { SB } from './cityBerlin';
import { L, S } from './util';

export const WIESBADEN_CHECKED = '2026-11-27';

export const SW = {
  registration: { title: 'Landeshauptstadt Wiesbaden — Wohnungsanmeldung', url: 'https://www.wiesbaden.de/vv/produkte/31/Wohnungsanmeldung' },
  foreigners: { title: 'Landeshauptstadt Wiesbaden — Ausländerbehörde', url: 'https://www.wiesbaden.de/vv/oe/02/33/Auslaenderbehoerde' },
  residencePermit: { title: 'Landeshauptstadt Wiesbaden — Aufenthaltserlaubnis beantragen', url: 'https://www.wiesbaden.de/vv/produkte/33/Aufenthaltserlaubnis-beantragen' },
  appointment: { title: 'Landeshauptstadt Wiesbaden — Appointment request, foreigners’ office', url: 'https://www.wiesbaden.de/rathaus/formulare/termin-auslaenderbehoerde.php' },
  fees: { title: 'Hochschule RheinMain — Semester fees', url: 'https://www.hs-rm.de/en/studium/im-studium/study-organization/semester-fees' },
  dorm: { title: 'DAAD — Studierendenwerk Frankfurt, Max Kade Haus Wiesbaden', url: 'https://www.daad.de/de/in-deutschland-studieren/leben-in-deutschland/wohnheimfinder/detail/max-kade-haus-studierendenwohnheim-adolfsallee-49-53-wiesbaden-wiesbaden/?df-id=1127' },
  counselling: { title: 'Landeshauptstadt Wiesbaden — Migrationsdienste in Wiesbaden (PDF, February 2024)', url: 'https://www.wiesbaden.de/medien-zentral/dok/leben/gesellschaft-soziales/migr-intgr/Migationsdienste-in-Wiesbaden-Stand-Maerz-2024.pdf' },
  elw: { title: 'Landeshauptstadt Wiesbaden — ELW waste services', url: 'https://www.wiesbaden.de/elw' },
} satisfies Record<string, Source>;

const placesWiesbaden: NonNullable<City['places']> = [
  { kind: 'cityHall', name: 'Bürgerbüro, Marktstraße 18, 65183 Wiesbaden', url: SW.registration.url, mapUrl: mapSearch('Marktstraße 18, 65183 Wiesbaden') },
  { kind: 'immigration', name: 'Ausländerbehörde, Alcide-de-Gasperi-Straße 3, 65197 Wiesbaden', url: SW.foreigners.url, mapUrl: mapSearch('Alcide-de-Gasperi-Straße 3, 65197 Wiesbaden') },
  { kind: 'church', name: 'Marktkirche Wiesbaden', mapUrl: mapSearch('Marktkirche Wiesbaden') },
  { kind: 'tourist', name: 'Tourist-Information Wiesbaden', mapUrl: mapSearch('Tourist-Information Wiesbaden') },
  { kind: 'station', name: 'Wiesbaden Hauptbahnhof', url: 'https://www.bahn.de/', mapUrl: mapSearch('Wiesbaden Hauptbahnhof') },
  { kind: 'airport', name: 'Frankfurt Airport (FRA)', mapUrl: mapSearch('Frankfurt Airport') },
  { kind: 'bank', name: 'Nassauische Sparkasse (Naspa)', mapUrl: mapSearch('Nassauische Sparkasse Wiesbaden') },
  { kind: 'bank', name: 'Wiesbadener Volksbank', mapUrl: mapSearch('Wiesbadener Volksbank') },
];

export const wiesbadenCity: City = {
  slug: 'wiesbaden',
  name: 'Wiesbaden',
  lastVerified: WIESBADEN_CHECKED,
  facts: [
    { label: L('Room in a shared flat (WG), warm rent', 'साझा फ्ल्याट (WG) मा कोठा, वार्म भाडा', 'साझा फ़्लैट (WG) में कमरा, वार्म किराया'), value: L('no local survey figure — Germany average about €516 a month (empirica, winter semester 2026/27)', 'स्थानीय सर्वेक्षण तथ्यांक छैन — जर्मनीको औसत महिनामा करिब €५१६ (empirica, जाडो सेमेस्टर २०२६/२७)', 'कोई स्थानीय सर्वे आंकड़ा नहीं — जर्मनी का औसत हर महीने लगभग €516 (empirica, शीतकालीन सेमेस्टर 2026/27)') },
    { label: L('Semester fee, Hochschule RheinMain', 'सेमेस्टर शुल्क, Hochschule RheinMain', 'सेमेस्टर फ़ीस, Hochschule RheinMain'), value: L('€397.53 (summer 2027), incl. Deutschland-Semesterticket €226.80', '€३९७.५३ (गर्मी २०२७), Deutschland-Semesterticket €२२६.८० सहित', '€397.53 (ग्रीष्म 2027), Deutschland-Semesterticket €226.80 सहित') },
    { label: L('Student dorm (Max Kade Haus)', 'विद्यार्थी छात्रावास (Max Kade Haus)', 'छात्र हॉस्टल (Max Kade Haus)'), value: L('apartment €284–586 a month; waiting time can be over a year', 'अपार्टमेन्ट महिनाको €२८४–५८६; प्रतीक्षा एक वर्षभन्दा बढी हुन सक्छ', 'अपार्टमेंट हर महीने €284–586; इंतज़ार एक साल से ज़्यादा हो सकता है') },
    { label: L('Deutschlandticket', 'Deutschlandticket', 'Deutschlandticket'), value: L('€63 a month · €66.80 from 2027', 'महिनाको €६३ · २०२७ देखि €६६.८०', 'हर महीने €63 · 2027 से €66.80') },
    { label: L('Citizens’ office phone', 'नागरिक कार्यालय फोन', 'नागरिक कार्यालय फ़ोन'), value: L('0611 313344', '०६११ ३१३३४४', '0611 313344') },
  ],
  appointments: [
    {
      title: L('Citizens’ office · Bürgerbüro', 'नागरिक कार्यालय · Bürgerbüro', 'नागरिक कार्यालय · Bürgerbüro'),
      body: L(
        'Register within 2 weeks at the Bürgerbüro, Marktstraße 18, or a local Ortsverwaltung. Appointments only, booked online. Bring your passport and the Wohnungsgeberbestätigung from your landlord. Registration is free. Online registration needs a German eID and does not cover arrivals from abroad.',
        'सरेको २ हप्ताभित्र Bürgerbüro, Marktstraße 18, वा स्थानीय Ortsverwaltung मा दर्ता गर्नुहोस्। अनलाइन समय लिएर मात्र। राहदानी र घरधनीबाट Wohnungsgeberbestätigung ल्याउनुहोस्। दर्ता निःशुल्क छ। अनलाइन दर्ताका लागि जर्मन eID चाहिन्छ र विदेशबाट आउनेलाई लागू हुँदैन।',
        'घर बदलने के 2 हफ़्ते के भीतर Bürgerbüro, Marktstraße 18, या स्थानीय Ortsverwaltung में पंजीकरण करें। केवल ऑनलाइन बुक किए अपॉइंटमेंट से। पासपोर्ट और मकान मालिक से Wohnungsgeberbestätigung लाएं। पंजीकरण मुफ़्त है। ऑनलाइन पंजीकरण के लिए जर्मन eID चाहिए और विदेश से आने वालों पर लागू नहीं होता।',
      ),
      url: SW.registration.url,
    },
    {
      title: L('Foreigners’ office · Ausländerbehörde', 'विदेशी कार्यालय · Ausländerbehörde', 'विदेशी कार्यालय · Ausländerbehörde'),
      body: L(
        'Amt für Zuwanderung und Integration, Alcide-de-Gasperi-Straße 3. Visits by appointment only: request one with the online form (reason: residence permit, study) and switch the site to German before sending. It can take a few weeks. The office often invites newly registered residents itself and asks for documents by post. Send documents through the “Digitaler Briefkasten”. Phone 0611 313657 (Mon, Tue, Wed, Fri 11–12).',
        'Amt für Zuwanderung und Integration, Alcide-de-Gasperi-Straße 3। भेट समय लिएर मात्र: अनलाइन फारमबाट अनुरोध गर्नुहोस् (कारण: बसोबास अनुमति, पढाइ) र पठाउनुअघि साइट जर्मनमा बदल्नुहोस्। केही हप्ता लाग्न सक्छ। कार्यालयले प्रायः नयाँ दर्ता भएकालाई आफैं बोलाउँछ र कागजात हुलाकबाट माग्छ। कागजात “Digitaler Briefkasten” बाट पठाउनुहोस्। फोन ०६११ ३१३६५७ (सोम, मंगल, बुध, शुक्र ११–१२)।',
        'Amt für Zuwanderung und Integration, Alcide-de-Gasperi-Straße 3। मुलाक़ात केवल अपॉइंटमेंट से: ऑनलाइन फ़ॉर्म से अनुरोध करें (कारण: निवास परमिट, पढ़ाई) और भेजने से पहले साइट को जर्मन में बदलें। कुछ हफ़्ते लग सकते हैं। कार्यालय अक्सर नए पंजीकृत लोगों को ख़ुद बुलाता है और दस्तावेज़ डाक से मांगता है। दस्तावेज़ “Digitaler Briefkasten” से भेजें। फ़ोन 0611 313657 (सोम, मंगल, बुध, शुक्र 11–12)।',
      ),
      url: SW.appointment.url,
    },
  ],
  community: [
    {
      name: 'Diakonisches Werk Wiesbaden — Migrationsberatung (MBE)',
      kind: L('Migration advice', 'आप्रवासन सल्लाह', 'प्रवासन सलाह'),
      description: L('Free migration counselling for adults (27+). Tue 8:30–16, Wed 8:30–15, Thu 8:30–12:30 (city list, February 2024).', 'वयस्क (२७+) का लागि निःशुल्क आप्रवासन परामर्श। मंगल ८:३०–१६, बुध ८:३०–१५, बिहि ८:३०–१२:३० (सहर सूची, फेब्रुअरी २०२४)।', 'वयस्कों (27+) के लिए मुफ़्त प्रवासन परामर्श। मंगल 8:30–16, बुध 8:30–15, गुरु 8:30–12:30 (शहर सूची, फ़रवरी 2024)।'),
      address: 'Rheinstraße 65, 65185 Wiesbaden',
      phone: '+49 611 3609150',
      url: SW.counselling.url,
    },
    {
      name: 'Caritas Wiesbaden — Migrationsberatung (MBE)',
      kind: L('Migration advice', 'आप्रवासन सल्लाह', 'प्रवासन सलाह'),
      description: L('Free counselling hours inside the foreigners’ office building, Wednesdays 9–12 and 14–17.', 'विदेशी कार्यालयको भवनभित्र निःशुल्क परामर्श, बुधबार ९–१२ र १४–१७।', 'विदेशी कार्यालय की इमारत में मुफ़्त परामर्श, बुधवार 9–12 और 14–17।'),
      address: 'Alcide-de-Gasperi-Straße 2, 65197 Wiesbaden',
      phone: '+49 611 314208',
      url: SW.counselling.url,
    },
    {
      name: 'Internationaler Bund — Jugendmigrationsdienst (JMD)',
      kind: L('Migration advice', 'आप्रवासन सल्लाह', 'प्रवासन सलाह'),
      description: L('Free counselling for young migrants aged 12–27.', '१२–२७ वर्षका युवा आप्रवासीका लागि निःशुल्क परामर्श।', '12–27 साल के युवा प्रवासियों के लिए मुफ़्त परामर्श।'),
      address: 'Kaiser-Friedrich-Ring 88, 65185 Wiesbaden',
      phone: '+49 611 4090813',
      url: SW.counselling.url,
    },
  ],
  places: placesWiesbaden,
  budget: [
    { label: L('Rent (room in a shared flat, Germany average)', 'भाडा (साझा फ्ल्याटमा कोठा, जर्मनीको औसत)', 'किराया (साझा फ़्लैट में कमरा, जर्मनी का औसत)'), value: 516 },
    { label: L('Health insurance (student rate, example TK)', 'स्वास्थ्य बीमा (विद्यार्थी दर, उदाहरण TK)', 'स्वास्थ्य बीमा (छात्र दर, उदाहरण TK)'), value: 141 },
    { label: L('Food, transport, study materials and everyday costs (BAföG basic need)', 'खाना, यातायात, पढाइ सामग्री र दैनिक खर्च (BAföG आधारभूत आवश्यकता)', 'खाना, परिवहन, पढ़ाई का सामान और रोज़मर्रा का ख़र्च (BAföG मूल ज़रूरत)'), value: 475 },
    { label: L('Broadcasting fee (per flat)', 'प्रसारण शुल्क (प्रति फ्ल्याट)', 'प्रसारण शुल्क (प्रति फ़्लैट)'), value: 18 },
  ],
  sources: [SW.registration, SW.foreigners, SW.residencePermit, SW.appointment, SW.fees, SW.dorm, SW.counselling, SW.elw, SB.empiricaWinter, S.tkStudents, S.bafoegNeeds, S.rundfunkPayment],
};
