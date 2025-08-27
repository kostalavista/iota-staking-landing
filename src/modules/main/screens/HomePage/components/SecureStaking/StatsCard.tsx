import Image from 'next/image';
import { ReactElement } from 'react';

import { compactNumberFormat } from '@/modules/common/utils/formatters';
import image from './assets/card-5.png';
import { Card } from './Card';
import { StatsItem } from './StatsItem';
import { useSecureStakingStyles } from './useSecureStakingStyles';

const translations = {
  title: 'Keep an eye on APY',
  descr:
    'Check your rewards progress at any time via a user-friendly dashboard',
  stakers: 'Stakers',
  apy: 'APY',
  tvl: 'TVL',
};

export interface IStatsCardProps {
  stakers?: number;
  apy?: number;
  tvl?: number;
}

export function StatsCard({
  stakers,
  apy,
  tvl,
}: IStatsCardProps): ReactElement {
  const { classes } = useSecureStakingStyles();

  return (
    <Card
      title={translations.title}
      description={translations.descr}
      classes={{
        cardImage: classes.cardImageStats,
      }}
      imageSlot={
        <Image
          src={image.src}
          alt={translations.title}
          width={686}
          height={227}
          quality={95}
        />
      }
    >
      <div className={classes.statsList}>
        {stakers && (
          <StatsItem
            title={translations.stakers}
            value={compactNumberFormat(stakers)}
          />
        )}

        {apy && <StatsItem title={translations.apy} value={`${apy}%`} />}
        {tvl &&  <StatsItem title={translations.tvl} value={compactNumberFormat(tvl)} />}
      </div>
    </Card>
  );
}
