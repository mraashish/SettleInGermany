/**
 * Paderborn: hand-written city page, researched with the City Research Playbook on 27 Nov 2026.
 *
 * Paderborn is a town inside Kreis Paderborn: city residents use the city's foreigners'
 * office (Am Hoppenhof 33), people in the surrounding towns use the Kreis office. No
 * published WG-room figure exists for Paderborn, so the budget uses the Germany average.
 * Addresses only where an official page confirmed them; everything else links to a map search.
 * Research notes and open items: docs in the project (paderborn-research.md).
 */
import type { City, Source } from '../types';
import { mapSearch } from './cities';
import { SB } from './cityBerlin';
import { L, S } from './util';

export const PADERBORN_CHECKED = '2026-11-27';

export const SP = {
  shortGuide: { title: 'Paderborn University — Short Guide for international students, summer 2026 (PDF)', url: 'https://www.uni-paderborn.de/fileadmin/international-office/Fachstudierende/Incoming_degree/Info_Studierende/Short_Guide__SS_26.pdf' },
  foreignersCity: { title: 'Stadt Paderborn — Amt für öffentliche Ordnung, Ausländerabteilung', url: 'https://mein-digiport.de/suche/-/vr-bis-detail/einrichtung/1370/show' },
  foreignersKreis: { title: 'Kreis Paderborn — Ausländerangelegenheiten', url: 'https://www.kreis-paderborn.de/kreis_paderborn/buergerservice/lebenslagen/dienstleistungen/32-auslaenderangelegenheiten.php' },
  residencePermit: { title: 'Paderborn University — Residence permit', url: 'https://www.uni-paderborn.de/en/university/welcomeservices/first-steps-in-paderborn/residence-permit-for-international-researchers' },
  fees: { title: 'Paderborn University — Re-registration and fees', url: 'https://www.uni-paderborn.de/en/zv/3-3/study-organisation/re-registration-and-fees' },
  astaTicket: { title: 'AStA Paderborn — Semester ticket', url: 'https://asta.uni-paderborn.de/en/service-en/semester-ticket/' },
  housing: { title: 'Paderborn University — Housing options', url: 'https://www.uni-paderborn.de/en/studies/international-office/degree-students/live-in-paderborn-and-on-campus/wohnmoeglichkeiten' },
  dormPeterHille: { title: 'DAAD — Studierendenwerk Paderborn, Wohnheim Peter-Hille-Weg 11', url: 'https://www.daad.de/en/studying-in-germany/living-in-germany/accommodation-finder/detail/wohnheim-peter-hille-weg-11-paderborn/?df-id=843' },
  caritasMbe: { title: 'guterstart.nrw — Caritasverband Paderborn, migration counselling (MBE)', url: 'https://www.guterstart.nrw.de/fhiangebot/details/id/115714' },
  cityCounselling: { title: 'Stadt Paderborn — Orientierungshilfe, counselling services (PDF, March 2024)', url: 'https://www.paderborn.de/microsite/tueroeffner/tueroeffner/index.php.media/278015/Orientierungshilfe.pdf' },
  welcomeFolder: { title: 'Paderborn University — Digital welcome folder', url: 'https://www.uni-paderborn.de/en/studies/international-office/incoming-exchange-students/organisatorisches/digitale-begruessungsmappe' },
  dticket: { title: 'PaderSprinter — Deutschlandticket', url: 'https://www.padersprinter.de/en/ticket/deutschlandticket/' },
  waste: { title: 'ASP Paderborn — How to sort your waste', url: 'https://www.paderborn.de/microsite/asp_en/abfallentsorgung/Abfall_richtig_sortieren_eng.php' },
} satisfies Record<string, Source>;

const placesPaderborn: NonNullable<City['places']> = [
  { kind: 'cityHall', name: 'Rathaus Paderborn', mapUrl: mapSearch('Rathaus Paderborn') },
  { kind: 'immigration', name: 'Ausländerabteilung, Am Hoppenhof 33, 33104 Paderborn', url: SP.foreignersCity.url, mapUrl: mapSearch('Am Hoppenhof 33, 33104 Paderborn') },
  { kind: 'church', name: 'Paderborner Dom', mapUrl: mapSearch('Paderborner Dom') },
  { kind: 'tourist', name: 'Tourist-Information Paderborn', mapUrl: mapSearch('Tourist-Information Paderborn') },
  { kind: 'station', name: 'Paderborn Hauptbahnhof', url: 'https://www.bahn.de/', mapUrl: mapSearch('Paderborn Hauptbahnhof') },
  { kind: 'airport', name: 'Paderborn Lippstadt Airport (PAD)', mapUrl: mapSearch('Paderborn Lippstadt Airport') },
  { kind: 'bank', name: 'Sparkasse Paderborn-Detmold-Höxter', mapUrl: mapSearch('Sparkasse Paderborn-Detmold-Höxter Paderborn') },
  { kind: 'bank', name: 'Volksbank Paderborn', mapUrl: mapSearch('Volksbank Paderborn') },
];

export const paderbornCity: City = {
  slug: 'paderborn',
  name: 'Paderborn',
  lastVerified: PADERBORN_CHECKED,
  facts: [
    { label: L('Room in a shared flat (WG), warm rent', 'साझा फ्ल्याट (WG) मा कोठा, वार्म भाडा', 'साझा फ़्लैट (WG) में कमरा, वार्म किराया'), value: L('no local survey figure — Germany average about €516 a month (empirica, winter semester 2026/27); the university quotes €280–380 for private rooms', 'स्थानीय सर्वेक्षण तथ्यांक छैन — जर्मनीको औसत महिनामा करिब €५१६ (empirica, जाडो सेमेस्टर २०२६/२७); विश्वविद्यालयका अनुसार निजी कोठा €२८०–३८०', 'कोई स्थानीय सर्वे आंकड़ा नहीं — जर्मनी का औसत हर महीने लगभग €516 (empirica, शीतकालीन सेमेस्टर 2026/27); विश्वविद्यालय के अनुसार निजी कमरा €280–380') },
    { label: L('Semester fee, Paderborn University', 'सेमेस्टर शुल्क, Universität Paderborn', 'सेमेस्टर फ़ीस, Universität Paderborn'), value: L('€351.15 (winter 2026/27), incl. Deutschland-Semesterticket €226.80', '€३५१.१५ (जाडो २०२६/२७), Deutschland-Semesterticket €२२६.८० सहित', '€351.15 (शीतकालीन 2026/27), Deutschland-Semesterticket €226.80 सहित') },
    { label: L('Studierendenwerk dorms', 'Studierendenwerk छात्रावास', 'Studierendenwerk हॉस्टल'), value: L('single room €340–440 a month (Peter-Hille-Weg 11); waiting time up to 9 months', 'एकल कोठा महिनाको €३४०–४४० (Peter-Hille-Weg 11); प्रतीक्षा ९ महिनासम्म', 'सिंगल कमरा हर महीने €340–440 (Peter-Hille-Weg 11); इंतज़ार 9 महीने तक') },
    { label: L('Deutschlandticket', 'Deutschlandticket', 'Deutschlandticket'), value: L('€63 a month · €66.80 from 2027', 'महिनाको €६३ · २०२७ देखि €६६.८०', 'हर महीने €63 · 2027 से €66.80') },
    { label: L('City switchboard', 'सहर कार्यालय फोन', 'शहर कार्यालय फ़ोन'), value: L('05251 88-0', '०५२५१ ८८-०', '05251 88-0') },
  ],
  appointments: [
    {
      title: L('Citizens’ office · Bürgerbüro', 'नागरिक कार्यालय · Bürgerbüro', 'नागरिक कार्यालय · Bürgerbüro'),
      body: L(
        'Register at the Bürgerbüro of Stadt Paderborn within 2 weeks of moving in. Bring your passport and the Wohnungsgeberbestätigung from your landlord; in a Studierendenwerk dorm the housing office gives it to you after you return the signed contract. We could not confirm the office address on an official page yet: use the map link.',
        'सरेको २ हप्ताभित्र Stadt Paderborn को Bürgerbüro मा दर्ता गर्नुहोस्। राहदानी र घरधनीबाट Wohnungsgeberbestätigung ल्याउनुहोस्; Studierendenwerk छात्रावासमा हस्ताक्षर गरिएको सम्झौता फिर्ता गरेपछि आवास कार्यालयले दिन्छ। कार्यालयको ठेगाना आधिकारिक पृष्ठमा अझै पुष्टि भएको छैन: नक्सा लिङ्क प्रयोग गर्नुहोस्।',
        'घर बदलने के 2 हफ़्ते के भीतर Stadt Paderborn के Bürgerbüro में पंजीकरण करें। पासपोर्ट और मकान मालिक से Wohnungsgeberbestätigung लाएं; Studierendenwerk हॉस्टल में हस्ताक्षरित अनुबंध लौटाने के बाद आवास कार्यालय इसे देता है। कार्यालय का पता अभी आधिकारिक पेज पर पुष्ट नहीं हुआ है: नक़्शे का लिंक इस्तेमाल करें।',
      ),
      url: mapSearch('Bürgerbüro Paderborn'),
    },
    {
      title: L('Foreigners’ office · Ausländerabteilung', 'विदेशी कार्यालय · Ausländerabteilung', 'विदेशी कार्यालय · Ausländerabteilung'),
      body: L(
        'If you live in the city of Paderborn: Stadt Paderborn, Ausländerabteilung, Am Hoppenhof 33. Since April 2026 contact is only through the online contact form on the city’s service pages, and visits are by appointment only. Register your address first. Bring the application form, passport, biometric photo, health insurance, enrolment certificate, Meldebestätigung and proof of money (blocked account). Fees: €100 first permit, €93 extension. If you live in a nearby town (Bad Lippspringe, Büren …), go to the Kreis Paderborn office, Aldegreverstraße 10–14.',
        'Paderborn सहरमा बस्नुहुन्छ भने: Stadt Paderborn, Ausländerabteilung, Am Hoppenhof 33। अप्रिल २०२६ देखि सम्पर्क सहरको सेवा पृष्ठको अनलाइन फारमबाट मात्र हुन्छ, र भेट समय लिएर मात्र। पहिले ठेगाना दर्ता गर्नुहोस्। आवेदन फारम, राहदानी, बायोमेट्रिक फोटो, स्वास्थ्य बीमा, भर्ना प्रमाणपत्र, Meldebestätigung र पैसाको प्रमाण (blocked account) ल्याउनुहोस्। शुल्क: पहिलो अनुमति €१००, नवीकरण €९३। नजिकको सहर (Bad Lippspringe, Büren …) मा बस्नुहुन्छ भने Kreis Paderborn कार्यालय, Aldegreverstraße 10–14 जानुहोस्।',
        'अगर आप Paderborn शहर में रहते हैं: Stadt Paderborn, Ausländerabteilung, Am Hoppenhof 33। अप्रैल 2026 से संपर्क केवल शहर के सेवा पेजों के ऑनलाइन फ़ॉर्म से होता है, और मुलाक़ात केवल अपॉइंटमेंट से। पहले पता पंजीकृत करें। आवेदन फ़ॉर्म, पासपोर्ट, बायोमेट्रिक फ़ोटो, स्वास्थ्य बीमा, दाख़िला प्रमाणपत्र, Meldebestätigung और पैसे का सबूत (blocked account) लाएं। फ़ीस: पहला परमिट €100, नवीनीकरण €93। अगर आप आसपास के शहर (Bad Lippspringe, Büren …) में रहते हैं, तो Kreis Paderborn कार्यालय, Aldegreverstraße 10–14 जाएं।',
      ),
      url: SP.foreignersCity.url,
    },
  ],
  community: [
    {
      name: 'Paderborn University — International Office',
      kind: L('Advice', 'सल्लाह', 'सलाह'),
      description: L('Paderborn has no city welcome centre; the International Office helps students with first steps, housing and German courses.', 'Paderborn मा सहरको स्वागत केन्द्र छैन; International Office ले विद्यार्थीलाई सुरुका काम, आवास र जर्मन कक्षामा मद्दत गर्छ।', 'Paderborn में शहर का स्वागत केंद्र नहीं है; International Office छात्रों को शुरुआती काम, आवास और जर्मन कोर्स में मदद करता है।'),
      address: 'Warburger Str. 100, 33098 Paderborn',
      phone: '+49 5251 600',
      url: SP.welcomeFolder.url,
    },
    {
      name: 'Caritas Paderborn — MiCado (MBE)',
      kind: L('Migration advice', 'आप्रवासन सल्लाह', 'प्रवासन सलाह'),
      description: L('Free migration counselling for adults (27+), many languages incl. English and Urdu. Mon–Thu 8:30–13 and 14–16, Fri 8:30–13.', 'वयस्क (२७+) का लागि निःशुल्क आप्रवासन परामर्श, अंग्रेजी र उर्दूसहित धेरै भाषामा। सोम–बिहि ८:३०–१३ र १४–१६, शुक्र ८:३०–१३।', 'वयस्कों (27+) के लिए मुफ़्त प्रवासन परामर्श, अंग्रेज़ी और उर्दू सहित कई भाषाओं में। सोम–गुरु 8:30–13 और 14–16, शुक्र 8:30–13।'),
      address: 'Riemekestraße 86, 33102 Paderborn',
      phone: '+49 5251 8891220',
      url: SP.caritasMbe.url,
    },
    {
      name: 'IN VIA Paderborn — Jugendmigrationsdienst (JMD)',
      kind: L('Migration advice', 'आप्रवासन सल्लाह', 'प्रवासन सलाह'),
      description: L('Free counselling for young migrants aged 12–27.', '१२–२७ वर्षका युवा आप्रवासीका लागि निःशुल्क परामर्श।', '12–27 साल के युवा प्रवासियों के लिए मुफ़्त परामर्श।'),
      address: 'Bahnhofstraße 19, 33102 Paderborn',
      phone: '+49 5251 122829',
      url: SP.cityCounselling.url,
    },
  ],
  places: placesPaderborn,
  budget: [
    { label: L('Rent (room in a shared flat, Germany average)', 'भाडा (साझा फ्ल्याटमा कोठा, जर्मनीको औसत)', 'किराया (साझा फ़्लैट में कमरा, जर्मनी का औसत)'), value: 516 },
    { label: L('Health insurance (student rate, example TK)', 'स्वास्थ्य बीमा (विद्यार्थी दर, उदाहरण TK)', 'स्वास्थ्य बीमा (छात्र दर, उदाहरण TK)'), value: 141 },
    { label: L('Food, transport, study materials and everyday costs (BAföG basic need)', 'खाना, यातायात, पढाइ सामग्री र दैनिक खर्च (BAföG आधारभूत आवश्यकता)', 'खाना, परिवहन, पढ़ाई का सामान और रोज़मर्रा का ख़र्च (BAföG मूल ज़रूरत)'), value: 475 },
    { label: L('Broadcasting fee (per flat)', 'प्रसारण शुल्क (प्रति फ्ल्याट)', 'प्रसारण शुल्क (प्रति फ़्लैट)'), value: 18 },
  ],
  sources: [SP.shortGuide, SP.foreignersCity, SP.foreignersKreis, SP.residencePermit, SP.fees, SP.astaTicket, SP.housing, SP.dormPeterHille, SP.caritasMbe, SP.cityCounselling, SP.welcomeFolder, SP.dticket, SP.waste, SB.empiricaWinter, S.tkStudents, S.bafoegNeeds, S.rundfunkPayment],
};
