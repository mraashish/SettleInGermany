/**
 * Nürnberg: hand-written city page, researched with the City Research Playbook on 27 Nov 2026.
 *
 * The foreigners' office (Amt für Migration und Integration) moves to Stadthaus Q,
 * Adam-Klein-Straße 181a, on 30 Nov 2026. The biggest university is FAU Erlangen-Nürnberg;
 * there is no semester ticket, students buy the Bavarian discount ticket (€43 a month). No
 * local WG-room figure was confirmed, so the budget uses the Germany average. Addresses only
 * where an official page confirmed them. Research notes: docs in the project (nuremberg-research.md).
 */
import type { City, Source } from '../types';
import { mapSearch } from './cities';
import { SB } from './cityBerlin';
import { L, S } from './util';

export const NUREMBERG_CHECKED = '2026-11-27';

export const SN = {
  anmeldung: { title: 'Stadt Nürnberg — Wohnungswechsel (An- und Ummeldung)', url: 'https://www.nuernberg.de/internet/stadtportal/behoerdenwegweiser/dienstleistung/wohnungswechsel.html' },
  booking: { title: 'Stadt Nürnberg — Termin vereinbaren', url: 'https://www.nuernberg.de/internet/stadtportal/behoerdenwegweiser/dienstleistung/termin_vereinbaren.html' },
  studyPermit: { title: 'Stadt Nürnberg, Amt für Migration und Integration — Studieren in Deutschland', url: 'https://www.nuernberg.de/internet/auslaenderbehoerde/dienstleistung/studieren_in_deutschland.html' },
  stadthausQ: { title: 'Stadt Nürnberg, Amt für Migration und Integration — Stadthaus Q', url: 'https://www.nuernberg.de/internet/auslaenderbehoerde/stadthausq.html' },
  amiContact: { title: 'Stadt Nürnberg, Amt für Migration und Integration — Kontakt', url: 'https://www.nuernberg.de/internet/auslaenderbehoerde/kontakt.html' },
  bayernFees: { title: 'BayernPortal — Aufenthaltserlaubnis zum Zweck des Studiums', url: 'https://www.bayernportal.de/dokumente/leistung/7888647521' },
  fauFee: { title: 'FAU — Re-registering for winter semester 2026/2027', url: 'https://www.fau.eu/2026/07/news/study/re-registering/' },
  vagTicket: { title: 'VAG Nürnberg — Ermäßigungsticket Studierende', url: 'https://www.vag.de/en/tickets/all-tickets/detail/reduced-ticket-students' },
  dormStPeter: { title: 'DAAD — Studierendenwerk Erlangen-Nürnberg, Wohnanlage St. Peter', url: 'https://www.daad.de/en/studying-in-germany/living-in-germany/accommodation-finder/detail/wohnanlage-st-peter-erlangen/?df-id=110' },
  caritasMbe: { title: 'Caritas Nürnberg — Migrationsberatung für Erwachsene (MBE)', url: 'https://www.caritas.de/adressen/migrationsberatung-fuer-erwachsene-mbe/90403-nuernberg/96370' },
  caritasJmd: { title: 'Caritas Nürnberg — Jugendmigrationsdienst (JMD)', url: 'https://www.caritas.de/adressen/jugendmigrationsdienst-jmd/90403-nuernberg/104257' },
  yellowBin: { title: 'ASN Nürnberg — Gelbe Tonne', url: 'https://www.nuernberg.de/internet/abfallwirtschaft/gelbe_tonne.html' },
  bioBin: { title: 'ASN Nürnberg — Biomüll', url: 'https://www.nuernberg.de/internet/abfallwirtschaft/biomuell.html' },
} satisfies Record<string, Source>;

const placesNuremberg: NonNullable<City['places']> = [
  { kind: 'cityHall', name: 'Rathaus Nürnberg', mapUrl: mapSearch('Rathaus Nürnberg') },
  { kind: 'immigration', name: 'Amt für Migration und Integration, Stadthaus Q, Adam-Klein-Straße 181a, 90431 Nürnberg', url: SN.stadthausQ.url, mapUrl: mapSearch('Adam-Klein-Straße 181a, 90431 Nürnberg') },
  { kind: 'church', name: 'St. Lorenz', mapUrl: mapSearch('St. Lorenz Nürnberg') },
  { kind: 'tourist', name: 'Tourist-Information Nürnberg', mapUrl: mapSearch('Tourist-Information Nürnberg') },
  { kind: 'station', name: 'Nürnberg Hauptbahnhof', url: 'https://www.bahn.de/', mapUrl: mapSearch('Nürnberg Hauptbahnhof') },
  { kind: 'airport', name: 'Nuremberg Airport (NUE)', mapUrl: mapSearch('Flughafen Nürnberg') },
  { kind: 'bank', name: 'Sparkasse Nürnberg', mapUrl: mapSearch('Sparkasse Nürnberg') },
  { kind: 'bank', name: 'Volksbank in Nürnberg', mapUrl: mapSearch('Volksbank Nürnberg') },
];

export const nurembergCity: City = {
  slug: 'nurnberg',
  name: 'Nürnberg',
  lastVerified: NUREMBERG_CHECKED,
  facts: [
    { label: L('Room in a shared flat (WG), warm rent', 'साझा फ्ल्याट (WG) मा कोठा, वार्म भाडा', 'साझा फ़्लैट (WG) में कमरा, वार्म किराया'), value: L('no confirmed local figure — Germany average about €516 a month (empirica, winter semester 2026/27)', 'पुष्टि भएको स्थानीय तथ्यांक छैन — जर्मनीको औसत महिनामा करिब €५१६ (empirica, जाडो सेमेस्टर २०२६/२७)', 'पुष्ट स्थानीय आंकड़ा नहीं — जर्मनी का औसत हर महीने लगभग €516 (empirica, शीतकालीन सेमेस्टर 2026/27)') },
    { label: L('Semester fee, FAU Erlangen-Nürnberg', 'सेमेस्टर शुल्क, FAU Erlangen-Nürnberg', 'सेमेस्टर फ़ीस, FAU Erlangen-Nürnberg'), value: L('€82 (winter 2026/27), no semester ticket included; varies by university', '€८२ (जाडो २०२६/२७), सेमेस्टर टिकट समावेश छैन; विश्वविद्यालय अनुसार फरक', '€82 (शीतकालीन 2026/27), सेमेस्टर टिकट शामिल नहीं; विश्वविद्यालय के अनुसार अलग') },
    { label: L('Student ticket (Ermäßigungsticket Studierende)', 'विद्यार्थी टिकट (Ermäßigungsticket Studierende)', 'छात्र टिकट (Ermäßigungsticket Studierende)'), value: L('€43 a month, valid across Germany; order at meinabo.vag.de; cancel by the 10th', 'महिनाको €४३, जर्मनीभरि मान्य; meinabo.vag.de मा अर्डर; १० तारिखभित्र रद्द', 'हर महीने €43, पूरे जर्मनी में मान्य; meinabo.vag.de पर ऑर्डर; 10 तारीख़ तक रद्द करें') },
    { label: L('Studierendenwerk dorms', 'Studierendenwerk छात्रावास', 'Studierendenwerk हॉस्टल'), value: L('€208–378 a month (Wohnanlage St. Peter, Nürnberg); deposit €297–756', 'महिनाको €२०८–३७८ (Wohnanlage St. Peter, Nürnberg); धरौटी €२९७–७५६', 'हर महीने €208–378 (Wohnanlage St. Peter, Nürnberg); जमा राशि €297–756') },
    { label: L('Deutschlandticket', 'Deutschlandticket', 'Deutschlandticket'), value: L('€63 a month · €66.80 from 2027', 'महिनाको €६३ · २०२७ देखि €६६.८०', 'हर महीने €63 · 2027 से €66.80') },
    { label: L('City switchboard', 'सहर कार्यालय फोन', 'शहर कार्यालय फ़ोन'), value: L('0911 231-0', '०९११ २३१-०', '0911 231-0') },
  ],
  appointments: [
    {
      title: L('Citizens’ office · Bürgeramt', 'नागरिक कार्यालय · Bürgeramt', 'नागरिक कार्यालय · Bürgeramt'),
      body: L(
        'Register within 2 weeks of moving in at any Bürgeramt, for example Bürgeramt Mitte, Äußere Laufer Gasse 25. Book at nuernberg.termine-reservieren.de: new slots appear Monday to Friday at 6:30, 14 days ahead. Bring all your ID documents and the Wohnungsgeberbestätigung from your landlord. Free. The online registration names only the ID card of EU citizens, so use an appointment.',
        'सरेको २ हप्ताभित्र कुनै पनि Bürgeramt मा दर्ता गर्नुहोस्, जस्तै Bürgeramt Mitte, Äußere Laufer Gasse 25। nuernberg.termine-reservieren.de मा समय लिनुहोस्: नयाँ समय सोमदेखि शुक्र बिहान ६:३० मा, १४ दिन अगाडिसम्मका खुल्छन्। सबै परिचय पत्र र घरधनीबाट Wohnungsgeberbestätigung ल्याउनुहोस्। निःशुल्क। अनलाइन दर्तामा EU नागरिकको परिचय पत्र मात्र उल्लेख छ, त्यसैले समय लिएर जानुहोस्।',
        'घर बदलने के 2 हफ़्ते के भीतर किसी भी Bürgeramt में पंजीकरण करें, जैसे Bürgeramt Mitte, Äußere Laufer Gasse 25। nuernberg.termine-reservieren.de पर बुक करें: नए स्लॉट सोमवार से शुक्रवार सुबह 6:30 बजे, 14 दिन आगे तक खुलते हैं। सभी पहचान दस्तावेज़ और मकान मालिक से Wohnungsgeberbestätigung लाएं। मुफ़्त। ऑनलाइन पंजीकरण में केवल EU नागरिकों के पहचान पत्र का ज़िक्र है, इसलिए अपॉइंटमेंट लें।',
      ),
      url: SN.booking.url,
    },
    {
      title: L('Foreigners’ office · Amt für Migration und Integration', 'विदेशी कार्यालय · Amt für Migration und Integration', 'विदेशी कार्यालय · Amt für Migration und Integration'),
      body: L(
        'From 30 Nov 2026 the office is at Stadthaus Q, Adam-Klein-Straße 181a (U1 Eberhardshof). Apply for or extend your study permit online; the office then writes to you with an appointment. Visits by appointment only. Bring passport, enrolment certificate, health insurance and proof of money (blocked account). The fee is told to you when you apply (Bavarian rates: €100 first permit, €93 extension). Phone 0911 231-4700, Mon–Fri 8:30–12:30.',
        '३० नोभेम्बर २०२६ देखि कार्यालय Stadthaus Q, Adam-Klein-Straße 181a (U1 Eberhardshof) मा छ। अध्ययन अनुमतिका लागि अनलाइन आवेदन वा नवीकरण गर्नुहोस्; त्यसपछि कार्यालयले भेटको समय चिठीमा पठाउँछ। भेट समय लिएर मात्र। राहदानी, भर्ना प्रमाणपत्र, स्वास्थ्य बीमा र पैसाको प्रमाण (blocked account) ल्याउनुहोस्। शुल्क आवेदन गर्दा भनिन्छ (बभेरियाको दर: पहिलो अनुमति €१००, नवीकरण €९३)। फोन ०९११ २३१-४७००, सोम–शुक्र ८:३०–१२:३०।',
        '30 नवंबर 2026 से कार्यालय Stadthaus Q, Adam-Klein-Straße 181a (U1 Eberhardshof) में है। पढ़ाई के परमिट के लिए ऑनलाइन आवेदन या नवीनीकरण करें; फिर कार्यालय चिट्ठी से अपॉइंटमेंट भेजता है। मुलाक़ात केवल अपॉइंटमेंट से। पासपोर्ट, दाख़िला प्रमाणपत्र, स्वास्थ्य बीमा और पैसे का सबूत (blocked account) लाएं। फ़ीस आवेदन के समय बताई जाती है (बवेरिया की दर: पहला परमिट €100, नवीनीकरण €93)। फ़ोन 0911 231-4700, सोम–शुक्र 8:30–12:30।',
      ),
      url: SN.studyPermit.url,
    },
  ],
  community: [
    {
      name: 'Caritas Nürnberg — Migrationsberatung für Erwachsene (MBE)',
      kind: L('Migration advice', 'आप्रवासन सल्लाह', 'प्रवासन सलाह'),
      description: L('Free migration counselling for adults (27+).', 'वयस्क (२७+) का लागि निःशुल्क आप्रवासन परामर्श।', 'वयस्कों (27+) के लिए मुफ़्त प्रवासन परामर्श।'),
      address: 'Tucherstraße 15, 90403 Nürnberg',
      phone: '+49 911 2354200',
      url: SN.caritasMbe.url,
    },
    {
      name: 'Caritas Nürnberg — Jugendmigrationsdienst (JMD)',
      kind: L('Migration advice', 'आप्रवासन सल्लाह', 'प्रवासन सलाह'),
      description: L('Free counselling for young migrants aged 12–27.', '१२–२७ वर्षका युवा आप्रवासीका लागि निःशुल्क परामर्श।', '12–27 साल के युवा प्रवासियों के लिए मुफ़्त परामर्श।'),
      address: 'Tucherstraße 15, 90403 Nürnberg',
      phone: '+49 911 2354251',
      url: SN.caritasJmd.url,
    },
  ],
  places: placesNuremberg,
  budget: [
    { label: L('Rent (room in a shared flat, Germany average)', 'भाडा (साझा फ्ल्याटमा कोठा, जर्मनीको औसत)', 'किराया (साझा फ़्लैट में कमरा, जर्मनी का औसत)'), value: 516 },
    { label: L('Health insurance (student rate, example TK)', 'स्वास्थ्य बीमा (विद्यार्थी दर, उदाहरण TK)', 'स्वास्थ्य बीमा (छात्र दर, उदाहरण TK)'), value: 141 },
    { label: L('Food, transport, study materials and everyday costs (BAföG basic need)', 'खाना, यातायात, पढाइ सामग्री र दैनिक खर्च (BAföG आधारभूत आवश्यकता)', 'खाना, परिवहन, पढ़ाई का सामान और रोज़मर्रा का ख़र्च (BAföG मूल ज़रूरत)'), value: 475 },
    { label: L('Broadcasting fee (per flat)', 'प्रसारण शुल्क (प्रति फ्ल्याट)', 'प्रसारण शुल्क (प्रति फ़्लैट)'), value: 18 },
  ],
  sources: [SN.anmeldung, SN.booking, SN.studyPermit, SN.stadthausQ, SN.amiContact, SN.bayernFees, SN.fauFee, SN.vagTicket, SN.dormStPeter, SN.caritasMbe, SN.caritasJmd, SN.yellowBin, SN.bioBin, SB.empiricaWinter, S.tkStudents, S.bafoegNeeds, S.rundfunkPayment],
};
