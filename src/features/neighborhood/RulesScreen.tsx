import React from 'react';
import { useTranslation } from 'react-i18next';

import { Callout, Card, Screen, Text } from '@/ui';

const RULES = ['public', 'noHomes', 'noContact', 'respect', 'jobs', 'noCash', 'true', 'report', 'removal'] as const;

/** Neighborhood rules (DSA: published content rules; App Store / Play UGC policy). */
export function RulesScreen() {
  const { t } = useTranslation();
  const title = t('neighborhood.rulesTitle');
  return (
    <Screen title={title} large={false} back={{ label: t('neighborhood.title'), href: '/neighborhood' }}
      crumbs={[{ label: t('neighborhood.title'), href: '/neighborhood' }, { label: title }]}>
      <Text color="text2">{t('neighborhood.rulesIntro')}</Text>
      <Card style={{ gap: 12 }}>
        {RULES.map((r) => <Text key={r}>• {t(`neighborhood.rule.${r}`)}</Text>)}
      </Card>
      <Callout kind="legal" text={t('neighborhood.rulesLegal')} />
    </Screen>
  );
}
