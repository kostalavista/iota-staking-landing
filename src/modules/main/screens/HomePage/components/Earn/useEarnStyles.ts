import { alpha, lighten } from '@mui/material';
import { makeStyles } from 'tss-react/mui';

export const useEarnStyles = makeStyles()(theme => ({
  title: {
    maxWidth: 350,
    margin: theme.spacing(0, 'auto', 7.5),

    [theme.breakpoints.up('md')]: {
      maxWidth: 550,
    },
  },

  infoList: {
    display: 'grid',
    gap: theme.spacing(6, 3),
    justifyContent: 'center',

    [theme.breakpoints.up('sm')]: {
      gridTemplateColumns: 'repeat(3, 1fr)',
    },

    [theme.breakpoints.up('md')]: {
      gap: theme.spacing(10.5),
    },
  },

  item: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
  },

  itemIconBox: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    marginBottom: theme.spacing(3),

    [theme.breakpoints.up('sm')]: {
      marginBottom: theme.spacing(7.5),
    },
  },

  itemIcon: {
    display: 'flex',
    width: 60,
    height: 60,
    borderRadius: '50%',
    backgroundColor: alpha(lighten(theme.palette.primary.main, 0.3), 0.3),
    boxShadow: `0px 0px 40px 6px ${alpha(theme.palette.primary.main, 0.5)}`,

    [theme.breakpoints.up('sm')]: {
      width: 78,
      height: 78,
    },

    '& img': {
      width: '100%',
      height: '100%',
    },
  },

  itemTitle: {
    margin: theme.spacing(0, 0, 1.5),

    '& br': {
      display: 'none',

      [theme.breakpoints.up('sm')]: {
        display: 'block',
      },
    },
  },

  itemDescr: {
    color: theme.palette.text.secondary,
  },

  itemAdditional: {
    display: 'flex',
    alignItems: 'center',
    height: 36,
    padding: theme.spacing(0, 1.5),
    margin: '-6px 0 -10px',

    fontSize: theme.typography.pxToRem(12),
    fontWeight: 500,
    borderRadius: 18,
    border: `1px solid ${alpha(theme.palette.common.white, 0.1)}`,
    background: alpha(theme.palette.common.white, 0.1),
    backdropFilter: 'blur(9px)',

    [theme.breakpoints.up('sm')]: {
      marginBottom: -30,
    },
  },
}));
