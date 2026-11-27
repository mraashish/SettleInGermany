/**
 * Stuttgart: hand-written city page, researched with the City Research Playbook on 27 Nov 2026.
 *
 * Also holds the Baden-Württemberg sources shared by Stuttgart, Mannheim and Karlsruhe (SBW):
 * BW charges non-EU students €1,500 a semester, so the budget has a tuition line.
 * No winter 2026/27 WG figure was readable for BW cities, so rent uses the latest city row
 * (Moses Mendelssohn Institut, August 2025), labelled with its date.
 * Addresses only where an official page confirmed them; everything else links to a map search.
 * Research notes and open items: stuttgart-research.md in the project files.
 */
import type { City, Source } from '../types';
import { mapSearch } from './cities';
import { SB } from './cityBerlin';
import { L, S } from './util';

export const BW_CHECKED = '2026-11-27';

/** Baden-Württemberg sources used by all three BW city pages. */
export const SBW = {
  tuitionLaw: { title: 'Land Baden-Württemberg — Law on fees for international students (€1,500 a semester)', url: 'https://www.baden-wuerttemberg.de/de/service/presse/pressemitteilung/pid/gesetz-zu-gebuehren-fuer-internationale-studierende-und-zweitstudium-verabschiedet' },
  mmiRents: { title: 'heidelberg24 — Student rents in Baden-Württemberg (Moses Mendelssohn Institut, August 2025; news)', url: 'https://www.heidelberg24.de/deutschland/baden-wuerttemberg/tabelle-studenten-mieten-teuer-wie-nie-kosten-stuttgart-heidelberg-freiburg-heilbronn-rekordniveau-zr-93944295.html' },
} satisfies Record<string, Source>;

export const SST = {
  anmeldung: { title: 'Stadt Stuttgart — Wohnsitz anmelden als Hauptwohnsitz', url: 'https://www.stuttgart.de/organigramm/leistungen/wohnsitz-anmelden-als-hauptwohnsitz' },
  buergerbueros: { title: 'Stadt Stuttgart — Bürgerbüros', url: 'https://www.stuttgart.de/service/buergerbueros' },
  studyPermit: { title: 'Stadt Stuttgart — Aufenthaltserlaubnis zum Zweck des Studiums', url: 'https://www.stuttgart.de/organigramm/leistungen/aufenthaltserlaubnis-beantragen-zum-zweck-des-studiums-sprachkurs-schulbesuch.php' },
  foreigners: { title: 'Stadt Stuttgart — Ausländerrecht (address and hours)', url: 'https://www.stuttgart.de/organigramm/verwaltungseinheit/auslaenderrecht.php' },
  foreignersFaq: { title: 'Stadt Stuttgart — FAQ residence permits', url: 'https://www.stuttgart.de/buergerinnen-und-buerger/migranten/informationen-der-auslaenderbehoerde/haeufig-gestellte-fragen-aufenthaltstitel.php' },
  welcome: { title: 'Stadt Stuttgart — Welcome Center Stuttgart', url: 'https://www.stuttgart.de/organigramm/verwaltungseinheit/welcome-center-stuttgart.php' },
  counselling: { title: 'Welcome Center Stuttgart — Migration counselling', url: 'https://www.stuttgart.de/en/microsite/welcome-center/service/migrationsberatung' },
  fee: { title: 'stuvus — Re-registration and semester fee, winter 2026/27', url: 'https://stuvus.uni-stuttgart.de/?p=21635' },
  reRegistration: { title: 'University of Stuttgart — Re-registration for winter semester 2026/27', url: 'https://www.student.uni-stuttgart.de/en/news/all/Re-registration-for-winter-semester-2026-27/' },
  housing: { title: 'University of Stuttgart — Housing for students', url: 'https://www.uni-stuttgart.de/studium/neu-in-stuttgart/wohnen/' },
  dormAllmandring: { title: 'DAAD — Studierendenwerk Stuttgart, Wohnanlage Allmandring II', url: 'https://www.daad.de/de/in-deutschland-studieren/leben-in-deutschland/wohnheimfinder/detail/wohnanlage-allmandring-ii-stuttgart/?df-id=366' },
  waitingList: { title: 'Stuttgarter Zeitung — 1,346 students on dorm waiting lists (news, 1 Oct 2026)', url: 'https://www.stuttgarter-zeitung.de/lokales/stuttgart/wohnen-in-stuttgart-1346-studierende-auf-wohnheim-wartelisten-darf-nicht-vom-kontostand-der-eltern-abhaengen-79517103.html' },
  vvs: { title: 'VVS — Deutschland-Ticket and Deutschland-Semesterticket', url: 'https://www.vvs.de/en/tickets-and-subscriptions/deutschland-ticket' },
  waste: { title: 'Stadt Stuttgart — Waste types', url: 'https://www.stuttgart.de/service/entsorgung/abfall-arten/' },
  yellowBag: { title: 'Stadt Stuttgart — Gelber Sack', url: 'https://www.stuttgart.de/gelber-sack' },
} satisfies Record<string, Source>;

/** Monthly share of the €1,500-a-semester BW tuition fee for non-EU students. */
export const BW_TUITION_MONTHLY = 250;

export const bwTuitionBudget = {
  label: L('Tuition fee for non-EU students (€1,500 a semester, Baden-Württemberg)', 'गैर-EU विद्यार्थीका लागि ट्युसन शुल्क (प्रति सेमेस्टर €१,५००, Baden-Württemberg)', 'ग़ैर-EU छात्रों के लिए ट्यूशन फ़ीस (हर सेमेस्टर €1,500, Baden-Württemberg)'),
  value: BW_TUITION_MONTHLY,
};

export const bwTuitionFact = {
  label: L('Tuition fee for non-EU students', 'गैर-EU विद्यार्थीका लागि ट्युसन शुल्क', 'ग़ैर-EU छात्रों के लिए ट्यूशन फ़ीस'),
  value: L(
    '€1,500 a semester at public universities in Baden-Württemberg (since 2017/18), on top of the semester fee; exemptions exist, e.g. a German school-leaving certificate',
    'Baden-Württemberg का सरकारी विश्वविद्यालयमा प्रति सेमेस्टर €१,५०० (२०१७/१८ देखि), सेमेस्टर शुल्कबाहेक; केही छुट छन्, जस्तै जर्मन विद्यालय उत्तीर्ण प्रमाणपत्र',
    'Baden-Württemberg के सरकारी विश्वविद्यालयों में हर सेमेस्टर €1,500 (2017/18 से), सेमेस्टर फ़ीस के अलावा; कुछ छूट हैं, जैसे जर्मन स्कूल-लीविंग प्रमाणपत्र',
  ),
};

const placesStuttgart: NonNullable<City['places']> = [
  { kind: 'cityHall', name: 'Rathaus Stuttgart', mapUrl: mapSearch('Rathaus Stuttgart Marktplatz') },
  { kind: 'immigration', name: 'Ausländerrecht, Eberhardstraße 39, 70173 Stuttgart', url: SST.foreigners.url, mapUrl: mapSearch('Eberhardstraße 39, 70173 Stuttgart') },
  { kind: 'church', name: 'Stiftskirche Stuttgart', mapUrl: mapSearch('Stiftskirche Stuttgart') },
  { kind: 'tourist', name: 'Tourist-Information i-Punkt Stuttgart', mapUrl: mapSearch('Tourist-Information i-Punkt Stuttgart') },
  { kind: 'station', name: 'Stuttgart Hauptbahnhof', url: 'https://www.bahn.de/', mapUrl: mapSearch('Stuttgart Hauptbahnhof') },
  { kind: 'airport', name: 'Stuttgart Airport (STR)', mapUrl: mapSearch('Flughafen Stuttgart') },
  { kind: 'bank', name: 'BW-Bank (Sparkasse in Stuttgart)', mapUrl: mapSearch('BW-Bank Stuttgart') },
  { kind: 'bank', name: 'Volksbank Stuttgart', mapUrl: mapSearch('Volksbank Stuttgart') },
];

export const stuttgartCity: City = {
  slug: 'stuttgart',
  name: 'Stuttgart',
  lastVerified: BW_CHECKED,
  facts: [
    { label: L('Room in a shared flat (WG), warm rent', 'साझा फ्ल्याट (WG) मा कोठा, वार्म भाडा', 'साझा फ़्लैट (WG) में कमरा, वार्म किराया'), value: L('about €580 a month (Moses Mendelssohn Institut, August 2025 — estimate, newer figure not published for Stuttgart)', 'महिनामा करिब €५८० (Moses Mendelssohn Institut, अगस्ट २०२५ — अनुमान, Stuttgart को नयाँ तथ्यांक प्रकाशित छैन)', 'हर महीने लगभग €580 (Moses Mendelssohn Institut, अगस्त 2025 — अनुमान, Stuttgart का नया आंकड़ा प्रकाशित नहीं)') },
    { label: L('Semester fee, University of Stuttgart', 'सेमेस्टर शुल्क, Universität Stuttgart', 'सेमेस्टर फ़ीस, Universität Stuttgart'), value: L('€184 (winter 2026/27); no transport ticket included', '€१८४ (जाडो २०२६/२७); यातायात टिकट समावेश छैन', '€184 (शीतकालीन 2026/27); परिवहन टिकट शामिल नहीं') },
    bwTuitionFact,
    { label: L('Student tickets', 'विद्यार्थी टिकट', 'छात्र टिकट'), value: L('Deutschland-Semesterticket from VVS €208.80 a semester (optional); D-Ticket JugendBW €45 a month up to age 27', 'VVS बाट Deutschland-Semesterticket प्रति सेमेस्टर €२०८.८० (ऐच्छिक); २७ वर्षसम्म D-Ticket JugendBW महिनाको €४५', 'VVS से Deutschland-Semesterticket हर सेमेस्टर €208.80 (वैकल्पिक); 27 साल तक D-Ticket JugendBW हर महीने €45') },
    { label: L('Studierendenwerk dorms', 'Studierendenwerk छात्रावास', 'Studierendenwerk हॉस्टल'), value: L('furnished WG room about €390–420 (Allmandring II, deposit €400); over 1,100 students on the Stuttgart waiting list (Oct 2026)', 'फर्निस्ड WG कोठा करिब €३९०–४२० (Allmandring II, धरौटी €४००); Stuttgart को प्रतीक्षा सूचीमा १,१०० भन्दा बढी विद्यार्थी (अक्टोबर २०२६)', 'फ़र्निश्ड WG कमरा लगभग €390–420 (Allmandring II, जमानत €400); Stuttgart की प्रतीक्षा सूची में 1,100 से ज़्यादा छात्र (अक्टूबर 2026)') },
    { label: L('Deutschlandticket', 'Deutschlandticket', 'Deutschlandticket'), value: L('€63 a month · €66.80 from 2027', 'महिनाको €६३ · २०२७ देखि €६६.८०', 'हर महीने €63 · 2027 से €66.80') },
  ],
  appointments: [
    {
      title: L('Citizens’ office · Bürgerbüro', 'नागरिक कार्यालय · Bürgerbüro', 'नागरिक कार्यालय · Bürgerbüro'),
      body: L(
        'Register within 2 weeks of moving in at any of Stuttgart’s Bürgerbüros, whichever district you live in. Book online (stuttgart.konsentas.de, same-day slots under “stadtweite Suche”) or go in and take a waiting ticket; Tuesday and Thursday afternoons are by appointment only. Bring your passport and the Wohnungsgeberbestätigung from your landlord. Many offices take cash or Girocard only. Phone 115.',
        'सरेको २ हप्ताभित्र Stuttgart को कुनै पनि Bürgerbüro मा दर्ता गर्नुहोस्, जुनसुकै जिल्लामा बस्नुहुन्छ भने पनि। अनलाइन समय लिनुहोस् (stuttgart.konsentas.de, सोही दिनको समय “stadtweite Suche” मा) वा गएर प्रतीक्षा टिकट लिनुहोस्; मंगल र बिहीबार दिउँसो समय लिएर मात्र। राहदानी र घरधनीबाट Wohnungsgeberbestätigung ल्याउनुहोस्। धेरै कार्यालयले नगद वा Girocard मात्र लिन्छन्। फोन ११५।',
        'घर बदलने के 2 हफ़्ते के भीतर Stuttgart के किसी भी Bürgerbüro में पंजीकरण करें, चाहे आप किसी भी ज़िले में रहते हों। ऑनलाइन समय लें (stuttgart.konsentas.de, उसी दिन के स्लॉट “stadtweite Suche” में) या जाकर प्रतीक्षा टिकट लें; मंगलवार और गुरुवार दोपहर केवल अपॉइंटमेंट से। पासपोर्ट और मकान मालिक से Wohnungsgeberbestätigung लाएं। कई कार्यालय केवल नकद या Girocard लेते हैं। फ़ोन 115।',
      ),
      url: SST.buergerbueros.url,
    },
    {
      title: L('Foreigners’ office · Ausländerrecht', 'विदेशी कार्यालय · Ausländerrecht', 'विदेशी कार्यालय · Ausländerrecht'),
      body: L(
        'Abteilung Ausländerrecht, Eberhardstraße 39. Apply for your study permit in writing before your visa ends, best with the online application on stuttgart.de, then book an appointment. Bring passport, biometric photo, Meldeschein, application form, visa, admission or enrolment letter, proof of money, health insurance and rental contract; incomplete files are not processed. Fees: €100 first permit, €93 extension. Expect long processing times; the online receipt shows your permit stays valid while you wait. Service phone 0711 216-91857 (Mon–Fri 10–13), otherwise the contact form.',
        'Abteilung Ausländerrecht, Eberhardstraße 39। भिसा सकिनुअघि लिखित रूपमा अध्ययन अनुमति माग्नुहोस्, सकेसम्म stuttgart.de को अनलाइन आवेदनबाट, त्यसपछि समय लिनुहोस्। राहदानी, बायोमेट्रिक फोटो, Meldeschein, आवेदन फारम, भिसा, भर्ना पत्र, पैसाको प्रमाण, स्वास्थ्य बीमा र भाडा सम्झौता ल्याउनुहोस्; अपूर्ण फाइलमा काम हुँदैन। शुल्क: पहिलो अनुमति €१००, नवीकरण €९३। प्रक्रिया लामो हुन्छ; अनलाइन रसिदले पर्खिँदा तपाईंको अनुमति मान्य रहेको देखाउँछ। सेवा फोन ०७११ २१६-९१८५७ (सोम–शुक्र १०–१३), नत्र सम्पर्क फारम।',
        'Abteilung Ausländerrecht, Eberhardstraße 39। वीज़ा ख़त्म होने से पहले लिखित रूप में स्टडी परमिट के लिए आवेदन करें, बेहतर है stuttgart.de के ऑनलाइन आवेदन से, फिर अपॉइंटमेंट लें। पासपोर्ट, बायोमेट्रिक फ़ोटो, Meldeschein, आवेदन फ़ॉर्म, वीज़ा, दाख़िला पत्र, पैसे का सबूत, स्वास्थ्य बीमा और किराया अनुबंध लाएं; अधूरी फ़ाइल पर काम नहीं होता। फ़ीस: पहला परमिट €100, नवीनीकरण €93। प्रक्रिया लंबी होती है; ऑनलाइन रसीद दिखाती है कि इंतज़ार के दौरान आपका परमिट मान्य रहता है। सेवा फ़ोन 0711 216-91857 (सोम–शुक्र 10–13), वरना संपर्क फ़ॉर्म।',
      ),
      url: SST.studyPermit.url,
    },
  ],
  community: [
    {
      name: 'Welcome Center Stuttgart',
      kind: L('Advice', 'सल्लाह', 'सलाह'),
      description: L('City advice centre for newcomers: residence rules, German courses, jobs, housing. Mon 8:30–13, Tue and Thu 14–18, Fri 8:30–13. Also points to migration counselling (MBE, JMD).', 'नयाँ आउनेका लागि सहरको सल्लाह केन्द्र: बसोबास नियम, जर्मन कक्षा, काम, आवास। सोम ८:३०–१३, मंगल र बिहि १४–१८, शुक्र ८:३०–१३। आप्रवासन परामर्श (MBE, JMD) बारे पनि जानकारी दिन्छ।', 'नए आने वालों के लिए शहर का सलाह केंद्र: निवास नियम, जर्मन कोर्स, नौकरी, आवास। सोम 8:30–13, मंगल और गुरु 14–18, शुक्र 8:30–13। प्रवासन परामर्श (MBE, JMD) के बारे में भी बताता है।'),
      address: 'Charlottenplatz 17, 70173 Stuttgart',
      phone: '+49 711 216 64640',
      url: SST.welcome.url,
    },
  ],
  places: placesStuttgart,
  budget: [
    { label: L('Rent (room in a shared flat, estimate from August 2025)', 'भाडा (साझा फ्ल्याटमा कोठा, अगस्ट २०२५ को अनुमान)', 'किराया (साझा फ़्लैट में कमरा, अगस्त 2025 का अनुमान)'), value: 580 },
    bwTuitionBudget,
    { label: L('Health insurance (student rate, example TK)', 'स्वास्थ्य बीमा (विद्यार्थी दर, उदाहरण TK)', 'स्वास्थ्य बीमा (छात्र दर, उदाहरण TK)'), value: 141 },
    { label: L('Food, transport, study materials and everyday costs (BAföG basic need)', 'खाना, यातायात, पढाइ सामग्री र दैनिक खर्च (BAföG आधारभूत आवश्यकता)', 'खाना, परिवहन, पढ़ाई का सामान और रोज़मर्रा का ख़र्च (BAföG मूल ज़रूरत)'), value: 475 },
    { label: L('Broadcasting fee (per flat)', 'प्रसारण शुल्क (प्रति फ्ल्याट)', 'प्रसारण शुल्क (प्रति फ़्लैट)'), value: 18 },
  ],
  sources: [SST.anmeldung, SST.buergerbueros, SST.studyPermit, SST.foreigners, SST.foreignersFaq, SST.welcome, SST.counselling, SST.fee, SST.reRegistration, SBW.tuitionLaw, SST.housing, SST.dormAllmandring, SST.waitingList, SBW.mmiRents, SB.empiricaWinter, SST.vvs, SST.waste, SST.yellowBag, S.tkStudents, S.bafoegNeeds, S.rundfunkPayment],
};
