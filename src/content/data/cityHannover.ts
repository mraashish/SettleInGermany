/**
 * Hannover: hand-written city page, researched with the City Research Playbook on 27 Nov 2026.
 *
 * Hannover is a city inside the Region Hannover: city residents use the city's foreigners'
 * office (online application, Am Schützenplatz 1), people in Laatzen, Langenhagen, Garbsen etc.
 * use the Region's office. No readable WG-room figure, so the budget uses the Germany average.
 * Research notes and open items: docs in the project (hannover-research.md).
 */
import type { City, Source } from '../types';
import { mapSearch } from './cities';
import { SB } from './cityBerlin';
import { L, S } from './util';

export const HANNOVER_CHECKED = '2026-11-27';

export const SH = {
  booking: { title: 'Landeshauptstadt Hannover — Appointments at the Bürgerämter', url: 'https://www.hannover.de/Leben-in-der-Region-Hannover/B%C3%BCrger-Service/B%C3%BCrger-Service-in-der-Landeshauptstadt-Hannover/Termine-bei-Beh%C3%B6rden-buchen/Terminvereinbarung-in-den-B%C3%BCrger%C3%A4mtern' },
  offices: { title: 'Landeshauptstadt Hannover — Bürgerämter in Hannover', url: 'https://www.hannover.de/Leben-in-der-Region-Hannover/B%C3%BCrger-Service/B%C3%BCrger-Service-in-der-Landeshauptstadt-Hannover/B%C3%BCrger%C3%A4mter-der-Landeshauptstadt/B%C3%BCrger%C3%A4mter-in-Hannover' },
  foreigners: { title: 'Landeshauptstadt Hannover — Ausländerbehörde der Stadt Hannover', url: 'https://www.hannover.de/alb-hannover' },
  studentService: { title: 'Landeshauptstadt Hannover — Customer service for skilled workers and students', url: 'https://www.hannover.de/Leben-in-der-Region-Hannover/B%C3%BCrger-Service/B%C3%BCrger-Service-in-der-Landeshauptstadt-Hannover/Termine-bei-Beh%C3%B6rden-buchen/Kundenservice-f%C3%BCr-Fachkr%C3%A4fte,-Studierende-und-Selbstst%C3%A4ndige-sowie-deren-Familienangeh%C3%B6rige' },
  fees: { title: 'Studentenwerk Hannover — Study costs (semester fees 2026/27)', url: 'https://studentenwerk-hannover.de/en/study-costs' },
  studentenwerk: { title: 'Hannover.de — Studentenwerk Hannover', url: 'https://www.hannover.de/Wirtschaft-Wissenschaft/Wissenschaft/Studieren-in-Hannover/Studentenwerk' },
  dormGeorgengarten: { title: 'DAAD — Studentenwerk Hannover, Wohnheim Am Georgengarten', url: 'https://www.daad.de/de/in-deutschland-studieren/leben-in-deutschland/wohnheimfinder/detail/wohnheim-am-georgengarten-hannover/?df-id=1131' },
  caritasMbe: { title: 'Caritas — Caritasverband Hannover, migration counselling (MBE)', url: 'https://www.caritas.de/adressen/caritasverband-hannover-e.v/migrationsberatung-mbe/30169-hannover/105817' },
  waste: { title: 'Hannover.de — Yellow bin, residual waste and paper bin: questions and answers', url: 'https://www.hannover.de/Service/Presse-Medien/Hannover.de/Aktuelles/Service-2025/Gelbe-Tonne,-Rest%C2%ADm%C3%BCll%C2%ADtonne-und-Alt%C2%ADpapier%C2%ADtonne' },
} satisfies Record<string, Source>;

const placesHannover: NonNullable<City['places']> = [
  { kind: 'cityHall', name: 'Neues Rathaus Hannover', mapUrl: mapSearch('Neues Rathaus Hannover') },
  { kind: 'cityHall', name: 'Bürgeramt Aegi, Aegidientorplatz 1, 30159 Hannover', url: SH.offices.url, mapUrl: mapSearch('Aegidientorplatz 1, 30159 Hannover') },
  { kind: 'immigration', name: 'Ausländerbehörde (HannoverServiceCenter), Am Schützenplatz 1, 30169 Hannover', url: SH.foreigners.url, mapUrl: mapSearch('Am Schützenplatz 1, 30169 Hannover') },
  { kind: 'church', name: 'Marktkirche Hannover', mapUrl: mapSearch('Marktkirche Hannover') },
  { kind: 'tourist', name: 'Tourist-Information Hannover', mapUrl: mapSearch('Tourist-Information Hannover') },
  { kind: 'station', name: 'Hannover Hauptbahnhof', url: 'https://www.bahn.de/', mapUrl: mapSearch('Hannover Hauptbahnhof') },
  { kind: 'airport', name: 'Hannover Airport (HAJ)', mapUrl: mapSearch('Hannover Airport') },
  { kind: 'bank', name: 'Sparkasse Hannover', mapUrl: mapSearch('Sparkasse Hannover') },
  { kind: 'bank', name: 'Hannoversche Volksbank', mapUrl: mapSearch('Hannoversche Volksbank') },
];

export const hannoverCity: City = {
  slug: 'hannover',
  name: 'Hannover',
  lastVerified: HANNOVER_CHECKED,
  facts: [
    { label: L('Room in a shared flat (WG), warm rent', 'साझा फ्ल्याट (WG) मा कोठा, वार्म भाडा', 'साझा फ़्लैट (WG) में कमरा, वार्म किराया'), value: L('no local survey figure — Germany average about €516 a month (empirica, winter semester 2026/27)', 'स्थानीय सर्वेक्षण तथ्यांक छैन — जर्मनीको औसत महिनामा करिब €५१६ (empirica, जाडो सेमेस्टर २०२६/२७)', 'कोई स्थानीय सर्वे आंकड़ा नहीं — जर्मनी का औसत हर महीने लगभग €516 (empirica, शीतकालीन सेमेस्टर 2026/27)') },
    { label: L('Semester fee, Leibniz University Hannover', 'सेमेस्टर शुल्क, Leibniz Universität Hannover', 'सेमेस्टर फ़ीस, Leibniz Universität Hannover'), value: L('€453.16 (winter 2026/27), incl. Deutschland-Semesterticket €226.80', '€४५३.१६ (जाडो २०२६/२७), Deutschland-Semesterticket €२२६.८० सहित', '€453.16 (शीतकालीन 2026/27), Deutschland-Semesterticket €226.80 सहित') },
    { label: L('Studentenwerk dorms', 'Studentenwerk छात्रावास', 'Studentenwerk हॉस्टल'), value: L('room €306–395, apartment €420–467 a month (Am Georgengarten); first come, first served', 'कोठा €३०६–३९५, अपार्टमेन्ट महिनाको €४२०–४६७ (Am Georgengarten); पहिले आउने, पहिले पाउने', 'कमरा €306–395, अपार्टमेंट हर महीने €420–467 (Am Georgengarten); पहले आओ, पहले पाओ') },
    { label: L('Deutschlandticket', 'Deutschlandticket', 'Deutschlandticket'), value: L('€63 a month · €66.80 from 2027', 'महिनाको €६३ · २०२७ देखि €६६.८०', 'हर महीने €63 · 2027 से €66.80') },
    { label: L('Bürgerämter, central phone', 'Bürgeramt, मुख्य फोन', 'Bürgeramt, मुख्य फ़ोन'), value: L('+49 511 168-32000', '+४९ ५११ १६८-३२०००', '+49 511 168-32000') },
  ],
  appointments: [
    {
      title: L('Citizens’ office · Bürgeramt', 'नागरिक कार्यालय · Bürgeramt', 'नागरिक कार्यालय · Bürgeramt'),
      body: L(
        'Register within 2 weeks at any Bürgeramt in the city. Book online; new slots appear every day at about 8:00. On Thursdays you can come without an appointment (8–13 and 14–18) at Aegi, Bemerode, Herrenhausen, Linden and Podbi-Park. Bring your passport and the Wohnungsgeberbestätigung. Online registration is not open to holders of a residence permit card.',
        'सरेको २ हप्ताभित्र सहरको कुनै पनि Bürgeramt मा दर्ता गर्नुहोस्। अनलाइन समय लिनुहोस्; नयाँ समय हरेक दिन बिहान करिब ८:०० बजे खुल्छ। बिहीबार Aegi, Bemerode, Herrenhausen, Linden र Podbi-Park मा समय बिना जान सकिन्छ (८–१३ र १४–१८)। राहदानी र Wohnungsgeberbestätigung ल्याउनुहोस्। बसोबास अनुमति कार्ड भएकाका लागि अनलाइन दर्ता खुला छैन।',
        'घर बदलने के 2 हफ़्ते के भीतर शहर के किसी भी Bürgeramt में पंजीकरण करें। ऑनलाइन बुक करें; नए स्लॉट हर दिन लगभग 8:00 बजे खुलते हैं। गुरुवार को Aegi, Bemerode, Herrenhausen, Linden और Podbi-Park में बिना अपॉइंटमेंट जा सकते हैं (8–13 और 14–18)। पासपोर्ट और Wohnungsgeberbestätigung लाएं। निवास परमिट कार्ड वालों के लिए ऑनलाइन पंजीकरण खुला नहीं है।',
      ),
      url: SH.booking.url,
    },
    {
      title: L('Foreigners’ office · Ausländerbehörde', 'विदेशी कार्यालय · Ausländerbehörde', 'विदेशी कार्यालय · Ausländerbehörde'),
      body: L(
        'If you live in the city of Hannover: apply online through the city’s service portal, no visit needed to apply. The office then contacts you to book the appointment where you collect your permit, at the HannoverServiceCenter, Am Schützenplatz 1. Phone for students +49 511 168-32337 (Mon, Tue, Wed, Fri 8–12, Thu 13–17). If you live in Laatzen, Langenhagen, Garbsen or another town of the Region, use the Region Hannover’s foreigners’ office instead.',
        'Hannover सहरमा बस्नुहुन्छ भने: सहरको सेवा पोर्टलबाट अनलाइन आवेदन दिनुहोस्, आवेदनका लागि जानु पर्दैन। त्यसपछि कार्यालयले अनुमति लिन जाने समयका लागि सम्पर्क गर्छ, HannoverServiceCenter, Am Schützenplatz 1 मा। विद्यार्थीका लागि फोन +४९ ५११ १६८-३२३३७ (सोम, मंगल, बुध, शुक्र ८–१२, बिहि १३–१७)। Laatzen, Langenhagen, Garbsen वा Region का अर्को सहरमा बस्नुहुन्छ भने Region Hannover को विदेशी कार्यालय जानुहोस्।',
        'अगर आप Hannover शहर में रहते हैं: शहर के सेवा पोर्टल से ऑनलाइन आवेदन करें, आवेदन के लिए जाना ज़रूरी नहीं। फिर कार्यालय परमिट लेने के अपॉइंटमेंट के लिए संपर्क करता है, HannoverServiceCenter, Am Schützenplatz 1 में। छात्रों के लिए फ़ोन +49 511 168-32337 (सोम, मंगल, बुध, शुक्र 8–12, गुरु 13–17)। अगर आप Laatzen, Langenhagen, Garbsen या Region के किसी और शहर में रहते हैं, तो Region Hannover का विदेशी कार्यालय इस्तेमाल करें।',
      ),
      url: SH.studentService.url,
    },
  ],
  community: [
    {
      name: 'Studentenwerk Hannover',
      kind: L('Advice', 'सल्लाह', 'सलाह'),
      description: L('Social counselling, help for international students and free legal advice on residence questions.', 'सामाजिक परामर्श, अन्तर्राष्ट्रिय विद्यार्थीलाई सहयोग र बसोबाससम्बन्धी निःशुल्क कानुनी सल्लाह।', 'सामाजिक परामर्श, अंतरराष्ट्रीय छात्रों के लिए मदद और निवास संबंधी मुफ़्त कानूनी सलाह।'),
      address: 'Jägerstraße 5, 30167 Hannover',
      phone: '+49 511 7688022',
      url: SH.studentenwerk.url,
    },
    {
      name: 'Caritasverband Hannover — Migrationsdienst (MBE)',
      kind: L('Migration advice', 'आप्रवासन सल्लाह', 'प्रवासन सलाह'),
      description: L('Free migration counselling for adults (27+). Phone Mon, Tue, Thu 9–16, Wed 9–18, Fri 9–12.', 'वयस्क (२७+) का लागि निःशुल्क आप्रवासन परामर्श। फोन सोम, मंगल, बिहि ९–१६, बुध ९–१८, शुक्र ९–१२।', 'वयस्कों (27+) के लिए मुफ़्त प्रवासन परामर्श। फ़ोन सोम, मंगल, गुरु 9–16, बुध 9–18, शुक्र 9–12।'),
      address: 'Leibnizufer 13–15, 30169 Hannover',
      phone: '+49 511 126000',
      url: SH.caritasMbe.url,
    },
  ],
  places: placesHannover,
  budget: [
    { label: L('Rent (room in a shared flat, Germany average)', 'भाडा (साझा फ्ल्याटमा कोठा, जर्मनीको औसत)', 'किराया (साझा फ़्लैट में कमरा, जर्मनी का औसत)'), value: 516 },
    { label: L('Health insurance (student rate, example TK)', 'स्वास्थ्य बीमा (विद्यार्थी दर, उदाहरण TK)', 'स्वास्थ्य बीमा (छात्र दर, उदाहरण TK)'), value: 141 },
    { label: L('Food, transport, study materials and everyday costs (BAföG basic need)', 'खाना, यातायात, पढाइ सामग्री र दैनिक खर्च (BAföG आधारभूत आवश्यकता)', 'खाना, परिवहन, पढ़ाई का सामान और रोज़मर्रा का ख़र्च (BAföG मूल ज़रूरत)'), value: 475 },
    { label: L('Broadcasting fee (per flat)', 'प्रसारण शुल्क (प्रति फ्ल्याट)', 'प्रसारण शुल्क (प्रति फ़्लैट)'), value: 18 },
  ],
  sources: [SH.booking, SH.offices, SH.foreigners, SH.studentService, SH.fees, SH.studentenwerk, SH.dormGeorgengarten, SH.caritasMbe, SH.waste, SB.empiricaWinter, S.tkStudents, S.bafoegNeeds, S.rundfunkPayment],
};
