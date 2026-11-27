/**
 * Augsburg: hand-written city page, researched with the City Research Playbook on 27 Nov 2026.
 *
 * Non-EU students of Universität Augsburg deal with the city's foreigners' officers at the
 * Hochschulbetreuungsstelle (Academic Immigration Office), Schafweidstraße 37a since
 * 16 Nov 2026, by email first. Other residents use the city Ausländerbehörde (address not
 * confirmed, map search). Uni Augsburg's fee still includes a semester ticket fee. No local
 * WG-room figure was confirmed, so the budget uses the Germany average.
 * Research notes: docs in the project (augsburg-research.md).
 */
import type { City, Source } from '../types';
import { mapSearch } from './cities';
import { SB } from './cityBerlin';
import { L, S } from './util';

export const AUGSBURG_CHECKED = '2026-11-27';

export const SA = {
  registration: { title: 'Universität Augsburg — Registration with the city', url: 'https://www.uni-augsburg.de/en/portal/internationals/academic-immigration-office/angekommen/registration-city/' },
  buergerbueros: { title: 'Stadt Augsburg — Bürgerbüros', url: 'https://www.augsburg.de/buergerservice-rathaus/buergerservice/aemter-behoerden/staedtische-dienststellen/b/buergeramt/buergerbueros' },
  immigrationOffice: { title: 'Universität Augsburg — Academic Immigration Office (Hochschulbetreuungsstelle)', url: 'https://uni-augsburg.de/en/portal/internationals/academic-immigration-office' },
  fiveSteps: { title: 'Universität Augsburg — Five steps (before arrival)', url: 'https://www.uni-augsburg.de/en/portal/internationals/academic-immigration-office/bevore-arrival/five-steps/' },
  bayernFees: { title: 'BayernPortal — Aufenthaltserlaubnis zum Zweck des Studiums', url: 'https://www.bayernportal.de/dokumente/leistung/7888647521' },
  fees: { title: 'Universität Augsburg — Semester fees', url: 'https://www.uni-augsburg.de/en/studium/organisation-beratung/organisation-und-formales/semesterbeitrage/' },
  dormUlrich: { title: 'DAAD — Studierendenwerk Augsburg, Wohnanlage Bürgermeister-Ulrich-Straße', url: 'https://www.daad.de/de/in-deutschland-studieren/leben-in-deutschland/wohnheimfinder/detail/wohnanlage-buergermeister-ulrich-strasse-augsburg/?df-id=93' },
  integrationPaper: { title: 'Stadt Augsburg — Schnittstellenpapier Projekte und Anlaufstellen, July 2024 (PDF)', url: 'https://www.augsburg.de/fileadmin/user_upload/verwaltungswegweiser/buero_fuer_gesellschaftliche_integration/Publikationen/Schnittstellenpapiere/Schnittstellenpapier_PROJEKTE_und_ANLAUFSTELLEN_07.2024.pdf' },
  avvTicket: { title: 'AVV — Universities with automatic check for the discount ticket (PDF, Oct 2025)', url: 'https://www.avv-augsburg.de/fileadmin/user_upload/Downloads/Liste_C1_Hochschulen_mit_automatischem_Authentifizierungsverfahren_2025-10-30.pdf' },
  aws: { title: 'AWS Augsburg — Kundeninformation 2026 (PDF)', url: 'https://aws.augsburg.de/fileadmin/user_upload/Infoblaetter/Kundeninformation_2026.pdf' },
} satisfies Record<string, Source>;

const placesAugsburg: NonNullable<City['places']> = [
  { kind: 'cityHall', name: 'Rathaus Augsburg', mapUrl: mapSearch('Rathaus Augsburg') },
  { kind: 'immigration', name: 'Hochschulbetreuungsstelle (Uni Augsburg students), Schafweidstraße 37a, 86179 Augsburg', url: SA.immigrationOffice.url, mapUrl: mapSearch('Schafweidstraße 37a, 86179 Augsburg') },
  { kind: 'immigration', name: 'Ausländerbehörde Augsburg (everyone else)', mapUrl: mapSearch('Ausländerbehörde Augsburg') },
  { kind: 'church', name: 'Augsburger Dom', mapUrl: mapSearch('Augsburger Dom') },
  { kind: 'tourist', name: 'Tourist-Information Augsburg', mapUrl: mapSearch('Tourist-Information Augsburg') },
  { kind: 'station', name: 'Augsburg Hauptbahnhof', url: 'https://www.bahn.de/', mapUrl: mapSearch('Augsburg Hauptbahnhof') },
  { kind: 'airport', name: 'Munich Airport (MUC)', mapUrl: mapSearch('Flughafen München') },
  { kind: 'bank', name: 'Stadtsparkasse Augsburg', mapUrl: mapSearch('Stadtsparkasse Augsburg') },
  { kind: 'bank', name: 'Volksbank in Augsburg', mapUrl: mapSearch('Volksbank Augsburg') },
];

export const augsburgCity: City = {
  slug: 'augsburg',
  name: 'Augsburg',
  lastVerified: AUGSBURG_CHECKED,
  facts: [
    { label: L('Room in a shared flat (WG), warm rent', 'साझा फ्ल्याट (WG) मा कोठा, वार्म भाडा', 'साझा फ़्लैट (WG) में कमरा, वार्म किराया'), value: L('no confirmed local figure — Germany average about €516 a month (empirica, winter semester 2026/27)', 'पुष्टि भएको स्थानीय तथ्यांक छैन — जर्मनीको औसत महिनामा करिब €५१६ (empirica, जाडो सेमेस्टर २०२६/२७)', 'पुष्ट स्थानीय आंकड़ा नहीं — जर्मनी का औसत हर महीने लगभग €516 (empirica, शीतकालीन सेमेस्टर 2026/27)') },
    { label: L('Semester fee, Universität Augsburg', 'सेमेस्टर शुल्क, Universität Augsburg', 'सेमेस्टर फ़ीस, Universität Augsburg'), value: L('€185.25 (summer 2027) = Studierendenwerk €85 + semester ticket fee €100.25', '€१८५.२५ (ग्रीष्म २०२७) = Studierendenwerk €८५ + सेमेस्टर टिकट शुल्क €१००.२५', '€185.25 (ग्रीष्म 2027) = Studierendenwerk €85 + सेमेस्टर टिकट फ़ीस €100.25') },
    { label: L('Studierendenwerk dorms', 'Studierendenwerk छात्रावास', 'Studierendenwerk हॉस्टल'), value: L('€301–429 a month (Bürgermeister-Ulrich-Straße); deposit €400–800; waiting time 1–2 semesters', 'महिनाको €३०१–४२९ (Bürgermeister-Ulrich-Straße); धरौटी €४००–८००; प्रतीक्षा १–२ सेमेस्टर', 'हर महीने €301–429 (Bürgermeister-Ulrich-Straße); जमा राशि €400–800; इंतज़ार 1–2 सेमेस्टर') },
    { label: L('Deutschlandticket', 'Deutschlandticket', 'Deutschlandticket'), value: L('€63 a month · €66.80 from 2027', 'महिनाको €६३ · २०२७ देखि €६६.८०', 'हर महीने €63 · 2027 से €66.80') },
  ],
  appointments: [
    {
      title: L('Citizens’ office · Bürgerbüro', 'नागरिक कार्यालय · Bürgerbüro', 'नागरिक कार्यालय · Bürgerbüro'),
      body: L(
        'Register within 2 weeks of moving in at one of the city’s five Bürgerbüros, by online appointment (bookable up to 4 weeks ahead). Bring your passport and the Wohnungsgeberbestätigung from your landlord. Free. Non-EU students of Universität Augsburg: the university’s immigration office also accepts your registration papers by email and forwards them, so ask them first.',
        'सरेको २ हप्ताभित्र सहरका पाँच Bürgerbüro मध्ये कुनैमा अनलाइन समय लिएर (४ हप्ता अगाडिसम्म) दर्ता गर्नुहोस्। राहदानी र घरधनीबाट Wohnungsgeberbestätigung ल्याउनुहोस्। निःशुल्क। Universität Augsburg का गैर-EU विद्यार्थी: विश्वविद्यालयको आप्रवासन कार्यालयले पनि दर्ताका कागज इमेलबाट लिएर पठाइदिन्छ, त्यसैले पहिले उनीहरूलाई सोध्नुहोस्।',
        'घर बदलने के 2 हफ़्ते के भीतर शहर के पाँच Bürgerbüro में से किसी में ऑनलाइन अपॉइंटमेंट (4 हफ़्ते पहले तक) से पंजीकरण करें। पासपोर्ट और मकान मालिक से Wohnungsgeberbestätigung लाएं। मुफ़्त। Universität Augsburg के ग़ैर-EU छात्र: विश्वविद्यालय का आप्रवासन कार्यालय भी पंजीकरण के काग़ज़ ईमेल से लेकर आगे भेजता है, इसलिए पहले उनसे पूछें।',
      ),
      url: SA.registration.url,
    },
    {
      title: L('Foreigners’ office · Hochschulbetreuungsstelle', 'विदेशी कार्यालय · Hochschulbetreuungsstelle', 'विदेशी कार्यालय · Hochschulbetreuungsstelle'),
      body: L(
        'Non-EU students of Universität Augsburg: email scans of the application form, passport with visa, enrolment certificate, proof of money and health insurance to aufenthalt.uni@augsburg.de before your visa ends. After the check you get an interview appointment at Schafweidstraße 37a (since 16 Nov 2026); bring a recent photo and pay €100 by debit card. The card can take up to 6 weeks. Students of other universities go to the city Ausländerbehörde: use the map link.',
        'Universität Augsburg का गैर-EU विद्यार्थी: भिसा सकिनुअघि आवेदन फारम, भिसासहित राहदानी, भर्ना प्रमाणपत्र, पैसाको प्रमाण र स्वास्थ्य बीमाको स्क्यान aufenthalt.uni@augsburg.de मा इमेल गर्नुहोस्। जाँचपछि Schafweidstraße 37a (१६ नोभेम्बर २०२६ देखि) मा अन्तर्वार्ताको समय पाउनुहुन्छ; भर्खरको फोटो ल्याउनुहोस् र डेबिट कार्डबाट €१०० तिर्नुहोस्। कार्ड आउन ६ हप्तासम्म लाग्न सक्छ। अरू विश्वविद्यालयका विद्यार्थी सहरको Ausländerbehörde जानुहोस्: नक्सा लिङ्क प्रयोग गर्नुहोस्।',
        'Universität Augsburg के ग़ैर-EU छात्र: वीज़ा ख़त्म होने से पहले आवेदन फ़ॉर्म, वीज़ा सहित पासपोर्ट, दाख़िला प्रमाणपत्र, पैसे का सबूत और स्वास्थ्य बीमा के स्कैन aufenthalt.uni@augsburg.de पर ईमेल करें। जाँच के बाद Schafweidstraße 37a (16 नवंबर 2026 से) पर इंटरव्यू का अपॉइंटमेंट मिलता है; हाल की फ़ोटो लाएं और डेबिट कार्ड से €100 दें। कार्ड आने में 6 हफ़्ते तक लग सकते हैं। दूसरे विश्वविद्यालयों के छात्र शहर के Ausländerbehörde जाएं: नक़्शे का लिंक इस्तेमाल करें।',
      ),
      url: SA.fiveSteps.url,
    },
  ],
  community: [
    {
      name: 'Universität Augsburg — International Office',
      kind: L('Advice', 'सल्लाह', 'सलाह'),
      description: L('Questions on visa and residence for students. Mon/Tue 9–13 by phone and email, Wed/Thu 9–13 email only: hbst@aaa.uni-augsburg.de.', 'विद्यार्थीको भिसा र बसाइसम्बन्धी प्रश्न। सोम/मंगल ९–१३ फोन र इमेल, बुध/बिहि ९–१३ इमेल मात्र: hbst@aaa.uni-augsburg.de।', 'छात्रों के वीज़ा और निवास से जुड़े सवाल। सोम/मंगल 9–13 फ़ोन और ईमेल, बुध/गुरु 9–13 केवल ईमेल: hbst@aaa.uni-augsburg.de।'),
      phone: '+49 821 598 5448',
      url: SA.immigrationOffice.url,
    },
    {
      name: 'Stadt Augsburg — Bildungshaus Kresslesmühle',
      kind: L('Information centre', 'सूचना केन्द्र', 'सूचना केंद्र'),
      description: L('The city’s integration office runs this information centre and meeting place for newcomers.', 'सहरको एकीकरण कार्यालयले नयाँ आउनेहरूका लागि यो सूचना केन्द्र र भेटघाट स्थल चलाउँछ।', 'शहर का एकीकरण कार्यालय नए लोगों के लिए यह सूचना केंद्र और मिलने की जगह चलाता है।'),
      address: 'Barfüßerstraße 4, 86150 Augsburg',
      phone: '+49 821 324 34494',
      url: SA.integrationPaper.url,
    },
  ],
  places: placesAugsburg,
  budget: [
    { label: L('Rent (room in a shared flat, Germany average)', 'भाडा (साझा फ्ल्याटमा कोठा, जर्मनीको औसत)', 'किराया (साझा फ़्लैट में कमरा, जर्मनी का औसत)'), value: 516 },
    { label: L('Health insurance (student rate, example TK)', 'स्वास्थ्य बीमा (विद्यार्थी दर, उदाहरण TK)', 'स्वास्थ्य बीमा (छात्र दर, उदाहरण TK)'), value: 141 },
    { label: L('Food, transport, study materials and everyday costs (BAföG basic need)', 'खाना, यातायात, पढाइ सामग्री र दैनिक खर्च (BAföG आधारभूत आवश्यकता)', 'खाना, परिवहन, पढ़ाई का सामान और रोज़मर्रा का ख़र्च (BAföG मूल ज़रूरत)'), value: 475 },
    { label: L('Broadcasting fee (per flat)', 'प्रसारण शुल्क (प्रति फ्ल्याट)', 'प्रसारण शुल्क (प्रति फ़्लैट)'), value: 18 },
  ],
  sources: [SA.registration, SA.buergerbueros, SA.immigrationOffice, SA.fiveSteps, SA.bayernFees, SA.fees, SA.dormUlrich, SA.integrationPaper, SA.avvTicket, SA.aws, SB.empiricaWinter, S.tkStudents, S.bafoegNeeds, S.rundfunkPayment],
};
