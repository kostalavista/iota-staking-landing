import { alpha } from '@mui/material';
import { makeStyles } from 'tss-react/mui';

import cardStakeUnstakeFrame from './assets/card-2-frame.png';
import cardEarnFrame from './assets/card-3-frame.png';
import cardSecurityFrame from './assets/card-4-frame.png';

export const useSecureStakingStyles = makeStyles()(theme => ({
  root: {},

  cardsGrid: {
    display: 'flex',
    flexDirection: 'column',
    gap: theme.spacing(2),
    maxWidth: 500,
    margin: '0 auto',

    [theme.breakpoints.up('md')]: {
      display: 'grid',
      gridTemplateColumns: 'repeat(2, 1fr)',
      gridAutoRows: '210px',
      maxWidth: 870,
    },

    [theme.breakpoints.up('lg')]: {
      display: 'grid',
      gridTemplateColumns: 'repeat(3, 1fr)',
      gap: theme.spacing(2),
      gridAutoRows: '210px',
      maxWidth: 'none',
      margin: 0,
    },
  },

  card: {
    position: 'relative',
    display: 'flex',
    flexDirection: 'column',
    padding: theme.spacing(3, 2.5),
    borderRadius: 30,
    backgroundColor: alpha(theme.palette.common.white, 0.1),
    overflow: 'hidden',

    '&:nth-child(1), &:nth-child(5)': {
      minHeight: 370,
    },

    '&:nth-child(2), &:nth-child(4)': {
      minHeight: 190,
    },

    '&:nth-child(3)': {
      minHeight: 580,
    },

    [theme.breakpoints.up('md')]: {
      padding: theme.spacing(4, 3.75),

      '&:nth-child(1)': {
        gridColumn: '1',
        gridRow: '1 / span 2',
      },

      '&:nth-child(2)': {
        gridColumn: '1',
        gridRow: '3',
      },

      '&:nth-child(3)': {
        gridColumn: '2',
        gridRow: '1 / span 2',
        minHeight: 0,
      },

      '&:nth-child(4)': {
        gridColumn: '1',
        gridRow: '4',
      },

      '&:nth-child(5)': {
        gridColumn: '2',
        gridRow: '3 / span 2',
      },
    },

    [theme.breakpoints.up('lg')]: {
      '&:nth-child(1)': {
        gridColumn: '1',
        gridRow: '1 / span 2',
      },

      '&:nth-child(2)': {
        gridColumn: '1',
        gridRow: '3',
      },

      '&:nth-child(3)': {
        gridColumn: '2',
        gridRow: '1 / span 3',
      },

      '&:nth-child(4)': {
        gridColumn: '3',
        gridRow: '1',
      },

      '&:nth-child(5)': {
        gridColumn: '3',
        gridRow: '2 / span 2',
      },
    },
  },

  cardStakeUnstake: {
    paddingRight: 120,
    backgroundImage: `url(${cardStakeUnstakeFrame.src})}`,
    backgroundSize: '100% 100%',

    [theme.breakpoints.up('lg')]: {
      '&&': {
        paddingRight: 146,
      },
    },
  },

  cardSecurity: {
    paddingRight: 120,
    backgroundImage: `url(${cardSecurityFrame.src})}`,
    backgroundSize: '100% 100%',

    [theme.breakpoints.up('lg')]: {
      '&&': {
        paddingRight: 146,
      },
    },
  },

  cardEarn: {
    backgroundImage: `url(${cardEarnFrame.src})}`,
    backgroundSize: '100% 100%',
  },

  cardContent: {
    position: 'relative',
    zIndex: 1,
  },

  cardImage: {
    position: 'absolute',
    display: 'flex',
    userSelect: 'none',

    '& img': {
      width: '100%',
      height: 'auto',
      objectFit: 'contain',
    },
  },

  cardImageRewards: {
    left: '50%',
    bottom: -130,
    marginLeft: -250,
    width: 499,
  },

  cardImageStakeUnstake: {
    width: 368,
    top: '50%',
    marginTop: -138,
    right: -150,
  },

  cardImageEarn: {
    left: '50%',
    bottom: 0,
    marginLeft: -274,
    width: 549,

    [theme.breakpoints.up('md')]: {
      bottom: 20,
      marginLeft: -175,
      width: 340,
    },

    [theme.breakpoints.up('lg')]: {
      bottom: 0,
      marginLeft: -274,
      width: 549,
    },
  },

  cardImageSecurity: {
    right: -10,
    top: '50%',
    marginTop: -195,
    width: 158,
  },

  cardImageStats: {
    left: -100,
    bottom: 10,
    width: 686,

    [theme.breakpoints.up('md')]: {
      left: -90,
      bottom: 30,
    },
  },

  statsList: {
    position: 'relative',
    display: 'flex',
    flexDirection: 'row',
    gap: theme.spacing(1.5),
    marginLeft: -80,
    marginTop: 100,

    [theme.breakpoints.up('md')]: {
      marginLeft: -100,
      marginTop: 120,
    },
  },

  statsItem: {
    flexShrink: 0,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    gap: theme.spacing(0.5),
    width: 195,
    height: 80,
    borderRadius: 18,
    border: `3px solid ${alpha(theme.palette.common.white, 0.1)}`,
    background: 'linear-gradient(110deg, #141921 8.7%, #050911 40.24%)',

    [theme.breakpoints.up('md')]: {
      width: 218,
      height: 90,
    },
  },

  statsItemTitle: {
    color: theme.palette.text.secondary,

    [theme.breakpoints.up('md')]: {
      fontSize: 18,
    },
  },

  statsItemValue: {
    fontSize: 22,
    fontWeight: 600,

    [theme.breakpoints.up('md')]: {
      fontSize: 24,
    },
  },
}));
