/**
 * Berlin: hand-written city page, researched with the City Research Playbook on 27 Nov 2026.
 *
 * Berlin is a city-state: the foreigners' office is a state authority (Landesamt für
 * Einwanderung, LEA), and there is no single main university. Addresses are only given
 * where an official page confirmed them; everything else links to a live map search.
 * Research notes and open items: docs in the project (berlin-research.md).
 */
import type { City, Source } from '../types';
import { mapSearch } from './cities';
import { L, S } from './util';

export const BERLIN_CHECKED = '2026-11-27';

export const SB = {
  anmeldung: { title: 'service.berlin.de — Anmeldung einer Wohnung', url: 'https://service.berlin.de/dienstleistung/120686/' },
  leaStudy: { title: 'service.berlin.de — Aufenthaltserlaubnis zum Studium (LEA)', url: 'https://service.berlin.de/dienstleistung/305244/' },
  leaFaq: { title: 'Landesamt für Einwanderung — FAQ', url: 'https://www.berlin.de/einwanderung/service/faq/' },
  welcome: { title: 'service.berlin.de — Willkommenszentrum Berlin', url: 'https://service.berlin.de/dienstleistung/328520/standort/324104/' },
  welcomeCounselling: { title: 'Willkommenszentrum Berlin — Counselling centres', url: 'https://willkommenszentrum.berlin.de/en/counseling-centres?page=%2C6' },
  fuFees: { title: 'Freie Universität Berlin — Semester fees', url: 'https://www.fu-berlin.de/en/studium/studieren/studienorganisation/gebuehren' },
  htwFees: { title: 'HTW Berlin — Semester fee winter 2026/27', url: 'https://www.htw-berlin.de/en/studies/study-organisation/semester-fee' },
  fuTicket: { title: 'Freie Universität Berlin — Semester ticket', url: 'https://www.fu-berlin.de/en/studium/studieren/studienorganisation/semesterticket/index.html' },
  stwHousing: { title: 'Studierendenwerk Berlin — Housing', url: 'https://www.stw.berlin/en/housing/' },
  empiricaWinter: { title: 'empirica — WG rents in university cities, winter semester 2026/27 (PDF)', url: 'https://www.empirica-institut.de/assets/content/Downloads/News/preisspiegel-wg-mieten-winter-2026.pdf' },
  mieterverein: { title: 'Berliner Mieterverein — Fee schedule from 2025 (PDF)', url: 'https://berliner-mieterverein.de/downloads/beitrags-und-gebuehrenordnung-2024-9.pdf' },
  caritasMbe: { title: 'Caritas Berlin — Migration counselling for adults', url: 'https://www.caritas-berlin.de/beratungundhilfe/berlin/flucht-und-migration/beratung/fuer-erwachsene-migranten/fuer-neu-zugewanderte/fuer-neu-zugewanderte' },
  drkMbe: { title: 'DRK Berlin — Migrationsberatung für erwachsene Zuwanderer', url: 'https://www.drk-berlin.de/angebote/migration-und-integration/migrationsberatung-fuer-erwachsene-zuwanderer.html' },
  bvgTicket: { title: 'BVG — Deutschlandticket', url: 'https://www.bvg.de/de/deutschlandticket' },
} satisfies Record<string, Source>;

const placesBerlin: NonNullable<City['places']> = [
  { kind: 'cityHall', name: 'Rotes Rathaus', mapUrl: mapSearch('Rotes Rathaus Berlin') },
  { kind: 'immigration', name: 'Landesamt für Einwanderung (LEA), Keplerstraße', url: SB.leaStudy.url, mapUrl: mapSearch('Landesamt für Einwanderung Keplerstraße Berlin') },
  { kind: 'church', name: 'Berliner Dom', mapUrl: mapSearch('Berliner Dom') },
  { kind: 'tourist', name: 'Tourist-Information Berlin', mapUrl: mapSearch('Tourist-Information Berlin') },
  { kind: 'station', name: 'Berlin Hauptbahnhof', url: 'https://www.bahn.de/', mapUrl: mapSearch('Berlin Hauptbahnhof') },
  { kind: 'airport', name: 'Berlin Brandenburg Airport (BER)', mapUrl: mapSearch('Flughafen Berlin Brandenburg') },
  { kind: 'bank', name: 'Berliner Sparkasse', url: S.berlinerSparkasse.url, mapUrl: mapSearch('Berliner Sparkasse') },
  { kind: 'bank', name: 'Berliner Volksbank', mapUrl: mapSearch('Berliner Volksbank') },
];

export const berlinCity: City = {
  slug: 'berlin',
  name: 'Berlin',
  lastVerified: BERLIN_CHECKED,
  facts: [
    { label: L('Room in a shared flat (WG), warm rent', 'साझा फ्ल्याट (WG) मा कोठा, वार्म भाडा', 'साझा फ़्लैट (WG) में कमरा, वार्म किराया'), value: L('about €600 a month (empirica, winter semester 2026/27)', 'महिनामा करिब €६०० (empirica, जाडो सेमेस्टर २०२६/२७)', 'हर महीने लगभग €600 (empirica, शीतकालीन सेमेस्टर 2026/27)') },
    { label: L('Semester fee, Freie Universität Berlin', 'सेमेस्टर शुल्क, Freie Universität Berlin', 'सेमेस्टर फ़ीस, Freie Universität Berlin'), value: L('€376.80 (winter 2026/27), incl. Deutschland-Semesterticket — varies by university', '€३७६.८० (जाडो २०२६/२७), Deutschland-Semesterticket सहित — विश्वविद्यालय अनुसार फरक', '€376.80 (शीतकालीन 2026/27), Deutschland-Semesterticket सहित — विश्वविद्यालय के अनुसार अलग') },
    { label: L('Studierendenwerk dorms', 'Studierendenwerk छात्रावास', 'Studierendenwerk हॉस्टल'), value: L('over 30 halls; waiting times from 6 to over 24 months', '३० भन्दा बढी छात्रावास; प्रतीक्षा ६ देखि २४ महिनाभन्दा बढी', '30 से ज़्यादा हॉस्टल; इंतज़ार 6 से 24 महीने से ज़्यादा') },
    { label: L('Deutschlandticket', 'Deutschlandticket', 'Deutschlandticket'), value: L('€63 a month · €66.80 from 2027', 'महिनाको €६३ · २०२७ देखि €६६.८०', 'हर महीने €63 · 2027 से €66.80') },
    { label: L('City service hotline', 'सहर सेवा हटलाइन', 'शहर सेवा हॉटलाइन'), value: L('115', '११५', '115') },
  ],
  appointments: [
    {
      title: L('Citizens’ office · Bürgeramt', 'नागरिक कार्यालय · Bürgeramt', 'नागरिक कार्यालय · Bürgeramt'),
      body: L(
        'Register within 14 days of moving in, at any Bürgeramt in Berlin. Book on service.berlin.de or call 115. Bring your passport, the signed Wohnungsgeberbestätigung (a rental contract does not replace it) and the registration form. Free; you get the certificate on the spot. Online registration is only for German and EU ID cards.',
        'सरेको १४ दिनभित्र बर्लिनको जुनसुकै Bürgeramt मा दर्ता गर्नुहोस्। service.berlin.de मा बुक गर्नुहोस् वा ११५ मा फोन गर्नुहोस्। राहदानी, हस्ताक्षर भएको Wohnungsgeberbestätigung (भाडा सम्झौताले यसको ठाउँ लिँदैन) र दर्ता फारम ल्याउनुहोस्। निःशुल्क; प्रमाणपत्र तुरुन्तै पाइन्छ। अनलाइन दर्ता जर्मन र EU परिचयपत्रका लागि मात्र हो।',
        'घर बदलने के 14 दिनों के भीतर बर्लिन के किसी भी Bürgeramt में पंजीकरण करें। service.berlin.de पर बुक करें या 115 पर कॉल करें। पासपोर्ट, हस्ताक्षरित Wohnungsgeberbestätigung (किराया अनुबंध इसकी जगह नहीं लेता) और पंजीकरण फ़ॉर्म लाएं। मुफ़्त; प्रमाणपत्र तुरंत मिलता है। ऑनलाइन पंजीकरण केवल जर्मन और EU पहचान पत्र के लिए है।',
      ),
      url: SB.anmeldung.url,
    },
    {
      title: L('Immigration office · Landesamt für Einwanderung (LEA)', 'आप्रवासन कार्यालय · Landesamt für Einwanderung (LEA)', 'आप्रवासन कार्यालय · Landesamt für Einwanderung (LEA)'),
      body: L(
        'In Berlin the foreigners’ office is a state office. Study permits are applied for online only, at the earliest 4 months before your current permit ends; pay the fee online first. You need enrolment, proof of €992 a month, German health insurance, your Meldebestätigung and passport copies. Fees: €100 first permit, €93 extension. The card is ready 4–6 weeks after approval.',
        'बर्लिनमा विदेशी कार्यालय राज्यको कार्यालय हो। पढाइको अनुमतिपत्र अनलाइन मात्र माग्न सकिन्छ, हालको अनुमतिपत्र सकिनुभन्दा बढीमा ४ महिनाअघि; पहिले शुल्क अनलाइन तिर्नुहोस्। भर्ना, महिनाको €९९२ को प्रमाण, जर्मन स्वास्थ्य बीमा, Meldebestätigung र राहदानीको प्रतिलिपि चाहिन्छ। शुल्क: पहिलो अनुमति €१००, नवीकरण €९३। स्वीकृतिपछि ४–६ हप्तामा कार्ड तयार हुन्छ।',
        'बर्लिन में विदेशी कार्यालय राज्य का कार्यालय है। पढ़ाई का परमिट केवल ऑनलाइन मांगा जाता है, मौजूदा परमिट ख़त्म होने से अधिकतम 4 महीने पहले; पहले फ़ीस ऑनलाइन भरें। दाख़िला, हर महीने €992 का सबूत, जर्मन स्वास्थ्य बीमा, Meldebestätigung और पासपोर्ट की कॉपी चाहिए। फ़ीस: पहला परमिट €100, नवीनीकरण €93। मंज़ूरी के 4–6 हफ़्ते बाद कार्ड तैयार होता है।',
      ),
      url: SB.leaStudy.url,
    },
    {
      title: L('Welcome Centre · Willkommenszentrum', 'स्वागत केन्द्र · Willkommenszentrum', 'स्वागत केंद्र · Willkommenszentrum'),
      body: L(
        'Free advice on residence, work, study, recognition and social benefits; all advisers speak English. Potsdamer Str. 61, 10785 Berlin · 030 901723-172. Walk-in Mon, Wed, Thu 9–13 (limited numbers); study and recognition advice Tue 9–13 and 14–17; phone Mon and Fri 11–13.',
        'बसाइ, काम, पढाइ, मान्यता र सामाजिक सुविधाबारे निःशुल्क सल्लाह; सबै सल्लाहकार अंग्रेजी बोल्छन्। Potsdamer Str. 61, 10785 Berlin · ०३० ९०१७२३-१७२। बिना समय: सोम, बुध, बिहि ९–१३ (सीमित नम्बर); पढाइ र मान्यता सल्लाह मंगल ९–१३ र १४–१७; फोन सोम र शुक्र ११–१३।',
        'निवास, काम, पढ़ाई, मान्यता और सामाजिक लाभ पर मुफ़्त सलाह; सभी सलाहकार अंग्रेज़ी बोलते हैं। Potsdamer Str. 61, 10785 Berlin · 030 901723-172। बिना अपॉइंटमेंट: सोम, बुध, गुरु 9–13 (सीमित नंबर); पढ़ाई और मान्यता सलाह मंगल 9–13 और 14–17; फ़ोन सोम और शुक्र 11–13।',
      ),
      url: SB.welcome.url,
    },
  ],
  community: [
    {
      name: 'Willkommenszentrum Berlin',
      kind: L('Advice', 'सल्लाह', 'सलाह'),
      description: L('The Senate’s first stop for newcomers. Free, in English and with interpreters.', 'नयाँ आउनेहरूका लागि सिनेटको पहिलो ठाउँ। निःशुल्क, अंग्रेजीमा र दोभाषेसहित।', 'नए लोगों के लिए सीनेट का पहला पड़ाव। मुफ़्त, अंग्रेज़ी में और दुभाषिये के साथ।'),
      address: 'Potsdamer Str. 61, 10785 Berlin',
      phone: '+49 30 901723172',
      url: SB.welcome.url,
    },
    {
      name: 'Caritas Berlin — Migrationsberatung (MBE)',
      kind: L('Migration advice', 'आप्रवासन सल्लाह', 'प्रवासन सलाह'),
      description: L('Free migration counselling for adults (27+). Tue 9–12, Thu 14–17 and by appointment.', 'वयस्क (२७+) का लागि निःशुल्क आप्रवासन परामर्श। मंगल ९–१२, बिहि १४–१७ र समय लिएर।', 'वयस्कों (27+) के लिए मुफ़्त प्रवासन परामर्श। मंगल 9–12, गुरु 14–17 और अपॉइंटमेंट से।'),
      address: 'Oldenburger Str. 45, 10551 Berlin',
      phone: '+49 30 24352407',
      url: SB.caritasMbe.url,
    },
    {
      name: 'DRK Berlin — Migrationsberatung (MBE)',
      kind: L('Migration advice', 'आप्रवासन सल्लाह', 'प्रवासन सलाह'),
      description: L('Free migration counselling for adults (27+). Appointment needed.', 'वयस्क (२७+) का लागि निःशुल्क आप्रवासन परामर्श। समय लिनु पर्छ।', 'वयस्कों (27+) के लिए मुफ़्त प्रवासन परामर्श। अपॉइंटमेंट ज़रूरी।'),
      address: 'Neue Hochstr. 21, 13347 Berlin',
      phone: '+49 30 6003001230',
      url: SB.drkMbe.url,
    },
    {
      name: 'Berliner Mieterverein',
      kind: L('Housing', 'आवास', 'आवास'),
      description: L('Tenants’ association: checks contracts and bills for members. €11 a month + €7.50 joining fee.', 'भाडावाल संघ: सदस्यका लागि सम्झौता र बिल जाँच्छ। महिनाको €११ + €७.५० प्रवेश शुल्क।', 'किरायेदार संघ: सदस्यों के लिए अनुबंध और बिल जांचता है। हर महीने €11 + €7.50 प्रवेश शुल्क।'),
      url: SB.mieterverein.url,
    },
  ],
  places: placesBerlin,
  budget: [
    { label: L('Rent (room in a shared flat)', 'भाडा (साझा फ्ल्याटमा कोठा)', 'किराया (साझा फ़्लैट में कमरा)'), value: 600 },
    { label: L('Health insurance (student rate, example TK)', 'स्वास्थ्य बीमा (विद्यार्थी दर, उदाहरण TK)', 'स्वास्थ्य बीमा (छात्र दर, उदाहरण TK)'), value: 141 },
    { label: L('Food, transport, study materials and everyday costs (BAföG basic need)', 'खाना, यातायात, पढाइ सामग्री र दैनिक खर्च (BAföG आधारभूत आवश्यकता)', 'खाना, परिवहन, पढ़ाई का सामान और रोज़मर्रा का ख़र्च (BAföG मूल ज़रूरत)'), value: 475 },
    { label: L('Broadcasting fee (per flat)', 'प्रसारण शुल्क (प्रति फ्ल्याट)', 'प्रसारण शुल्क (प्रति फ़्लैट)'), value: 18 },
  ],
  sources: [SB.anmeldung, SB.leaStudy, SB.leaFaq, SB.welcome, SB.welcomeCounselling, SB.fuFees, SB.htwFees, SB.fuTicket, SB.stwHousing, SB.empiricaWinter, SB.mieterverein, SB.bvgTicket, S.berlinerSparkasse, S.tkStudents, S.bafoegNeeds, S.rundfunkPayment],
};
