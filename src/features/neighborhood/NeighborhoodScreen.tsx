import { router } from 'expo-router';
import { MapPinned, Plus, ScrollText, UserRound } from 'lucide-react-native';
import React, { useMemo, useState } from 'react';
import { Platform, Pressable, ScrollView, View } from 'react-native';
import { useTranslation } from 'react-i18next';

import { useMyCity } from '@/content/city';
import { Button, Callout, Card, Chip, Divider, EmptyState, ErrorState, Icon, LinkRow, Screen, Skeleton, Text } from '@/ui';
import { NEIGHBORHOOD_LIVE, type Pin, useCommunityProfile, usePins, useSession } from './api';
import { cityCentre } from './cityCentres';
import { PIN_COLOURS } from './mapStyle';
import { PinCard } from './PinCard';
import { PinMap } from './PinMap';
import { PIN_TYPES, type PinType } from './rules';

function PinRow({ pin, first, onPress }: { pin: Pin; first: boolean; onPress: () => void }) {
  const { t } = useTranslation();
  return (
    <View>
      {first ? null : <Divider />}
      <Pressable accessibilityRole="button" onPress={onPress} style={{ minHeight: 56, flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 10 }}>
        <View style={{ width: 12, height: 12, borderRadius: 6, backgroundColor: PIN_COLOURS[pin.type] }} />
        <View style={{ flex: 1, gap: 2 }}>
          <Text weight="600" numberOfLines={1}>{pin.title}</Text>
          <Text variant="caption" color="muted" numberOfLines={1}>
            {[t(`neighborhood.type.${pin.type}`), pin.job ? `${pin.job.pay} € ${t('neighborhood.perHour')}` : null, pin.is_team ? t('neighborhood.teamPin') : pin.posted_by].filter(Boolean).join(' · ')}
          </Text>
        </View>
      </Pressable>
    </View>
  );
}

/** The Neighborhood tab: one shared map of text pins, and the same pins as a list. */
export function NeighborhoodScreen() {
  const { t } = useTranslation();
  const myCity = useMyCity();
  const session = useSession();
  const uid = session?.user.id;
  const profile = useCommunityProfile(uid);
  const city = myCity.slug;
  const [type, setType] = useState<PinType | null>(null);
  const [selected, setSelected] = useState<string | null>(null);
  const q = usePins(city, uid);
  const pins = useMemo(() => (q.data ?? []).filter((p) => !type || p.type === type), [q.data, type]);
  const chosen = pins.find((p) => p.id === selected) ?? null;
  const centre = useMemo(() => {
    const c = cityCentre(city);
    return chosen ? { lat: chosen.lat, lng: chosen.lng, zoom: Math.max(c.zoom, 14) } : c;
  }, [city, chosen]);

  const add = () => {
    if (!session) router.push('/onboarding/8');
    else if (!profile.data) router.push('/neighborhood/profile?next=new');
    else router.push('/neighborhood/new');
  };

  const title = t('neighborhood.title');
  let body: React.ReactNode;
  if (!NEIGHBORHOOD_LIVE) body = <EmptyState icon={MapPinned} title={t('neighborhood.offlineTitle')} body={t('neighborhood.offlineBody')} />;
  else if (q.isLoading) body = <Skeleton lines={6} />;
  else if (q.isError && !q.data) body = <ErrorState onRetry={() => void q.refetch()} />;
  else {
    body = (
      <>
        <PinMap centre={centre} points={pins} selectedId={selected} onSelect={setSelected} height={Platform.OS === 'web' ? 440 : 320} />
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8 }} accessibilityLabel={t('neighborhood.filter')}>
          <Chip label={t('neighborhood.all')} selected={!type} onPress={() => setType(null)} />
          {PIN_TYPES.map((k) => <Chip key={k} label={t(`neighborhood.types.${k}`)} selected={type === k} onPress={() => { setType(k); setSelected(null); }} />)}
        </ScrollView>
        {chosen ? <PinCard key={chosen.id} pin={chosen} signedIn={!!session} onClose={() => setSelected(null)} /> : null}
        {pins.length === 0 ? (
          <EmptyState icon={MapPinned} title={t('neighborhood.emptyTitle')} body={t('neighborhood.emptyBody')} actionLabel={t('neighborhood.addPin')} onAction={add} />
        ) : (
          <Card padded={false} style={{ paddingHorizontal: 16 }}>
            {pins.map((p, i) => <PinRow key={p.id} pin={p} first={i === 0} onPress={() => setSelected(p.id)} />)}
          </Card>
        )}
      </>
    );
  }

  return (
    <Screen title={title} crumbs={[{ label: t('nav.home'), href: '/' }, { label: title }]} description={t('neighborhood.description')}>
      <Text color="text2">{myCity.name ? t('neighborhood.introCity', { city: myCity.name }) : t('neighborhood.intro')}</Text>
      {NEIGHBORHOOD_LIVE ? <Button icon={Plus} label={t('neighborhood.addPin')} onPress={add} /> : null}
      {body}
      <Callout kind="legal" text={t('neighborhood.noChat')} />
      <Card padded={false} style={{ paddingHorizontal: 16 }}>
        <LinkRow first href="/neighborhood/profile" icon={UserRound} title={t('neighborhood.profileTitle')} sub={t('neighborhood.profileSub')} />
        <LinkRow href="/neighborhood/rules" icon={ScrollText} title={t('neighborhood.rulesTitle')} sub={t('neighborhood.rulesSub')} />
      </Card>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
        <Icon icon={MapPinned} size={16} color="muted" />
        <Text variant="caption" color="muted">{t('neighborhood.mapCredit')}</Text>
      </View>
    </Screen>
  );
}
