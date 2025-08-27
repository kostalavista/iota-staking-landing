'use client';

import { ReactElement, useEffect, useState } from 'react';

import { getStats, IStats } from '@/modules/api';

import { About } from './components/About';
import { CallToAction } from './components/CallToAction';
import { Earn } from './components/Earn';
import { Hero } from './components/Hero';
import { HowTo } from './components/HowTo';
import { SecureStaking } from './components/SecureStaking';
import { ValidatorsMap } from './components/ValidatorsMap';

export function HomePage(): ReactElement {
  const [stats, setStats] = useState<IStats>();

  useEffect(() => {
    getStats().then(setStats);
  }, [setStats]);

  return (
    <>
      <Hero apr={stats?.apyTotal} tvl={stats?.tvl} />

      <Earn ratio={stats?.ratio} />

      <About />

      <SecureStaking apy={stats?.apyTotal} stakers={stats?.stakers} tvl={stats?.tvl} />

      <HowTo />

      <ValidatorsMap />

      <CallToAction />
    </>
  );
}
