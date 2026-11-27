/**
 * Frankfurt am Main: hand-written city page, researched with the City Research Playbook on 27 Nov 2026.
 *
 * Rent uses the empirica WG-room figure (€620, winter 2026). The foreigners' office address
 * comes from Goethe University's own pages; the Bürgeramt list did not load, so registration
 * links to a map search. Research notes and open items: docs in the project (frankfurt-research.md).
 */
import type { City, Source } from '../types';
import { mapSearch } from './cities';
import { SB } from './cityBerlin';
import { L, S } from './util';

export const FRANKFURT_CHECKED = '2026-11-27';

export const SF = {
  registration: { title: 'Stadt Frankfurt am Main — Registration of residence', url: 'https://frankfurt.de/english/service-and-city-hall/service-and-administration/municipal-offices/citizens-office-statistics-and-elections/our-services/registration-of-residence' },
  citizensOffices: { title: 'Stadt Frankfurt am Main — Citizens’ Offices', url: 'https://frankfurt.de/english/service-and-city-hall/service-and-administration/municipal-offices/citizens-office-statistics-and-elections/citizens-offices' },
  residencePermit: { title: 'Goethe University Frankfurt — Residence permit', url: 'https://www.uni-frankfurt.de/f7/residence-permit-124999764' },
  residenceGuide: { title: 'Goethe University Frankfurt — Guide to residence law, April 2024 (PDF)', url: 'https://www.uni-frankfurt.de/153770749.pdf' },
  fees: { title: 'Goethe University Frankfurt — Semester fee winter 2026/27', url: 'https://www.uni-frankfurt.de/de/studium/studienorganisation/studierendenservice/studium-weiterfuehren-beenden' },
  ticket: { title: 'Goethe University Frankfurt — Semester fee and semester ticket', url: 'https://www.uni-frankfurt.de/f7/semester-fee-and-semester-ticket-124930939' },
  dormPorth: { title: 'DAAD — Studierendenwerk Frankfurt, Wohnheim Porthstraße 1–3', url: 'https://www.daad.de/de/in-deutschland-studieren/leben-in-deutschland/wohnheimfinder/detail/studierendenwohnheim-porthstrasse-1-3-frankfurt-am-main/?df-id=186' },
  welcomeLeaflet: { title: 'Stadt Frankfurt, AmkA — Willkommen in Frankfurt, counselling addresses (PDF, 08/2022)', url: 'https://frankfurt.de/-/media/frankfurtde/service-und-rathaus/verwaltung/aemter-und-institutionen/amt-fuer-multikulturelle-angelegenheiten/pdf/willkommen_in_frankfurt_-_international.ashx' },
  waste: { title: 'FES Frankfurt — Waste disposal in Frankfurt', url: 'https://www.fes-frankfurt.de/en/informative/waste-disposal-in-frankfurt' },
} satisfies Record<string, Source>;

const placesFrankfurt: NonNullable<City['places']> = [
  { kind: 'cityHall', name: 'Römer (Rathaus Frankfurt)', mapUrl: mapSearch('Römer Frankfurt am Main') },
  { kind: 'immigration', name: 'Ausländerbehörde, Rebstöcker Straße 4, 60326 Frankfurt am Main', url: SF.residencePermit.url, mapUrl: mapSearch('Rebstöcker Straße 4, 60326 Frankfurt am Main') },
  { kind: 'church', name: 'Kaiserdom St. Bartholomäus', mapUrl: mapSearch('Kaiserdom St. Bartholomäus Frankfurt') },
  { kind: 'tourist', name: 'Tourist-Information Frankfurt', mapUrl: mapSearch('Tourist Information Römer Frankfurt') },
  { kind: 'station', name: 'Frankfurt (Main) Hauptbahnhof', url: 'https://www.bahn.de/', mapUrl: mapSearch('Frankfurt (Main) Hauptbahnhof') },
  { kind: 'airport', name: 'Frankfurt Airport (FRA)', mapUrl: mapSearch('Frankfurt Airport') },
  { kind: 'bank', name: 'Frankfurter Sparkasse', mapUrl: mapSearch('Frankfurter Sparkasse') },
  { kind: 'bank', name: 'Frankfurter Volksbank', mapUrl: mapSearch('Frankfurter Volksbank') },
];

export const frankfurtCity: City = {
  slug: 'frankfurt-am-main',
  name: 'Frankfurt am Main',
  lastVerified: FRANKFURT_CHECKED,
  facts: [
    { label: L('Room in a shared flat (WG), warm rent', 'साझा फ्ल्याट (WG) मा कोठा, वार्म भाडा', 'साझा फ़्लैट (WG) में कमरा, वार्म किराया'), value: L('about €620 a month (empirica, winter semester 2026/27)', 'महिनामा करिब €६२० (empirica, जाडो सेमेस्टर २०२६/२७)', 'हर महीने लगभग €620 (empirica, शीतकालीन सेमेस्टर 2026/27)') },
    { label: L('Semester fee, Goethe University', 'सेमेस्टर शुल्क, Goethe-Universität', 'सेमेस्टर फ़ीस, Goethe-Universität'), value: L('€408.28 (winter 2026/27), incl. Deutschland-Semesterticket €226.80', '€४०८.२८ (जाडो २०२६/२७), Deutschland-Semesterticket €२२६.८० सहित', '€408.28 (शीतकालीन 2026/27), Deutschland-Semesterticket €226.80 सहित') },
    { label: L('Studierendenwerk dorms', 'Studierendenwerk छात्रावास', 'Studierendenwerk हॉस्टल'), value: L('room €244–329 a month (Porthstraße); waiting time can be over a year', 'कोठा महिनाको €२४४–३२९ (Porthstraße); प्रतीक्षा एक वर्षभन्दा बढी हुन सक्छ', 'कमरा हर महीने €244–329 (Porthstraße); इंतज़ार एक साल से ज़्यादा हो सकता है') },
    { label: L('Deutschlandticket', 'Deutschlandticket', 'Deutschlandticket'), value: L('€63 a month · €66.80 from 2027', 'महिनाको €६३ · २०२७ देखि €६६.८०', 'हर महीने €63 · 2027 से €66.80') },
    { label: L('Citizens’ office appointments', 'नागरिक कार्यालय समय', 'नागरिक कार्यालय अपॉइंटमेंट'), value: L('online or 069 115', 'अनलाइन वा ०६९ ११५', 'ऑनलाइन या 069 115') },
  ],
  appointments: [
    {
      title: L('Citizens’ office · Bürgeramt', 'नागरिक कार्यालय · Bürgeramt', 'नागरिक कार्यालय · Bürgeramt'),
      body: L(
        'Register within 2 weeks at any of Frankfurt’s 9 Bürgerämter, by appointment only (online or 069 115). There is no online registration for new arrivals. Bring your passport and the Wohnungsgeberbestätigung from your landlord. If no slots are free, phoning will not help either: check online again.',
        'सरेको २ हप्ताभित्र Frankfurt का ९ वटा Bürgeramt मध्ये कुनै एकमा दर्ता गर्नुहोस्, समय लिएर मात्र (अनलाइन वा ०६९ ११५)। नयाँ आउनेका लागि अनलाइन दर्ता छैन। राहदानी र घरधनीबाट Wohnungsgeberbestätigung ल्याउनुहोस्। खाली समय छैन भने फोनले पनि मद्दत गर्दैन: फेरि अनलाइन हेर्नुहोस्।',
        'घर बदलने के 2 हफ़्ते के भीतर Frankfurt के 9 Bürgerämter में से किसी में पंजीकरण करें, केवल अपॉइंटमेंट से (ऑनलाइन या 069 115)। नए आने वालों के लिए ऑनलाइन पंजीकरण नहीं है। पासपोर्ट और मकान मालिक से Wohnungsgeberbestätigung लाएं। अगर कोई स्लॉट ख़ाली नहीं है, तो फ़ोन से भी मदद नहीं मिलेगी: फिर से ऑनलाइन देखें।',
      ),
      url: SF.citizensOffices.url,
    },
    {
      title: L('Foreigners’ office · Ausländerbehörde', 'विदेशी कार्यालय · Ausländerbehörde', 'विदेशी कार्यालय · Ausländerbehörde'),
      body: L(
        'Ausländerbehörde Frankfurt, Rebstöcker Straße 4. Register your address first and allow about 2 weeks for your data to arrive. Apply online through the city’s portal (students: start of studies and extension), then book the appointment from the e-mail you receive. Apply 2–3 months before your visa ends. Bring passport, biometric photo, enrolment certificate, health insurance, rental contract and proof of money (blocked account). Fees up to €100; Fiktionsbescheinigung €13.',
        'Ausländerbehörde Frankfurt, Rebstöcker Straße 4। पहिले ठेगाना दर्ता गर्नुहोस् र तथ्यांक पुग्न करिब २ हप्ता कुर्नुहोस्। सहरको पोर्टलबाट अनलाइन आवेदन दिनुहोस् (विद्यार्थी: पढाइ सुरु र नवीकरण), त्यसपछि आएको इमेलबाट भेटको समय लिनुहोस्। भिसा सकिनुभन्दा २–३ महिना अघि आवेदन दिनुहोस्। राहदानी, बायोमेट्रिक फोटो, भर्ना प्रमाणपत्र, स्वास्थ्य बीमा, भाडा सम्झौता र पैसाको प्रमाण (blocked account) ल्याउनुहोस्। शुल्क €१०० सम्म; Fiktionsbescheinigung €१३।',
        'Ausländerbehörde Frankfurt, Rebstöcker Straße 4। पहले पता पंजीकृत करें और डेटा पहुंचने के लिए लगभग 2 हफ़्ते रुकें। शहर के पोर्टल से ऑनलाइन आवेदन करें (छात्र: पढ़ाई की शुरुआत और नवीनीकरण), फिर मिले ईमेल से अपॉइंटमेंट बुक करें। वीज़ा ख़त्म होने से 2–3 महीने पहले आवेदन करें। पासपोर्ट, बायोमेट्रिक फ़ोटो, दाख़िला प्रमाणपत्र, स्वास्थ्य बीमा, किराया अनुबंध और पैसे का सबूत (blocked account) लाएं। फ़ीस €100 तक; Fiktionsbescheinigung €13।',
      ),
      url: SF.residencePermit.url,
    },
  ],
  community: [
    {
      name: 'Goethe University — International Student Support Services',
      kind: L('Advice', 'सल्लाह', 'सलाह'),
      description: L('Frankfurt has no city welcome centre; the university’s support team helps international students with residence and social questions.', 'Frankfurt मा सहरको स्वागत केन्द्र छैन; विश्वविद्यालयको सहायता टोलीले अन्तर्राष्ट्रिय विद्यार्थीलाई बसोबास र सामाजिक प्रश्नमा मद्दत गर्छ।', 'Frankfurt में शहर का स्वागत केंद्र नहीं है; विश्वविद्यालय की सहायता टीम अंतरराष्ट्रीय छात्रों को निवास और सामाजिक सवालों में मदद करती है।'),
      address: 'Theodor-W.-Adorno-Platz 6, 60323 Frankfurt am Main',
      url: SF.residenceGuide.url,
    },
    {
      name: 'Caritasverband Frankfurt — Fachdienst für Migration (MBE)',
      kind: L('Migration advice', 'आप्रवासन सल्लाह', 'प्रवासन सलाह'),
      description: L('Free migration counselling for adults (27+), incl. English. Address from a 2022 city leaflet: call before you go.', 'वयस्क (२७+) का लागि निःशुल्क आप्रवासन परामर्श, अंग्रेजीसहित। ठेगाना २०२२ को सहर पर्चाबाट: जानुअघि फोन गर्नुहोस्।', 'वयस्कों (27+) के लिए मुफ़्त प्रवासन परामर्श, अंग्रेज़ी सहित। पता 2022 के शहर पर्चे से: जाने से पहले फ़ोन करें।'),
      address: 'Rüsterstraße 5, 60325 Frankfurt am Main',
      phone: '+49 69 29822830',
      url: SF.welcomeLeaflet.url,
    },
    {
      name: 'Caritasverband Frankfurt — Jugendmigrationsdienst (JMD)',
      kind: L('Migration advice', 'आप्रवासन सल्लाह', 'प्रवासन सलाह'),
      description: L('Free counselling for young migrants aged 12–27.', '१२–२७ वर्षका युवा आप्रवासीका लागि निःशुल्क परामर्श।', '12–27 साल के युवा प्रवासियों के लिए मुफ़्त परामर्श।'),
      address: 'Rüsterstraße 5, 60325 Frankfurt am Main',
      phone: '+49 69 29822843',
      url: SF.welcomeLeaflet.url,
    },
  ],
  places: placesFrankfurt,
  budget: [
    { label: L('Rent (room in a shared flat)', 'भाडा (साझा फ्ल्याटमा कोठा)', 'किराया (साझा फ़्लैट में कमरा)'), value: 620 },
    { label: L('Health insurance (student rate, example TK)', 'स्वास्थ्य बीमा (विद्यार्थी दर, उदाहरण TK)', 'स्वास्थ्य बीमा (छात्र दर, उदाहरण TK)'), value: 141 },
    { label: L('Food, transport, study materials and everyday costs (BAföG basic need)', 'खाना, यातायात, पढाइ सामग्री र दैनिक खर्च (BAföG आधारभूत आवश्यकता)', 'खाना, परिवहन, पढ़ाई का सामान और रोज़मर्रा का ख़र्च (BAföG मूल ज़रूरत)'), value: 475 },
    { label: L('Broadcasting fee (per flat)', 'प्रसारण शुल्क (प्रति फ्ल्याट)', 'प्रसारण शुल्क (प्रति फ़्लैट)'), value: 18 },
  ],
  sources: [SF.registration, SF.citizensOffices, SF.residencePermit, SF.residenceGuide, SF.fees, SF.ticket, SF.dormPorth, SF.welcomeLeaflet, SF.waste, SB.empiricaWinter, S.tkStudents, S.bafoegNeeds, S.rundfunkPayment],
};
