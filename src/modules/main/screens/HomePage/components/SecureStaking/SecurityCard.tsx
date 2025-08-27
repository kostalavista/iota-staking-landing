import Image from 'next/image';
import { ReactElement } from 'react';

import { STAKED_TOKEN } from '@/modules/common/const';

import image from './assets/card-4.png';
import { Card } from './Card';
import { useSecureStakingStyles } from './useSecureStakingStyles';

const translations = {
  secutiryTitle: 'Rest easy with ironclad security',
  secutiryDescription: `${STAKED_TOKEN}’s institutional-grade security has undergone Hacken audit`,
};

export function SecurityCard(): ReactElement {
  const { classes } = useSecureStakingStyles();

  return (
    <Card
      title={translations.secutiryTitle}
      description={translations.secutiryDescription}
      classes={{
        root: classes.cardSecurity,
        cardImage: classes.cardImageSecurity,
      }}
      imageSlot={
        <Image
          src={image.src}
          alt={translations.secutiryTitle}
          width={158}
          height={375}
          quality={95}
        />
      }
    />
  );
}
