/**
 * Shared building blocks for the hand-written North Rhine-Westphalia city pages
 * (citiesNrw.ts). The texts that repeat from city to city are written and translated
 * once here; each city fills in its own office names, addresses and links.
 * Nepali uses Devanagari digits for amounts; German names and addresses stay as they are.
 */
import type { City, Localized, Source } from '../types';
import { cityPlaces, mapSearch } from './cities';
import { L, S } from './util';

/** Date the NRW cities were checked against official sources. */
export const NRW_CHECKED = '2026-11-27';

/** Amounts in Nepali texts use Devanagari digits. */
export const neDigits = (s: string) => s.replace(/\d/g, (d) => '०१२३४५६७८९'[+d]);

export const SN = {
  empiricaWinter: { title: 'empirica — WG rents in university cities, winter semester 2026/27 (PDF)', url: 'https://www.empirica-institut.de/assets/content/Downloads/News/preisspiegel-wg-mieten-winter-2026.pdf' },
  mmi: { title: 'Studis Online — WG room rents (data: Moses Mendelssohn Institut / WG-Gesucht)', url: 'https://www.studis-online.de/studienkosten/wg-zimmer-mietspiegel.php' },
  vrrTicket: { title: 'VRR — Deutschlandticket', url: 'https://www.vrr.de/en/tickets-fares/deutschlandticket/' },
} satisfies Record<string, Source>;

/** Where the rent figure comes from. */
export type RentBasis =
  | { kind: 'survey'; value: number; when: Localized }
  | { kind: 'estimate'; value: number }
  | { kind: 'average' };

const GERMANY_AVERAGE_WINTER_2026 = 516;

export function rentValue(r: RentBasis) {
  return r.kind === 'average' ? GERMANY_AVERAGE_WINTER_2026 : r.value;
}

export function rentFact(r: RentBasis): City['facts'][number] {
  const v = rentValue(r);
  const value =
    r.kind === 'survey'
      ? L(`about €${v} a month (${r.when.en})`, `महिनामा करिब €${neDigits(String(v))} (${r.when.ne})`, `हर महीने लगभग €${v} (${r.when.hi})`)
      : r.kind === 'estimate'
        ? L(`about €${v} a month (estimate based on autumn 2024)`, `महिनामा करिब €${neDigits(String(v))} (शरद २०२४ को तथ्यांकमा आधारित अनुमान)`, `हर महीने लगभग €${v} (शरद 2024 के आंकड़ों पर आधारित अनुमान)`)
        : L(
          `no local survey figure — Germany average about €${v} a month (empirica, winter semester 2026/27)`,
          `स्थानीय सर्वेक्षण तथ्यांक छैन — जर्मनीको औसत महिनामा करिब €${neDigits(String(v))} (empirica, जाडो सेमेस्टर २०२६/२७)`,
          `कोई स्थानीय सर्वे आंकड़ा नहीं — जर्मनी का औसत हर महीने लगभग €${v} (empirica, शीतकालीन सेमेस्टर 2026/27)`,
        );
  return { label: L('Room in a shared flat (WG), warm rent', 'साझा फ्ल्याट (WG) मा कोठा, वार्म भाडा', 'साझा फ़्लैट (WG) में कमरा, वार्म किराया'), value };
}

const WINTER_2026 = L('winter 2026/27', 'जाडो २०२६/२७', 'शीतकालीन 2026/27');

/** Semester fee fact: total, the semester it applies to (default winter 2026/27) and the university. */
export function feeFact(uni: string, total: string, when: Localized = WINTER_2026): City['facts'][number] {
  const t = total.replace('€', '');
  return {
    label: L(`Semester fee, ${uni}`, `सेमेस्टर शुल्क, ${uni}`, `सेमेस्टर फ़ीस, ${uni}`),
    value: L(`€${t} (${when.en}), incl. Deutschland-Semesterticket €226.80`, `€${neDigits(t)} (${when.ne}), Deutschland-Semesterticket €२२६.८० सहित`, `€${t} (${when.hi}), Deutschland-Semesterticket €226.80 सहित`),
  };
}

/** Dorm fact: a price range text and an optional note. */
export function dormFact(range: string, where: string, note?: Localized): City['facts'][number] {
  const r = range.replace(/€/g, '');
  const base = L(`€${r} a month (${where})`, `महिनाको €${neDigits(r)} (${where})`, `हर महीने €${r} (${where})`);
  return {
    label: L('Studierendenwerk dorms', 'Studierendenwerk छात्रावास', 'Studierendenwerk हॉस्टल'),
    value: note ? L(`${base.en}; ${note.en}`, `${base.ne}; ${note.ne}`, `${base.hi}; ${note.hi}`) : base,
  };
}

export const ticketFact: City['facts'][number] = {
  label: L('Deutschlandticket', 'Deutschlandticket', 'Deutschlandticket'),
  value: L('€63 a month · €66.80 from 2027', 'महिनाको €६३ · २०२७ देखि €६६.८०', 'हर महीने €63 · 2027 से €66.80'),
};

/** How to book the registration appointment. */
export type Booking = 'online' | 'unknown' | { phone: string };

export function registerAppointment(office: string, booking: Booking, url: string, extra?: Localized): City['appointments'][number] {
  const b =
    booking === 'online'
      ? L('Book an appointment online.', 'अनलाइन समय लिनुहोस्।', 'ऑनलाइन अपॉइंटमेंट बुक करें।')
      : booking === 'unknown'
        ? L('We could not confirm the booking page on an official page yet: use the link.', 'बुकिङ पृष्ठ आधिकारिक पृष्ठमा अझै पुष्टि भएको छैन: लिङ्क प्रयोग गर्नुहोस्।', 'बुकिंग पेज अभी आधिकारिक पेज पर पुष्ट नहीं हुआ है: लिंक इस्तेमाल करें।')
        : L(`Book an appointment by phone: ${booking.phone}.`, `फोनबाट समय लिनुहोस्: ${booking.phone}।`, `फ़ोन से अपॉइंटमेंट लें: ${booking.phone}।`);
  const body = L(
    `Register at the ${office} within 2 weeks of moving in. ${b.en} Bring your passport and the Wohnungsgeberbestätigung from your landlord.`,
    `सरेको २ हप्ताभित्र ${office} मा दर्ता गर्नुहोस्। ${b.ne} राहदानी र घरधनीबाट Wohnungsgeberbestätigung ल्याउनुहोस्।`,
    `घर बदलने के 2 हफ़्ते के भीतर ${office} में पंजीकरण करें। ${b.hi} पासपोर्ट और मकान मालिक से Wohnungsgeberbestätigung लाएं।`,
  );
  return {
    title: L('Citizens’ office · Bürgeramt', 'नागरिक कार्यालय · Bürgeramt', 'नागरिक कार्यालय · Bürgeramt'),
    body: extra ? L(`${body.en} ${extra.en}`, `${body.ne} ${extra.ne}`, `${body.hi} ${extra.hi}`) : body,
    url,
  };
}

/** How the foreigners' office takes study-permit applications. */
export type PermitMode =
  | { kind: 'online' }
  | { kind: 'email'; email: string }
  | { kind: 'form' }
  | { kind: 'bookOnline' }
  | { kind: 'unknown' };

export function foreignersAppointment(office: string, mode: PermitMode, url: string, extra?: Localized): City['appointments'][number] {
  const how =
    mode.kind === 'online'
      ? L('Apply online on the city’s website; you are then invited to an appointment.', 'सहरको वेबसाइटमा अनलाइन आवेदन दिनुहोस्; त्यसपछि भेटका लागि बोलाइन्छ।', 'शहर की वेबसाइट पर ऑनलाइन आवेदन करें; उसके बाद आपको अपॉइंटमेंट के लिए बुलाया जाता है।')
      : mode.kind === 'email'
        ? L(`Ask for an appointment by email: ${mode.email}.`, `इमेलबाट समय माग्नुहोस्: ${mode.email}।`, `ईमेल से अपॉइंटमेंट मांगें: ${mode.email}।`)
        : mode.kind === 'form'
          ? L('There are no walk-in appointments: send the application form and documents through the city’s online contact form.', 'सिधै भेट हुँदैन: आवेदन फारम र कागजात सहरको अनलाइन सम्पर्क फारमबाट पठाउनुहोस्।', 'सीधे मुलाक़ात नहीं होती: आवेदन फ़ॉर्म और दस्तावेज़ शहर के ऑनलाइन संपर्क फ़ॉर्म से भेजें।')
          : mode.kind === 'bookOnline'
            ? L('Book an appointment online.', 'अनलाइन समय लिनुहोस्।', 'ऑनलाइन अपॉइंटमेंट बुक करें।')
            : L('We could not confirm how to apply on an official page yet: check the link.', 'कसरी आवेदन दिने भन्ने आधिकारिक पृष्ठमा अझै पुष्टि भएको छैन: लिङ्क हेर्नुहोस्।', 'आवेदन कैसे करें, यह अभी आधिकारिक पेज पर पुष्ट नहीं हुआ है: लिंक देखें।');
  const tail = L(
    'Register your address first. Bring your passport, biometric photo, enrolment certificate, health insurance, Meldebestätigung and proof of money (blocked account). Fees: €100 first permit, €93 extension.',
    'पहिले ठेगाना दर्ता गर्नुहोस्। राहदानी, बायोमेट्रिक फोटो, भर्ना प्रमाणपत्र, स्वास्थ्य बीमा, Meldebestätigung र पैसाको प्रमाण (blocked account) ल्याउनुहोस्। शुल्क: पहिलो अनुमति €१००, नवीकरण €९३।',
    'पहले पता पंजीकृत करें। पासपोर्ट, बायोमेट्रिक फ़ोटो, दाख़िला प्रमाणपत्र, स्वास्थ्य बीमा, Meldebestätigung और पैसे का सबूत (blocked account) लाएं। फ़ीस: पहला परमिट €100, नवीनीकरण €93।',
  );
  const parts = [L(`${office}.`, `${office}।`, `${office}।`), how, ...(extra ? [extra] : []), tail];
  return {
    title: L('Foreigners’ office · Ausländerbehörde', 'विदेशी कार्यालय · Ausländerbehörde', 'विदेशी कार्यालय · Ausländerbehörde'),
    body: L(parts.map((p) => p.en).join(' '), parts.map((p) => p.ne).join(' '), parts.map((p) => p.hi).join(' ')),
    url,
  };
}

export const MBE_KIND = L('Migration advice', 'आप्रवासन सल्लाह', 'प्रवासन सलाह');
export const mbeAdults = L('Free migration counselling for adults (27+).', 'वयस्क (२७+) का लागि निःशुल्क आप्रवासन परामर्श।', 'वयस्कों (27+) के लिए मुफ़्त प्रवासन परामर्श।');
export const jmdYoung = L('Free counselling for young migrants aged 12–27.', '१२–२७ वर्षका युवा आप्रवासीका लागि निःशुल्क परामर्श।', '12–27 साल के युवा प्रवासियों के लिए मुफ़्त परामर्श।');

export function budget(rent: RentBasis): NonNullable<City['budget']> {
  const label = rent.kind === 'average'
    ? L('Rent (room in a shared flat, Germany average)', 'भाडा (साझा फ्ल्याटमा कोठा, जर्मनीको औसत)', 'किराया (साझा फ़्लैट में कमरा, जर्मनी का औसत)')
    : L('Rent (room in a shared flat)', 'भाडा (साझा फ्ल्याटमा कोठा)', 'किराया (साझा फ़्लैट में कमरा)');
  return [
    { label, value: rentValue(rent) },
    { label: L('Health insurance (student rate, example TK)', 'स्वास्थ्य बीमा (विद्यार्थी दर, उदाहरण TK)', 'स्वास्थ्य बीमा (छात्र दर, उदाहरण TK)'), value: 141 },
    { label: L('Food, transport, study materials and everyday costs (BAföG basic need)', 'खाना, यातायात, पढाइ सामग्री र दैनिक खर्च (BAföG आधारभूत आवश्यकता)', 'खाना, परिवहन, पढ़ाई का सामान और रोज़मर्रा का ख़र्च (BAföG मूल ज़रूरत)'), value: 475 },
    { label: L('Broadcasting fee (per flat)', 'प्रसारण शुल्क (प्रति फ्ल्याट)', 'प्रसारण शुल्क (प्रति फ़्लैट)'), value: 18 },
  ];
}

export const BUDGET_SOURCES_NRW: Source[] = [S.tkStudents, S.bafoegNeeds, S.rundfunkPayment];

/** The standard places list, with the foreigners' office replaced by a checked entry. */
export function placesWith(name: string, immigration: { name: string; address?: string; url?: string }): NonNullable<City['places']> {
  return cityPlaces(name).map((p) =>
    p.kind === 'immigration'
      ? { kind: 'immigration' as const, name: immigration.name, ...(immigration.address ? { address: immigration.address } : {}), ...(immigration.url ? { url: immigration.url } : {}), mapUrl: mapSearch(immigration.address ?? immigration.name) }
      : p,
  );
}
