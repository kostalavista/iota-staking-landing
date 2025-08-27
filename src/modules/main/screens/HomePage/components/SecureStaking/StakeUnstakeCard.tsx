import Image from 'next/image';
import { ReactElement } from 'react';

import { STAKED_TOKEN } from '@/modules/common/const';

import { Card } from './Card';
import stakeUnstakeImage from './assets/card-2.png';
import { useSecureStakingStyles } from './useSecureStakingStyles';

const translations = {
  stakeUnstakeTitle: 'Instantly stake & unstake',
  stakeUnstakeDescription: `${STAKED_TOKEN} staking is as fast and easy as a swap. Trade it anytime to enter or exit staking`,
};

export function StakeUnstakeCard(): ReactElement {
  const { classes } = useSecureStakingStyles();

  return (
    <Card
      title={translations.stakeUnstakeTitle}
      description={translations.stakeUnstakeDescription}
      classes={{
        root: classes.cardStakeUnstake,
        cardImage: classes.cardImageStakeUnstake,
      }}
      imageSlot={
        <Image
          src={stakeUnstakeImage.src}
          alt={translations.stakeUnstakeTitle}
          width={368}
          height={268}
          quality={95}
        />
      }
    />
  );
}
