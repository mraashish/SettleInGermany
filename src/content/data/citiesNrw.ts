/**
 * North Rhine-Westphalia: hand-written pages for Köln, Düsseldorf, Dortmund, Essen, Duisburg,
 * Bochum, Wuppertal, Bielefeld, Bonn and Münster, researched with the City Research Playbook
 * on 27 Nov 2026. All ten are kreisfreie Städte, so each city runs its own foreigners' office.
 * Addresses only where an official or university page confirmed them; everything else links
 * to a map search. Rents: the city's WG-room figure where one exists, else the Germany average.
 * Research notes, sources and open items: docs in the project (cities/<city>/<city>-research.md).
 */
import type { City, Source } from '../types';
import { mapSearch, RENT_SOURCES } from './cities';
import { citySlug } from '../germanCities';
import {
  budget, BUDGET_SOURCES_NRW, dormFact, feeFact, foreignersAppointment, jmdYoung, MBE_KIND, mbeAdults, NRW_CHECKED,
  placesWith, registerAppointment, type RentBasis, rentFact, SN, ticketFact,
} from './nrwKit';
import { L } from './util';

const SPRING_2026 = L('spring 2026', 'वसन्त २०२६', 'वसंत 2026');
const EMPIRICA_WINTER = L('empirica, winter semester 2026/27', 'empirica, जाडो सेमेस्टर २०२६/२७', 'empirica, शीतकालीन सेमेस्टर 2026/27');

interface Spec {
  name: string;
  rent: RentBasis;
  rentSource: Source;
  facts: City['facts'];
  appointments: City['appointments'];
  community: City['community'];
  immigration: { name: string; address?: string; url?: string };
  sources: Source[];
}

function nrwCity(x: Spec): City {
  return {
    slug: citySlug(x.name),
    name: x.name,
    lastVerified: NRW_CHECKED,
    facts: [rentFact(x.rent), ...x.facts, ticketFact],
    appointments: x.appointments,
    community: x.community,
    places: placesWith(x.name, x.immigration),
    budget: budget(x.rent),
    sources: [...x.sources, x.rentSource, ...BUDGET_SOURCES_NRW],
  };
}

const MMI = { title: RENT_SOURCES.mmi2026.title, url: RENT_SOURCES.mmi2026.url };
const MMI_ESTIMATE = { title: RENT_SOURCES.studisEstimate.title, url: RENT_SOURCES.studisEstimate.url };

/* ── Köln ─────────────────────────────────────────────────────────────── */
const SK = {
  permit: { title: 'Stadt Köln — Aufenthaltserlaubnis zu Studienzwecken', url: 'https://www.stadt-koeln.de/service/produkt/aufenthaltserlaubnis-zu-studienzwecken-1' },
  innenstadt: { title: 'Stadt Köln — Bezirksausländeramt Innenstadt', url: 'https://www.stadt-koeln.de/service/adressen/bezirksauslaenderamt-innenstadt' },
  thFees: { title: 'TH Köln — Semester fees', url: 'https://th-koeln.de/en/academics/fees_139604.php' },
  dorm: { title: 'DAAD — Kölner Studierendenwerk, Wohnheim Luxemburger Straße 124-136', url: 'https://www.daad.de/de/in-deutschland-studieren/leben-in-deutschland/wohnheimfinder/detail/wohnheim-luxemburger-strasse-124-136-koeln/?df-id=643' },
  caritas: { title: 'Caritas Köln — Fachdienst für Integration und Migration', url: 'https://www.caritas.de/adressen/fachdienst-fuer-integration-und-migration/51103-koeln/104323' },
} satisfies Record<string, Source>;

const koeln = nrwCity({
  name: 'Köln',
  rent: { kind: 'survey', value: 630, when: EMPIRICA_WINTER },
  rentSource: SN.empiricaWinter,
  facts: [
    feeFact('TH Köln', '352.70'),
    dormFact('328–431', 'Luxemburger Straße', L('apply one or two semesters ahead', 'एक–दुई सेमेस्टर अगाडि आवेदन दिनुहोस्', 'एक–दो सेमेस्टर पहले आवेदन करें')),
  ],
  appointments: [
    registerAppointment('Kundenzentrum (Stadt Köln)', 'unknown', mapSearch('Kundenzentrum Köln')),
    foreignersAppointment('Stadt Köln, Ausländeramt', { kind: 'online' }, SK.permit.url, L(
      'Your district office (Bezirksausländeramt) depends on your postcode. City centre (50667–50679): Ludwigstraße 8, 50667 Köln, phone 0221 221-94281, Mon–Fri 8–12.',
      'तपाईंको जिल्ला कार्यालय (Bezirksausländeramt) पोस्टकोडअनुसार हुन्छ। सहरको केन्द्र (50667–50679): Ludwigstraße 8, 50667 Köln, फोन 0221 221-94281, सोम–शुक्र ८–१२।',
      'आपका ज़िला कार्यालय (Bezirksausländeramt) आपके पोस्टकोड पर निर्भर है। शहर का केंद्र (50667–50679): Ludwigstraße 8, 50667 Köln, फ़ोन 0221 221-94281, सोम–शुक्र 8–12।',
    )),
  ],
  community: [{
    name: 'Caritas Köln — Fachdienst für Integration und Migration',
    kind: MBE_KIND,
    description: L('Free counselling on residence, work and everyday life for migrants.', 'आप्रवासीका लागि बसोबास, काम र दैनिक जीवनबारे निःशुल्क परामर्श।', 'प्रवासियों के लिए निवास, काम और रोज़मर्रा की ज़िंदगी पर मुफ़्त परामर्श।'),
    address: 'Bertramstraße 12-22, 51103 Köln',
    phone: '+49 221 98577417',
    url: SK.caritas.url,
  }],
  immigration: { name: 'Bezirksausländeramt Innenstadt (postcodes 50667–50679)', address: 'Ludwigstraße 8, 50667 Köln', url: SK.innenstadt.url },
  sources: [SK.permit, SK.innenstadt, SK.thFees, SK.dorm, SK.caritas],
});

/* ── Düsseldorf ───────────────────────────────────────────────────────── */
const SD = {
  foreigners: { title: 'Landeshauptstadt Düsseldorf — Ausländerbehörde', url: 'https://www.duesseldorf.de/auslaenderamt' },
  permit: { title: 'service.duesseldorf.de — Aufenthaltserlaubnis', url: 'https://service.duesseldorf.de/suche/-/vr-bis-detail/dienstleistung/189/show' },
  hhuPermit: { title: 'Heinrich Heine University — Residence permit', url: 'https://uni-duesseldorf.de/en/international/translate-to-english-internationale-studierende/translate-to-english-begleitung-ab-zulassung/residence-permit' },
  dorm: { title: 'DAAD — Studierendenwerk Düsseldorf, Wohnanlage Universitätsstraße 60-82', url: 'https://www.daad.de/de/in-deutschland-studieren/leben-in-deutschland/wohnheimfinder/detail/wohnanlage-universitaetsstrasse-60-82-duesseldorf/?df-id=667' },
  mbe: { title: 'Multikulturelles Forum — MBE Düsseldorf (PDF)', url: 'https://www.multikulti-forum.de/system/files/document/240509_MBE_Duesseldorf.pdf' },
  ticket: { title: 'Rheinbahn — Deutschlandticket', url: 'https://www.rheinbahn.com/deutschlandticket-new' },
} satisfies Record<string, Source>;

const duesseldorf = nrwCity({
  name: 'Düsseldorf',
  rent: { kind: 'survey', value: 630, when: SPRING_2026 },
  rentSource: MMI,
  facts: [
    dormFact('320–360', 'Universitätsstraße 60-82', L('deposit three months’ rent', 'धरौटी तीन महिनाको भाडा', 'जमानत तीन महीने का किराया')),
    { label: L('Foreigners’ office phone', 'विदेशी कार्यालय फोन', 'विदेशी कार्यालय फ़ोन'), value: L('0211 89-21020', '0211 89-21020', '0211 89-21020') },
  ],
  appointments: [
    registerAppointment('Bürgerbüro (Stadt Düsseldorf)', 'unknown', mapSearch('Bürgerbüro Düsseldorf')),
    foreignersAppointment('Kommunale Ausländerbehörde, Erkrather Straße 377–389, 40231 Düsseldorf', { kind: 'online' }, SD.foreigners.url, L(
      'Applications by email are no longer accepted. Fees are paid by card (EC) only.',
      'इमेलबाट आवेदन अब लिइँदैन। शुल्क कार्ड (EC) बाट मात्र तिर्न मिल्छ।',
      'ईमेल से आवेदन अब नहीं लिए जाते। फ़ीस केवल कार्ड (EC) से दी जाती है।',
    )),
  ],
  community: [{
    name: 'Multikulturelles Forum — Migrationsberatung (MBE)',
    kind: MBE_KIND,
    description: L(`${mbeAdults.en} English, French, Arabic. Mon–Thu 9–15, Wed 9–12:30.`, `${mbeAdults.ne} अंग्रेजी, फ्रेन्च, अरबी। सोम–बिहि ९–१५, बुध ९–१२:३०।`, `${mbeAdults.hi} अंग्रेज़ी, फ़्रेंच, अरबी। सोम–गुरु 9–15, बुध 9–12:30।`),
    address: 'Erkrather Straße 347, 40231 Düsseldorf',
    url: SD.mbe.url,
  }],
  immigration: { name: 'Kommunale Ausländerbehörde Düsseldorf', address: 'Erkrather Straße 377–389, 40231 Düsseldorf', url: SD.foreigners.url },
  sources: [SD.foreigners, SD.permit, SD.hhuPermit, SD.dorm, SD.mbe, SD.ticket],
});

/* ── Dortmund ─────────────────────────────────────────────────────────── */
const SDo = {
  tuFlyer: { title: 'TU Dortmund — Flyer for international students (PDF, Oct 2020)', url: 'https://international.tu-dortmund.de/storages/international/r/Downloads/Soziale_Beratung/Flyer_Internationale_Studierende.pdf' },
  dorm: { title: 'DAAD — Studierendenwerk Dortmund, Wohnheim Meitnerweg 3-16', url: 'https://www.daad.de/de/in-deutschland-studieren/leben-in-deutschland/wohnheimfinder/detail/wohnheim-meitnerweg-3-16-dortmund?df-id=697' },
  counselling: { title: 'Stadt Dortmund — Migrationsberatung und Jugendmigrationsdienste', url: 'https://www.dortmund.de/themen/integration/migrationsberatung-und-jugendmigrationsdienste/' },
  ticket: { title: 'DSW21 — Deutschlandticket (PDF, Jan 2026)', url: 'https://www.bus-und-bahn.de/fileadmin/user_upload/dokumente_2026/broschueren/broschuere_d-ticket.pdf' },
} satisfies Record<string, Source>;

const dortmund = nrwCity({
  name: 'Dortmund',
  rent: { kind: 'estimate', value: 446 },
  rentSource: MMI_ESTIMATE,
  facts: [dormFact('341–442', 'Meitnerweg, Ostenbergstraße', L('deposit €700', 'धरौटी €७००', 'जमानत €700'))],
  appointments: [
    registerAppointment('Bürgerdienste (Stadt Dortmund)', 'unknown', mapSearch('Bürgerdienste Dortmund')),
    foreignersAppointment('Dienstleistungszentrum für Visa-Angelegenheiten, ausländische Studierende und Fachkräfte (Stadt Dortmund)', { kind: 'email', email: 'studententeam@stadtdo.de' }, SDo.tuFlyer.url, L(
      'The permit card takes about 4–6 weeks. This comes from a 2020 university flyer: check the city’s page before you go.',
      'अनुमति कार्ड आउन करिब ४–६ हप्ता लाग्छ। यो २०२० को विश्वविद्यालय पर्चाबाट हो: जानुअघि सहरको पृष्ठ जाँच्नुहोस्।',
      'परमिट कार्ड में लगभग 4–6 हफ़्ते लगते हैं। यह 2020 के विश्वविद्यालय पर्चे से है: जाने से पहले शहर का पेज देखें।',
    )),
  ],
  community: [
    { name: 'AWO Dortmund — Migrationsberatung (MBE) and Jugendmigrationsdienst', kind: MBE_KIND, description: L(`${mbeAdults.en} ${jmdYoung.en}`, `${mbeAdults.ne} ${jmdYoung.ne}`, `${mbeAdults.hi} ${jmdYoung.hi}`), address: 'Klosterstr. 8-10, 44135 Dortmund', url: SDo.counselling.url },
    { name: 'Caritas Dortmund — Migrationsberatung', kind: MBE_KIND, description: mbeAdults, address: 'Osterlandwehr 12-14, 44145 Dortmund', url: SDo.counselling.url },
  ],
  immigration: { name: 'Ausländerbehörde Dortmund' },
  sources: [SDo.tuFlyer, SDo.dorm, SDo.counselling, SDo.ticket],
});

/* ── Essen and Duisburg (Universität Duisburg-Essen) ─────────────────── */
const SU = {
  abh: { title: 'University of Duisburg-Essen — Appointments with the foreigners’ office', url: 'https://www.uni-due.de/international/abh.php' },
  registration: { title: 'University of Duisburg-Essen — Registration and residence permit', url: 'https://www.uni-due.de/scies/registration' },
  fee: { title: 'University of Duisburg-Essen — Sozial- und Studierendenschaftsbeitrag', url: 'https://www.uni-due.de/studierendensekretariat/sozial_studierendenschaftsbeitrag.shtml' },
} satisfies Record<string, Source>;

const UDE_BOOKING = L(
  'Students of the University of Duisburg-Essen get help with appointments from the university’s international office.',
  'University of Duisburg-Essen का विद्यार्थीलाई विश्वविद्यालयको अन्तर्राष्ट्रिय कार्यालयले समय लिन मद्दत गर्छ।',
  'University of Duisburg-Essen के छात्रों को विश्वविद्यालय का अंतरराष्ट्रीय कार्यालय अपॉइंटमेंट में मदद करता है।',
);

const SE = {
  dorm: { title: 'DAAD — Studierendenwerk Essen-Duisburg, Wohnheim Tiegelstraße 23', url: 'https://www.daad.de/de/in-deutschland-studieren/leben-in-deutschland/wohnheimfinder/detail/wohnheim-tiegelstrasse-23-duisburg/?df-id=1155' },
  awo: { title: 'AWO Essen — Fachdienste Migration und Integration (PDF)', url: 'https://www.awo-essen.de/fileadmin/awo/downloadpool/Rat_Hilfe/AWO_Flyer_Fachdienste-Migration-Integration.pdf' },
} satisfies Record<string, Source>;

const essen = nrwCity({
  name: 'Essen',
  rent: { kind: 'estimate', value: 435 },
  rentSource: MMI_ESTIMATE,
  facts: [feeFact('Universität Duisburg-Essen', '367.80'), dormFact('463–530', 'Tiegelstraße 23')],
  appointments: [
    registerAppointment('Bürgeramt (Stadt Essen)', { phone: '0201 88 38883' }, SU.abh.url),
    foreignersAppointment('Ausländerbehörde Essen, Schederhofstr. 45, 45121 Essen', { kind: 'bookOnline' }, SU.abh.url, UDE_BOOKING),
  ],
  community: [{ name: 'AWO Essen — Migrationsberatung (MBE)', kind: MBE_KIND, description: mbeAdults, address: 'Holsterhauser Platz 2, 45147 Essen', phone: '+49 201 18970', url: SE.awo.url }],
  immigration: { name: 'Ausländerbehörde Essen', address: 'Schederhofstr. 45, 45121 Essen', url: SU.registration.url },
  sources: [SU.abh, SU.registration, SU.fee, SE.dorm, SE.awo, SN.vrrTicket],
});

const SDu = {
  booking: { title: 'Stadt Duisburg — Terminvereinbarung Bürgerservice', url: 'https://www.duisburg.de/allgemein/fachbereiche/90/terminvereinbarung-buergerservice.php' },
  forms: { title: 'Stadt Duisburg — Immigration office forms for students', url: 'https://duisburg.de/microsites/wissenschaft/iii.-studi-leben-in-duisburg/studi-leben-in-du/internationales/duisburg-immigration-office-formulare.php' },
  dorm: { title: 'DAAD — Studierendenwerk Essen-Duisburg, Wohnheim Kammerstraße 206-208', url: 'https://www.daad.de/de/in-deutschland-studieren/leben-in-deutschland/wohnheimfinder/detail/wohnheim-kammerstrasse-206-208-duisburg/?df-id=705' },
  counselling: { title: 'Stadt Duisburg — Beratungsstellen Integrationsarbeit (PDF, Feb 2025)', url: 'https://duisburg.de/allgemein/fachbereiche/ukraine/faq-fuer_ukrainische_fluechtlinge.php.media/269922/Beratungsstellen-Integrationsarbeit-Stand-17-02-25.pdf' },
} satisfies Record<string, Source>;

const duisburg = nrwCity({
  name: 'Duisburg',
  rent: { kind: 'estimate', value: 420 },
  rentSource: MMI_ESTIMATE,
  facts: [feeFact('Universität Duisburg-Essen', '367.80'), dormFact('388–418', 'Kammerstraße 206-208', L('deposit €850', 'धरौटी €८५०', 'जमानत €850'))],
  appointments: [
    registerAppointment('Bürgerservice (Stadt Duisburg)', 'online', SDu.booking.url),
    foreignersAppointment('Ausländerbehörde Duisburg', { kind: 'bookOnline' }, SU.abh.url, UDE_BOOKING),
  ],
  community: [
    { name: 'Caritas Duisburg — Migrationsberatung (MBE)', kind: MBE_KIND, description: mbeAdults, address: 'Grünstr. 12, 47051 Duisburg', phone: '+49 203 2865663', url: SDu.counselling.url },
    { name: 'AWO Integrations gGmbH — Jugendmigrationsdienst', kind: MBE_KIND, description: jmdYoung, address: 'Friedensstr. 1, 47053 Duisburg', phone: '+49 203 44070955', url: SDu.counselling.url },
  ],
  immigration: { name: 'Ausländerbehörde Duisburg', url: SDu.forms.url },
  sources: [SU.abh, SU.registration, SDu.booking, SDu.forms, SU.fee, SDu.dorm, SDu.counselling, SN.vrrTicket],
});

/* ── Bochum ───────────────────────────────────────────────────────────── */
const SBo = {
  residence: { title: 'Bochum University of Applied Sciences — Residence permit', url: 'https://www.hochschule-bochum.de/en/international/studying-at-bo-uas/living-in-germany/residence' },
  rubDocs: { title: 'Ruhr University Bochum — Documents for a study residence permit (PDF)', url: 'https://international.ruhr-uni-bochum.de/sites/international.ruhr-uni-bochum.de/files/2024-09/Documents%20Studying.pdf' },
  fee: { title: 'Ruhr University Bochum — Re-registration winter semester 2026/27', url: 'https://news.rub.de/english/2026-07-14-winter-semester-2026/27-4-things-students-need-know-about-re-registration' },
  dorm: { title: 'DAAD — Akafö, Wohnheim Markstraße 105', url: 'https://www.daad.de/de/in-deutschland-studieren/leben-in-deutschland/wohnheimfinder/detail/wohnheim-markstrasse-105-bochum/?df-id=711' },
} satisfies Record<string, Source>;

const bochum = nrwCity({
  name: 'Bochum',
  rent: { kind: 'survey', value: 385, when: SPRING_2026 },
  rentSource: MMI,
  facts: [feeFact('Ruhr-Universität Bochum', '380.00'), dormFact('300–360', 'Akafö, Markstraße 105', L('no waiting list', 'प्रतीक्षा सूची छैन', 'कोई प्रतीक्षा सूची नहीं'))],
  appointments: [
    registerAppointment('Bürgerbüro (Stadt Bochum)', 'unknown', mapSearch('Bürgerbüro Bochum')),
    foreignersAppointment('Ausländerbehörde Bochum, Rathaus, Willy-Brandt-Platz 2-6, 44777 Bochum', { kind: 'bookOnline' }, SBo.residence.url, L(
      'Book 8–12 weeks before your visa ends. If no slot is free online, email the office and keep the reply as proof.',
      'भिसा सकिनुभन्दा ८–१२ हप्ता अगाडि समय लिनुहोस्। अनलाइन समय खाली नभए कार्यालयलाई इमेल गर्नुहोस् र जवाफ प्रमाणका रूपमा राख्नुहोस्।',
      'वीज़ा ख़त्म होने से 8–12 हफ़्ते पहले अपॉइंटमेंट लें। ऑनलाइन कोई समय ख़ाली न हो तो कार्यालय को ईमेल करें और जवाब सबूत के तौर पर रखें।',
    )),
  ],
  community: [],
  immigration: { name: 'Ausländerbehörde Bochum (Rathaus)', address: 'Willy-Brandt-Platz 2-6, 44777 Bochum', url: SBo.residence.url },
  sources: [SBo.residence, SBo.rubDocs, SBo.fee, SBo.dorm, SN.vrrTicket],
});

/* ── Wuppertal ────────────────────────────────────────────────────────── */
const SW = {
  arriving: { title: 'University of Wuppertal — Arriving in Wuppertal', url: 'https://www.uni-wuppertal.de/en/international/international-research/welcome-services-for-international-researchers/arriving-in-wuppertal' },
  contact: { title: 'Stadt Wuppertal — Zuwanderung und Integration, contact form', url: 'https://www.wuppertal.de/microsite/integrationsportal/global/kontakt.php' },
  dorm: { title: 'DAAD — Hochschul-Sozialwerk Wuppertal, Wohnanlage Albert-Einstein-Str. 4-12', url: 'https://www.daad.de/de/in-deutschland-studieren/leben-in-deutschland/wohnheimfinder/detail/wohnanlage-albert-einstein-str-4-12-wuppertal/?df-id=886' },
} satisfies Record<string, Source>;

const wuppertal = nrwCity({
  name: 'Wuppertal',
  rent: { kind: 'average' },
  rentSource: SN.empiricaWinter,
  facts: [dormFact('235–264', 'Albert-Einstein-Str.', L('apply by 15 Aug (winter) or 15 Feb (summer)', '१५ अगस्ट (जाडो) वा १५ फेब्रुअरी (गर्मी) सम्म आवेदन दिनुहोस्', '15 अगस्त (शीतकालीन) या 15 फ़रवरी (ग्रीष्म) तक आवेदन करें'))],
  appointments: [
    registerAppointment('Service Center, Steinweg 20, 42275 Wuppertal', 'online', SW.arriving.url),
    foreignersAppointment('Stadt Wuppertal, Zuwanderung und Integration, Friedrich-Engels-Allee 28, 42103 Wuppertal', { kind: 'form' }, SW.contact.url),
  ],
  community: [],
  immigration: { name: 'Ausländerbehörde Wuppertal (Zuwanderung und Integration)', address: 'Friedrich-Engels-Allee 28, 42103 Wuppertal', url: SW.contact.url },
  sources: [SW.arriving, SW.contact, SW.dorm, SN.vrrTicket],
});

/* ── Bielefeld ────────────────────────────────────────────────────────── */
const SBi = {
  arrival: { title: 'Bielefeld University — After arrival', url: 'https://www.uni-bielefeld.de/international/come-in/organisation/nach-ankunft/' },
  fee: { title: 'Bielefeld University — Re-registration and semester fee', url: 'https://www.uni-bielefeld.de/studium/studierende/studienorganisation/rueckmeldung/' },
  dorm: { title: 'DAAD — Studierendenwerk Bielefeld, Wohnheim Morgenbreede 29-33', url: 'https://www.daad.de/de/in-deutschland-studieren/leben-in-deutschland/wohnheimfinder/detail/wohnheim-morgenbreede-29-33-bielefeld/?df-id=819' },
  caritas: { title: 'Caritas Bielefeld — Fachdienst für Integration und Migration', url: 'https://www.caritas.de/adressen/caritasverband-bielefeld-e.-v/fachdienst-fuer-integration-und-migration/33602-bielefeld/100880' },
} satisfies Record<string, Source>;

const bielefeld = nrwCity({
  name: 'Bielefeld',
  rent: { kind: 'survey', value: 375, when: SPRING_2026 },
  rentSource: MMI,
  facts: [feeFact('Universität Bielefeld', '351.65'), dormFact('261–308', 'Morgenbreede 29-33', L('expect a waiting time', 'प्रतीक्षा गर्नुपर्ने हुन्छ', 'इंतज़ार करना पड़ता है'))],
  appointments: [
    registerAppointment('Bürgerberatung im Rathaus, Niederwall 27, 33602 Bielefeld', 'online', SBi.arrival.url),
    foreignersAppointment('Ausländerbehörde Bielefeld', { kind: 'bookOnline' }, SBi.arrival.url, L(
      'The university’s Infopunkt International checks your documents beforehand, Mon–Fri 11–13.',
      'विश्वविद्यालयको Infopunkt International ले पहिले नै कागजात जाँच्छ, सोम–शुक्र ११–१३।',
      'विश्वविद्यालय का Infopunkt International पहले से दस्तावेज़ जांचता है, सोम–शुक्र 11–13।',
    )),
  ],
  community: [{
    name: 'Caritas Bielefeld — Fachdienst für Integration und Migration',
    kind: MBE_KIND,
    description: L('Free counselling on residence, work and everyday life for migrants.', 'आप्रवासीका लागि बसोबास, काम र दैनिक जीवनबारे निःशुल्क परामर्श।', 'प्रवासियों के लिए निवास, काम और रोज़मर्रा की ज़िंदगी पर मुफ़्त परामर्श।'),
    address: 'Turnerstraße 4, 33602 Bielefeld',
    phone: '+49 521 32980457',
    url: SBi.caritas.url,
  }],
  immigration: { name: 'Ausländerbehörde Bielefeld', url: SBi.arrival.url },
  sources: [SBi.arrival, SBi.fee, SBi.dorm, SBi.caritas],
});

/* ── Bonn ─────────────────────────────────────────────────────────────── */
const SBn = {
  permit: { title: 'Bundesstadt Bonn — Aufenthaltstitel', url: 'https://www.bonn.de/vv/produkte/Aufenthaltstitel.php' },
  uniOrg: { title: 'University of Bonn — Organisational matters for international students', url: 'https://www.uni-bonn.de/de/studium/internationale-studierende/organisatorisches' },
  fee: { title: 'University of Bonn — Costs', url: 'https://www.uni-bonn.de/en/studying/application-admission-and-enrollment/costs' },
  dorm: { title: 'DAAD — Studierendenwerk Bonn, Wohnheim Endenicher Allee 37', url: 'https://www.daad.de/de/in-deutschland-studieren/leben-in-deutschland/wohnheimfinder/detail/wohnheim-endenicher-allee-37-bonn/?df-id=485' },
  mbe: { title: 'guterstart.nrw — Migrationsberatung für erwachsene Zugewanderte, Bonn', url: 'https://www.guterstart.nrw.de/fhiangebot/exportpdf/id/45008' },
} satisfies Record<string, Source>;

const bonn = nrwCity({
  name: 'Bonn',
  rent: { kind: 'survey', value: 510, when: SPRING_2026 },
  rentSource: MMI,
  facts: [
    feeFact('Universität Bonn', '363.07'),
    dormFact('255–294', 'Endenicher Allee 37'),
    { label: L('Foreigners’ office phone', 'विदेशी कार्यालय फोन', 'विदेशी कार्यालय फ़ोन'), value: L('0228 776000 · Mon, Tue, Fri 8–12, Thu 8–12 and 14–17:30', '0228 776000 · सोम, मंगल, शुक्र ८–१२, बिहि ८–१२ र १४–१७:३०', '0228 776000 · सोम, मंगल, शुक्र 8–12, गुरु 8–12 और 14–17:30') },
  ],
  appointments: [
    registerAppointment('Bürgeramt (Bundesstadt Bonn)', 'online', SBn.uniOrg.url),
    foreignersAppointment('Ausländeramt Bonn, Am Propsthof 10, 53121 Bonn', { kind: 'online' }, SBn.permit.url, L(
      'You get a list of documents by email or post. The permit card takes about 6–8 weeks.',
      'कागजातको सूची इमेल वा हुलाकबाट आउँछ। अनुमति कार्ड आउन करिब ६–८ हप्ता लाग्छ।',
      'दस्तावेज़ों की सूची ईमेल या डाक से आती है। परमिट कार्ड में लगभग 6–8 हफ़्ते लगते हैं।',
    )),
  ],
  community: [{
    name: 'Bund der Vertriebenen — Migrationsberatung (MBE)',
    kind: MBE_KIND,
    description: L(`${mbeAdults.en} By appointment.`, `${mbeAdults.ne} समय लिएर।`, `${mbeAdults.hi} अपॉइंटमेंट से।`),
    address: 'Siegburger Straße 73, 53229 Bonn',
    phone: '+49 228 464204',
    url: SBn.mbe.url,
  }],
  immigration: { name: 'Ausländeramt Bonn', address: 'Am Propsthof 10, 53121 Bonn', url: SBn.permit.url },
  sources: [SBn.permit, SBn.uniOrg, SBn.fee, SBn.dorm, SBn.mbe],
});

/* ── Münster ──────────────────────────────────────────────────────────── */
const SM = {
  permit: { title: 'Stadt Münster — Aufenthaltsrecht während des Studiums', url: 'https://www.stadt-muenster.de/aufenthaltsrecht/studium-und-promotion/waehrend-des-studiums' },
  request: { title: 'Stadt Münster — Terminanfrage Aufenthaltsrecht', url: 'https://www.stadt-muenster.de/aufenthaltsrecht/terminanfrage' },
  fee: { title: 'University of Münster — Semester fee', url: 'https://www.uni-muenster.de/studium/en/orga/studienverwaltung/semesterbeitrag.shtml' },
  dorm: { title: 'DAAD — Studierendenwerk Münster, Wohnanlage Horstmarer Landweg 250-262', url: 'https://www.daad.de/de/in-deutschland-studieren/leben-in-deutschland/wohnheimfinder/detail/wohnanlage-horstmarer-landweg-250-262-muenster/?df-id=680' },
  mbe: { title: 'Stadt Münster — Allgemeine Migrationsberatungsstellen (PDF)', url: 'https://www.stadt-muenster.de/fileadmin/user_upload/stadt-muenster/36_migration_integration/Allgemeine_Migrationsberatungsstellen.pdf' },
} satisfies Record<string, Source>;

const muenster = nrwCity({
  name: 'Münster',
  rent: { kind: 'estimate', value: 480 },
  rentSource: MMI_ESTIMATE,
  facts: [
    feeFact('Universität Münster', '370.86', L('summer 2027', 'गर्मी २०२७', 'ग्रीष्म 2027')),
    dormFact('288–392', 'Horstmarer Landweg', L('confirm your waiting-list place by email every 30 days', 'प्रतीक्षा सूचीको स्थान हरेक ३० दिनमा इमेलबाट पुष्टि गर्नुहोस्', 'प्रतीक्षा सूची की जगह हर 30 दिन में ईमेल से पुष्टि करें')),
    { label: L('Foreigners’ office phone', 'विदेशी कार्यालय फोन', 'विदेशी कार्यालय फ़ोन'), value: L('0251 492-3636 · Mon, Tue, Fri 9–12, Thu 15–18', '0251 492-3636 · सोम, मंगल, शुक्र ९–१२, बिहि १५–१८', '0251 492-3636 · सोम, मंगल, शुक्र 9–12, गुरु 15–18') },
  ],
  appointments: [
    registerAppointment('Bürgerbüro (Stadt Münster)', 'unknown', mapSearch('Bürgerbüro Münster')),
    foreignersAppointment('Stadt Münster, Amt für Migration und Integration, Stadthaus 2, Ludgeriplatz 4, 48151 Münster', { kind: 'bookOnline' }, SM.request.url),
  ],
  community: [{
    name: 'Caritas Münster — Migrationsdienst',
    kind: MBE_KIND,
    description: L('Free counselling on residence, work and everyday life for migrants.', 'आप्रवासीका लागि बसोबास, काम र दैनिक जीवनबारे निःशुल्क परामर्श।', 'प्रवासियों के लिए निवास, काम और रोज़मर्रा की ज़िंदगी पर मुफ़्त परामर्श।'),
    phone: '+49 251 53009769',
    url: SM.mbe.url,
  }],
  immigration: { name: 'Amt für Migration und Integration (Stadthaus 2)', address: 'Ludgeriplatz 4, 48151 Münster', url: SM.permit.url },
  sources: [SM.permit, SM.request, SM.fee, SM.dorm, SM.mbe],
});

export const nrwCities: City[] = [koeln, duesseldorf, dortmund, essen, duisburg, bochum, wuppertal, bielefeld, bonn, muenster];
