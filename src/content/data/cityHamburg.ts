/**
 * Hamburg: hand-written city page, researched with the City Research Playbook on 27 Nov 2026.
 *
 * Hamburg is a city-state. Registration costs €16 (not free). First residence permits for
 * study go to the Hamburg Welcome Center; extensions go to the district foreigners' offices.
 * Addresses only where an official page confirmed them; everything else links to a map search.
 * Research notes and open items: docs in the project (hamburg-research.md).
 */
import type { City, Source } from '../types';
import { mapSearch } from './cities';
import { SB } from './cityBerlin';
import { L, S } from './util';

export const HAMBURG_CHECKED = '2026-11-27';

export const SH = {
  anmeldung: { title: 'hamburg.de — Umzug nach Hamburg aus dem Ausland melden', url: 'https://www.hamburg.de/service/info/111142065/n0/' },
  permitExtension: { title: 'hamburg.de — Aufenthaltserlaubnis zum Zweck der Ausbildung verlängern', url: 'https://www.hamburg.de/service/info/111087838/n0/' },
  foreignersSites: { title: 'Hamburg Service — Ausländerangelegenheiten sites', url: 'https://www.hamburg.de/politik-und-verwaltung/behoerden/finanzbehoerde/einrichtungen/hamburgservice/standorte-auslaenderangelegenheiten-589946' },
  uhhPermit: { title: 'Universität Hamburg — Applying for a residence permit', url: 'https://www.uni-hamburg.de/internationales/studierende/incoming/studium-mit-abschluss/vor-studienbeginn/aufenthaltstitel-beantragen/_boxes/textbox-beratung.html' },
  uhhFees: { title: 'Universität Hamburg — Semester contribution', url: 'https://www.uni-hamburg.de/en/campuscenter/studienorganisation/studienverlauf/beitraege-gebuehren/semesterbeitrag.htm' },
  uhhTicket: { title: 'Universität Hamburg — Semester public transport pass', url: 'https://uni-hamburg.de/en/campuscenter/studienorganisation/studienverlauf/beitraege-gebuehren/semesterbeitrag/semesterticket.html' },
  hawFees: { title: 'HAW Hamburg — Tuition fees and living expenses', url: 'https://www.haw-hamburg.de/en/study/tuition-fees-living-expenses-and-scholarships/' },
  housing: { title: 'Universität Hamburg — Housing in Hamburg (PIASTA)', url: 'https://www.uni-hamburg.de/piasta/welcome-buddy/to-dos/hamburg/_boxes/wohnen.html' },
  mbeList: { title: 'hamburg.de — Migration counselling providers (PDF)', url: 'https://www.hamburg.de/resource/blob/39290/cee708ea92d10b7c2449709686f10c2f/allg-info-migrationsberatung-anbieter-data.pdf' },
  mieterverein: { title: 'hamburg.de — Mieterverein zu Hamburg', url: 'https://www.hamburg.de/leben-in-hamburg/wohnen/mieterverein-hamburg-883342' },
  dticket: { title: 'hamburg.de — Deutschlandticket (hvv)', url: 'https://www.hamburg.de/verkehr/hvv/deutschlandticket-410892' },
  waste: { title: 'hamburg.de — Recycling of recyclables (Wertstofftonne)', url: 'https://www.hamburg.de/politik-und-verwaltung/behoerden/bukea/themen/abfall-entsorgung/siedlungsabfaelle/wertstoffe-159998' },
} satisfies Record<string, Source>;

const placesHamburg: NonNullable<City['places']> = [
  { kind: 'cityHall', name: 'Hamburger Rathaus', mapUrl: mapSearch('Hamburger Rathaus') },
  { kind: 'immigration', name: 'Hamburg Welcome Center', url: SH.uhhPermit.url, mapUrl: mapSearch('Hamburg Welcome Center') },
  { kind: 'church', name: 'Hauptkirche St. Michaelis', mapUrl: mapSearch('Hauptkirche St. Michaelis Hamburg') },
  { kind: 'tourist', name: 'Tourist-Information Hamburg', mapUrl: mapSearch('Tourist Information Hamburg Hauptbahnhof') },
  { kind: 'station', name: 'Hamburg Hauptbahnhof', url: 'https://www.bahn.de/', mapUrl: mapSearch('Hamburg Hauptbahnhof') },
  { kind: 'airport', name: 'Hamburg Airport (HAM)', mapUrl: mapSearch('Hamburg Airport') },
  { kind: 'bank', name: 'Hamburger Sparkasse (Haspa)', mapUrl: mapSearch('Hamburger Sparkasse') },
  { kind: 'bank', name: 'Hamburger Volksbank', mapUrl: mapSearch('Hamburger Volksbank') },
];

export const hamburgCity: City = {
  slug: 'hamburg',
  name: 'Hamburg',
  lastVerified: HAMBURG_CHECKED,
  facts: [
    { label: L('Room in a shared flat (WG), warm rent', 'साझा फ्ल्याट (WG) मा कोठा, वार्म भाडा', 'साझा फ़्लैट (WG) में कमरा, वार्म किराया'), value: L('about €659 a month (empirica, winter semester 2026/27)', 'महिनामा करिब €६५९ (empirica, जाडो सेमेस्टर २०२६/२७)', 'हर महीने लगभग €659 (empirica, शीतकालीन सेमेस्टर 2026/27)') },
    { label: L('Semester fee, Universität Hamburg', 'सेमेस्टर शुल्क, Universität Hamburg', 'सेमेस्टर फ़ीस, Universität Hamburg'), value: L('€402 (winter 2026/27), incl. Deutschland-Semesterticket €226.80 — HAW Hamburg €397', '€४०२ (जाडो २०२६/२७), Deutschland-Semesterticket €२२६.८० सहित — HAW Hamburg €३९७', '€402 (शीतकालीन 2026/27), Deutschland-Semesterticket €226.80 सहित — HAW Hamburg €397') },
    { label: L('Studierendenwerk dorms', 'Studierendenwerk छात्रावास', 'Studierendenwerk हॉस्टल'), value: L('26 halls; about €330–440 a month, deposit from €400; long waiting list', '२६ छात्रावास; महिनामा करिब €३३०–४४०, धरौटी €४०० देखि; लामो प्रतीक्षा सूची', '26 हॉस्टल; हर महीने लगभग €330–440, जमा राशि €400 से; लंबी प्रतीक्षा सूची') },
    { label: L('Deutschlandticket', 'Deutschlandticket', 'Deutschlandticket'), value: L('€63 a month · €66.80 from 2027', 'महिनाको €६३ · २०२७ देखि €६६.८०', 'हर महीने €63 · 2027 से €66.80') },
    { label: L('City service hotline', 'सहर सेवा हटलाइन', 'शहर सेवा हॉटलाइन'), value: L('115', '११५', '115') },
  ],
  appointments: [
    {
      title: L('Registration office · Einwohnerangelegenheiten', 'दर्ता कार्यालय · Einwohnerangelegenheiten', 'पंजीकरण कार्यालय · Einwohnerangelegenheiten'),
      body: L(
        'Register within 2 weeks of moving in, at any of Hamburg’s 17 registration offices (for example City, Großer Burstah 6). Appointment only: book online or call 115. Bring your passport and the signed Wohnungsgeberbestätigung (a rental contract does not replace it). Registration from abroad cannot be done online. It costs €16 per person.',
        'सरेको २ हप्ताभित्र Hamburg का १७ दर्ता कार्यालयमध्ये जुनसुकैमा दर्ता गर्नुहोस् (जस्तै City, Großer Burstah 6)। समय लिएर मात्र: अनलाइन बुक गर्नुहोस् वा ११५ मा फोन गर्नुहोस्। राहदानी र हस्ताक्षर भएको Wohnungsgeberbestätigung (भाडा सम्झौताले यसको ठाउँ लिँदैन) ल्याउनुहोस्। विदेशबाट आउँदा अनलाइन दर्ता हुँदैन। शुल्क प्रति व्यक्ति €१६।',
        'घर बदलने के 2 हफ़्ते के भीतर Hamburg के 17 पंजीकरण कार्यालयों में से किसी में भी पंजीकरण करें (जैसे City, Großer Burstah 6)। केवल अपॉइंटमेंट से: ऑनलाइन बुक करें या 115 पर कॉल करें। पासपोर्ट और हस्ताक्षरित Wohnungsgeberbestätigung (किराया अनुबंध इसकी जगह नहीं लेता) लाएं। विदेश से आने पर ऑनलाइन पंजीकरण नहीं होता। फ़ीस प्रति व्यक्ति €16।',
      ),
      url: SH.anmeldung.url,
    },
    {
      title: L('Immigration office · Hamburg Welcome Center', 'आप्रवासन कार्यालय · Hamburg Welcome Center', 'आप्रवासन कार्यालय · Hamburg Welcome Center'),
      body: L(
        'Your first residence permit for study is handled by the Hamburg Welcome Center; extensions by the foreigners’ office of your district. Register your address first, then apply online on the Hamburg service portal and upload your documents; you then get an appointment for the originals, fee and fingerprints. Apply about 8 weeks before your permit ends. You need your passport, photo, enrolment certificate, proof of money (€992 a month) and health insurance. Extension fee €93. Hotline 040 428 39-5500.',
        'पढाइको पहिलो बसोबास अनुमति Hamburg Welcome Center ले हेर्छ; नवीकरण तपाईंको जिल्लाको विदेशी कार्यालयले। पहिले ठेगाना दर्ता गर्नुहोस्, त्यसपछि Hamburg सेवा पोर्टलमा अनलाइन आवेदन दिई कागजात अपलोड गर्नुहोस्; त्यसपछि सक्कल कागजात, शुल्क र औंठाछापका लागि समय पाउनुहुन्छ। अनुमति सकिनुभन्दा करिब ८ हप्ताअघि आवेदन दिनुहोस्। राहदानी, फोटो, भर्ना प्रमाणपत्र, पैसाको प्रमाण (महिनाको €९९२) र स्वास्थ्य बीमा चाहिन्छ। नवीकरण शुल्क €९३। हटलाइन ०४० ४२८ ३९-५५००।',
        'पढ़ाई का पहला निवास परमिट Hamburg Welcome Center देखता है; नवीनीकरण आपके ज़िले का विदेशी कार्यालय। पहले पता पंजीकृत करें, फिर Hamburg सेवा पोर्टल पर ऑनलाइन आवेदन करके दस्तावेज़ अपलोड करें; फिर मूल दस्तावेज़, फ़ीस और उंगलियों के निशान के लिए अपॉइंटमेंट मिलता है। परमिट ख़त्म होने से लगभग 8 हफ़्ते पहले आवेदन करें। पासपोर्ट, फ़ोटो, दाख़िला प्रमाणपत्र, पैसे का सबूत (हर महीने €992) और स्वास्थ्य बीमा चाहिए। नवीनीकरण फ़ीस €93। हॉटलाइन 040 428 39-5500।',
      ),
      url: SH.permitExtension.url,
    },
  ],
  community: [
    {
      name: 'Caritas Hamburg — Migrationsberatung (MBE)',
      kind: L('Migration advice', 'आप्रवासन सल्लाह', 'प्रवासन सलाह'),
      description: L('Free migration counselling for adults (27+).', 'वयस्क (२७+) का लागि निःशुल्क आप्रवासन परामर्श।', 'वयस्कों (27+) के लिए मुफ़्त प्रवासन परामर्श।'),
      address: 'Danziger Straße 66, 20099 Hamburg',
      phone: '+49 40 28014000',
      url: SH.mbeList.url,
    },
    {
      name: 'AWO Hamburg — Migrationsberatung (MBE) and Jugendmigrationsdienst (JMD)',
      kind: L('Migration advice', 'आप्रवासन सल्लाह', 'प्रवासन सलाह'),
      description: L('Free migration counselling for adults and for young people up to 27.', 'वयस्क र २७ वर्षसम्मका युवाका लागि निःशुल्क आप्रवासन परामर्श।', 'वयस्कों और 27 साल तक के युवाओं के लिए मुफ़्त प्रवासन परामर्श।'),
      address: 'Kreuzweg 7, 20099 Hamburg',
      phone: '+49 40 284078490',
      url: SH.mbeList.url,
    },
    {
      name: 'Mieterverein zu Hamburg',
      kind: L('Housing', 'आवास', 'आवास'),
      description: L('Tenants’ association: checks contracts and bills for members.', 'भाडावाल संघ: सदस्यका लागि सम्झौता र बिल जाँच्छ।', 'किरायेदार संघ: सदस्यों के लिए अनुबंध और बिल जांचता है।'),
      address: 'Beim Strohhause 20, 20097 Hamburg',
      phone: '+49 40 879790',
      url: SH.mieterverein.url,
    },
  ],
  places: placesHamburg,
  budget: [
    { label: L('Rent (room in a shared flat)', 'भाडा (साझा फ्ल्याटमा कोठा)', 'किराया (साझा फ़्लैट में कमरा)'), value: 659 },
    { label: L('Health insurance (student rate, example TK)', 'स्वास्थ्य बीमा (विद्यार्थी दर, उदाहरण TK)', 'स्वास्थ्य बीमा (छात्र दर, उदाहरण TK)'), value: 141 },
    { label: L('Food, transport, study materials and everyday costs (BAföG basic need)', 'खाना, यातायात, पढाइ सामग्री र दैनिक खर्च (BAföG आधारभूत आवश्यकता)', 'खाना, परिवहन, पढ़ाई का सामान और रोज़मर्रा का ख़र्च (BAföG मूल ज़रूरत)'), value: 475 },
    { label: L('Broadcasting fee (per flat)', 'प्रसारण शुल्क (प्रति फ्ल्याट)', 'प्रसारण शुल्क (प्रति फ़्लैट)'), value: 18 },
  ],
  sources: [SH.anmeldung, SH.permitExtension, SH.foreignersSites, SH.uhhPermit, SH.uhhFees, SH.uhhTicket, SH.hawFees, SH.housing, SH.mbeList, SH.mieterverein, SH.dticket, SH.waste, SB.empiricaWinter, S.tkStudents, S.bafoegNeeds, S.rundfunkPayment],
};
