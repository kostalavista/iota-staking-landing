import { ReactElement } from 'react';

import { Box } from '@mui/material';
import { ValidatorPin } from './ValidatorPin';
import daicLogo from './assets/validators/DAIC-Coinage.png';
import dltGreenLogo from './assets/validators/DLT-Green.png';
import lugaNodesLogo from './assets/validators/Luga-Nodes.png';
import matrixedLinkLogo from './assets/validators/MatrixedLink.png';
import nightlybLogo from './assets/validators/Nightly.png';
import ankrLogo from './assets/validators/ankr.png';
import blockscopeLogo from './assets/validators/blockscope.png';
import cosmostationLogo from './assets/validators/cosmostation.png';
import dsrvLogo from './assets/validators/dsrv.png';
import infstonesLogo from './assets/validators/infstones.png';
import kilnLogo from './assets/validators/kiln.png';
import nakamaLogo from './assets/validators/nakama.png';
import nansenLogo from './assets/validators/nansen.png';
import p2pLogo from './assets/validators/p2p.png';
import staketabLogo from './assets/validators/staketab.png';

const translations = {
  ankr: 'Ankr',
  kiln: 'Kiln',
  p2p: 'P2P',
  nansen: 'Nansen',
  infstones: 'InfStones',
  staketab: 'StakeTab',
  blockscope: 'Blockscope',
  dsrv: 'DSRV',
  daic: 'DAIC Coinage',
  nakama: 'Nakama',
  nightlyb: 'Nightly',
  lugaNodes: 'Luga Nodes',
  dltGreen: 'DLT Green',
  cosmostation: 'Cosmostation',
  matrixedLink: 'Matrixed Link',
};

export function ValidatorPinList(): ReactElement {
  return (
    <Box component="ul" sx={{ p: 0, m: 0, listStyle: 'none' }}>
      <ValidatorPin
        imageSrc={ankrLogo.src}
        name={translations.ankr}
        sx={{
          top: { xs: '63.2%', md: '45%' },
          left: { xs: '83.7%', md: '17%' },
        }}
      />

      <ValidatorPin
        imageSrc={kilnLogo.src}
        name={translations.kiln}
        sx={{
          top: { xs: '39.5%', md: '25%' },
          left: { xs: '14.1%', md: '12%' },
        }}
      />

      <ValidatorPin
        imageSrc={p2pLogo.src}
        name={translations.p2p}
        sx={{
          top: { xs: '38.5%', md: '40%' },
          left: { xs: '72.7%', md: '6%' },
        }}
        small
      />

      <ValidatorPin
        imageSrc={nansenLogo.src}
        name={translations.nansen}
        sx={{
          top: { xs: '57.9%', md: '46%' },
          left: { xs: '11.5%', md: '36%' },
        }}
      />

      <ValidatorPin
        imageSrc={infstonesLogo.src}
        name={translations.infstones}
        sx={{
          top: { xs: '45.5%', md: '37%' },
          left: { xs: '63.9%', md: '47%' },
        }}
        small
      />

      <ValidatorPin
        imageSrc={staketabLogo.src}
        name={translations.staketab}
        sx={{
          top: { xs: '67.1%', md: '52%' },
          left: { xs: '63.1%', md: '60.5%' },
        }}
      />

      <ValidatorPin
        imageSrc={blockscopeLogo.src}
        name={translations.blockscope}
        sx={{
          top: { xs: '77%', md: '62%' },
          left: { xs: '67.9%', md: '56%' },
        }}
        small
      />

      <ValidatorPin
        imageSrc={dsrvLogo.src}
        name={translations.dsrv}
        sx={{
          top: { xs: '29%', md: '51%' },
          left: { xs: '60%', md: '95%' },
        }}
        small
      />

      <ValidatorPin
        imageSrc={daicLogo.src}
        name={translations.daic}
        sx={{
          top: { xs: '46.2%', md: '65%' },
          left: { xs: '24.5%', md: '70%' },
        }}
        small
      />

      <ValidatorPin
        imageSrc={nakamaLogo.src}
        name={translations.nakama}
        sx={{
          top: { xs: '69.2%', md: '62%' },
          left: { xs: '43.1%', md: '26%' },
        }}
        small
      />

      <ValidatorPin
        imageSrc={nightlybLogo.src}
        name={translations.nightlyb}
        sx={{
          top: { xs: '64.7%', md: '65%' },
          left: { xs: '29.3%', md: '45%' },
        }}
        small
      />

      <ValidatorPin
        imageSrc={lugaNodesLogo.src}
        name={translations.lugaNodes}
        sx={{
          top: { xs: '85.8%', md: '75%' },
          left: { xs: '82%', md: '10%' },
        }}
      />

      <ValidatorPin
        imageSrc={dltGreenLogo.src}
        name={translations.dltGreen}
        sx={{
          top: { xs: '90.9%', md: '70%' },
          left: { xs: '58%', md: '86%' },
        }}
      />

      <ValidatorPin
        imageSrc={cosmostationLogo.src}
        name={translations.cosmostation}
        sx={{
          top: { xs: '41.8%', md: '84%' },
          left: { xs: '41.7%', md: '71%' },
        }}
      />

      <ValidatorPin
        imageSrc={matrixedLinkLogo.src}
        name={translations.matrixedLink}
        sx={{
          top: { xs: '90%', md: '85%' },
          left: { xs: '8.5%', md: '93%' },
        }}
        small
      />
    </Box>
  );
}
