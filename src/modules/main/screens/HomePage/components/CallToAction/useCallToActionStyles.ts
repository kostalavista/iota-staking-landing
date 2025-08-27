import { makeStyles } from 'tss-react/mui';

export const useCallToActionStyles = makeStyles()(theme => ({
  logoContainer: {
    marginBottom: theme.spacing(3),

    [theme.breakpoints.up('md')]: {
      marginBottom: theme.spacing(4),
    },

    '& img': {
      height: 30,

      [theme.breakpoints.up('md')]: {
        height: 42,
      },
    },
  },

  title: {
    fontSize: 72,
    textTransform: 'uppercase',
    maxWidth: 355,
    margin: theme.spacing(0, 'auto', 3),

    [theme.breakpoints.up('md')]: {
      maxWidth: 'none',
      margin: theme.spacing(0, 0, 4),
    },
  },
}));
