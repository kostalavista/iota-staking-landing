import Image from 'next/image';
import { ReactElement } from 'react';

import { STAKED_TOKEN } from '@/modules/common/const';

import { StakedRatio } from '../StakedRatio';
import { Card } from './Card';
import image from './assets/card-3.png';
import { useSecureStakingStyles } from './useSecureStakingStyles';

const translations = {
  earnTitle: 'Sit back, relax, and earn',
  earnDescription: `Watch ${STAKED_TOKEN} work for you with automatic rewards collection and staking`,
};

export function EarnCard(): ReactElement {
  const { classes } = useSecureStakingStyles();

  return (
    <Card
      title={translations.earnTitle}
      description={translations.earnDescription}
      classes={{ root: classes.cardEarn, cardImage: classes.cardImageEarn }}
      imageSlot={
        <Image
          src={image.src}
          alt={translations.earnTitle}
          width={549}
          height={549}
          quality={95}
        />
      }
    >
      <StakedRatio />
    </Card>
  );
}
