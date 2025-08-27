'use client';

import { Container, Typography } from '@mui/material';
import { ReactElement } from 'react';

import { Section } from '@/modules/common/components/Section';
import { STAKED_TOKEN } from '@/modules/common/const';

import { EarnCard } from './EarnCard';
import { RewardsCard } from './RewardsCard';
import { SecurityCard } from './SecurityCard';
import { StakeUnstakeCard } from './StakeUnstakeCard';
import { IStatsCardProps, StatsCard } from './StatsCard';
import { useSecureStakingStyles } from './useSecureStakingStyles';

const translations = {
  title: 'Smart, fast & secure staking',
  description: `Swirl provides an easy, safe, and user-friendly way to earn with ${STAKED_TOKEN}`,
};

export function SecureStaking({
  apy,
  stakers,
  tvl,
}: IStatsCardProps): ReactElement {
  const { classes } = useSecureStakingStyles();

  return (
    <Section>
      <Container maxWidth={false} sx={{ maxWidth: 1308 }}>
        <Typography variant="h2" align="center" mb={1.5}>
          {translations.title}
        </Typography>

        <Typography align="center" mb={6}>
          {translations.description}
        </Typography>

        <div className={classes.cardsGrid}>
          <RewardsCard />

          <StakeUnstakeCard />

          <EarnCard />

          <SecurityCard />

          <StatsCard apy={apy} stakers={stakers} tvl={tvl} />
        </div>
      </Container>
    </Section>
  );
}
