/**
 * Karlsruhe: hand-written city page, researched with the City Research Playbook on 27 Nov 2026.
 *
 * Bürgerbüro and foreigners' office share the building at Kaiserallee 8. The city's online
 * registration does not work for a first arrival from abroad. Rent uses the latest city row
 * (Moses Mendelssohn Institut, August 2025). Research notes and open items:
 * karlsruhe-research.md in the project files.
 */
import type { City, Source } from '../types';
import { mapSearch } from './cities';
import { BW_CHECKED, bwTuitionBudget, bwTuitionFact, SBW } from './cityStuttgart';
import { L, S } from './util';

export const SKA = {
  anmeldung: { title: 'Stadt Karlsruhe — Wohnsitz als Hauptwohnsitz anmelden', url: 'https://web1.karlsruhe.de/service/Buergerdienste/leistung.php?id=6002479' },
  buergerbueroK8: { title: 'Stadt Karlsruhe — Bürgerbüro Kaiserallee 8', url: 'https://web1.karlsruhe.de/service/Buergerdienste/organisation.php?id=6006603' },
  foreigners: { title: 'Stadt Karlsruhe — Ausländerbehörde', url: 'https://web1.karlsruhe.de/service/Buergerdienste/organisation.php?id=6028411' },
  studyPermit: { title: 'Stadt Karlsruhe — Residence permit for non-EU students, apply', url: 'https://web1.karlsruhe.de/service/Buergerdienste/leistung.php?id=6004469' },
  studyExtend: { title: 'Stadt Karlsruhe — Residence permit for non-EU students, extend', url: 'https://web1.karlsruhe.de/service/Buergerdienste/leistung.php?id=6004471' },
  integration: { title: 'Stadt Karlsruhe — Büro für Integration (fragKARLA)', url: 'https://web1.karlsruhe.de/db/fragkarla/angebot.php?id=136' },
  kitFees: { title: 'KIT — General tuition fee and semester charges', url: 'https://www.sle.kit.edu/english/imstudium/703.php' },
  kitTodo: { title: 'KIT International Students Office — To-dos after arrival, winter 2026 (PDF)', url: 'https://www.intl.kit.edu/download/To%20Dos%20nach%20der%20Ankunft%20WS%2026.pdf' },
  kitTransport: { title: 'KIT International Students Office — Public transport', url: 'https://www.intl.kit.edu/istudies/15469.php' },
  dormZaehringer: { title: 'DAAD — Studierendenwerk Karlsruhe, Wohnheim Zähringerstraße 4', url: 'https://www.daad.de/en/studying-in-germany/living-in-germany/accommodation-finder/detail/wohnheim-zaehringerstrasse-4-karlsruhe/?df-id=297' },
  dormTennessee: { title: 'DAAD — Studierendenwerk Karlsruhe, Wohnheim Tennesseeallee 14', url: 'https://www.daad.de/de/in-deutschland-studieren/leben-in-deutschland/wohnheimfinder/detail/wohnheim-tennesseeallee-14-karlsruhe/?df-id=288' },
  oemd: { title: 'fragKARLA — Ökumenischer Migrationsdienst (Caritas and Diakonie)', url: 'https://web1.karlsruhe.de/db/fragkarla/angebot.php?id=147' },
  jmd: { title: 'fragKARLA — Jugendmigrationsdienst Karlsruhe', url: 'https://web1.karlsruhe.de/db/fragkarla/angebot.php?id=141' },
  kvv: { title: 'KVV — Deutschlandticket (flyer, PDF)', url: 'https://www.kvv.de/fileadmin/user_upload/kvv/Dateien/Flyer/KVV-Flyer-Deutschlandticket.pdf' },
  waste: { title: 'Team Sauberes Karlsruhe — Waste separation in apartment buildings (PDF, Jan 2026)', url: 'https://tsk.karlsruhe.de/fileadmin/user_upload/07_Mandantenseiten/Team_Sauberes_Karlsruhe/Downloads/TSK_Infoblatt_Abfalltrennung_in_Mehrparteienhaeusern.pdf' },
} satisfies Record<string, Source>;

const placesKarlsruhe: NonNullable<City['places']> = [
  { kind: 'cityHall', name: 'Rathaus Karlsruhe (Marktplatz)', mapUrl: mapSearch('Rathaus Karlsruhe Marktplatz') },
  { kind: 'immigration', name: 'Ausländerbehörde and Bürgerbüro, Kaiserallee 8, 76133 Karlsruhe', url: SKA.foreigners.url, mapUrl: mapSearch('Kaiserallee 8, 76133 Karlsruhe') },
  { kind: 'church', name: 'Evangelische Stadtkirche Karlsruhe', mapUrl: mapSearch('Evangelische Stadtkirche Karlsruhe') },
  { kind: 'tourist', name: 'Tourist-Information Karlsruhe', mapUrl: mapSearch('Tourist-Information Karlsruhe') },
  { kind: 'station', name: 'Karlsruhe Hauptbahnhof', url: 'https://www.bahn.de/', mapUrl: mapSearch('Karlsruhe Hauptbahnhof') },
  { kind: 'airport', name: 'Karlsruhe/Baden-Baden Airport (FKB)', mapUrl: mapSearch('Flughafen Karlsruhe/Baden-Baden') },
  { kind: 'bank', name: 'Sparkasse Karlsruhe', mapUrl: mapSearch('Sparkasse Karlsruhe') },
  { kind: 'bank', name: 'Volksbank pur', mapUrl: mapSearch('Volksbank pur Karlsruhe') },
];

export const karlsruheCity: City = {
  slug: 'karlsruhe',
  name: 'Karlsruhe',
  lastVerified: BW_CHECKED,
  facts: [
    { label: L('Room in a shared flat (WG), warm rent', 'साझा फ्ल्याट (WG) मा कोठा, वार्म भाडा', 'साझा फ़्लैट (WG) में कमरा, वार्म किराया'), value: L('about €500 a month (Moses Mendelssohn Institut, August 2025 — estimate, newer figure not published for Karlsruhe)', 'महिनामा करिब €५०० (Moses Mendelssohn Institut, अगस्ट २०२५ — अनुमान, Karlsruhe को नयाँ तथ्यांक प्रकाशित छैन)', 'हर महीने लगभग €500 (Moses Mendelssohn Institut, अगस्त 2025 — अनुमान, Karlsruhe का नया आंकड़ा प्रकाशित नहीं)') },
    { label: L('Semester fee, KIT', 'सेमेस्टर शुल्क, KIT', 'सेमेस्टर फ़ीस, KIT'), value: L('€184 (administration €80, Studierendenwerk €92, student union €12); no transport ticket included', '€१८४ (प्रशासन €८०, Studierendenwerk €९२, विद्यार्थी संघ €१२); यातायात टिकट समावेश छैन', '€184 (प्रशासन €80, Studierendenwerk €92, छात्र संघ €12); परिवहन टिकट शामिल नहीं') },
    bwTuitionFact,
    { label: L('Studierendenwerk dorms', 'Studierendenwerk छात्रावास', 'Studierendenwerk हॉस्टल'), value: L('about €250–400 a month (Zähringerstraße 4, Tennesseeallee 14); apply online up to 6 months ahead', 'महिनामा करिब €२५०–४०० (Zähringerstraße 4, Tennesseeallee 14); ६ महिना अघिसम्म अनलाइन आवेदन', 'हर महीने लगभग €250–400 (Zähringerstraße 4, Tennesseeallee 14); 6 महीने पहले तक ऑनलाइन आवेदन') },
    { label: L('Deutschlandticket', 'Deutschlandticket', 'Deutschlandticket'), value: L('€63 a month · €66.80 from 2027; KVV also sells a reduced “Deutschlandticket Uni”', 'महिनाको €६३ · २०२७ देखि €६६.८०; KVV ले सस्तो “Deutschlandticket Uni” पनि बेच्छ', 'हर महीने €63 · 2027 से €66.80; KVV सस्ता “Deutschlandticket Uni” भी बेचता है') },
  ],
  appointments: [
    {
      title: L('Citizens’ office · Bürgerbüro', 'नागरिक कार्यालय · Bürgerbüro', 'नागरिक कार्यालय · Bürgerbüro'),
      body: L(
        'Register within 2 weeks of moving in at any Bürgerbüro; the central one is Kaiserallee 8 (Mon–Wed 7:30–12:30 and 13:30–16:30, Thu 7:30–12:30 and 14–17, Fri 7:30–12:30). Book at karlsruhe.de/terminvereinbarung or phone 115. Bring your passport, the Wohnungsgeberbescheinigung from your landlord and the Meldeschein form. Free. Online registration does not work for a first arrival from abroad.',
        'सरेको २ हप्ताभित्र कुनै पनि Bürgerbüro मा दर्ता गर्नुहोस्; केन्द्रीय कार्यालय Kaiserallee 8 हो (सोम–बुध ७:३०–१२:३० र १३:३०–१६:३०, बिहि ७:३०–१२:३० र १४–१७, शुक्र ७:३०–१२:३०)। karlsruhe.de/terminvereinbarung मा वा फोन ११५ मा समय लिनुहोस्। राहदानी, घरधनीबाट Wohnungsgeberbescheinigung र Meldeschein फारम ल्याउनुहोस्। निःशुल्क। विदेशबाट पहिलो पटक आउँदा अनलाइन दर्ता हुँदैन।',
        'घर बदलने के 2 हफ़्ते के भीतर किसी भी Bürgerbüro में पंजीकरण करें; केंद्रीय कार्यालय Kaiserallee 8 है (सोम–बुध 7:30–12:30 और 13:30–16:30, गुरु 7:30–12:30 और 14–17, शुक्र 7:30–12:30)। karlsruhe.de/terminvereinbarung पर या फ़ोन 115 पर समय लें। पासपोर्ट, मकान मालिक से Wohnungsgeberbescheinigung और Meldeschein फ़ॉर्म लाएं। मुफ़्त। विदेश से पहली बार आने पर ऑनलाइन पंजीकरण नहीं होता।',
      ),
      url: SKA.anmeldung.url,
    },
    {
      title: L('Foreigners’ office · Ausländerbehörde', 'विदेशी कार्यालय · Ausländerbehörde', 'विदेशी कार्यालय · Ausländerbehörde'),
      body: L(
        'Ausländerbehörde Karlsruhe, Kaiserallee 8. Apply for your study permit before your visa ends, online or on a signed paper form by post (not both). After the decision you book an appointment for fingerprints and photo. Bring admission or enrolment letter, proof of money (blocked account or scholarship), health insurance, passport and a biometric photo. Fees: €100 first permit, €93 extension. Processing takes about 4–6 weeks. Contact by phone 115 or the contact form; ask there for a Fiktionsbescheinigung if you need to travel while you wait.',
        'Ausländerbehörde Karlsruhe, Kaiserallee 8। भिसा सकिनुअघि अनलाइन वा हस्ताक्षर गरिएको कागजी फारम हुलाकबाट (दुवै होइन) अध्ययन अनुमति माग्नुहोस्। निर्णयपछि औंठाछाप र फोटोका लागि समय लिनुहोस्। भर्ना पत्र, पैसाको प्रमाण (blocked account वा छात्रवृत्ति), स्वास्थ्य बीमा, राहदानी र बायोमेट्रिक फोटो ल्याउनुहोस्। शुल्क: पहिलो अनुमति €१००, नवीकरण €९३। प्रक्रियामा करिब ४–६ हप्ता लाग्छ। फोन ११५ वा सम्पर्क फारमबाट सम्पर्क गर्नुहोस्; पर्खँदा यात्रा गर्नुपर्छ भने त्यहीँ Fiktionsbescheinigung माग्नुहोस्।',
        'Ausländerbehörde Karlsruhe, Kaiserallee 8। वीज़ा ख़त्म होने से पहले ऑनलाइन या हस्ताक्षरित काग़ज़ी फ़ॉर्म डाक से (दोनों नहीं) स्टडी परमिट के लिए आवेदन करें। फ़ैसले के बाद उंगलियों के निशान और फ़ोटो के लिए अपॉइंटमेंट लें। दाख़िला पत्र, पैसे का सबूत (blocked account या स्कॉलरशिप), स्वास्थ्य बीमा, पासपोर्ट और बायोमेट्रिक फ़ोटो लाएं। फ़ीस: पहला परमिट €100, नवीनीकरण €93। प्रक्रिया में लगभग 4–6 हफ़्ते लगते हैं। फ़ोन 115 या संपर्क फ़ॉर्म से संपर्क करें; इंतज़ार के दौरान यात्रा करनी हो तो वहीं Fiktionsbescheinigung मांगें।',
      ),
      url: SKA.studyPermit.url,
    },
  ],
  community: [
    {
      name: 'Stadt Karlsruhe — Büro für Integration',
      kind: L('Advice', 'सल्लाह', 'सलाह'),
      description: L('Karlsruhe has no welcome centre; the city’s integration office runs “AniKA – Ankommen in Karlsruhe” and first advice for newcomers. Mon–Thu 9–15:30, Fri 9–14.', 'Karlsruhe मा स्वागत केन्द्र छैन; सहरको एकीकरण कार्यालयले “AniKA – Ankommen in Karlsruhe” र नयाँ आउनेलाई सुरुको सल्लाह दिन्छ। सोम–बिहि ९–१५:३०, शुक्र ९–१४।', 'Karlsruhe में स्वागत केंद्र नहीं है; शहर का एकीकरण कार्यालय “AniKA – Ankommen in Karlsruhe” और नए आने वालों को शुरुआती सलाह देता है। सोम–गुरु 9–15:30, शुक्र 9–14।'),
      phone: '+49 721 133 5761',
      url: SKA.integration.url,
    },
    {
      name: 'Ökumenischer Migrationsdienst (Caritas and Diakonie) — MBE',
      kind: L('Migration advice', 'आप्रवासन सल्लाह', 'प्रवासन सलाह'),
      description: L('Free migration counselling for adults. Mon–Fri 9–12, Mon–Thu 14–16.', 'वयस्कका लागि निःशुल्क आप्रवासन परामर्श। सोम–शुक्र ९–१२, सोम–बिहि १४–१६।', 'वयस्कों के लिए मुफ़्त प्रवासन परामर्श। सोम–शुक्र 9–12, सोम–गुरु 14–16।'),
      address: 'Sophienstraße 33, 76133 Karlsruhe',
      phone: '+49 721 9124319',
      url: SKA.oemd.url,
    },
    {
      name: 'Jugendmigrationsdienst Karlsruhe (IB)',
      kind: L('Migration advice', 'आप्रवासन सल्लाह', 'प्रवासन सलाह'),
      description: L('Free counselling for young migrants aged 12–27.', '१२–२७ वर्षका युवा आप्रवासीका लागि निःशुल्क परामर्श।', '12–27 साल के युवा प्रवासियों के लिए मुफ़्त परामर्श।'),
      address: 'Scheffelstraße 11–17, 76135 Karlsruhe',
      phone: '+49 721 85019816',
      url: SKA.jmd.url,
    },
  ],
  places: placesKarlsruhe,
  budget: [
    { label: L('Rent (room in a shared flat, estimate from August 2025)', 'भाडा (साझा फ्ल्याटमा कोठा, अगस्ट २०२५ को अनुमान)', 'किराया (साझा फ़्लैट में कमरा, अगस्त 2025 का अनुमान)'), value: 500 },
    bwTuitionBudget,
    { label: L('Health insurance (student rate, example TK)', 'स्वास्थ्य बीमा (विद्यार्थी दर, उदाहरण TK)', 'स्वास्थ्य बीमा (छात्र दर, उदाहरण TK)'), value: 141 },
    { label: L('Food, transport, study materials and everyday costs (BAföG basic need)', 'खाना, यातायात, पढाइ सामग्री र दैनिक खर्च (BAföG आधारभूत आवश्यकता)', 'खाना, परिवहन, पढ़ाई का सामान और रोज़मर्रा का ख़र्च (BAföG मूल ज़रूरत)'), value: 475 },
    { label: L('Broadcasting fee (per flat)', 'प्रसारण शुल्क (प्रति फ्ल्याट)', 'प्रसारण शुल्क (प्रति फ़्लैट)'), value: 18 },
  ],
  sources: [SKA.anmeldung, SKA.buergerbueroK8, SKA.foreigners, SKA.studyPermit, SKA.studyExtend, SKA.integration, SKA.kitFees, SKA.kitTodo, SBW.tuitionLaw, SKA.dormZaehringer, SKA.dormTennessee, SBW.mmiRents, SKA.oemd, SKA.jmd, SKA.kvv, SKA.kitTransport, SKA.waste, S.tkStudents, S.bafoegNeeds, S.rundfunkPayment],
};
