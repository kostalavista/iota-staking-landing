'use client';

import { Box, Button, Container, Typography } from '@mui/material';
import Image from 'next/image';
import { ReactElement } from 'react';

import { BigFrame } from '@/modules/common/components/BigFrame';
import { Section } from '@/modules/common/components/Section';
import { START_STAKING_LINK } from '@/modules/common/const';
import {
  compactNumberFormat,
  numberFormat,
} from '@/modules/common/utils/formatters';

import heroBg from './assets/hero-bg.jpg';
import { useHeroStyles } from './useHeroStyles';

const translations = {
  title: 'IOTA Liquid Staking',
  logoAlt: 'SWIRL logo',
  description: 'Earn rewards and explore DeFi at the same time',
  startStaking: 'Launch Testnet App',
  tvl: (tvl: string) => `$${tvl} TVL`,
  apr: (apr: string) => `${apr}% APR`,
};

interface IHeroProps {
  tvl?: number;
  apr?: number;
}

export function Hero({
  tvl,
  apr,
}: IHeroProps): ReactElement {
  const { classes, cx } = useHeroStyles();

  return (
    <Section sx={{ pt: { xs: 1.25, md: 3 } }}>
      <Container>
        <BigFrame className={classes.box} imageSrc={heroBg.src}>
          <div className={classes.logoContainer}>
            <Image
              unoptimized
              src="/assets/logo-with-name.svg"
              width={140}
              height={42}
              alt={translations.logoAlt}
            />
          </div>

          <div className={classes.titleBox}>
            <Typography variant="h1" className={classes.title}>
              {translations.title}
            </Typography>

            {tvl && (
              <div className={cx(classes.stats, classes.statsTvl)}>
                <Box component="span" sx={{ display: { md: 'none' } }}>
                  {translations.tvl(compactNumberFormat(tvl))}
                </Box>

                <Box
                  component="span"
                  sx={{ display: { xs: 'none', md: 'block' } }}
                >
                  {translations.tvl(numberFormat(tvl))}
                </Box>
              </div>
            )}

            {apr && (
              <div className={cx(classes.stats, classes.statsApr)}>
                {translations.apr(numberFormat(apr))}
              </div>
            )}
          </div>

          <Typography className={classes.description}>
            {translations.description}
          </Typography>

          <Button
            fullWidth
            className={classes.button}
            size="large"
            variant="contained"
            color="primary"
            href={START_STAKING_LINK}
            target="_blank"
            rel="noreferrer"
          >
            {translations.startStaking}
          </Button>
        </BigFrame>
      </Container>
    </Section>
  );
}
