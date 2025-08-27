import { alpha } from '@mui/material';
import { makeStyles } from 'tss-react/mui';

export const useHeroStyles = makeStyles()(theme => ({
  box: {
    padding: theme.spacing(3, 1.25, 21),
    textAlign: 'center',

    [theme.breakpoints.up('md')]: {
      padding: theme.spacing(5, 2, 23),
    },
  },

  logoContainer: {
    marginBottom: theme.spacing(15),

    [theme.breakpoints.up('md')]: {
      marginBottom: theme.spacing(18),
    },

    '& img': {
      height: 30,

      [theme.breakpoints.up('md')]: {
        height: 42,
      },
    },
  },

  titleBox: {
    position: 'relative',
    maxWidth: 380,
    margin: theme.spacing(0, 'auto', 1),

    [theme.breakpoints.up('md')]: {
      marginBottom: theme.spacing(2),
      maxWidth: 880,
    },
  },

  title: {
    textTransform: 'uppercase',
  },

  stats: {
    position: 'absolute',
    left: '50%',
    display: 'inline-flex',
    height: 45,
    alignItems: 'center',
    padding: theme.spacing(0, 2),
    borderRadius: 30,
    backgroundColor: alpha(theme.palette.common.white, 0.1),
    backdropFilter: 'blur(15px)',
    border: `1px solid ${alpha(theme.palette.common.white, 0.2)}`,
    whiteSpace: 'nowrap',
    fontWeight: 500,
    fontSize: theme.typography.pxToRem(15),

    [theme.breakpoints.up('md')]: {
      fontSize: theme.typography.pxToRem(16),
      height: 60,
      padding: theme.spacing(0, 3),
    },
  },

  statsTvl: {
    top: 118,
    marginLeft: 38,

    [theme.breakpoints.up('md')]: {
      top: 92,
      marginLeft: 226,
    },
  },

  statsApr: {
    top: 47,
    marginLeft: -152,

    [theme.breakpoints.up('md')]: {
      top: 143,
      marginLeft: -400,
    },
  },

  description: {
    fontSize: 20,
    marginBottom: theme.spacing(2.5),

    [theme.breakpoints.up('md')]: {
      fontSize: 24,
      marginBottom: theme.spacing(6),
    },
  },

  button: {
    maxWidth: 300,
    margin: '0 auto',
  },
}));
