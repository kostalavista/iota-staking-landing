'use client';

import { Container, Skeleton, Typography } from '@mui/material';
import { ReactElement } from 'react';

import { Section } from '@/modules/common/components/Section';
import { NATIVE_TOKEN, STAKED_TOKEN } from '@/modules/common/const';
import { percentFormat } from '@/modules/common/utils/formatters';

import earnIcon from './assets/earn-icon.svg';
import iotaIcon from './assets/iota-icon.svg';
import stIotaIcon from './assets/stIota-icon.svg';
import { EarnInfoItem } from './EarnInfoItem';
import { useEarnStyles } from './useEarnStyles';

const isRatioLoading = false;
const ONE = 1;

const trnaslations = {
  title: 'Stir up more yield with stIOTA',
  stake: 'Stake <br/>IOTA',
  stakeDescr: '	Connect a wallet holding IOTA and stake in a few clicks.',
  receive: 'Receive <br/>stIOTA',
  receiveDescr:
    'stIOTA represents staked IOTA and grows in value as you accumulate rewards',

  earn: 'Earn more, <br/>flexibly',
  earnDescr:
    'Collect staking rewards with the option to pursue additional DeFi yield',
};

interface IEarnProps {
  ratio?: number;
}

export function Earn({ ratio = 1 }: IEarnProps): ReactElement {
  const { classes } = useEarnStyles();

  const stIotaRatioDisplay = isRatioLoading ? (
    <Skeleton width={25} sx={{ mx: '0.2em' }} />
  ) : (
    percentFormat(ratio ? ONE / ratio : 1)
  );

  return (
    <Section sx={{ textAlign: 'center' }}>
      <Container maxWidth={false} sx={{ maxWidth: 1093 }}>
        <Typography className={classes.title} variant="h2">
          {trnaslations.title}
        </Typography>

        <div className={classes.infoList}>
          <EarnInfoItem
            iconSrc={iotaIcon.src}
            title={trnaslations.stake}
            description={trnaslations.stakeDescr}
          />

          <EarnInfoItem
            iconSrc={stIotaIcon.src}
            title={trnaslations.receive}
            description={trnaslations.receiveDescr}
            additionalInfo={
              <>
                {ONE} {STAKED_TOKEN} = {stIotaRatioDisplay} {NATIVE_TOKEN}
              </>
            }
          />

          <EarnInfoItem
            iconSrc={earnIcon.src}
            title={trnaslations.earn}
            description={trnaslations.earnDescr}
          />
        </div>
      </Container>
    </Section>
  );
}
