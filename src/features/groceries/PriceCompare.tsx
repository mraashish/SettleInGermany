import { ChevronDown } from 'lucide-react-native';
import React, { useMemo, useState } from 'react';
import { Pressable, View } from 'react-native';
import { useTranslation } from 'react-i18next';

import { formatDate } from '@/lib/deadline';
import { formatNumber } from '@/lib/format';
import { useTheme } from '@/theme/ThemeProvider';
import { Card, Divider, Icon, Pill, SectionTitle, SelectCard, Sheet, Text } from '@/ui';
import { CATEGORIES } from './checks';
import { chainById } from './chains';
import { compareItem, itemsOf, type ComparedRow, type ItemOption } from './prices';
import { usePrices } from './usePrices';

function useItemName() {
  const { t } = useTranslation();
  return (o: Pick<ItemOption, 'item' | 'item_name'>) => t(`groceries.items.${o.item}`, { defaultValue: o.item_name });
}

function PriceRowView({ r, unitLabel, first }: { r: ComparedRow; unitLabel: string; first: boolean }) {
  const { t, i18n } = useTranslation();
  const { c } = useTheme();
  const lang = i18n.language;
  const shop = chainById(r.chain)?.name ?? r.chain;
  const detail = [r.product, r.pack && r.pack_price !== null ? `${r.pack} · ${formatNumber(r.pack_price, lang, 2)} €` : r.pack].filter(Boolean).join(' · ');
  const a11y = [shop, `${formatNumber(r.price_per_unit, lang, 2)} € ${unitLabel}`, r.best ? t('groceries.compare.best') : null,
    r.status !== 'verified' ? t(`groceries.compare.status.${r.status}`) : null].filter(Boolean).join(', ');
  return (
    <View>
      {first || r.best ? null : <Divider />}
      <View accessible accessibilityLabel={a11y}
        style={{ flexDirection: 'row', gap: 12, paddingVertical: 10, paddingHorizontal: r.best ? 10 : 0, marginVertical: r.best ? 2 : 0,
          borderRadius: 10, backgroundColor: r.best ? c.successBg : undefined }}>
        <View style={{ flex: 1, gap: 2 }}>
          <Text weight="600">{shop}</Text>
          {detail ? <Text variant="caption" color="muted" lang="de">{detail}</Text> : null}
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginTop: 2 }}>
            {r.best ? <Pill tone="success" label={t('groceries.compare.best')} /> : null}
            {r.status !== 'verified' ? <Pill tone={r.status === 'promo' ? 'accent' : 'neutral'} label={t(`groceries.compare.status.${r.status}`)} /> : null}
          </View>
        </View>
        <View style={{ alignItems: 'flex-end', gap: 2 }}>
          <Text weight="700" size={17} color={r.best ? 'successText' : 'text'}>{formatNumber(r.price_per_unit, lang, 2)} €</Text>
          <Text variant="caption" color="muted">{unitLabel}</Text>
          {r.aboveBest ? <Text variant="caption" color="muted">{t('groceries.compare.above', { pct: r.aboveBest })}</Text> : null}
        </View>
      </View>
    </View>
  );
}

/** "Compare prices": pick a staple, see its regular price per kg/L in every shop we have, cheapest first. */
export function PriceCompare() {
  const { t, i18n } = useTranslation();
  const { c } = useTheme();
  const lang = i18n.language;
  const name = useItemName();
  const q = usePrices();
  const rows = useMemo(() => q.data ?? [], [q.data]);
  const items = useMemo(() => itemsOf(rows), [rows]);
  const [picked, setPicked] = useState<string | null>(null);
  const [open, setOpen] = useState(false);

  const current = items.find((o) => o.item === picked) ?? items[0];
  if (!current) return null;
  const compared = compareItem(rows.filter((r) => r.item === current.item));
  const unitLabel = t(`groceries.compare.per.${current.unit}`);
  const checked = compared.reduce((m, r) => (r.checked_on > m ? r.checked_on : m), compared[0]?.checked_on ?? '');
  const hasEstimate = compared.some((r) => r.status === 'estimate');
  const hasAssumed = compared.some((r) => r.status === 'assumed');
  const noBest = !compared.some((r) => r.best);

  return (
    <Card style={{ gap: 8 }}>
      <SectionTitle>{t('groceries.compare.title')}</SectionTitle>
      <Text variant="caption" color="muted">{t('groceries.compare.body')}</Text>

      <Pressable accessibilityRole="button" accessibilityLabel={t('groceries.compare.pickA11y', { item: name(current) })} onPress={() => setOpen(true)}
        style={({ pressed }) => ({ minHeight: 48, flexDirection: 'row', alignItems: 'center', gap: 8, paddingHorizontal: 14, borderRadius: 12,
          borderWidth: 1, borderColor: c.borderStrong, backgroundColor: c.surface, opacity: pressed ? 0.85 : 1 })}>
        <Text weight="600" size={17} style={{ flex: 1 }}>{name(current)}</Text>
        <Icon icon={ChevronDown} size={20} color="muted" />
      </Pressable>

      <View style={{ flexDirection: 'row', justifyContent: 'space-between', paddingTop: 4 }}>
        <Text variant="caption" color="muted" weight="600">{t('groceries.compare.shop')}</Text>
        <Text variant="caption" color="muted" weight="600">{t('groceries.compare.price', { unit: unitLabel })}</Text>
      </View>
      <View>
        {compared.map((r, i) => <PriceRowView key={r.chain} r={r} unitLabel={unitLabel} first={i === 0} />)}
      </View>

      {noBest ? <Text variant="caption" color="muted">{t('groceries.compare.noBest')}</Text> : null}
      {hasEstimate ? <Text variant="caption" color="muted">{t('groceries.compare.estimateNote')}</Text> : null}
      {hasAssumed ? <Text variant="caption" color="muted">{t('groceries.compare.assumedNote')}</Text> : null}
      <Text variant="caption" color="muted">
        {t('groceries.compare.footer', { date: formatDate(checked, lang) })}
      </Text>

      <Sheet visible={open} title={t('groceries.compare.pickTitle')} onClose={() => setOpen(false)}>
        {CATEGORIES.filter((k) => items.some((o) => o.category === k)).map((k) => (
          <View key={k} style={{ gap: 8 }}>
            <Text weight="700" color="muted" heading>{t(`groceries.category.${k}`)}</Text>
            {items.filter((o) => o.category === k).map((o) => (
              <SelectCard key={o.item} title={name(o)} selected={o.item === current.item} minHeight={52}
                onPress={() => { setPicked(o.item); setOpen(false); }} />
            ))}
          </View>
        ))}
      </Sheet>
    </Card>
  );
}
