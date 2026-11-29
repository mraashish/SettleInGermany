import { router, useLocalSearchParams } from 'expo-router';
import { Trash2 } from 'lucide-react-native';
import React, { useState } from 'react';
import { View } from 'react-native';
import { useTranslation } from 'react-i18next';

import { formatDate } from '@/lib/deadline';
import { useMyCity } from '@/content/city';
import { usePrefs } from '@/store/prefs';
import { Button, Card, Checkbox, Divider, EmptyState, IconButton, Overline, Pill, Screen, Skeleton, Text, TextField, ToggleRow } from '@/ui';
import { errorText, type MyPin, useCommunityProfile, useMyPins, useNeighborhoodActions, useSession, useUniversities } from './api';
import { daysLeft, maskName } from './rules';

/** Nationalities from onboarding that can be shared ("other" is too vague to match anyone). */
const SHAREABLE = new Set(['nepal', 'india']);

function MyPinRow({ pin, first }: { pin: MyPin; first: boolean }) {
  const { t, i18n } = useTranslation();
  const a = useNeighborhoodActions();
  const left = daysLeft(pin.expires_at);
  const live = pin.status === 'live' || pin.status === 'restored';
  const tone = live ? 'success' : pin.status === 'removed_pending_review' ? 'accent' : 'neutral';
  return (
    <View>
      {first ? null : <Divider />}
      <View style={{ paddingVertical: 10, gap: 6 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
          <Text weight="600" style={{ flex: 1 }} numberOfLines={2}>{pin.title}</Text>
          <IconButton icon={Trash2} label={t('neighborhood.deletePin')} onPress={() => a.remove.mutate(pin.id)} />
        </View>
        <View style={{ flexDirection: 'row', gap: 6, flexWrap: 'wrap', alignItems: 'center' }}>
          <Pill tone={tone} label={t(`neighborhood.status.${pin.status}`)} />
          <Text variant="caption" color="muted">
            {t(`neighborhood.type.${pin.type}`)} · {formatDate(pin.created_at.slice(0, 10), i18n.language, { day: 'numeric', month: 'short' })}
            {live && left !== null ? ` · ${t('neighborhood.daysLeft', { count: left })}` : ''}
          </Text>
        </View>
        {pin.removal_reason ? <Text variant="caption" color="text2">{t('neighborhood.removedBecause', { reason: pin.removal_reason })}</Text> : null}
        {pin.status === 'removed' ? <Text variant="caption" color="muted">{t('neighborhood.contest')}</Text> : null}
        {live && left !== null && left <= 7 ? (
          <Button variant="secondary" fullWidth={false} label={pin.type === 'job' ? t('neighborhood.stillOpen') : t('neighborhood.stillHere')}
            loading={a.renew.isPending} onPress={() => a.renew.mutate(pin.id)} />
        ) : null}
      </View>
    </View>
  );
}

/**
 * Neighborhood profile: the name others see (masked), whether to share nationality (explicit
 * opt-in, GDPR Art. 9), university check by email code, hidden posters, and the user's own pins.
 */
export function NeighborhoodProfileScreen() {
  const { t } = useTranslation();
  const { next } = useLocalSearchParams<{ next?: string }>();
  const session = useSession();
  const uid = session?.user.id;
  const profile = useCommunityProfile(uid);
  const mine = useMyPins(uid);
  const unis = useUniversities();
  const prefs = usePrefs((s) => s.profile);
  const myCity = useMyCity();
  const a = useNeighborhoodActions();

  const [name, setName] = useState(prefs.name ?? '');
  const [shareChoice, setShare] = useState<boolean | null>(null);
  const [rulesChoice, setRules] = useState<boolean | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [uniEmail, setUniEmail] = useState('');
  const [codeSent, setCodeSent] = useState<string | null>(null);
  const [code, setCode] = useState('');
  const [uniMsg, setUniMsg] = useState<string | null>(null);

  const share = shareChoice ?? !!profile.data?.nationality;
  const rules = rulesChoice ?? !!profile.data;

  const title = t('neighborhood.profileTitle');
  const back = { label: t('neighborhood.title'), href: '/neighborhood' };
  if (!session) {
    return (
      <Screen title={title} large={false} back={back}>
        <EmptyState title={t('neighborhood.signInTitle')} body={t('neighborhood.signInBody')} actionLabel={t('nav.signIn')} onAction={() => router.push('/onboarding/8')} />
      </Screen>
    );
  }
  if (profile.isLoading) return <Screen title={title} large={false} back={back}><Skeleton lines={6} /></Screen>;

  const nationality = prefs.nationality && SHAREABLE.has(prefs.nationality) ? prefs.nationality : null;
  const mask = maskName(name);
  const save = () => {
    setError(null);
    if (!mask) { setError(t('neighborhood.errors.name')); return; }
    if (!rules) { setError(t('neighborhood.errors.rules')); return; }
    a.saveProfile.mutate({ fullName: name, city: myCity.slug, nationality, shareNationality: share && !!nationality }, {
      onSuccess: () => { if (next === 'new') router.replace('/neighborhood/new'); },
      onError: (e) => setError(errorText(e)),
    });
  };
  const uniName = unis.data?.find((u) => u.id === profile.data?.university_id)?.name ?? profile.data?.university_id;

  return (
    <Screen title={title} large={false} back={back} crumbs={[{ label: t('neighborhood.title'), href: '/neighborhood' }, { label: title }]}>
      <Overline>{t('neighborhood.howOthersSeeYou')}</Overline>
      <Card style={{ gap: 12 }}>
        <TextField label={t('neighborhood.firstName')} value={name} onChangeText={setName} autoComplete="given-name" hint={t('neighborhood.firstNameHint')} />
        <Text>{t('neighborhood.shownAs')} <Text weight="700">{mask ?? '—'}</Text></Text>
        <Text variant="caption" color="muted">{t('neighborhood.noOtherDetails')}</Text>
        <Text variant="caption" color="muted">{myCity.name ? t('neighborhood.cityFromProfile', { city: myCity.name }) : t('neighborhood.noCity')}</Text>
      </Card>

      <Overline>{t('neighborhood.sameNation')}</Overline>
      <Card style={{ gap: 8 }}>
        <ToggleRow title={nationality ? t('neighborhood.shareNationality', { nation: t(`onboarding.${nationality}`) }) : t('neighborhood.shareNationalityOff')}
          body={t('neighborhood.shareNationalityBody')} value={share && !!nationality} disabled={!nationality} onChange={setShare} />
      </Card>

      <View style={{ flexDirection: 'row', gap: 12, alignItems: 'flex-start' }}>
        <Checkbox checked={rules} onChange={setRules} label={t('neighborhood.acceptRules')} />
        <Text style={{ flex: 1 }} onPress={() => router.push('/neighborhood/rules')}>
          {t('neighborhood.acceptRules')} <Text color="primary" weight="600">{t('neighborhood.readRules')}</Text>
        </Text>
      </View>
      {error ? <Text color="danger" accessibilityRole="alert">{error}</Text> : null}
      <Button label={profile.data ? t('nav.save') : t('neighborhood.createProfile')} loading={a.saveProfile.isPending} onPress={save} />

      {profile.data ? (
        <>
          <Overline>{t('neighborhood.sameUniversity')}</Overline>
          <Card style={{ gap: 10 }}>
            {profile.data.university_id ? (
              <>
                <Text>{t('neighborhood.verifiedAt', { name: uniName })}</Text>
                <Button variant="text" fullWidth={false} label={t('neighborhood.removeUniversity')} onPress={() => a.forgetUniversity.mutate()} />
              </>
            ) : codeSent ? (
              <>
                <Text>{t('neighborhood.codeSent', { name: codeSent })}</Text>
                <TextField label={t('neighborhood.codeLabel')} value={code} onChangeText={setCode} keyboardType="number-pad" maxLength={6} autoComplete="one-time-code" />
                <Button label={t('neighborhood.confirmCode')} loading={a.confirmUniversityCode.isPending}
                  onPress={() => a.confirmUniversityCode.mutate(code.trim(), {
                    onSuccess: (r) => { setUniMsg(r ? null : t('neighborhood.wrongCode')); if (r) setCodeSent(null); },
                    onError: (e) => setUniMsg(errorText(e)),
                  })} />
              </>
            ) : (
              <>
                <Text color="text2">{t('neighborhood.universityBody')}</Text>
                <TextField label={t('neighborhood.uniEmail')} value={uniEmail} onChangeText={setUniEmail} keyboardType="email-address" autoCapitalize="none"
                  placeholder="name@uni-leipzig.de" />
                <Button variant="secondary" label={t('neighborhood.sendCode')} loading={a.sendUniversityCode.isPending}
                  onPress={() => a.sendUniversityCode.mutate(uniEmail.trim(), {
                    onSuccess: (r) => { setUniMsg(null); setCodeSent(r.university); },
                    onError: (e) => setUniMsg(errorText(e)),
                  })} />
                <Text variant="caption" color="muted">{t('neighborhood.uniEmailNotStored')}</Text>
              </>
            )}
            {uniMsg ? <Text color="danger" accessibilityRole="alert">{uniMsg}</Text> : null}
          </Card>

          <Overline>{t('neighborhood.myPins')}</Overline>
          <Card padded={false} style={{ paddingHorizontal: 16 }}>
            {(mine.data ?? []).length === 0 ? <Text color="muted" style={{ paddingVertical: 14 }}>{t('neighborhood.noPinsYet')}</Text>
              : mine.data!.map((p, i) => <MyPinRow key={p.id} pin={p} first={i === 0} />)}
          </Card>
          {profile.data.posting_suspended_until && new Date(profile.data.posting_suspended_until) > new Date() ? (
            <Text color="danger">{t('neighborhood.suspended', { date: formatDate(profile.data.posting_suspended_until.slice(0, 10), 'en') })}</Text>
          ) : null}

          <Overline>{t('neighborhood.hiddenTitle')}</Overline>
          <Card style={{ gap: 8 }}>
            <Text color="text2">{t('neighborhood.hiddenBody')}</Text>
            <Button variant="secondary" fullWidth={false} label={t('neighborhood.showHidden')} onPress={() => a.unblockAll.mutate()} />
          </Card>
        </>
      ) : null}
    </Screen>
  );
}
