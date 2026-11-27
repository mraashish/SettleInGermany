/**
 * Mannheim: hand-written city page, researched with the City Research Playbook on 27 Nov 2026.
 *
 * Central addresses use Mannheim's grid squares (K 7, L 1 …), so map searches add the city name.
 * The city's own pages were not read this run; registration and permit steps come from the
 * University of Mannheim. The foreigners' office phone number conflicted between sources, so
 * only the email is shown. Research notes and open items: mannheim-research.md in the project files.
 */
import type { City, Source } from '../types';
import { mapSearch } from './cities';
import { BW_CHECKED, bwTuitionBudget, bwTuitionFact, SBW } from './cityStuttgart';
import { L, S } from './util';

export const SMA = {
  visa: { title: 'University of Mannheim — Visa and residence permit', url: 'https://www.uni-mannheim.de/studium/vom-ausland-nach-mannheim/internationale-vollzeitstudierende/visum-und-aufenthaltstitel/' },
  register: { title: 'University of Mannheim — How do I register my residence (PDF)', url: 'https://www.uni-mannheim.de/media/Einrichtungen/AAA/Dokumente/IN-AT/Instructions_How_Do_I_Register_my_Residence.pdf' },
  foreignersList: { title: 'Heidelberg University — Foreigners’ offices in the Rhein-Neckar region', url: 'https://www.uni-heidelberg.de/de/auslaenderbehoerden-in-der-rhein-neckar-region' },
  fees: { title: 'University of Mannheim — Semester and tuition fees', url: 'https://www.uni-mannheim.de/en/academics/during-your-studies/organizing-your-studies/fees/' },
  thmCosts: { title: 'Technische Hochschule Mannheim — How much does it cost to study in Mannheim', url: 'https://www.english.hs-mannheim.de/studying-with-us/helping-you/living-and-studying-in-mannheim/how-much-does-it-cost-to-study-in-mannheim.html' },
  housing: { title: 'University of Mannheim — Housing in Mannheim', url: 'https://www.uni-mannheim.de/studium/vom-ausland-nach-mannheim/internationale-vollzeitstudierende/vor-der-anreise/wohnen-in-mannheim' },
  dormAugarten: { title: 'DAAD — Studierendenwerk Mannheim, Wohnheim Augartenstraße', url: 'https://www.daad.de/en/studying-in-germany/living-in-germany/accommodation-finder/detail/wohnheim-augartenstrasse-mannheim/?df-id=834' },
  dormB7: { title: 'DAAD — Studierendenwerk Mannheim, Wohnheim B 7', url: 'https://www.daad.de/en/studying-in-germany/living-in-germany/accommodation-finder/detail/wohnheim-b-7-mannheim/?df-id=835' },
  counselling: { title: 'Stadt Mannheim — Migration counselling MBE and JMD (flyer, July 2025, PDF)', url: 'https://www.mannheim.de/sites/default/files/2025-09/07.25_Flyer_MBE%20JMD_fin.pdf' },
  rnv: { title: 'rnv — Deutschlandticket', url: 'https://www.rnv-online.de/en/tickets/subscriptions/deutschlandticket' },
  waste: { title: 'Stadt Mannheim — Waste calendar information (PDF, Nov 2025)', url: 'https://www.mannheim.de/sites/default/files/2026-01/MH_flyerA5_abfallkalender_6.pdf' },
} satisfies Record<string, Source>;

const placesMannheim: NonNullable<City['places']> = [
  { kind: 'cityHall', name: 'Rathaus Mannheim (E 5)', mapUrl: mapSearch('Rathaus E 5 Mannheim') },
  { kind: 'immigration', name: 'Bürgerdienste Zuwanderung & Einbürgerung, K 7, 68159 Mannheim', url: SMA.visa.url, mapUrl: mapSearch('K 7, 68159 Mannheim') },
  { kind: 'church', name: 'Jesuitenkirche Mannheim', mapUrl: mapSearch('Jesuitenkirche Mannheim') },
  { kind: 'tourist', name: 'Tourist-Information Mannheim', mapUrl: mapSearch('Tourist-Information Mannheim') },
  { kind: 'station', name: 'Mannheim Hauptbahnhof', url: 'https://www.bahn.de/', mapUrl: mapSearch('Mannheim Hauptbahnhof') },
  { kind: 'airport', name: 'Frankfurt Airport (FRA)', mapUrl: mapSearch('Frankfurt Airport') },
  { kind: 'bank', name: 'Sparkasse Rhein Neckar Nord', mapUrl: mapSearch('Sparkasse Rhein Neckar Nord Mannheim') },
  { kind: 'bank', name: 'VR Bank Rhein-Neckar', mapUrl: mapSearch('VR Bank Rhein-Neckar Mannheim') },
];

export const mannheimCity: City = {
  slug: 'mannheim',
  name: 'Mannheim',
  lastVerified: BW_CHECKED,
  facts: [
    { label: L('Room in a shared flat (WG), warm rent', 'साझा फ्ल्याट (WG) मा कोठा, वार्म भाडा', 'साझा फ़्लैट (WG) में कमरा, वार्म किराया'), value: L('about €520 a month (Moses Mendelssohn Institut, August 2025 — estimate, newer figure not published for Mannheim)', 'महिनामा करिब €५२० (Moses Mendelssohn Institut, अगस्ट २०२५ — अनुमान, Mannheim को नयाँ तथ्यांक प्रकाशित छैन)', 'हर महीने लगभग €520 (Moses Mendelssohn Institut, अगस्त 2025 — अनुमान, Mannheim का नया आंकड़ा प्रकाशित नहीं)') },
    { label: L('Semester fee, University of Mannheim', 'सेमेस्टर शुल्क, Universität Mannheim', 'सेमेस्टर फ़ीस, Universität Mannheim'), value: L('€194 (spring 2027); no transport ticket included', '€१९४ (वसन्त २०२७); यातायात टिकट समावेश छैन', '€194 (वसंत 2027); परिवहन टिकट शामिल नहीं') },
    bwTuitionFact,
    { label: L('Studierendenwerk dorms', 'Studierendenwerk छात्रावास', 'Studierendenwerk हॉस्टल'), value: L('room in a shared flat €360–470, single apartment €420–560, utilities included; deposit €700–1,000', 'साझा फ्ल्याटमा कोठा €३६०–४७०, एकल अपार्टमेन्ट €४२०–५६०, बिजुली-पानी सहित; धरौटी €७००–१,०००', 'साझा फ़्लैट में कमरा €360–470, सिंगल अपार्टमेंट €420–560, बिजली-पानी सहित; जमानत €700–1,000') },
    { label: L('Deutschlandticket', 'Deutschlandticket', 'Deutschlandticket'), value: L('€63 a month · €66.80 from 2027; D-Ticket JugendBW €45 a month for students up to 27', 'महिनाको €६३ · २०२७ देखि €६६.८०; २७ वर्षसम्मका विद्यार्थीलाई D-Ticket JugendBW महिनाको €४५', 'हर महीने €63 · 2027 से €66.80; 27 साल तक के छात्रों के लिए D-Ticket JugendBW हर महीने €45') },
  ],
  appointments: [
    {
      title: L('Citizens’ office · Bürgerdienste', 'नागरिक कार्यालय · Bürgerdienste', 'नागरिक कार्यालय · Bürgerdienste'),
      body: L(
        'Register within 2 weeks of arriving at the Bürgerdienste, central office K 7 (Mannheim’s city centre uses grid squares instead of street names). Book online: “Meldeangelegenheiten”, then “1 Person”. Bring your passport, the registration form and your landlord’s signed confirmation; in a Studierendenwerk dorm the hall manager gives it to you at move-in.',
        'आइपुगेको २ हप्ताभित्र Bürgerdienste, केन्द्रीय कार्यालय K 7 मा दर्ता गर्नुहोस् (Mannheim को केन्द्रमा सडकको नामको सट्टा ग्रिड वर्ग प्रयोग हुन्छ)। अनलाइन समय लिनुहोस्: “Meldeangelegenheiten”, त्यसपछि “1 Person”। राहदानी, दर्ता फारम र घरधनीको हस्ताक्षरित पुष्टि ल्याउनुहोस्; Studierendenwerk छात्रावासमा सर्दा व्यवस्थापकले दिन्छ।',
        'पहुंचने के 2 हफ़्ते के भीतर Bürgerdienste, केंद्रीय कार्यालय K 7 में पंजीकरण करें (Mannheim के केंद्र में सड़क के नाम की जगह ग्रिड वर्ग होते हैं)। ऑनलाइन समय लें: “Meldeangelegenheiten”, फिर “1 Person”। पासपोर्ट, पंजीकरण फ़ॉर्म और मकान मालिक की हस्ताक्षरित पुष्टि लाएं; Studierendenwerk हॉस्टल में शिफ़्ट होते समय प्रबंधक इसे देता है।',
      ),
      url: SMA.register.url,
    },
    {
      title: L('Foreigners’ office · Ausländerbehörde', 'विदेशी कार्यालय · Ausländerbehörde', 'विदेशी कार्यालय · Ausländerbehörde'),
      body: L(
        'Stadt Mannheim, Bürgerdienste Zuwanderung & Einbürgerung, K 7 (2nd floor), email auslaenderbehoerde@mannheim.de. Apply online through the city’s digital applications; you only get an appointment after applying. If you came on a visa, apply 4–6 weeks before it expires. Bring passport, visa, enrolment certificate, proof of money, health insurance and rental contract. Processing can take a few weeks. Federal fees: €100 first permit, €93 extension.',
        'Stadt Mannheim, Bürgerdienste Zuwanderung & Einbürgerung, K 7 (दोस्रो तल्ला), इमेल auslaenderbehoerde@mannheim.de। सहरको डिजिटल आवेदनबाट अनलाइन आवेदन दिनुहोस्; आवेदनपछि मात्र भेटको समय पाइन्छ। भिसामा आउनुभएको हो भने त्यो सकिनुभन्दा ४–६ हप्ता अघि आवेदन दिनुहोस्। राहदानी, भिसा, भर्ना प्रमाणपत्र, पैसाको प्रमाण, स्वास्थ्य बीमा र भाडा सम्झौता ल्याउनुहोस्। प्रक्रियामा केही हप्ता लाग्न सक्छ। संघीय शुल्क: पहिलो अनुमति €१००, नवीकरण €९३।',
        'Stadt Mannheim, Bürgerdienste Zuwanderung & Einbürgerung, K 7 (दूसरी मंज़िल), ईमेल auslaenderbehoerde@mannheim.de। शहर के डिजिटल आवेदन से ऑनलाइन आवेदन करें; आवेदन के बाद ही अपॉइंटमेंट मिलता है। अगर आप वीज़ा पर आए हैं, तो उसके ख़त्म होने से 4–6 हफ़्ते पहले आवेदन करें। पासपोर्ट, वीज़ा, दाख़िला प्रमाणपत्र, पैसे का सबूत, स्वास्थ्य बीमा और किराया अनुबंध लाएं। प्रक्रिया में कुछ हफ़्ते लग सकते हैं। संघीय फ़ीस: पहला परमिट €100, नवीनीकरण €93।',
      ),
      url: SMA.visa.url,
    },
  ],
  community: [
    {
      name: 'University of Mannheim — Akademisches Auslandsamt',
      kind: L('Advice', 'सल्लाह', 'सलाह'),
      description: L('Mannheim has no city welcome centre; the international office helps full-time students with visa, registration and first steps. Walk-in Tuesdays 9–11, hotline Mon–Fri 9–16.', 'Mannheim मा सहरको स्वागत केन्द्र छैन; अन्तर्राष्ट्रिय कार्यालयले पूर्णकालीन विद्यार्थीलाई भिसा, दर्ता र सुरुका काममा मद्दत गर्छ। मंगलबार ९–११ बिना समय, हटलाइन सोम–शुक्र ९–१६।', 'Mannheim में शहर का स्वागत केंद्र नहीं है; अंतरराष्ट्रीय कार्यालय पूर्णकालिक छात्रों को वीज़ा, पंजीकरण और शुरुआती कामों में मदद करता है। मंगलवार 9–11 बिना अपॉइंटमेंट, हॉटलाइन सोम–शुक्र 9–16।'),
      address: 'L 1, 1, 68161 Mannheim',
      phone: '+49 621 181 2222',
      url: SMA.visa.url,
    },
    {
      name: 'Caritas Mannheim — Migrationsberatung (MBE)',
      kind: L('Migration advice', 'आप्रवासन सल्लाह', 'प्रवासन सलाह'),
      description: L('Free migration counselling for adults. Phone hour Tuesday 10–11. Diakonie, AWO and DRK offer the same in other parts of the city.', 'वयस्कका लागि निःशुल्क आप्रवासन परामर्श। फोन समय मंगलबार १०–११। Diakonie, AWO र DRK ले सहरका अरू भागमा पनि यही सेवा दिन्छन्।', 'वयस्कों के लिए मुफ़्त प्रवासन परामर्श। फ़ोन समय मंगलवार 10–11। Diakonie, AWO और DRK शहर के दूसरे हिस्सों में यही सेवा देते हैं।'),
      address: 'F 1, 7, 68161 Mannheim',
      phone: '+49 621 82037555',
      url: SMA.counselling.url,
    },
    {
      name: 'Internationaler Bund — Jugendmigrationsdienst (JMD)',
      kind: L('Migration advice', 'आप्रवासन सल्लाह', 'प्रवासन सलाह'),
      description: L('Free counselling for young migrants aged 12–26, by appointment.', '१२–२६ वर्षका युवा आप्रवासीका लागि निःशुल्क परामर्श, समय लिएर।', '12–26 साल के युवा प्रवासियों के लिए मुफ़्त परामर्श, अपॉइंटमेंट से।'),
      address: 'Janderstraße 6, 68199 Mannheim',
      phone: '+49 621 8198310',
      url: SMA.counselling.url,
    },
  ],
  places: placesMannheim,
  budget: [
    { label: L('Rent (room in a shared flat, estimate from August 2025)', 'भाडा (साझा फ्ल्याटमा कोठा, अगस्ट २०२५ को अनुमान)', 'किराया (साझा फ़्लैट में कमरा, अगस्त 2025 का अनुमान)'), value: 520 },
    bwTuitionBudget,
    { label: L('Health insurance (student rate, example TK)', 'स्वास्थ्य बीमा (विद्यार्थी दर, उदाहरण TK)', 'स्वास्थ्य बीमा (छात्र दर, उदाहरण TK)'), value: 141 },
    { label: L('Food, transport, study materials and everyday costs (BAföG basic need)', 'खाना, यातायात, पढाइ सामग्री र दैनिक खर्च (BAföG आधारभूत आवश्यकता)', 'खाना, परिवहन, पढ़ाई का सामान और रोज़मर्रा का ख़र्च (BAföG मूल ज़रूरत)'), value: 475 },
    { label: L('Broadcasting fee (per flat)', 'प्रसारण शुल्क (प्रति फ्ल्याट)', 'प्रसारण शुल्क (प्रति फ़्लैट)'), value: 18 },
  ],
  sources: [SMA.visa, SMA.register, SMA.foreignersList, SMA.fees, SMA.thmCosts, SBW.tuitionLaw, SMA.housing, SMA.dormAugarten, SMA.dormB7, SBW.mmiRents, SMA.counselling, SMA.rnv, SMA.waste, S.tkStudents, S.bafoegNeeds, S.rundfunkPayment],
};
