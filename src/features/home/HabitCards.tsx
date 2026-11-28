import { Link } from 'expo-router';
import { ArrowDownRight, ArrowUpRight, BellPlus, ChevronRight, Flame, Languages } from 'lucide-react-native';
import React from 'react';
import { Pressable, View } from 'react-native';
import { useTranslation } from 'react-i18next';

import { LESSONS } from '@/content/lessons';
import { formatDate } from '@/lib/deadline';
import { formatNumber } from '@/lib/format';
import { useFx } from '@/store/fx';
import { useLessons } from '@/store/lessons';
import { usePrefs } from '@/store/prefs';
import { useTheme } from '@/theme/ThemeProvider';
import { Card, DueChip, Icon, SectionTitle, Text } from '@/ui';
import { changeSincePrevious, currencySymbol, FX_CURRENCIES } from '../fx/rates';
import { useFxRates, useMyCurrency } from '../fx/useFxRates';
import { localDay, nextLesson, streakOf } from '../lessons/streak';
import { useDeadlineRows } from '../reminders/useDeadlineRows';

/** Home: today’s 5-minute German lesson with the streak. */
export function LessonCard() {
  const { t } = useTranslation();
  const th = useTheme();
  const { c } = th;
  const lang = usePrefs((s) => s.language);
  const { days, done } = useLessons();
  const today = localDay();
  const doneToday = days.includes(today);
  const streak = streakOf(days, today);
  const lesson = nextLesson(LESSONS, done);
  return (
    <Link href="/tools/daily-german" asChild>
      <Pressable accessibilityRole="link" style={{ backgroundColor: c.surface, borderWidth: 1, borderColor: doneToday ? c.border : c.accent, borderRadius: th.shape.card, paddingVertical: 14, paddingHorizontal: 16, flexDirection: 'row', alignItems: 'center', gap: 14 }}>
        <View style={{ width: 44, height: 44, borderRadius: 12, backgroundColor: c.accentBg, alignItems: 'center', justifyContent: 'center' }}>
          <Icon icon={streak > 0 ? Flame : Languages} color={c.accent} />
        </View>
        <View style={{ flex: 1, gap: 2 }}>
          <Text size={13} weight="700" color="muted" uppercase>{streak > 0 ? t('lesson.streak', { count: streak }) : t('lesson.homeOverline')}</Text>
          <Text size={15} weight="600">{doneToday ? t('lesson.homeDone') : t('lesson.homeTitle', { topic: lesson.topic[lang] })}</Text>
          <Text variant="caption" color="muted">{doneToday ? t('lesson.homeDoneSub') : streak > 0 ? t('lesson.homeKeep') : t('lesson.homeSub')}</Text>
        </View>
        <Icon icon={ChevronRight} color="muted" />
      </Pressable>
    </Link>
  );
}

/** Home: €1 in rupees, with the change since the previous day. */
export function FxCard() {
  const { t, i18n } = useTranslation();
  const th = useTheme();
  const { c } = th;
  const { rates } = useFxRates();
  const history = useFx((s) => s.history);
  const mine = useMyCurrency();
  const other = FX_CURRENCIES.find((x) => x !== mine)!;
  if (!rates) return null;
  const diff = changeSincePrevious(history, rates, mine);
  const up = (diff ?? 0) >= 0;
  return (
    <Link href="/tools/exchange-rate" asChild>
      <Pressable accessibilityRole="link" style={{ backgroundColor: c.surface, borderWidth: 1, borderColor: c.border, borderRadius: th.shape.card, paddingVertical: 14, paddingHorizontal: 16, flexDirection: 'row', alignItems: 'center', gap: 14 }}>
        <View style={{ flex: 1, gap: 2 }}>
          <Text size={13} weight="700" color="muted" uppercase>{t('fx.homeOverline')}</Text>
          <Text size={20} lineHeight={26} weight="700">€1 = {currencySymbol(mine)} {formatNumber(rates[mine], i18n.language, 2)}</Text>
          <Text variant="caption" color="muted">
            {currencySymbol(other)} {formatNumber(rates[other], i18n.language, 2)} · {t('fx.asOf', { date: formatDate(rates.date, i18n.language, { day: 'numeric', month: 'short' }) })}
          </Text>
        </View>
        {diff !== null && Math.abs(diff) >= 0.005 ? (
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 2 }} accessibilityLabel={t(up ? 'fx.upBy' : 'fx.downBy', { amount: formatNumber(Math.abs(diff), i18n.language, 2) })}>
            <Icon icon={up ? ArrowUpRight : ArrowDownRight} size={18} color={up ? 'successText' : 'danger'} />
            <Text size={14} weight="600" color={up ? 'successText' : 'danger'}>{formatNumber(Math.abs(diff), i18n.language, 2)}</Text>
          </View>
        ) : null}
        <Icon icon={ChevronRight} color="muted" />
      </Pressable>
    </Link>
  );
}

/** Home: the next deadlines from the roadmap and the user’s own reminders. */
export function UpcomingDeadlines() {
  const { t, i18n } = useTranslation();
  const { c } = useTheme();
  const all = useDeadlineRows();
  const rows = all.slice(0, 3);
  const hasOwn = all.some((r) => r.reminder);
  return (
    <View style={{ gap: 8 }}>
      <SectionTitle action={
        <Link href="/me/reminders" asChild>
          <Pressable accessibilityRole="link" style={{ minHeight: 44, justifyContent: 'center' }}><Text size={14} weight="600" color="primary">{t('reminders.title')}</Text></Pressable>
        </Link>
      }>{t('home.upcoming')}</SectionTitle>
      <Card padded={false} style={{ paddingHorizontal: 16 }}>
        {rows.map((r, i) => (
          <Link key={r.id} href={(r.reminder ? `/me/reminders/new?id=${r.reminder.id}` : r.href ?? '/me/reminders') as never} asChild>
            <Pressable accessibilityRole="link" style={{ minHeight: 56, flexDirection: 'row', alignItems: 'center', gap: 12, borderTopWidth: i ? 1 : 0, borderColor: c.divider, paddingVertical: 8 }}>
              <View style={{ flex: 1 }}>
                <Text size={15} weight="600">{r.title}</Text>
                <Text variant="caption" color="muted">{formatDate(r.date, i18n.language)}{r.repeat && r.repeat !== 'none' ? ` · ${t(`reminders.repeats.${r.repeat}`)}` : ''}</Text>
              </View>
              <DueChip due={r.date} compact />
            </Pressable>
          </Link>
        ))}
        {!hasOwn ? (
          <Link href="/me/reminders/new" asChild>
            <Pressable accessibilityRole="link" style={{ minHeight: 56, flexDirection: 'row', alignItems: 'center', gap: 12, borderTopWidth: rows.length ? 1 : 0, borderColor: c.divider, paddingVertical: 8 }}>
              <Icon icon={BellPlus} color="primary" />
              <View style={{ flex: 1 }}>
                <Text size={15} weight="600" color="primary">{t('reminders.homeCta')}</Text>
                <Text variant="caption" color="muted">{t('reminders.homeCtaSub')}</Text>
              </View>
            </Pressable>
          </Link>
        ) : null}
      </Card>
    </View>
  );
}
