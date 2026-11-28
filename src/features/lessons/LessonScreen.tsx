import { router, useLocalSearchParams } from 'expo-router';
import { Check, Flame, Volume2, X } from 'lucide-react-native';
import React, { useMemo, useState } from 'react';
import { Pressable, View } from 'react-native';
import { useTranslation } from 'react-i18next';

import { LESSONS, type LessonPhrase } from '@/content/lessons';
import { cancelById, requestPermission, scheduleDaily } from '@/services/notifications';
import { lessonsStore, useLessons } from '@/store/lessons';
import { usePrefs } from '@/store/prefs';
import { useTheme } from '@/theme/ThemeProvider';
import { AdSlot, Button, Callout, Card, Icon, playGerman, ProgressBar, Screen, Text, ToggleRow } from '@/ui';
import { localDay, nextLesson, quizOptions, recordLesson, streakOf } from './streak';

type Lang = 'en' | 'ne' | 'hi';

function PlayButton({ de }: { de: string }) {
  const { t } = useTranslation();
  const { c } = useTheme();
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={`${t('common.playPronunciation')}: ${de}`} onPress={() => playGerman({ term: de })}
      style={{ width: 48, height: 48, borderRadius: 24, borderWidth: 1, borderColor: c.border, backgroundColor: c.surface, alignItems: 'center', justifyContent: 'center' }}>
      <Icon icon={Volume2} size={22} color="primary" />
    </Pressable>
  );
}

function PhraseCard({ phrase, lang }: { phrase: LessonPhrase; lang: Lang }) {
  return (
    <Card style={{ gap: 10 }}>
      <View style={{ flexDirection: 'row', alignItems: 'flex-start', gap: 12 }}>
        <Text lang="de" size={22} lineHeight={30} weight="700" style={{ flex: 1 }}>{phrase.de}</Text>
        <PlayButton de={phrase.de} />
      </View>
      {lang !== 'en' ? <Text color="text3" devanagari>{phrase.say}</Text> : null}
      <Text size={17}>{phrase.meaning[lang]}</Text>
      {lang !== 'en' ? <Text variant="caption" color="muted">{phrase.meaning.en}</Text> : null}
    </Card>
  );
}

/** Turn the daily practice reminder on or off (local notification, every day at the chosen hour). */
export async function setLessonReminder(on: boolean, copy: { title: string; body: string }) {
  const s = lessonsStore.get();
  await cancelById(s.remindId);
  if (!on) { lessonsStore.set({ remind: false, remindId: null }); return false; }
  if (!(await requestPermission())) { lessonsStore.set({ remind: false, remindId: null }); return false; }
  const id = await scheduleDaily(s.remindHour, { ...copy, href: '/tools/daily-german' });
  lessonsStore.set({ remind: true, remindId: id });
  return true;
}

export function LessonScreen() {
  const { t } = useTranslation();
  const th = useTheme();
  const { c } = th;
  const lang = usePrefs((s) => s.language) as Lang;
  const progress = useLessons();
  const { id } = useLocalSearchParams<{ id?: string }>();
  const [lessonId, setLessonId] = useState(() => LESSONS.find((l) => l.id === id)?.id ?? nextLesson(LESSONS, lessonsStore.get().done).id);
  const lesson = LESSONS.find((l) => l.id === lessonId)!;
  const n = lesson.phrases.length;
  // Steps: 0..n-1 learn, n tip, n+1..2n quiz, 2n+1 done.
  const [step, setStep] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const seed = useMemo(() => new Date().getDate(), []);
  const total = 2 * n + 1;
  const today = localDay();
  const streak = streakOf(progress.days, today);

  const restart = (nextId: string) => { setLessonId(nextId); setStep(0); setPicked(null); setScore(0); };
  const advance = () => {
    const next = step + 1;
    if (next === total) lessonsStore.set((s) => recordLesson(s, lesson.id, today));
    setPicked(null);
    setStep(next);
  };
  const back = { label: t('tools.title'), href: '/tools' };
  const title = t('lesson.title');

  let body: React.ReactNode;
  if (step < n) {
    body = (
      <>
        <Text variant="caption" color="muted">{t('lesson.learnHint')}</Text>
        <PhraseCard phrase={lesson.phrases[step]!} lang={lang} />
        <Button label={t('nav.continue')} onPress={advance} />
      </>
    );
  } else if (step === n) {
    body = (
      <>
        <Callout kind="tip" text={lesson.tip[lang]} />
        <Button label={t('lesson.startQuiz')} onPress={advance} />
      </>
    );
  } else if (step < total) {
    const qi = step - n - 1;
    const phrase = lesson.phrases[qi]!;
    const options = quizOptions(lesson.phrases, qi, seed);
    body = (
      <>
        <Text variant="caption" color="muted">{t('lesson.quizHint')}</Text>
        <Card style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
          <Text lang="de" size={20} lineHeight={28} weight="700" style={{ flex: 1 }}>{phrase.de}</Text>
          <PlayButton de={phrase.de} />
        </Card>
        <View style={{ gap: 8 }} accessibilityRole="radiogroup">
          {options.map((o, i) => {
            const right = o === phrase;
            const show = picked !== null;
            const mine = picked === i;
            const bg = show && right ? c.successBg : show && mine ? c.dangerBg : c.surface;
            const border = show && right ? c.successFill : show && mine ? c.danger : c.border;
            return (
              <Pressable key={o.de} accessibilityRole="radio" accessibilityState={{ checked: mine, disabled: show }} disabled={show}
                onPress={() => { setPicked(i); if (right) setScore((x) => x + 1); }}
                style={{ minHeight: 56, borderRadius: 12, borderWidth: show && (right || mine) ? 2 : 1, borderColor: border, backgroundColor: bg, paddingHorizontal: 14, paddingVertical: 10, flexDirection: 'row', alignItems: 'center', gap: 10 }}>
                <Text style={{ flex: 1 }}>{o.meaning[lang]}</Text>
                {show && right ? <Icon icon={Check} color="successText" /> : show && mine ? <Icon icon={X} color="danger" /> : null}
              </Pressable>
            );
          })}
        </View>
        {picked !== null ? (
          <>
            <Text weight="600" color={options[picked] === phrase ? 'successText' : 'danger'}>{options[picked] === phrase ? t('lesson.right') : t('lesson.wrong', { answer: phrase.meaning[lang] })}</Text>
            <Button label={qi === n - 1 ? t('lesson.finish') : t('nav.continue')} onPress={advance} />
          </>
        ) : null}
      </>
    );
  } else {
    const next = nextLesson(LESSONS, progress.done);
    body = (
      <>
        <View style={{ backgroundColor: c.heroBg, borderRadius: th.shape.card, padding: 20, alignItems: 'center', gap: 8 }}>
          <Icon icon={Flame} size={40} color={c.accent} />
          <Text size={28} lineHeight={34} weight="700" color={c.heroText} align="center">{t('lesson.streak', { count: streak })}</Text>
          <Text color={c.heroSub} align="center">{t('lesson.score', { score, total: n })} · {t('lesson.best', { count: Math.max(progress.best, streak) })}</Text>
        </View>
        <Text>{t('lesson.doneBody')}</Text>
        <Card padded={false} style={{ paddingHorizontal: 16 }}>
          <ToggleRow title={t('lesson.remind', { hour: `${progress.remindHour}:00` })} body={t('lesson.remindBody')} value={progress.remind}
            onChange={(v) => void setLessonReminder(v, { title: t('lesson.notifTitle'), body: t('lesson.notifBody') })} />
        </Card>
        <Button label={t('lesson.backHome')} onPress={() => router.replace('/')} />
        <Button variant="secondary" label={t('lesson.another', { topic: next.topic[lang] })} onPress={() => restart(next.id)} />
        <AdSlot format="native" placement="lesson-done" />
      </>
    );
  }

  return (
    <Screen title={title} large={false} back={back} crumbs={[{ label: t('tools.title'), href: '/tools' }, { label: title }]} description={t('lesson.description')}>
      <View style={{ gap: 6 }}>
        <Text size={13} weight="700" color="muted" uppercase>{t('lesson.dayOf', { n: LESSONS.indexOf(lesson) + 1, total: LESSONS.length })}</Text>
        <Text size={20} lineHeight={26} weight="700" heading={1}>{lesson.topic[lang]}</Text>
        {step < total ? <ProgressBar value={step} max={total} label={t('lesson.stepOf', { n: step + 1, total })} warnAt={2} /> : null}
      </View>
      {body}
    </Screen>
  );
}
