import { ReactElement } from 'react';

import { InfoChip } from './InfoChip';

const operators = 23;
const regions = 15;

const translations = {
  nodeOperators: `${operators} node operators`,
  regions: `${regions}+ regions with validators`,
  uptime: '99.99% uptime',
};

export function InfoChips(): ReactElement {
  return (
    <>
      <InfoChip
        sx={{
          top: { xs: '50%', md: '36%' },
          right: { xs: '10%', md: '9%' },
        }}
      >
        {translations.regions}
      </InfoChip>

      <InfoChip
        sx={{
          bottom: { xs: '15%', md: '18%' },
          left: { xs: '40%', md: '21%' },
        }}
      >
        {translations.uptime}
      </InfoChip>
    </>
  );
}
