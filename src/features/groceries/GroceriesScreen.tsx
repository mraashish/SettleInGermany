import * as WebBrowser from 'expo-web-browser';
import { ExternalLink, ShoppingBasket } from 'lucide-react-native';
import React, { useMemo, useState } from 'react';
import { Pressable, ScrollView, View } from 'react-native';
import { useTranslation } from 'react-i18next';

import { formatDate } from '@/lib/deadline';
import { formatNumber } from '@/lib/format';
import { AdSlot, Callout, Card, Chip, Divider, EmptyState, ErrorState, Icon, Pill, Screen, SectionTitle, Skeleton, Text } from '@/ui';
import { CATEGORIES, savingPercent, type Category } from './checks';
import { CHAINS } from './chains';
import { PriceCompare } from './PriceCompare';
import { DEALS_LIVE, reportDeal, reportedStore, useDeals, type Deal } from './useDeals';

const open = (url: string) => void WebBrowser.openBrowserAsync(url);

function ProspektLink({ url, label }: { url: string; label: string }) {
  return (
    <Pressable accessibilityRole="link" onPress={() => open(url)} style={{ minHeight: 44, flexDirection: 'row', alignItems: 'center', gap: 6 }}>
      <Text color="primary" weight="600">{label}</Text>
      <Icon icon={ExternalLink} size={16} color="primary" />
    </Pressable>
  );
}

function DealRow({ d, first }: { d: Deal; first: boolean }) {
  const { t, i18n } = useTranslation();
  const reported = reportedStore.useStore((s) => s.ids.includes(d.id));
  const pct = savingPercent(d.price, d.regular_price);
  const lang = i18n.language;
  return (
    <View>
      {first ? null : <Divider />}
      <View style={{ flexDirection: 'row', gap: 12, paddingVertical: 10 }}>
        <View style={{ flex: 1, gap: 2 }}>
          <Text weight="600" lang="de">{d.product}</Text>
          <Text variant="caption" color="muted">
            {[d.brand, d.unit, t(`groceries.category.${d.category}`)].filter(Boolean).join(' · ')}
          </Text>
          <Pressable accessibilityRole="button" disabled={reported} onPress={() => void reportDeal(d.id)} style={{ minHeight: 32, justifyContent: 'center', alignSelf: 'flex-start' }}>
            <Text variant="caption" color={reported ? 'muted' : 'text2'}>{reported ? t('groceries.reported') : t('groceries.report')}</Text>
          </Pressable>
        </View>
        <View style={{ alignItems: 'flex-end', gap: 2 }}>
          <Text weight="700" size={17}>{formatNumber(d.price, lang, 2)} €</Text>
          {d.regular_price ? <Text variant="caption" color="muted" style={{ textDecorationLine: 'line-through' }}>{formatNumber(d.regular_price, lang, 2)} €</Text> : null}
          {pct ? <Pill tone="success" label={`−${pct}%`} /> : null}
        </View>
      </View>
    </View>
  );
}

export function GroceriesScreen() {
  const { t, i18n } = useTranslation();
  const lang = i18n.language;
  const q = useDeals();
  const [chain, setChain] = useState<string | null>(null);
  const [category, setCategory] = useState<Category | null>(null);
  const title = t('groceries.title');
  const deals = useMemo(() => q.data ?? [], [q.data]);

  const chainsWithDeals = useMemo(() => CHAINS.filter((c) => deals.some((d) => d.chain === c.id)), [deals]);
  const shown = deals.filter((d) => (!chain || d.chain === chain) && (!category || d.category === category));
  const byChain = chainsWithDeals
    .map((c) => ({ chain: c, deals: shown.filter((d) => d.chain === c.id) }))
    .filter((g) => g.deals.length > 0);
  const range = (ds: Deal[]) => {
    const from = ds.reduce((m, d) => (d.valid_from < m ? d.valid_from : m), ds[0]!.valid_from);
    const to = ds.reduce((m, d) => (d.valid_to > m ? d.valid_to : m), ds[0]!.valid_to);
    const f = (x: string) => formatDate(x, lang, { day: 'numeric', month: 'short' });
    return t('groceries.validRange', { from: f(from), to: f(to) });
  };

  let main: React.ReactNode;
  if (DEALS_LIVE && q.isLoading) main = <Skeleton lines={6} />;
  else if (DEALS_LIVE && q.isError && deals.length === 0) main = <ErrorState onRetry={() => void q.refetch()} />;
  else if (deals.length === 0) main = <EmptyState icon={ShoppingBasket} title={t('groceries.emptyTitle')} body={t('groceries.emptyBody')} />;
  else {
    main = (
      <>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8 }} accessibilityLabel={t('groceries.filterChain')}>
          <Chip label={t('groceries.allShops')} selected={!chain} onPress={() => setChain(null)} />
          {chainsWithDeals.map((c) => <Chip key={c.id} label={c.name} selected={chain === c.id} onPress={() => setChain(c.id)} />)}
        </ScrollView>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8 }} accessibilityLabel={t('groceries.filterCategory')}>
          <Chip label={t('groceries.allCategories')} selected={!category} onPress={() => setCategory(null)} />
          {CATEGORIES.filter((k) => deals.some((d) => d.category === k)).map((k) => (
            <Chip key={k} label={t(`groceries.category.${k}`)} selected={category === k} onPress={() => setCategory(k)} />
          ))}
        </ScrollView>
        {byChain.length === 0 ? <Text color="muted">{t('groceries.noMatch')}</Text> : null}
        {byChain.map(({ chain: c, deals: ds }) => (
          <Card key={c.id} style={{ gap: 4 }}>
            <SectionTitle>{c.name}</SectionTitle>
            <Text variant="caption" color="muted">{range(ds)}</Text>
            {ds.map((d, i) => <DealRow key={d.id} d={d} first={i === 0} />)}
            <ProspektLink url={c.prospektUrl} label={t('groceries.openProspekt', { chain: c.name })} />
          </Card>
        ))}
      </>
    );
  }

  return (
    <Screen title={title} large={false} back={{ label: t('tools.title'), href: '/tools' }} crumbs={[{ label: t('tools.title'), href: '/tools' }, { label: title }]}
      description={t('groceries.description')}>
      <Callout kind="warning" text={t('groceries.aiNote')} />
      {main}
      <PriceCompare />

      <Card style={{ gap: 4 }}>
        <SectionTitle>{t('groceries.allProspekte')}</SectionTitle>
        <Text variant="caption" color="muted">{t('groceries.allProspekteBody')}</Text>
        {CHAINS.map((c) => (
          <View key={c.id}>
            <ProspektLink url={c.prospektUrl} label={c.name} />
            {c.national ? null : <Text variant="caption" color="muted">{t('groceries.perStore')}</Text>}
          </View>
        ))}
      </Card>
      <Text variant="caption" color="muted">{t('groceries.disclaimer')}</Text>
      <AdSlot format="native" placement="groceries" />
    </Screen>
  );
}

