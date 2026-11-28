import * as WebBrowser from 'expo-web-browser';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react-native';
import React, { useState } from 'react';
import { Platform, Pressable, View } from 'react-native';
import { useTranslation } from 'react-i18next';

import { formatDate } from '@/lib/deadline';
import { formatNumber, toAsciiDigits } from '@/lib/format';
import { requestPermission } from '@/services/notifications';
import { fxStore, useFx } from '@/store/fx';
import { useTheme } from '@/theme/ThemeProvider';
import { AdSlot, Button, Card, Chip, ErrorState, Icon, SectionTitle, Skeleton, Text, TextField, ToggleRow, Screen } from '@/ui';
import { syncFxBackgroundTask } from './background';
import { changeSincePrevious, currencySymbol, FX_CURRENCIES, FX_SOURCES, type FxCurrency } from './rates';
import { useFxRates, useMyCurrency } from './useFxRates';

const parseAmount = (s: string) => {
  const n = Number(toAsciiDigits(s).replace(/\s/g, '').replace(',', '.'));
  return Number.isFinite(n) && n >= 0 ? n : null;
};

/** Tiny bar chart of the days this phone has seen (up to 30). */
function History({ cur }: { cur: FxCurrency }) {
  const { t } = useTranslation();
  const { c } = useTheme();
  const history = useFx((s) => s.history);
  if (history.length < 2) return <Text variant="caption" color="muted">{t('fx.historyEmpty')}</Text>;
  const vals = history.map((h) => h[cur]);
  const min = Math.min(...vals);
  const max = Math.max(...vals);
  const span = max - min || 1;
  return (
    <View style={{ gap: 6 }} accessibilityLabel={t('fx.historyA11y', { count: history.length })}>
      <View style={{ flexDirection: 'row', alignItems: 'flex-end', gap: 3, height: 64 }}>
        {vals.map((v, i) => (
          <View key={history[i]!.date} style={{ flex: 1, height: 8 + ((v - min) / span) * 56, borderRadius: 3, backgroundColor: i === vals.length - 1 ? c.primary : c.primaryTint2 }} />
        ))}
      </View>
      <Text variant="caption" color="muted">{t('fx.historyNote', { count: history.length })}</Text>
    </View>
  );
}

export function ExchangeRateScreen() {
  const { t, i18n } = useTranslation();
  const th = useTheme();
  const { c } = th;
  const lang = i18n.language;
  const { rates, loading, error, refetch } = useFxRates();
  const s = useFx();
  const cur = useMyCurrency();
  const [amountText, setAmountText] = useState(String(s.amount));
  const [levelText, setLevelText] = useState(s.alert.above ? String(s.alert.above) : '');
  const [alertMsg, setAlertMsg] = useState<string | null>(null);
  const amount = parseAmount(amountText);
  const title = t('fx.title');

  const setCurrency = (x: FxCurrency) => fxStore.set({ currency: x });
  const toggleAlert = async (on: boolean) => {
    setAlertMsg(null);
    const level = parseAmount(levelText);
    if (on && !level) { setAlertMsg(t('fx.levelError')); return; }
    if (on && Platform.OS !== 'web' && !(await requestPermission())) { setAlertMsg(t('fx.permissionNeeded')); return; }
    const now = rates?.[cur] ?? 0;
    // Armed only while the rate is still below the level, so it fires on the next crossing.
    fxStore.set((st) => ({ alert: { ...st.alert, enabled: on, currency: cur, above: level ?? st.alert.above, armed: now < (level ?? 0) } }));
    await syncFxBackgroundTask();
  };
  const saveLevel = (v: string) => {
    setLevelText(v);
    const level = parseAmount(v);
    if (level && s.alert.enabled) fxStore.set((st) => ({ alert: { ...st.alert, above: level, currency: cur, armed: (rates?.[cur] ?? 0) < level } }));
  };

  let main: React.ReactNode;
  if (!rates) {
    main = loading ? <Skeleton lines={3} /> : error ? <ErrorState onRetry={() => void refetch()} /> : <Skeleton lines={3} />;
  } else {
    const diff = changeSincePrevious(s.history, rates, cur);
    const up = (diff ?? 0) >= 0;
    main = (
      <>
        <View style={{ backgroundColor: c.heroBg, borderRadius: th.shape.card, padding: 20, gap: 6 }}>
          <Text size={13} weight="700" color={c.heroSub} uppercase>{t('fx.midMarket')}</Text>
          <Text size={32} lineHeight={40} weight="700" color={c.heroText}>€1 = {currencySymbol(cur)} {formatNumber(rates[cur], lang, 2)}</Text>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
            {diff !== null && Math.abs(diff) >= 0.005 ? (
              <>
                <Icon icon={up ? ArrowUpRight : ArrowDownRight} size={18} color={c.heroText} />
                <Text color={c.heroText} weight="600">{t(up ? 'fx.upBy' : 'fx.downBy', { amount: formatNumber(Math.abs(diff), lang, 2) })}</Text>
                <Text color={c.heroSub}>·</Text>
              </>
            ) : null}
            <Text color={c.heroSub}>{t('fx.asOf', { date: formatDate(rates.date, lang, { day: 'numeric', month: 'long', year: 'numeric' }) })}</Text>
          </View>
        </View>

        <Card style={{ gap: 12 }}>
          <SectionTitle>{t('fx.convert')}</SectionTitle>
          <TextField label={t('fx.amountEur')} value={amountText} keyboardType="decimal-pad"
            onChangeText={(v) => { setAmountText(v); const a = parseAmount(v); if (a !== null) fxStore.set({ amount: a }); }} />
          {FX_CURRENCIES.map((x) => (
            <View key={x} style={{ flexDirection: 'row', justifyContent: 'space-between', gap: 12, paddingVertical: 4 }}>
              <Text color="text2">{t(`fx.currency.${x}`)}</Text>
              <Text weight="700" size={17}>{amount === null ? '—' : `${currencySymbol(x)} ${formatNumber(amount * rates[x], lang, 2)}`}</Text>
            </View>
          ))}
          <Text variant="caption" color="muted">{t('fx.feeNote')}</Text>
        </Card>

        <Card style={{ gap: 8 }}>
          <SectionTitle>{t('fx.trend')}</SectionTitle>
          <History cur={cur} />
        </Card>
      </>
    );
  }

  return (
    <Screen title={title} large={false} back={{ label: t('tools.title'), href: '/tools' }} crumbs={[{ label: t('tools.title'), href: '/tools' }, { label: title }]}
      description={t('fx.description')}>
      <View style={{ flexDirection: 'row', gap: 8 }} accessibilityRole="radiogroup" accessibilityLabel={t('fx.showIn')}>
        {FX_CURRENCIES.map((x) => <Chip key={x} label={t(`fx.currency.${x}`)} selected={cur === x} onPress={() => setCurrency(x)} />)}
      </View>
      {main}

      <Card style={{ gap: 8 }}>
        <SectionTitle>{t('fx.alertTitle')}</SectionTitle>
        <Text color="text2">{t('fx.alertIntro')}</Text>
        <TextField label={t('fx.alertLevel', { symbol: currencySymbol(cur) })} value={levelText} onChangeText={saveLevel} keyboardType="decimal-pad"
          placeholder={rates ? formatNumber(Math.ceil(rates[cur] + 1), 'en', 0) : ''} hint={alertMsg ?? undefined} />
        <ToggleRow title={t('fx.alertToggle')} body={Platform.OS === 'web' ? t('fx.alertWeb') : t('fx.alertBody')} value={s.alert.enabled} onChange={(v) => void toggleAlert(v)} />
        {s.alert.enabled && s.alert.currency !== cur ? <Text variant="caption" color="warningText">{t('fx.alertOtherCurrency', { currency: t(`fx.currency.${s.alert.currency}`) })}</Text> : null}
      </Card>

      {rates ? (
        <Pressable accessibilityRole="link" onPress={() => void WebBrowser.openBrowserAsync(FX_SOURCES[rates.source].url)} style={{ minHeight: 44, justifyContent: 'center' }}>
          <Text variant="caption" color="muted">{t('fx.source', { name: FX_SOURCES[rates.source].name })} ↗</Text>
        </Pressable>
      ) : null}
      <Text variant="caption" color="muted">{t('fx.disclaimer')}</Text>
      {rates ? <Button variant="text" fullWidth={false} label={t('fx.refresh')} onPress={() => void refetch()} /> : null}
      <AdSlot format="native" placement="exchange-rate" />
    </Screen>
  );
}
