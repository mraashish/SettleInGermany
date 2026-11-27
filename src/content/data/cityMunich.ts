/**
 * München: hand-written city page, researched with the City Research Playbook on 27 Nov 2026.
 *
 * The foreigners' office is the city's Servicestelle für Zuwanderung und Einbürgerung (KVR),
 * Ruppertstraße 19. Bavaria has no semester ticket in the fee any more: students buy the
 * Bavarian discount ticket (€43 a month). Rent: empirica's München row (€790, the highest in
 * Germany). Addresses only where an official page confirmed them; everything else links to a
 * map search. Research notes and open items: docs in the project (munich-research.md).
 */
import type { City, Source } from '../types';
import { mapSearch } from './cities';
import { SB } from './cityBerlin';
import { L, S } from './util';

export const MUNICH_CHECKED = '2026-11-27';

export const SM = {
  anmeldung: { title: 'Stadt München — Wohnsitzanmeldung', url: 'https://stadt.muenchen.de/service/info/hauptwohnsitz-anmeldung/1063475/' },
  buergerbueroRuppert: { title: 'Stadt München — Bürgerbüro Ruppertstraße', url: 'https://stadt.muenchen.de/service/info/buergerbuero-ruppertstrasse/1063480/' },
  booking: { title: 'Stadt München — Appointment booking, Bürgerbüros', url: 'https://stadt.muenchen.de/buergerservice/terminvereinbarung.html#/services/1063475' },
  studyPermit: { title: 'Stadt München — Aufenthaltserlaubnis – Studium', url: 'https://stadt.muenchen.de/service/info/aufenthaltserlaubnis-studium/1089337/' },
  studyPermitForm: { title: 'Stadt München — Online application, residence for study', url: 'https://service.muenchen.de/intelliform/forms/01/02/02/kontaktabhaufenthaltfuerstudienzwecke/index' },
  sze: { title: 'Stadt München — Servicestelle für Zuwanderung und Einbürgerung', url: 'https://stadt.muenchen.de/service/info/hauptabteilung-ii-einwohnerwesen-auslaenderbehoerde-abteilung-ii-3-auslaenderangelegenheiten/1082520' },
  lmuFee: { title: 'LMU München — Continuation of registration (semester fee)', url: 'https://www.lmu.de/en/workspace-for-students/abc-study-guide/continuation-of-registration/index.html' },
  studying: { title: 'muenchen.de — Studieren in München 2026/27 (ticket, dorms)', url: 'https://www.muenchen.de/leben/bildung/studieren-muenchen-wohnen-bafoeg' },
  stwmApply: { title: 'Studierendenwerk München Oberbayern — Online application for a dorm (PDF)', url: 'https://www.studierendenwerk-muenchen-oberbayern.de/fileadmin/studierendenwerk-muenchen-oberbayern/publikationen/informationsbroschueren/wohnen/stwm22-084_flyer_onlinebewerbung_2025-07-30_Ansicht.pdf' },
  wgGesucht: { title: 'WG-Gesucht / Moses Mendelssohn Institut — Student housing costs, winter semester 2026/27', url: 'https://www.wg-gesucht.de/en/presse/student-housing-costs/winter-semester-2026-2027-wg-room-rents' },
  innereMission: { title: 'Stadt München — Innere Mission München, migration services', url: 'https://stadt.muenchen.de/service/info/innere-mission-munchen/1052842/' },
  mvvDticket: { title: 'MVV — Deutschlandticket', url: 'https://www.mvv-muenchen.de/en/tickets-subscriptions-prices/deutschland-ticket/' },
  awm: { title: 'AWM — Das Münchner 3-Tonnen-System (PDF, January 2025)', url: 'https://awm-muenchen.de/fileadmin/user_upload/Das_M%C3%BCnchner_3-Tonnen-System.pdf' },
} satisfies Record<string, Source>;

const placesMunich: NonNullable<City['places']> = [
  { kind: 'cityHall', name: 'Rathaus München (Marienplatz)', mapUrl: mapSearch('Rathaus Marienplatz München') },
  { kind: 'immigration', name: 'Servicestelle für Zuwanderung und Einbürgerung, Ruppertstraße 19, 80337 München', url: SM.studyPermit.url, mapUrl: mapSearch('Ruppertstraße 19, 80337 München') },
  { kind: 'church', name: 'Frauenkirche München', mapUrl: mapSearch('Frauenkirche München') },
  { kind: 'tourist', name: 'Tourist-Information München', mapUrl: mapSearch('Tourist-Information München') },
  { kind: 'station', name: 'München Hauptbahnhof', url: 'https://www.bahn.de/', mapUrl: mapSearch('München Hauptbahnhof') },
  { kind: 'airport', name: 'Munich Airport (MUC)', mapUrl: mapSearch('Flughafen München') },
  { kind: 'bank', name: 'Stadtsparkasse München', mapUrl: mapSearch('Stadtsparkasse München') },
  { kind: 'bank', name: 'Volksbank in München', mapUrl: mapSearch('Volksbank München') },
];

export const munichCity: City = {
  slug: 'munchen',
  name: 'München',
  lastVerified: MUNICH_CHECKED,
  facts: [
    { label: L('Room in a shared flat (WG), warm rent', 'साझा फ्ल्याट (WG) मा कोठा, वार्म भाडा', 'साझा फ़्लैट (WG) में कमरा, वार्म किराया'), value: L('about €790 a month (empirica, winter semester 2026/27) — the highest in Germany; WG-Gesucht/MMI median €850', 'महिनामा करिब €७९० (empirica, जाडो सेमेस्टर २०२६/२७) — जर्मनीमै सबैभन्दा महँगो; WG-Gesucht/MMI मध्यिका €८५०', 'हर महीने लगभग €790 (empirica, शीतकालीन सेमेस्टर 2026/27) — जर्मनी में सबसे ज़्यादा; WG-Gesucht/MMI माध्यिका €850') },
    { label: L('Semester fee, LMU München', 'सेमेस्टर शुल्क, LMU München', 'सेमेस्टर फ़ीस, LMU München'), value: L('€97 (winter 2026/27), no semester ticket included; varies by university', '€९७ (जाडो २०२६/२७), सेमेस्टर टिकट समावेश छैन; विश्वविद्यालय अनुसार फरक', '€97 (शीतकालीन 2026/27), सेमेस्टर टिकट शामिल नहीं; विश्वविद्यालय के अनुसार अलग') },
    { label: L('Student ticket (Bayerisches Ermäßigungsticket)', 'विद्यार्थी टिकट (Bayerisches Ermäßigungsticket)', 'छात्र टिकट (Bayerisches Ermäßigungsticket)'), value: L('€43 a month, ordered through MVG; cancel by the 10th for month end', 'महिनाको €४३, MVG मार्फत अर्डर; महिनाको अन्त्यका लागि १० तारिखभित्र रद्द', 'हर महीने €43, MVG से ऑर्डर; महीने के अंत के लिए 10 तारीख़ तक रद्द करें') },
    { label: L('Studierendenwerk dorms', 'Studierendenwerk छात्रावास', 'Studierendenwerk हॉस्टल'), value: L('about €370–540 a month warm (June 2026); waiting time 1 to 7 semesters', 'महिनामा करिब €३७०–५४० वार्म (जुन २०२६); प्रतीक्षा १ देखि ७ सेमेस्टर', 'हर महीने लगभग €370–540 वार्म (जून 2026); इंतज़ार 1 से 7 सेमेस्टर') },
    { label: L('Deutschlandticket', 'Deutschlandticket', 'Deutschlandticket'), value: L('€63 a month · €66.80 from 2027', 'महिनाको €६३ · २०२७ देखि €६६.८०', 'हर महीने €63 · 2027 से €66.80') },
  ],
  appointments: [
    {
      title: L('Citizens’ office · Bürgerbüro', 'नागरिक कार्यालय · Bürgerbüro', 'नागरिक कार्यालय · Bürgerbüro'),
      body: L(
        'Register within 14 days of moving in, at any of the six Bürgerbüros (Ruppertstraße, Pasing, Orleansplatz, Leonrodstraße, Scheidplatz, Forstenrieder Allee), by appointment only. Bring your passport and the Wohnungsgeberbestätigung from your landlord. Free. There is an online registration (wohnsitzanmeldung.gov.de), but we could not confirm that it works for non-EU residents: use an appointment.',
        'सरेको १४ दिनभित्र छ वटा Bürgerbüro (Ruppertstraße, Pasing, Orleansplatz, Leonrodstraße, Scheidplatz, Forstenrieder Allee) मध्ये कुनैमा समय लिएर मात्र दर्ता गर्नुहोस्। राहदानी र घरधनीबाट Wohnungsgeberbestätigung ल्याउनुहोस्। निःशुल्क। अनलाइन दर्ता (wohnsitzanmeldung.gov.de) छ, तर गैर-EU बासिन्दाले प्रयोग गर्न मिल्छ कि मिल्दैन हामीले पुष्टि गर्न सकेनौं: समय लिएर जानुहोस्।',
        'घर बदलने के 14 दिन के भीतर छह Bürgerbüro (Ruppertstraße, Pasing, Orleansplatz, Leonrodstraße, Scheidplatz, Forstenrieder Allee) में से किसी में केवल अपॉइंटमेंट से पंजीकरण करें। पासपोर्ट और मकान मालिक से Wohnungsgeberbestätigung लाएं। मुफ़्त। ऑनलाइन पंजीकरण (wohnsitzanmeldung.gov.de) है, लेकिन हम पुष्टि नहीं कर सके कि यह ग़ैर-EU निवासियों के लिए काम करता है: अपॉइंटमेंट लें।',
      ),
      url: SM.booking.url,
    },
    {
      title: L('Foreigners’ office · Servicestelle für Zuwanderung und Einbürgerung', 'विदेशी कार्यालय · Servicestelle für Zuwanderung und Einbürgerung', 'विदेशी कार्यालय · Servicestelle für Zuwanderung und Einbürgerung'),
      body: L(
        'Apply with the city’s online form before your visa ends (or by post). Download the PDF confirmation: it shows your stay stays valid while you wait. The office then invites you to an appointment at Ruppertstraße 19. Processing can take up to 10 months. Bring passport, biometric photo, statutory health insurance (travel insurance is not enough), enrolment certificate and proof of money (blocked account €11,904 a year). Fees: €100 first permit, €93 extension. Phone +49 89 233 96010.',
        'भिसा सकिनुअघि सहरको अनलाइन फारम (वा हुलाक) बाट आवेदन दिनुहोस्। PDF पुष्टि डाउनलोड गर्नुहोस्: पर्खँदा तपाईंको बसाइ मान्य रहन्छ भन्ने देखाउँछ। त्यसपछि कार्यालयले Ruppertstraße 19 मा भेटको समय दिन्छ। प्रक्रियामा १० महिनासम्म लाग्न सक्छ। राहदानी, बायोमेट्रिक फोटो, सरकारी स्वास्थ्य बीमा (यात्रा बीमा पुग्दैन), भर्ना प्रमाणपत्र र पैसाको प्रमाण (blocked account वर्षको €११,९०४) ल्याउनुहोस्। शुल्क: पहिलो अनुमति €१००, नवीकरण €९३। फोन +४९ ८९ २३३ ९६०१०।',
        'वीज़ा ख़त्म होने से पहले शहर के ऑनलाइन फ़ॉर्म (या डाक) से आवेदन करें। PDF पुष्टि डाउनलोड करें: इससे पता चलता है कि इंतज़ार के दौरान आपका रहना वैध रहता है। फिर कार्यालय Ruppertstraße 19 पर अपॉइंटमेंट देता है। प्रक्रिया में 10 महीने तक लग सकते हैं। पासपोर्ट, बायोमेट्रिक फ़ोटो, सरकारी स्वास्थ्य बीमा (यात्रा बीमा काफ़ी नहीं), दाख़िला प्रमाणपत्र और पैसे का सबूत (blocked account साल का €11,904) लाएं। फ़ीस: पहला परमिट €100, नवीनीकरण €93। फ़ोन +49 89 233 96010।',
      ),
      url: SM.studyPermit.url,
    },
  ],
  community: [
    {
      name: 'Innere Mission München — Migrationsdienste',
      kind: L('Migration advice', 'आप्रवासन सल्लाह', 'प्रवासन सलाह'),
      description: L('Free first migration counselling by appointment, in German, English, Arabic, Greek, French and more.', 'समय लिएर निःशुल्क प्रारम्भिक आप्रवासन परामर्श, जर्मन, अंग्रेजी, अरबी, ग्रीक, फ्रेन्च आदि भाषामा।', 'अपॉइंटमेंट से मुफ़्त शुरुआती प्रवासन परामर्श, जर्मन, अंग्रेज़ी, अरबी, ग्रीक, फ़्रेंच आदि भाषाओं में।'),
      address: 'Goethestraße 53, 80336 München',
      phone: '+49 89 54370707',
      url: SM.innereMission.url,
    },
  ],
  places: placesMunich,
  budget: [
    { label: L('Rent (room in a shared flat)', 'भाडा (साझा फ्ल्याटमा कोठा)', 'किराया (साझा फ़्लैट में कमरा)'), value: 790 },
    { label: L('Health insurance (student rate, example TK)', 'स्वास्थ्य बीमा (विद्यार्थी दर, उदाहरण TK)', 'स्वास्थ्य बीमा (छात्र दर, उदाहरण TK)'), value: 141 },
    { label: L('Food, transport, study materials and everyday costs (BAföG basic need)', 'खाना, यातायात, पढाइ सामग्री र दैनिक खर्च (BAföG आधारभूत आवश्यकता)', 'खाना, परिवहन, पढ़ाई का सामान और रोज़मर्रा का ख़र्च (BAföG मूल ज़रूरत)'), value: 475 },
    { label: L('Broadcasting fee (per flat)', 'प्रसारण शुल्क (प्रति फ्ल्याट)', 'प्रसारण शुल्क (प्रति फ़्लैट)'), value: 18 },
  ],
  sources: [SM.anmeldung, SM.buergerbueroRuppert, SM.booking, SM.studyPermit, SM.studyPermitForm, SM.sze, SM.lmuFee, SM.studying, SM.stwmApply, SB.empiricaWinter, SM.wgGesucht, SM.innereMission, SM.mvvDticket, SM.awm, S.tkStudents, S.bafoegNeeds, S.rundfunkPayment],
};
