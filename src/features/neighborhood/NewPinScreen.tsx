import { router } from 'expo-router';
import React, { useMemo, useState } from 'react';
import { Platform, View } from 'react-native';
import { useTranslation } from 'react-i18next';

import { useMyCity } from '@/content/city';
import { Button, Callout, Card, Chip, EmptyState, Overline, Screen, Skeleton, Text, TextField, ToggleRow } from '@/ui';
import { errorText, useCommunityProfile, useNeighborhoodActions, useSession } from './api';
import { cityCentre } from './cityCentres';
import { PinMap } from './PinMap';
import {
  availableAudiences, effectiveAudience, GERMAN_LEVELS, type GermanLevel, type Job, JOB_KINDS, JOB_TAGS, type JobKind, type JobTag,
  minimumWage, NOTE_MAX, PIN_TYPES, type Audience, type PinType, TITLE_MAX, validateDraft,
} from './rules';

function Chips<T extends string>({ label, options, value, onPick, text }: { label: string; options: readonly T[]; value: T | null; onPick: (v: T) => void; text: (v: T) => string }) {
  return (
    <View style={{ gap: 8 }}>
      <Text size={14} weight="600">{label}</Text>
      <View accessibilityRole="radiogroup" accessibilityLabel={label} style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
        {options.map((o) => <Chip key={o} label={text(o)} selected={value === o} onPress={() => onPick(o)} />)}
      </View>
    </View>
  );
}

/** Post a pin: what, where (move the map under the marker), who sees it. */
export function NewPinScreen() {
  const { t } = useTranslation();
  const session = useSession();
  const profile = useCommunityProfile(session?.user.id);
  const myCity = useMyCity();
  const a = useNeighborhoodActions();
  const city = profile.data?.city ?? myCity.slug;
  const start = useMemo(() => {
    const c = cityCentre(city);
    return { ...c, zoom: Math.max(c.zoom, 13) };
  }, [city]);
  const [moved, setSpot] = useState<{ lat: number; lng: number } | null>(null);
  const spot = moved ?? { lat: start.lat, lng: start.lng };

  const [type, setType] = useState<PinType>('shop');
  const [title, setTitle] = useState('');
  const [note, setNote] = useState('');
  const [audience, setAudience] = useState<Audience>('anyone');
  const [kind, setKind] = useState<JobKind | null>(null);
  const [pay, setPay] = useState('');
  const [hours, setHours] = useState('');
  const [compulsory, setCompulsory] = useState(false);
  const [german, setGerman] = useState<GermanLevel>('none');
  const [englishOk, setEnglishOk] = useState(false);
  const [tags, setTags] = useState<JobTag[]>([]);
  const [apply, setApply] = useState('');
  const [tried, setTried] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  const audiences = availableAudiences(type, profile.data ?? null);
  const job: Job | null = type === 'job' && kind ? {
    kind, pay: Number(pay.replace(',', '.')), hours: Number(hours.replace(',', '.')), compulsory_internship: kind === 'internship' && compulsory,
    german, english_ok: englishOk, tags, apply: apply.trim(),
  } : null;
  const errors = validateDraft({ type, title, note, audience, job: type === 'job' ? job ?? {} : undefined });
  const screenTitle = t('neighborhood.newTitle');

  if (!session || profile.isLoading) {
    return (
      <Screen title={screenTitle} large={false} back={{ label: t('neighborhood.title'), href: '/neighborhood' }}>
        {session ? <Skeleton lines={4} /> : <EmptyState title={t('neighborhood.signInTitle')} body={t('neighborhood.signInBody')} actionLabel={t('nav.signIn')} onAction={() => router.push('/onboarding/8')} />}
      </Screen>
    );
  }
  if (!profile.data) {
    router.replace('/neighborhood/profile?next=new');
    return null;
  }
  if (!city) {
    return (
      <Screen title={screenTitle} large={false} back={{ label: t('neighborhood.title'), href: '/neighborhood' }}>
        <EmptyState title={t('neighborhood.needCityTitle')} body={t('neighborhood.needCityBody')} actionLabel={t('neighborhood.profileTitle')} onAction={() => router.push('/neighborhood/profile')} />
      </Screen>
    );
  }

  const submit = () => {
    setTried(true);
    setServerError(null);
    if (errors.length) return;
    a.createPin.mutate(
      { type, title: title.trim(), note: note.trim(), lat: spot.lat, lng: spot.lng, city, audience: effectiveAudience(type, audience), job },
      { onSuccess: () => router.replace('/neighborhood'), onError: (e) => setServerError(errorText(e)) },
    );
  };

  return (
    <Screen title={screenTitle} large={false} back={{ label: t('neighborhood.title'), href: '/neighborhood' }}
      crumbs={[{ label: t('neighborhood.title'), href: '/neighborhood' }, { label: screenTitle }]}>
      <Chips label={t('neighborhood.whatLabel')} options={PIN_TYPES} value={type} onPick={(v) => { setType(v); if (v === 'job') setAudience('anyone'); }} text={(v) => t(`neighborhood.type.${v}`)} />
      <TextField label={t('neighborhood.titleLabel')} value={title} onChangeText={setTitle} maxLength={TITLE_MAX}
        placeholder={t(`neighborhood.titlePlaceholder.${type}`)} hint={`${title.trim().length}/${TITLE_MAX}`} />
      <TextField label={t('neighborhood.noteLabel')} value={note} onChangeText={setNote} maxLength={NOTE_MAX} multiline
        style={{ minHeight: 96, textAlignVertical: 'top' }} hint={`${t('neighborhood.noteHint')} ${note.trim().length}/${NOTE_MAX}`} />

      {type === 'job' ? (
        <Card style={{ gap: 14 }}>
          <Chips label={t('neighborhood.jobKindLabel')} options={JOB_KINDS} value={kind} onPick={setKind} text={(v) => t(`neighborhood.jobKind.${v}`)} />
          <TextField label={t('neighborhood.payLabel')} value={pay} onChangeText={setPay} keyboardType="decimal-pad"
            hint={t('neighborhood.payHint', { wage: minimumWage().toFixed(2) })} />
          {kind === 'internship' ? <ToggleRow title={t('neighborhood.compulsory')} body={t('neighborhood.compulsoryBody')} value={compulsory} onChange={setCompulsory} /> : null}
          <TextField label={t('neighborhood.hoursLabel')} value={hours} onChangeText={setHours} keyboardType="number-pad" />
          <Chips label={t('neighborhood.germanLabel')} options={GERMAN_LEVELS} value={german} onPick={setGerman} text={(v) => t(`neighborhood.german.${v}`)} />
          <ToggleRow title={t('neighborhood.englishOk')} value={englishOk} onChange={setEnglishOk} />
          <View style={{ gap: 8 }}>
            <Text size={14} weight="600">{t('neighborhood.tagsLabel')}</Text>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
              {JOB_TAGS.map((tag) => (
                <Chip key={tag} label={t(`neighborhood.tag.${tag}`)} selected={tags.includes(tag)}
                  onPress={() => setTags((s) => (s.includes(tag) ? s.filter((x) => x !== tag) : [...s, tag]))} />
              ))}
            </View>
          </View>
          <TextField label={t('neighborhood.applyLabel')} value={apply} onChangeText={setApply} autoCapitalize="none" hint={t('neighborhood.applyHint')} />
          <Callout kind="legal" text={t('neighborhood.jobsPublic')} />
        </Card>
      ) : (
        <Chips label={t('neighborhood.audienceLabel')} options={audiences} value={audience} onPick={setAudience} text={(v) => t(`neighborhood.audience.${v}`)} />
      )}
      {type !== 'job' && audiences.length < 4 ? <Text variant="caption" color="muted">{t('neighborhood.moreAudiences')}</Text> : null}

      <Overline>{t('neighborhood.whereLabel')}</Overline>
      <Text color="text2">{t('neighborhood.whereHint')}</Text>
      <PinMap centre={start} points={[]} selectedId={null} picking onCentreChange={setSpot} height={Platform.OS === 'web' ? 360 : 280} />
      <Callout kind="warning" text={type === 'tip' || type === 'job' ? t('neighborhood.roughSpot') : t('neighborhood.publicOnly')} />

      {tried && errors.length ? (
        <View accessibilityRole="alert" style={{ gap: 4 }}>
          {errors.map((e) => <Text key={e} color="danger">• {t(`neighborhood.errors.${e}`, { wage: minimumWage().toFixed(2) })}</Text>)}
        </View>
      ) : null}
      {serverError ? <Text color="danger" accessibilityRole="alert">{serverError}</Text> : null}
      <Text variant="caption" color="muted">{t('neighborhood.postAs', { name: profile.data.name_mask })}</Text>
      <Button label={t('neighborhood.post')} loading={a.createPin.isPending} onPress={submit} />
    </Screen>
  );
}
