import { alpha } from '@mui/material';
import { makeStyles } from 'tss-react/mui';

export const useHowToSlideStyles = makeStyles()(theme => ({
  root: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    display: 'flex',
    top: 0,
    left: 0,
    flexDirection: 'column',
    padding: theme.spacing(2.5),
    overflow: 'hidden',

    [theme.breakpoints.up('md')]: {
      padding: theme.spacing(4),
      justifyContent: 'center',
    },

    [theme.breakpoints.up('lg')]: {
      padding: theme.spacing(4, 7.5),
    },
  },

  step: {
    display: 'inline-flex',
    alignItems: 'center',
    height: 40,
    padding: theme.spacing(0, 2),
    marginBottom: theme.spacing(2),
    fontWeight: 600,
    border: `1px solid ${alpha(theme.palette.text.primary, 0.15)}`,
    borderRadius: 40,
    backdropFilter: 'blur(9px)',
    backgroundColor: alpha(theme.palette.common.white, 0.1),
  },

  title: {
    marginBottom: theme.spacing(1.5),
  },

  description: {
    color: theme.palette.text.secondary,
  },

  image: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    height: '100%',
    margin: theme.spacing(0, -2.5),

    [theme.breakpoints.up('md')]: {
      margin: theme.spacing(0, -5, 0, 0),
    },

    '& img': {
      width: '100%',
      maxWidth: 480,
      height: 'auto',
      display: 'block',
      objectFit: 'contain',

      [theme.breakpoints.up('md')]: {
        maxWidth: 'none',
      },
    },
  },
}));
