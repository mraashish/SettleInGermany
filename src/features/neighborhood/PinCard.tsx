import { router } from 'expo-router';
import * as WebBrowser from 'expo-web-browser';
import { BadgeCheck, EyeOff, Flag, Navigation, ThumbsUp } from 'lucide-react-native';
import React, { useState } from 'react';
import { Linking, Pressable, View } from 'react-native';
import { useTranslation } from 'react-i18next';

import { formatNumber } from '@/lib/format';
import { Button, Callout, Card, Chip, Icon, Pill, Text } from '@/ui';
import { errorText, type Pin, useNeighborhoodActions } from './api';
import { PIN_COLOURS } from './mapStyle';
import { applyUrl, REPORT_REASONS, type ReportReason } from './rules';

const directionsUrl = (p: Pin) => `https://www.openstreetmap.org/?mlat=${p.lat}&mlon=${p.lng}#map=17/${p.lat}/${p.lng}`;

function Action({ icon, label, onPress, disabled }: { icon: typeof Flag; label: string; onPress: () => void; disabled?: boolean }) {
  return (
    <Pressable accessibilityRole="button" onPress={onPress} disabled={disabled}
      style={{ minHeight: 44, flexDirection: 'row', alignItems: 'center', gap: 6, paddingRight: 12, opacity: disabled ? 0.5 : 1 }}>
      <Icon icon={icon} size={18} color="text2" />
      <Text variant="bodySmall" color="text2" weight="600">{label}</Text>
    </Pressable>
  );
}

/**
 * One pin: what it is, who posted it (masked name only), and what you can do with it.
 * Signed-out users can read; the actions send them to sign in.
 */
export function PinCard({ pin, signedIn, onClose }: { pin: Pin; signedIn: boolean; onClose?: () => void }) {
  const { t, i18n } = useTranslation();
  const lang = i18n.language;
  const a = useNeighborhoodActions();
  const [reporting, setReporting] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const needAccount = () => router.push('/onboarding/8');
  const guard = (fn: () => void) => () => (signedIn ? fn() : needAccount());

  const report = (reason: ReportReason) => a.report.mutate({ id: pin.id, reason }, {
    onSuccess: (r) => { setReporting(false); setMessage(r === 'removed' ? t('neighborhood.reportedRemoved') : t('neighborhood.reportedHidden')); onClose?.(); },
    onError: (e) => setMessage(errorText(e)),
  });

  const job = pin.job;
  const apply = job ? applyUrl(job.apply) : null;

  return (
    <Card style={{ gap: 10 }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
        <View style={{ width: 12, height: 12, borderRadius: 6, backgroundColor: PIN_COLOURS[pin.type] }} />
        <Text variant="caption" weight="700" color="muted" uppercase>{t(`neighborhood.type.${pin.type}`)}</Text>
        {pin.audience !== 'anyone' ? <Pill tone="neutral" label={t(`neighborhood.audienceShort.${pin.audience}`)} /> : null}
        {pin.is_team ? <Pill tone="tint" label={t('neighborhood.teamPin')} /> : null}
      </View>
      <Text size={18} weight="700" heading={3}>{pin.title}</Text>
      {pin.note ? <Text color="text2">{pin.note}</Text> : null}

      {job ? (
        <View style={{ gap: 6 }}>
          <Text weight="600">
            {t(`neighborhood.jobKind.${job.kind}`)} · {formatNumber(job.pay, lang, 2)} € {t('neighborhood.perHour')} · {t('neighborhood.hoursWeek', { n: job.hours })}
          </Text>
          <Text variant="caption" color="muted">
            {[t(`neighborhood.german.${job.german}`), job.english_ok ? t('neighborhood.englishOk') : null].filter(Boolean).join(' · ')}
          </Text>
          {job.tags.length ? (
            <View style={{ flexDirection: 'row', gap: 6, flexWrap: 'wrap' }}>
              {job.tags.map((tag) => <Pill key={tag} tone="neutral" label={t(`neighborhood.tag.${tag}`)} />)}
            </View>
          ) : null}
          {apply ? <Button variant="secondary" fullWidth={false} label={t('neighborhood.apply')} onPress={() => void Linking.openURL(apply)} />
            : <Text>{t('neighborhood.applyHow')}: {job.apply}</Text>}
          <Callout kind="warning" text={t('neighborhood.scamWarning')} />
          <Callout kind="tip" text={t('neighborhood.workLimitNote')} />
          <Pressable accessibilityRole="link" onPress={() => router.push('/tools/work-limit')} style={{ minHeight: 44, justifyContent: 'center' }}>
            <Text color="primary" weight="600">{t('neighborhood.checkWorkLimit')}</Text>
          </Pressable>
        </View>
      ) : null}

      <Text variant="caption" color="muted">
        {pin.is_team ? t('neighborhood.byTeam') : t('neighborhood.postedBy', { name: pin.posted_by ?? '—' })}
        {pin.confirmations > 0 ? ` · ${t('neighborhood.confirmedBy', { count: pin.confirmations })}` : ''}
      </Text>

      <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
        <Action icon={Navigation} label={t('neighborhood.directions')} onPress={() => void WebBrowser.openBrowserAsync(directionsUrl(pin))} />
        {pin.is_mine ? null : (
          <>
            <Action icon={pin.confirmed_by_me ? BadgeCheck : ThumbsUp} label={pin.confirmed_by_me ? t('neighborhood.confirmed') : t('neighborhood.stillAccurate')}
              disabled={pin.confirmed_by_me} onPress={guard(() => a.confirm.mutate(pin.id))} />
            <Action icon={Flag} label={t('neighborhood.report')} onPress={guard(() => setReporting((r) => !r))} />
            {pin.is_team ? null : (
              <Action icon={EyeOff} label={t('neighborhood.hidePoster')} onPress={guard(() => a.block.mutate(pin.id, {
                onSuccess: () => { setMessage(t('neighborhood.posterHidden')); onClose?.(); },
              }))} />
            )}
          </>
        )}
      </View>

      {reporting ? (
        <View style={{ gap: 8 }}>
          <Text weight="600">{t('neighborhood.reportWhy')}</Text>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
            {REPORT_REASONS.filter((r) => r !== 'cash_job' || pin.type === 'job').map((r) => (
              <Chip key={r} label={t(`neighborhood.reason.${r}`)} onPress={() => report(r)} />
            ))}
          </View>
          <Text variant="caption" color="muted">{t('neighborhood.reportNote')}</Text>
        </View>
      ) : null}
      {message ? <Text variant="caption" color="text2" accessibilityLiveRegion="polite">{message}</Text> : null}
    </Card>
  );
}
