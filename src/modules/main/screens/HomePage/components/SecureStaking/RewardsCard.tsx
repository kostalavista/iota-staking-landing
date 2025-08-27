import Image from 'next/image';
import { ReactElement } from 'react';

import { STAKED_TOKEN } from '@/modules/common/const';

import { Card } from './Card';
import image from './assets/card-1.png';
import { useSecureStakingStyles } from './useSecureStakingStyles';

const translations = {
  rewardsTitle: 'Supplement rewards in DeFi',
  rewardsDescription: `Use ${STAKED_TOKEN} for various DeFi strategies to make the most of your capital`,
};

export function RewardsCard(): ReactElement {
  const { classes } = useSecureStakingStyles();

  return (
    <Card
      title={translations.rewardsTitle}
      description={translations.rewardsDescription}
      classes={{ cardImage: classes.cardImageRewards }}
      imageSlot={
        <Image
          src={image.src}
          alt={translations.rewardsTitle}
          width={499}
          height={436}
          quality={95}
        />
      }
    />
  );
}
