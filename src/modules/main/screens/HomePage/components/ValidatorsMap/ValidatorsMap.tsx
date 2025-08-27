'use client';

import { Container, Typography } from '@mui/material';
import { ReactElement } from 'react';

import { BigFrame } from '@/modules/common/components/BigFrame';
import { Section } from '@/modules/common/components/Section';

import mapImage from './assets/map.jpg';
import { InfoChips } from './InfoChips';
import { useValidatorsMapStyles } from './useValidatorsMapStyles';
import { ValidatorPinList } from './ValidatorPinList';

const translations = {
  title: 'High-performance validators spread globally',
};

export function ValidatorsMap(): ReactElement {
  const { classes } = useValidatorsMapStyles();

  return (
    <Section>
      <Container>
        <BigFrame className={classes.box} imageSrc={mapImage.src}>
          <Typography className={classes.title} variant="h2" component="h2">
            {translations.title}
          </Typography>

          <InfoChips />

          <ValidatorPinList />
        </BigFrame>
      </Container>
    </Section>
  );
}
