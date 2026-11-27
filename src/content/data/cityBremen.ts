/**
 * Bremen: hand-written city page, researched with the City Research Playbook on 27 Nov 2026.
 *
 * Bremen is a city-state made of two cities (Bremen and Bremerhaven) with separate offices;
 * this page covers the city of Bremen. The Migrationsamt takes residence-permit applications
 * in writing only (one PDF by email). No published WG-room figure for Bremen was found, so
 * the budget uses the Germany average. Addresses only where an official page confirmed them.
 * Research notes and open items: docs in the project (bremen-research.md).
 */
import type { City, Source } from '../types';
import { mapSearch } from './cities';
import { SB } from './cityBerlin';
import { L, S } from './util';

export const BREMEN_CHECKED = '2026-11-27';

export const SR = {
  anmeldung: { title: 'service.bremen.de — Wohnsitz anmelden, Zuzug aus dem Ausland', url: 'https://www.service.bremen.de/dienstleistungen/wohnsitz-anmelden-zuzug-aus-dem-ausland-123039' },
  migrationsamtStudents: { title: 'Migrationsamt Bremen — Service for students (bsu)', url: 'https://www.uni-bremen.de/bsu/auslaenderangelegenheiten/' },
  uniFees: { title: 'Universität Bremen — Re-registration and semester fee', url: 'https://www.uni-bremen.de/en/studies/starting-your-studies/formalitaeten/re-registration-and-semester-fee' },
  feeCut: { title: 'Senate of Bremen — Lower Studierendenwerk contribution, 30 June 2026 (PDF)', url: 'https://www.rathaus.bremen.de/sixcms/media.php/13/20260630_top_10_Senkung_Studierendenwerksbeitrag.pdf' },
  dormCampus: { title: 'DAAD — Studierendenwerk Bremen, Wohnanlage Campus', url: 'https://www.daad.de/de/in-deutschland-studieren/leben-in-deutschland/wohnheimfinder/detail/wohnanlage-campus-bremen/?df-id=232' },
  caritasMbe: { title: 'welcometobremen.de — Caritas Bremen migration advice', url: 'https://welcometobremen.de/en/angebot/caritas-bremen-migration-advice' },
  waste: { title: 'Die Bremer Stadtreinigung — Waste separation flyer, multilingual (PDF)', url: 'https://www.die-bremer-stadtreinigung.de/Datei-Uploads/Flyer-Leistungen/DBS-Flyer-Muelltrennung-mehrsprachig-web.pdf' },
} satisfies Record<string, Source>;

const placesBremen: NonNullable<City['places']> = [
  { kind: 'cityHall', name: 'Bremer Rathaus', mapUrl: mapSearch('Bremer Rathaus') },
  { kind: 'immigration', name: 'Migrationsamt Bremen, Stresemannstraße', url: SR.migrationsamtStudents.url, mapUrl: mapSearch('Migrationsamt Bremen Stresemannstraße') },
  { kind: 'church', name: 'St. Petri Dom Bremen', mapUrl: mapSearch('St. Petri Dom Bremen') },
  { kind: 'tourist', name: 'Tourist-Information Bremen', mapUrl: mapSearch('Tourist-Information Bremen') },
  { kind: 'station', name: 'Bremen Hauptbahnhof', url: 'https://www.bahn.de/', mapUrl: mapSearch('Bremen Hauptbahnhof') },
  { kind: 'airport', name: 'Bremen Airport (BRE)', mapUrl: mapSearch('Bremen Airport') },
  { kind: 'bank', name: 'Die Sparkasse Bremen', mapUrl: mapSearch('Sparkasse Bremen') },
  { kind: 'bank', name: 'Bremische Volksbank', mapUrl: mapSearch('Volksbank Bremen') },
];

export const bremenCity: City = {
  slug: 'bremen',
  name: 'Bremen',
  lastVerified: BREMEN_CHECKED,
  facts: [
    { label: L('Room in a shared flat (WG), warm rent', 'साझा फ्ल्याट (WG) मा कोठा, वार्म भाडा', 'साझा फ़्लैट (WG) में कमरा, वार्म किराया'), value: L('no local survey figure — Germany average about €516 a month (empirica, winter semester 2026/27)', 'स्थानीय सर्वेक्षण तथ्यांक छैन — जर्मनीको औसत महिनामा करिब €५१६ (empirica, जाडो सेमेस्टर २०२६/२७)', 'कोई स्थानीय सर्वे आंकड़ा नहीं — जर्मनी का औसत हर महीने लगभग €516 (empirica, शीतकालीन सेमेस्टर 2026/27)') },
    { label: L('Semester fee, Universität Bremen', 'सेमेस्टर शुल्क, Universität Bremen', 'सेमेस्टर फ़ीस, Universität Bremen'), value: L('€443.40 (winter 2026/27), incl. Deutschland-Semesterticket €226.80', '€४४३.४० (जाडो २०२६/२७), Deutschland-Semesterticket €२२६.८० सहित', '€443.40 (शीतकालीन 2026/27), Deutschland-Semesterticket €226.80 सहित') },
    { label: L('Studierendenwerk dorms', 'Studierendenwerk छात्रावास', 'Studierendenwerk हॉस्टल'), value: L('furnished room €376–414 a month, deposit €350 (Wohnanlage Campus)', 'फर्निचरसहितको कोठा महिनाको €३७६–४१४, धरौटी €३५० (Wohnanlage Campus)', 'फ़र्निश्ड कमरा हर महीने €376–414, जमा राशि €350 (Wohnanlage Campus)') },
    { label: L('Deutschlandticket', 'Deutschlandticket', 'Deutschlandticket'), value: L('€63 a month · €66.80 from 2027', 'महिनाको €६३ · २०२७ देखि €६६.८०', 'हर महीने €63 · 2027 से €66.80') },
    { label: L('Registration phone (Bürgeramt)', 'दर्ता फोन (Bürgeramt)', 'पंजीकरण फ़ोन (Bürgeramt)'), value: L('0421 361-88662', '०४२१ ३६१-८८६६२', '0421 361-88662') },
  ],
  appointments: [
    {
      title: L('Citizens’ office · BürgerServiceCenter', 'नागरिक कार्यालय · BürgerServiceCenter', 'नागरिक कार्यालय · BürgerServiceCenter'),
      body: L(
        'Register within 2 weeks of moving in, at any BürgerServiceCenter of the Bürgeramt Bremen. Booking an appointment in time is enough to meet the deadline; slots go fast, so check early in the morning (online: “Wohnungsmeldungen” → “Wohnsitz anmelden, Zuzug aus dem Ausland”, or call 0421 361-88662). Bring your passport, the registration form and the Wohnungsgeberbestätigung. Bring an interpreter if your German is not enough. Free; not possible online.',
        'सरेको २ हप्ताभित्र Bürgeramt Bremen को जुनसुकै BürgerServiceCenter मा दर्ता गर्नुहोस्। समयमै अपोइन्टमेन्ट बुक गरे म्याद पुग्छ; समय छिट्टै सकिन्छ, त्यसैले बिहान सबेरै हेर्नुहोस् (अनलाइन: “Wohnungsmeldungen” → “Wohnsitz anmelden, Zuzug aus dem Ausland”, वा ०४२१ ३६१-८८६६२ मा फोन)। राहदानी, दर्ता फारम र Wohnungsgeberbestätigung ल्याउनुहोस्। जर्मन पर्याप्त नभए दोभाषे ल्याउनुहोस्। निःशुल्क; अनलाइन हुँदैन।',
        'घर बदलने के 2 हफ़्ते के भीतर Bürgeramt Bremen के किसी भी BürgerServiceCenter में पंजीकरण करें। समय पर अपॉइंटमेंट बुक करना समय-सीमा के लिए काफ़ी है; स्लॉट जल्दी भरते हैं, इसलिए सुबह जल्दी देखें (ऑनलाइन: “Wohnungsmeldungen” → “Wohnsitz anmelden, Zuzug aus dem Ausland”, या 0421 361-88662 पर कॉल)। पासपोर्ट, पंजीकरण फ़ॉर्म और Wohnungsgeberbestätigung लाएं। जर्मन काफ़ी न हो तो दुभाषिया लाएं। मुफ़्त; ऑनलाइन नहीं होता।',
      ),
      url: SR.anmeldung.url,
    },
    {
      title: L('Immigration office · Migrationsamt Bremen', 'आप्रवासन कार्यालय · Migrationsamt Bremen', 'आप्रवासन कार्यालय · Migrationsamt Bremen'),
      body: L(
        'If your main residence is the city of Bremen, the Migrationsamt’s student service handles your permit. Applications are in writing only: send all documents as one PDF by email. You need proof of €992 a month. Fees: €100 first permit, €93 extension, €13 for a Fiktionsbescheinigung; pay in cash or by EC card (no credit card). If you live outside the city (for example in Lower Saxony), your own district office is responsible.',
        'तपाईंको मुख्य बसोबास Bremen सहर हो भने Migrationsamt को विद्यार्थी सेवाले अनुमति हेर्छ। आवेदन लिखित रूपमा मात्र: सबै कागजात एउटै PDF बनाएर इमेलबाट पठाउनुहोस्। महिनाको €९९२ को प्रमाण चाहिन्छ। शुल्क: पहिलो अनुमति €१००, नवीकरण €९३, Fiktionsbescheinigung €१३; नगद वा EC कार्डबाट तिर्नुहोस् (क्रेडिट कार्ड होइन)। सहरबाहिर (जस्तै Niedersachsen) बस्नुहुन्छ भने आफ्नै जिल्लाको कार्यालय जिम्मेवार हुन्छ।',
        'अगर आपका मुख्य निवास Bremen शहर है, तो Migrationsamt की छात्र सेवा आपका परमिट देखती है। आवेदन केवल लिखित: सभी दस्तावेज़ एक PDF में ईमेल से भेजें। हर महीने €992 का सबूत चाहिए। फ़ीस: पहला परमिट €100, नवीनीकरण €93, Fiktionsbescheinigung €13; नकद या EC कार्ड से भरें (क्रेडिट कार्ड नहीं)। अगर आप शहर से बाहर (जैसे Niedersachsen में) रहते हैं, तो आपके अपने ज़िले का कार्यालय ज़िम्मेदार है।',
      ),
      url: SR.migrationsamtStudents.url,
    },
  ],
  community: [
    {
      name: 'Caritas Bremen — Migrationsberatung (MBE), Schwachhausen',
      kind: L('Migration advice', 'आप्रवासन सल्लाह', 'प्रवासन सलाह'),
      description: L('Free migration counselling for adults (27+). Call for an appointment.', 'वयस्क (२७+) का लागि निःशुल्क आप्रवासन परामर्श। समय लिन फोन गर्नुहोस्।', 'वयस्कों (27+) के लिए मुफ़्त प्रवासन परामर्श। अपॉइंटमेंट के लिए कॉल करें।'),
      address: 'Kolpingstraße 7, 28195 Bremen',
      phone: '+49 421 200743716',
      url: SR.caritasMbe.url,
    },
    {
      name: 'Caritas Bremen — Migrationsberatung (MBE), Huchting',
      kind: L('Migration advice', 'आप्रवासन सल्लाह', 'प्रवासन सलाह'),
      description: L('Free migration counselling for adults (27+).', 'वयस्क (२७+) का लागि निःशुल्क आप्रवासन परामर्श।', 'वयस्कों (27+) के लिए मुफ़्त प्रवासन परामर्श।'),
      address: 'Georg-Gröning-Str. 55, 28209 Bremen',
      phone: '+49 421 335730',
      url: SR.caritasMbe.url,
    },
  ],
  places: placesBremen,
  budget: [
    { label: L('Rent (room in a shared flat, Germany average)', 'भाडा (साझा फ्ल्याटमा कोठा, जर्मनीको औसत)', 'किराया (साझा फ़्लैट में कमरा, जर्मनी का औसत)'), value: 516 },
    { label: L('Health insurance (student rate, example TK)', 'स्वास्थ्य बीमा (विद्यार्थी दर, उदाहरण TK)', 'स्वास्थ्य बीमा (छात्र दर, उदाहरण TK)'), value: 141 },
    { label: L('Food, transport, study materials and everyday costs (BAföG basic need)', 'खाना, यातायात, पढाइ सामग्री र दैनिक खर्च (BAföG आधारभूत आवश्यकता)', 'खाना, परिवहन, पढ़ाई का सामान और रोज़मर्रा का ख़र्च (BAföG मूल ज़रूरत)'), value: 475 },
    { label: L('Broadcasting fee (per flat)', 'प्रसारण शुल्क (प्रति फ्ल्याट)', 'प्रसारण शुल्क (प्रति फ़्लैट)'), value: 18 },
  ],
  sources: [SR.anmeldung, SR.migrationsamtStudents, SR.uniFees, SR.feeCut, SR.dormCampus, SR.caritasMbe, SR.waste, SB.empiricaWinter, S.tkStudents, S.bafoegNeeds, S.rundfunkPayment],
};
