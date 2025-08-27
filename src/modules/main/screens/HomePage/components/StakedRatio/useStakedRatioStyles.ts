import { makeStyles } from 'tss-react/mui';

export const useStakedRatioStyles = makeStyles<number | void>()(
  (theme, percent = 0) => ({
    root: {
      position: 'relative',
      marginTop: 'auto',
    },

    progress: {
      display: 'flex',
      height: 12,
      borderRadius: 3,
    },

    line: {
      height: '100%',
      borderRadius: 'inherit',
      transition: 'transform 0.2s',
      minWidth: 8,
      backgroundColor: theme.palette.common.white,
      opacity: 0.4,
    },

    lineActive: {
      flexShrink: 0,
      width: `${percent}%`,
      marginRight: theme.spacing(0.5),
      opacity: 1,
    },

    noMargin: {
      margin: 0,
    },

    lineRest: {
      flexGrow: 1,
      backgroundColor: theme.palette.grey[700],
    },

    info: {
      display: 'flex',
      gap: theme.spacing(2),
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginBottom: theme.spacing(1.25),
    },

    infoItem: {
      display: 'flex',
      alignItems: 'center',
      color: theme.palette.grey[500],
      fontSize: theme.typography.pxToRem(11),
      fontWeight: 500,
      opacity: 0.4,
    },

    infoItemIcon: {
      width: 6,
      height: 6,
      borderRadius: 3,
      marginRight: theme.spacing(0.5),
      backgroundColor: theme.palette.text.primary,
    },

    infoItemWhite: {
      color: theme.palette.text.primary,
      opacity: 1,
    },
  }),
);
