import { alpha } from '@mui/material';
import { makeStyles } from 'tss-react/mui';

const borderWidth = 1;

export const useAboutStyles = makeStyles()(theme => ({
  root: {
    [theme.breakpoints.up('xs')]: {
      paddingBottom: theme.spacing(24),
    },

    [theme.breakpoints.up('lg')]: {
      paddingBottom: theme.spacing(36),
    },
  },

  frame: {
    padding: theme.spacing(7.5, 3.75, 5),

    background:
      'radial-gradient(609% 198% at 390% 124%, rgba(158, 141, 255, 0.50) 0%, rgba(54, 56, 97, 0.30) 53%, rgba(54, 56, 97, 0.30) 56%, rgba(73, 72, 126, 0.36) 57%, rgba(136, 123, 222, 0.78) 63%, rgba(158, 141, 255, 0.80) 65%, rgba(133, 121, 217, 0.94) 68%, #121B2B 79%, #0D172B 100%), #000',

    [theme.breakpoints.up('sm')]: {
      padding: theme.spacing(8, 3.75, 6),
      background: `radial-gradient(
        164% 256% at 134% 139%,
        rgba(158, 141, 255, 0.50) 0%,
        rgba(54, 56, 97, 0.30) 53%,
        rgba(54, 56, 97, 0.30) 55%,
        rgba(73, 72, 126, 0.36) 57%,
        rgba(136, 123, 222, 0.78) 63%,
        rgba(158, 141, 255, 0.80) 65%,
        rgba(133, 121, 217, 0.94) 68%,
        #121B2B 79%,
        #0D172B 100%),
          #000`,
    },

    [theme.breakpoints.up('md')]: {
      padding: theme.spacing(15, 6, 7),
    },

    [theme.breakpoints.up('lg')]: {
      padding: theme.spacing(15, 8.25, 7),
    },
  },

  title: {
    textAlign: 'center',
    marginBottom: theme.spacing(1),
    letterSpacing: '-0.02em',
  },

  descr: {
    textAlign: 'center',
    fontSize: theme.typography.pxToRem(20),
    maxWidth: 615,
    margin: theme.spacing(0, 'auto', 4),

    [theme.breakpoints.up('md')]: {
      fontSize: theme.typography.pxToRem(24),
    },
  },

  cards: {
    display: 'flex',
    flexDirection: 'column',
    gap: theme.spacing(2, 3.75),
    marginBottom: theme.spacing(-18),
    alignItems: 'center',

    [theme.breakpoints.up('sm')]: {
      display: 'grid',
      gridTemplateColumns: 'repeat(2, 1fr)',
      alignItems: 'start',
      justifyItems: 'center',
      marginBottom: theme.spacing(-10),
    },

    [theme.breakpoints.up('lg')]: {
      gridTemplateColumns: 'repeat(4, 1fr)',
      justifyItems: 'normal',
      marginBottom: 0,
    },
  },

  card: {
    position: 'relative',
    zIndex: 0,
    display: 'flex',
    flexDirection: 'column',
    minWidth: 0,
    maxWidth: 295,

    borderRadius: 30,
    backdropFilter: 'blur(90px)',
    background: alpha(theme.palette.common.white, 0.05),
    boxShadow: `inset 0px 0px 38px -19px ${alpha(
      theme.palette.primary.main,
      0.7,
    )}`,

    [theme.breakpoints.up('md')]: {
      maxWidth: 360,
      minHeight: 420,
    },

    '&:nth-of-type(2)': {
      [theme.breakpoints.up('sm')]: {
        transform: `translateY(60px)`,
      },

      [theme.breakpoints.up('lg')]: {
        transform: `translateY(276px)`,
      },
    },

    '&:nth-of-type(3)': {
      [theme.breakpoints.up('sm')]: {
        transform: `translateY(20px)`,
      },

      [theme.breakpoints.up('lg')]: {
        transform: `translateY(126px)`,
      },
    },

    '&:nth-of-type(4)': {
      [theme.breakpoints.up('sm')]: {
        transform: `translateY(120px)`,
      },

      [theme.breakpoints.up('lg')]: {
        transform: `translateY(-28px)`,
      },
    },

    '&:before': {
      content: `''`,
      position: 'absolute',
      zIndex: -1,
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      borderRadius: 'inherit',
      padding: borderWidth,
      background: `linear-gradient(-90deg,
        ${alpha(theme.palette.common.white, 0)} 0%,
        ${alpha(theme.palette.common.white, 0.4)}
        100%)`,
      mask: 'linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)',
      maskComposite: 'exclude',
    },
  },

  cardImage: {
    flexGrow: 1,

    '& img': {
      width: '100%',
      objectFit: 'contain',
      height: 'auto',
    },
  },

  cardContent: {
    padding: theme.spacing(0, 3, 3.5),
  },

  cardTitle: {
    fontSize: theme.typography.pxToRem(22),
    fontWeight: 600,
    lineHeight: 1.2,
    marginBottom: theme.spacing(0.75),
  },

  cardDescr: {
    color: theme.palette.text.secondary,
    lineHeight: 1.35,
  },
}));
