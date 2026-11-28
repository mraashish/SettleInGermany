import type { Localized } from './types';

/**
 * Daily survival-German lessons: 4 phrases + 1 tip each, about 5 minutes with the
 * quiz. Bundled with the app so they work offline. `say` is a Devanagari guide to
 * the sound (shared by Nepali and Hindi readers); the play button gives the real German.
 */
export interface LessonPhrase {
  de: string;
  say: string;
  meaning: Required<Localized>;
}

export interface Lesson {
  id: string;
  topic: Required<Localized>;
  phrases: LessonPhrase[];
  tip: Required<Localized>;
}

const p = (de: string, say: string, en: string, ne: string, hi: string): LessonPhrase => ({ de, say, meaning: { en, ne, hi } });

export const LESSONS: Lesson[] = [
  {
    id: 'office-basics',
    topic: { en: 'At any office', ne: 'जुनसुकै कार्यालयमा', hi: 'किसी भी दफ़्तर में' },
    phrases: [
      p('Guten Tag, ich habe einen Termin.', 'गुटेन टाग, इश हाबे आइनेन टेर्मिन', 'Good day, I have an appointment.', 'नमस्ते, मेरो अपोइन्टमेन्ट छ।', 'नमस्ते, मेरा अपॉइंटमेंट है।'),
      p('Sprechen Sie Englisch?', 'श्प्रेशेन ज़ी एङ्लिश?', 'Do you speak English?', 'तपाईं अंग्रेजी बोल्नुहुन्छ?', 'क्या आप अंग्रेज़ी बोलते हैं?'),
      p('Können Sie das bitte wiederholen?', 'क्योनेन ज़ी दास बिटे वीडरहोलेन?', 'Could you repeat that, please?', 'कृपया फेरि भन्नुहुन्छ?', 'क्या आप कृपया दोबारा बोल सकते हैं?'),
      p('Ich verstehe das nicht.', 'इश फ़रश्टेए दास निश्ट', 'I don’t understand that.', 'मैले बुझिनँ।', 'मुझे यह समझ नहीं आया।'),
    ],
    tip: {
      en: 'Use “Sie” (formal you) with every official, doctor and landlord. “Du” is for friends.',
      ne: 'हरेक अधिकारी, डाक्टर र घरबेटीसँग “Sie” (आदरार्थी तपाईं) प्रयोग गर्नुहोस्। “Du” साथीहरूका लागि हो।',
      hi: 'हर अधिकारी, डॉक्टर और मकान-मालिक से “Sie” (आदरसूचक आप) बोलें। “Du” दोस्तों के लिए है।',
    },
  },
  {
    id: 'anmeldung',
    topic: { en: 'Registering your address (Anmeldung)', ne: 'ठेगाना दर्ता (Anmeldung)', hi: 'पते का पंजीकरण (Anmeldung)' },
    phrases: [
      p('Ich möchte mich anmelden.', 'इश म्योश्टे मिश आनमेल्डेन', 'I would like to register my address.', 'म ठेगाना दर्ता गर्न चाहन्छु।', 'मैं अपना पता रजिस्टर कराना चाहता/चाहती हूँ।'),
      p('Hier ist meine Wohnungsgeberbestätigung.', 'हीअर इस्ट माइने वोनुङ्सगेबरबेश्टेटिगुङ', 'Here is my landlord’s confirmation.', 'यो मेरो घरबेटीको पुष्टि-पत्र हो।', 'यह मेरे मकान-मालिक का पुष्टि-पत्र है।'),
      p('Brauchen Sie meinen Reisepass?', 'ब्राउखेन ज़ी माइनेन राइज़ेपास?', 'Do you need my passport?', 'तपाईंलाई मेरो राहदानी चाहिन्छ?', 'क्या आपको मेरा पासपोर्ट चाहिए?'),
      p('Ich brauche die Meldebescheinigung.', 'इश ब्राउखे दी मेल्डेबेशाइनिगुङ', 'I need the registration certificate.', 'मलाई दर्ता प्रमाणपत्र चाहिन्छ।', 'मुझे पंजीकरण प्रमाणपत्र चाहिए।'),
    ],
    tip: {
      en: 'Keep the Meldebescheinigung safe: the bank, the immigration office and your tax ID all depend on it.',
      ne: 'Meldebescheinigung सुरक्षित राख्नुहोस्: बैंक, विदेशी कार्यालय र कर नम्बर सबै यसमै निर्भर छन्।',
      hi: 'Meldebescheinigung संभालकर रखें: बैंक, विदेशी कार्यालय और टैक्स आईडी सब इसी पर निर्भर हैं।',
    },
  },
  {
    id: 'auslaenderbehoerde',
    topic: { en: 'Immigration office (Ausländerbehörde)', ne: 'विदेशी कार्यालय (Ausländerbehörde)', hi: 'विदेशी कार्यालय (Ausländerbehörde)' },
    phrases: [
      p('Ich möchte meinen Aufenthaltstitel verlängern.', 'इश म्योश्टे माइनेन आउफ़ेन्टहाल्ट्सटिटेल फ़रलेङर्न', 'I would like to extend my residence permit.', 'म मेरो आवास अनुमति थप गर्न चाहन्छु।', 'मैं अपना निवास परमिट बढ़वाना चाहता/चाहती हूँ।'),
      p('Mein Visum läuft bald ab.', 'माइन वीज़ुम लोइफ़्ट बाल्ट आब', 'My visa expires soon.', 'मेरो भिसाको म्याद छिट्टै सकिँदैछ।', 'मेरा वीज़ा जल्द ख़त्म हो रहा है।'),
      p('Welche Unterlagen brauche ich?', 'वेल्शे उन्टरलागेन ब्राउखे इश?', 'Which documents do I need?', 'मलाई कुन कागजात चाहिन्छ?', 'मुझे कौन-से दस्तावेज़ चाहिए?'),
      p('Kann ich eine Fiktionsbescheinigung bekommen?', 'कान इश आइने फ़िक्त्सियोन्सबेशाइनिगुङ बेकोमेन?', 'Can I get a temporary permit certificate?', 'के मैले अस्थायी अनुमति प्रमाणपत्र पाउन सक्छु?', 'क्या मुझे अस्थायी परमिट प्रमाणपत्र मिल सकता है?'),
    ],
    tip: {
      en: 'Apply before your permit runs out. If your appointment is later, ask for a Fiktionsbescheinigung so you stay legal.',
      ne: 'अनुमतिको म्याद सकिनुअघि नै आवेदन दिनुहोस्। अपोइन्टमेन्ट पछि भए, कानुनी रहन Fiktionsbescheinigung माग्नुहोस्।',
      hi: 'परमिट ख़त्म होने से पहले आवेदन करें। अपॉइंटमेंट बाद में हो तो वैध रहने के लिए Fiktionsbescheinigung माँगें।',
    },
  },
  {
    id: 'doctor-call',
    topic: { en: 'Calling the doctor', ne: 'डाक्टरलाई फोन गर्दा', hi: 'डॉक्टर को फ़ोन करना' },
    phrases: [
      p('Ich möchte einen Termin machen.', 'इश म्योश्टे आइनेन टेर्मिन माखेन', 'I would like to make an appointment.', 'म अपोइन्टमेन्ट लिन चाहन्छु।', 'मैं अपॉइंटमेंट लेना चाहता/चाहती हूँ।'),
      p('Ich bin krank.', 'इश बिन क्राङ्क', 'I am sick.', 'म बिरामी छु।', 'मैं बीमार हूँ।'),
      p('Ich habe Fieber.', 'इश हाबे फ़ीबर', 'I have a fever.', 'मलाई ज्वरो आएको छ।', 'मुझे बुख़ार है।'),
      p('Ich bin gesetzlich versichert.', 'इश बिन गेज़ेट्सलिश फ़रज़िशर्ट', 'I have public health insurance.', 'मसँग सार्वजनिक स्वास्थ्य बीमा छ।', 'मेरे पास सरकारी स्वास्थ्य बीमा है।'),
    ],
    tip: {
      en: 'At night or at weekends, call 116 117 for a doctor on duty. For emergencies, call 112.',
      ne: 'राति वा सप्ताहान्तमा ड्युटीमा रहेका डाक्टरका लागि 116 117 मा फोन गर्नुहोस्। आपत्कालमा 112।',
      hi: 'रात में या सप्ताहांत पर ड्यूटी वाले डॉक्टर के लिए 116 117 पर फ़ोन करें। आपातकाल में 112।',
    },
  },
  {
    id: 'doctor-visit',
    topic: { en: 'At the doctor', ne: 'डाक्टरकहाँ', hi: 'डॉक्टर के पास' },
    phrases: [
      p('Es tut hier weh.', 'एस टूट हीअर वे', 'It hurts here.', 'यहाँ दुख्छ।', 'यहाँ दर्द होता है।'),
      p('Seit drei Tagen.', 'ज़ाइट ड्राइ टागेन', 'For three days.', 'तीन दिनदेखि।', 'तीन दिन से।'),
      p('Brauche ich ein Rezept?', 'ब्राउखे इश आइन रेत्सेप्ट?', 'Do I need a prescription?', 'के मलाई प्रेस्क्रिप्सन चाहिन्छ?', 'क्या मुझे पर्चा चाहिए?'),
      p('Ich brauche eine Krankschreibung.', 'इश ब्राउखे आइने क्राङ्कश्राइबुङ', 'I need a sick note.', 'मलाई बिरामी भएको प्रमाण (सिक नोट) चाहिन्छ।', 'मुझे बीमारी का प्रमाणपत्र (सिक नोट) चाहिए।'),
    ],
    tip: {
      en: 'Bring your health insurance card to every visit. Without it, the practice may charge you privately.',
      ne: 'हरेक पटक स्वास्थ्य बीमा कार्ड लैजानुहोस्। नत्र क्लिनिकले निजी रूपमा शुल्क लिन सक्छ।',
      hi: 'हर बार स्वास्थ्य बीमा कार्ड साथ ले जाएँ। नहीं तो क्लिनिक निजी शुल्क ले सकता है।',
    },
  },
  {
    id: 'pharmacy',
    topic: { en: 'At the pharmacy (Apotheke)', ne: 'औषधि पसलमा (Apotheke)', hi: 'दवा की दुकान पर (Apotheke)' },
    phrases: [
      p('Haben Sie etwas gegen Kopfschmerzen?', 'हाबेन ज़ी एट्वास गेगेन कोप्फ़श्मेर्त्सेन?', 'Do you have something for a headache?', 'टाउको दुखेकोमा केही औषधि छ?', 'क्या आपके पास सिरदर्द की कोई दवा है?'),
      p('Wie oft soll ich das nehmen?', 'वी ओफ़्ट ज़ोल इश दास नेमेन?', 'How often should I take this?', 'यो कति पटक खानुपर्छ?', 'यह कितनी बार लेनी है?'),
      p('Ist das rezeptfrei?', 'इस्ट दास रेत्सेप्टफ़्राइ?', 'Can I get this without a prescription?', 'के यो प्रेस्क्रिप्सन बिना पाइन्छ?', 'क्या यह बिना पर्चे के मिलती है?'),
      p('Ich bin allergisch gegen Penicillin.', 'इश बिन आलेर्गिश गेगेन पेनिसिलीन', 'I am allergic to penicillin.', 'मलाई पेनिसिलिनको एलर्जी छ।', 'मुझे पेनिसिलिन से एलर्जी है।'),
    ],
    tip: {
      en: 'Most medicines are sold only in an Apotheke, not in supermarkets. Look for the red “A” sign.',
      ne: 'धेरैजसो औषधि सुपरमार्केटमा होइन, Apotheke मा मात्र पाइन्छ। रातो “A” चिन्ह खोज्नुहोस्।',
      hi: 'ज़्यादातर दवाएँ सुपरमार्केट में नहीं, सिर्फ़ Apotheke में मिलती हैं। लाल “A” का निशान देखें।',
    },
  },
  {
    id: 'flat-viewing',
    topic: { en: 'Looking for a flat', ne: 'कोठा खोज्दा', hi: 'मकान ढूँढते समय' },
    phrases: [
      p('Ist die Wohnung noch frei?', 'इस्ट दी वोनुङ नोख फ़्राइ?', 'Is the flat still available?', 'के कोठा अझै खाली छ?', 'क्या मकान अभी भी ख़ाली है?'),
      p('Wie hoch ist die Warmmiete?', 'वी होख इस्ट दी वार्ममीटे?', 'How much is the rent including heating?', 'तताउनेसमेत भाडा कति हो?', 'हीटिंग समेत किराया कितना है?'),
      p('Wie hoch ist die Kaution?', 'वी होख इस्ट दी काउत्सियोन?', 'How much is the deposit?', 'धरौटी कति हो?', 'जमा-राशि (डिपॉज़िट) कितनी है?'),
      p('Wann kann ich einziehen?', 'वान कान इश आइनत्सीएन?', 'When can I move in?', 'म कहिले सर्न सक्छु?', 'मैं कब शिफ़्ट हो सकता/सकती हूँ?'),
    ],
    tip: {
      en: 'Never pay a deposit before you have seen the flat and signed a contract. Fake listings ask for money first.',
      ne: 'कोठा नहेरी र सम्झौता नगरी कहिल्यै धरौटी नतिर्नुहोस्। नक्कली विज्ञापनले पहिले पैसा माग्छन्।',
      hi: 'मकान देखे और अनुबंध किए बिना कभी डिपॉज़िट न दें। नक़ली विज्ञापन पहले पैसे माँगते हैं।',
    },
  },
  {
    id: 'landlord-problems',
    topic: { en: 'Problems in the flat', ne: 'कोठामा समस्या', hi: 'मकान में समस्या' },
    phrases: [
      p('Die Heizung funktioniert nicht.', 'दी हाइत्सुङ फ़ुङ्क्त्सियोनीर्ट निश्ट', 'The heating isn’t working.', 'हिटर चलेको छैन।', 'हीटिंग काम नहीं कर रही है।'),
      p('Im Bad ist Schimmel.', 'इम बाट इस्ट शिमेल', 'There is mould in the bathroom.', 'बाथरुममा ढुसी लागेको छ।', 'बाथरूम में फफूँद लगी है।'),
      p('Können Sie bitte jemanden schicken?', 'क्योनेन ज़ी बिटे येमान्डेन शिकेन?', 'Could you please send someone?', 'कृपया कसैलाई पठाउन सक्नुहुन्छ?', 'क्या आप कृपया किसी को भेज सकते हैं?'),
      p('Ich schicke Ihnen ein Foto.', 'इश शिके ईनेन आइन फ़ोटो', 'I’ll send you a photo.', 'म तपाईंलाई फोटो पठाउँछु।', 'मैं आपको फ़ोटो भेजता/भेजती हूँ।'),
    ],
    tip: {
      en: 'Report defects to your landlord in writing (email is fine) and keep a copy with the date.',
      ne: 'खराबीबारे घरबेटीलाई लिखित रूपमा (इमेल पनि हुन्छ) जानकारी दिनुहोस् र मितिसहित प्रति राख्नुहोस्।',
      hi: 'ख़राबी की सूचना मकान-मालिक को लिखित में (ईमेल भी चलेगा) दें और तारीख़ के साथ कॉपी रखें।',
    },
  },
  {
    id: 'bank',
    topic: { en: 'At the bank', ne: 'बैंकमा', hi: 'बैंक में' },
    phrases: [
      p('Ich möchte ein Konto eröffnen.', 'इश म्योश्टे आइन कोन्टो एरओफ़्नेन', 'I would like to open an account.', 'म खाता खोल्न चाहन्छु।', 'मैं खाता खोलना चाहता/चाहती हूँ।'),
      p('Ist das Konto kostenlos?', 'इस्ट दास कोन्टो कोस्टेनलोस?', 'Is the account free of charge?', 'के यो खाता निःशुल्क हो?', 'क्या यह खाता मुफ़्त है?'),
      p('Ich habe meine Karte verloren.', 'इश हाबे माइने कार्टे फ़रलोरेन', 'I have lost my card.', 'मेरो कार्ड हरायो।', 'मेरा कार्ड खो गया है।'),
      p('Wie lautet meine IBAN?', 'वी लाउटेट माइने ईबान?', 'What is my IBAN?', 'मेरो IBAN के हो?', 'मेरा IBAN क्या है?'),
    ],
    tip: {
      en: 'Lost card? Call 116 116 any time to block it, then tell your bank.',
      ne: 'कार्ड हरायो? जुनसुकै बेला 116 116 मा फोन गरी ब्लक गर्नुहोस्, अनि बैंकलाई भन्नुहोस्।',
      hi: 'कार्ड खो गया? किसी भी समय 116 116 पर फ़ोन करके ब्लॉक करें, फिर बैंक को बताएँ।',
    },
  },
  {
    id: 'phone-spelling',
    topic: { en: 'On the phone', ne: 'फोनमा', hi: 'फ़ोन पर' },
    phrases: [
      p('Wie bitte?', 'वी बिटे?', 'Sorry, what did you say?', 'माफ गर्नुहोस्, के भन्नुभयो?', 'माफ़ कीजिए, आपने क्या कहा?'),
      p('Langsamer, bitte.', 'लाङ्ज़ामर, बिटे', 'More slowly, please.', 'अलि बिस्तारै, कृपया।', 'थोड़ा धीरे, कृपया।'),
      p('Können Sie das buchstabieren?', 'क्योनेन ज़ी दास बूखश्टाबीरेन?', 'Can you spell that?', 'के तपाईं हिज्जे गरेर भन्न सक्नुहुन्छ?', 'क्या आप इसकी स्पेलिंग बता सकते हैं?'),
      p('Ich rufe später zurück.', 'इश रूफ़े श्पेटर त्सुर्युक', 'I’ll call back later.', 'म पछि फेरि फोन गर्छु।', 'मैं बाद में फिर फ़ोन करूँगा/करूँगी।'),
    ],
    tip: {
      en: 'Practise spelling your name the German way: A = “ah”, E = “eh”, I = “ee”, J = “yot”, V = “fow”, W = “veh”.',
      ne: 'आफ्नो नाम जर्मन तरिकाले हिज्जे गर्ने अभ्यास गर्नुहोस्: A = “आ”, E = “ए”, I = “ई”, J = “योट”, V = “फ़ाउ”, W = “वे”।',
      hi: 'अपने नाम की स्पेलिंग जर्मन तरीक़े से बोलने का अभ्यास करें: A = “आ”, E = “ए”, I = “ई”, J = “योट”, V = “फ़ाउ”, W = “वे”।',
    },
  },
  {
    id: 'student-job',
    topic: { en: 'Finding a student job', ne: 'विद्यार्थी काम खोज्दा', hi: 'स्टूडेंट जॉब ढूँढना' },
    phrases: [
      p('Ich suche einen Minijob.', 'इश ज़ूखे आइनेन मिनीजोब', 'I’m looking for a mini-job.', 'म मिनी-जब खोज्दैछु।', 'मैं मिनी-जॉब ढूँढ रहा/रही हूँ।'),
      p('Ich bin Student an der Universität.', 'इश बिन श्टुडेन्ट आन डेर उनिवेर्ज़िटेट', 'I am a student at the university.', 'म विश्वविद्यालयको विद्यार्थी हुँ।', 'मैं विश्वविद्यालय में छात्र/छात्रा हूँ।'),
      p('Wie viele Stunden pro Woche?', 'वी फ़ीले श्टुन्डेन प्रो वोखे?', 'How many hours a week?', 'हप्तामा कति घण्टा?', 'हफ़्ते में कितने घंटे?'),
      p('Wie hoch ist der Stundenlohn?', 'वी होख इस्ट डेर श्टुन्डेनलोन?', 'What is the hourly wage?', 'प्रति घण्टा ज्याला कति हो?', 'प्रति घंटा वेतन कितना है?'),
    ],
    tip: {
      en: 'Always ask for a written contract, even for a mini-job. Cash work without a contract can risk your residence permit.',
      ne: 'मिनी-जबका लागि पनि सधैं लिखित सम्झौता माग्नुहोस्। सम्झौताबिनाको नगद कामले आवास अनुमतिमा जोखिम ल्याउन सक्छ।',
      hi: 'मिनी-जॉब के लिए भी हमेशा लिखित अनुबंध माँगें। बिना अनुबंध नक़द काम से निवास परमिट ख़तरे में पड़ सकता है।',
    },
  },
  {
    id: 'letters',
    topic: { en: 'Official letters', ne: 'सरकारी चिठी', hi: 'सरकारी चिट्ठियाँ' },
    phrases: [
      p('Ich habe einen Brief bekommen.', 'इश हाबे आइनेन ब्रीफ़ बेकोमेन', 'I have received a letter.', 'मलाई एउटा चिठी आएको छ।', 'मुझे एक चिट्ठी मिली है।'),
      p('Was bedeutet das?', 'वास बेडोइटेट दास?', 'What does that mean?', 'यसको अर्थ के हो?', 'इसका मतलब क्या है?'),
      p('Bis wann muss ich antworten?', 'बिस वान मुस इश आन्टवोर्टेन?', 'By when do I have to reply?', 'मैले कहिलेसम्म जवाफ दिनुपर्छ?', 'मुझे कब तक जवाब देना है?'),
      p('Ich möchte Widerspruch einlegen.', 'इश म्योश्टे वीडरश्प्रुख आइनलेगेन', 'I would like to file an objection.', 'म आपत्ति दर्ता गर्न चाहन्छु।', 'मैं आपत्ति दर्ज करना चाहता/चाहती हूँ।'),
    ],
    tip: {
      en: 'Letters often give a deadline (Frist) of 2–4 weeks. Write it into your reminders the day the letter arrives.',
      ne: 'चिठीमा प्रायः २–४ हप्ताको म्याद (Frist) हुन्छ। चिठी आएकै दिन सम्झनामा लेख्नुहोस्।',
      hi: 'चिट्ठियों में अक्सर 2–4 हफ़्ते की समय-सीमा (Frist) होती है। चिट्ठी आते ही उसे रिमाइंडर में लिख लें।',
    },
  },
  {
    id: 'transport',
    topic: { en: 'Trains and buses', ne: 'रेल र बस', hi: 'ट्रेन और बस' },
    phrases: [
      p('Eine Fahrkarte nach Berlin, bitte.', 'आइने फ़ारकार्टे नाख बेर्लीन, बिटे', 'A ticket to Berlin, please.', 'बर्लिनको एउटा टिकट, कृपया।', 'बर्लिन का एक टिकट, कृपया।'),
      p('Von welchem Gleis fährt der Zug?', 'फ़ोन वेल्शेम ग्लाइस फ़ेर्ट डेर त्सूग?', 'Which platform does the train leave from?', 'रेल कुन प्लेटफर्मबाट छुट्छ?', 'ट्रेन किस प्लेटफ़ॉर्म से जाती है?'),
      p('Hält dieser Bus am Hauptbahnhof?', 'हेल्ट डीज़र बुस आम हाउप्टबानहोफ़?', 'Does this bus stop at the main station?', 'के यो बस मुख्य स्टेसनमा रोकिन्छ?', 'क्या यह बस मुख्य स्टेशन पर रुकती है?'),
      p('Der Zug hat Verspätung.', 'डेर त्सूग हाट फ़रश्पेटुङ', 'The train is delayed.', 'रेल ढिलो छ।', 'ट्रेन लेट है।'),
    ],
    tip: {
      en: 'Many semester tickets now count as a Deutschlandticket. Check your student ID before buying a ticket.',
      ne: 'धेरै सेमेस्टर टिकट अब Deutschlandticket को रूपमा चल्छन्। टिकट किन्नुअघि विद्यार्थी परिचयपत्र जाँच्नुहोस्।',
      hi: 'कई सेमेस्टर टिकट अब Deutschlandticket की तरह चलते हैं। टिकट ख़रीदने से पहले अपना स्टूडेंट आईडी देखें।',
    },
  },
  {
    id: 'emergency',
    topic: { en: 'Emergencies', ne: 'आपत्कालीन अवस्था', hi: 'आपातकाल' },
    phrases: [
      p('Hilfe!', 'हिल्फ़े!', 'Help!', 'गुहार!', 'बचाओ!'),
      p('Rufen Sie bitte einen Krankenwagen!', 'रूफ़ेन ज़ी बिटे आइनेन क्राङ्केनवागेन!', 'Please call an ambulance!', 'कृपया एम्बुलेन्स बोलाउनुहोस्!', 'कृपया एम्बुलेंस बुलाइए!'),
      p('Ich habe mich verlaufen.', 'इश हाबे मिश फ़रलाउफ़ेन', 'I am lost.', 'म बाटो बिराएँ।', 'मैं रास्ता भटक गया/गई हूँ।'),
      p('Wo ist die nächste Polizei?', 'वो इस्ट दी नेक्स्टे पोलित्साइ?', 'Where is the nearest police station?', 'सबैभन्दा नजिकको प्रहरी कहाँ छ?', 'सबसे नज़दीकी पुलिस कहाँ है?'),
    ],
    tip: {
      en: '112 is free from any phone, even without credit or a SIM card. Say where you are first.',
      ne: '112 जुनसुकै फोनबाट निःशुल्क छ, ब्यालेन्स वा सिमबिना पनि। सबैभन्दा पहिले तपाईं कहाँ हुनुहुन्छ भन्नुहोस्।',
      hi: '112 किसी भी फ़ोन से मुफ़्त है, बिना बैलेंस या सिम के भी। सबसे पहले बताएँ कि आप कहाँ हैं।',
    },
  },
];
