'use client';

import { Container, Typography } from '@mui/material';
import Image from 'next/image';
import { ReactElement } from 'react';

import { BigFrame } from '@/modules/common/components/BigFrame';
import { Section } from '@/modules/common/components/Section';
import { NATIVE_TOKEN, STAKED_TOKEN } from '@/modules/common/const';

import liquidityImage from './assets/card-1.png';
import rewardsImage from './assets/card-2.png';
import redemtionImage from './assets/card-3.png';
import tradeImage from './assets/card-4.png';

import { AboutCard } from './AboutCard';
import { useAboutStyles } from './useAboutStyles';

const translations = {
  title: `ABOUT ${STAKED_TOKEN}`,
  descr: `${NATIVE_TOKEN}’s first liquid staking token offers a more rewarding experience`,

  liquidityCardTitle: 'Abundant liquidity',
  liquidityCardDescr:
    'Trade, lend, and farm with more stability and efficiency',

  rewardsCardTitle: 'Competitive rewards',
  rewardsCardDescr:
    'Combine an attractive base APY with simultaneous DeFi rewards',

  redemptionCardTitle: 'Immediate redemption',
  redemptionCardDescr: `Retain instant access to your staked ${NATIVE_TOKEN} tokens with no waiting period to unstake`,

  tradeCardTitle: 'Easy to send & trade',
  tradeCardDescr: `Use ${STAKED_TOKEN} on your favorite wallets and exchanges`,
};

// interface IAboutProps {}

export function About(): ReactElement {
  const { classes } = useAboutStyles();

  return (
    <Section className={classes.root}>
      <Container>
        <BigFrame className={classes.frame}>
          <Typography className={classes.title} variant="h1" component="h2">
            {translations.title}
          </Typography>

          <Typography className={classes.descr}>
            {translations.descr}
          </Typography>

          <div className={classes.cards}>
            <AboutCard
              title={translations.liquidityCardTitle}
              description={translations.liquidityCardDescr}
              imageSlot={
                <Image
                  src={liquidityImage.src}
                  alt={translations.liquidityCardTitle}
                  width={293}
                  height={328}
                  quality={95}
                />
              }
            />

            <AboutCard
              title={translations.rewardsCardTitle}
              description={translations.rewardsCardDescr}
              imageSlot={
                <Image
                  src={rewardsImage.src}
                  alt={translations.rewardsCardTitle}
                  width={293}
                  height={304}
                  quality={95}
                />
              }
            />

            <AboutCard
              title={translations.redemptionCardTitle}
              description={translations.redemptionCardDescr}
              imageSlot={
                <Image
                  src={redemtionImage.src}
                  alt={translations.redemptionCardTitle}
                  width={293}
                  height={293}
                  quality={95}
                />
              }
            />

            <AboutCard
              title={translations.tradeCardTitle}
              description={translations.tradeCardDescr}
              imageSlot={
                <Image
                  src={tradeImage.src}
                  alt={translations.tradeCardTitle}
                  width={292}
                  height={319}
                  quality={95}
                />
              }
            />
          </div>
        </BigFrame>
      </Container>
    </Section>
  );
}
