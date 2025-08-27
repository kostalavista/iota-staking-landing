'use client';

import { Button, Container, Typography } from '@mui/material';
import Image from 'next/image';
import { ReactElement } from 'react';

import { Section } from '@/modules/common/components/Section';
import { START_STAKING_LINK } from '@/modules/common/const';

import { useCallToActionStyles } from './useCallToActionStyles';

const nonBreakingSpace = '\u00A0';

const translations = {
  text: `Make your IOTA work for${nonBreakingSpace}you`,
  startStaking: 'Launch Testnet App',
  logoAlt: 'SWIRL logo',
};

export function CallToAction(): ReactElement {
  const { classes } = useCallToActionStyles();

  return (
    <Section
      sx={{
        textAlign: 'center',
        pt: { xs: 8, md: 13 },
        pb: { xs: 14, md: 15 },
      }}
    >
      <Container>
        <div className={classes.logoContainer}>
          <Image
            unoptimized
            src="/assets/logo-with-name.svg"
            width={140}
            height={42}
            alt={translations.logoAlt}
          />
        </div>

        <Typography className={classes.title} variant="h1" component="h2">
          {translations.text}
        </Typography>

        <Button
          size="large"
          variant="contained"
          href={START_STAKING_LINK}
          target="_blank"
          rel="noreferrer"
          sx={{ width: 300 }}
        >
          {translations.startStaking}
        </Button>
      </Container>
    </Section>
  );
}
