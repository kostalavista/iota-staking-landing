import { makeStyles } from 'tss-react/mui';

import noiseTexture from './assets/noise-texture.png';

export const useBigFrameStyles = makeStyles()(theme => ({
  root: {
    position: 'relative',
    borderRadius: 30,

    [theme.breakpoints.up('md')]: {
      borderRadius: 60,
    },

    '&::after': {
      content: '""',
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      zIndex: -1,
      backgroundImage: `url(${noiseTexture.src})`,
      backgroundRepeat: 'repeat',
    },
  },

  image: {
    zIndex: -1,
    borderRadius: 'inherit',
    objectFit: 'cover',
  },
}));
