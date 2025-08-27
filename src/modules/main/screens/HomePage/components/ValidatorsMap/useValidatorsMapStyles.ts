import { alpha } from '@mui/material';
import { makeStyles } from 'tss-react/mui';

export const useValidatorsMapStyles = makeStyles<boolean | void>()(
  (theme, small = false) => ({
    box: {
      position: 'relative',
      minHeight: 660,
      padding: theme.spacing(7.5, 2, 0),

      [theme.breakpoints.up('md')]: {
        padding: theme.spacing(15, 2, 0),
        minHeight: 840,
      },
    },

    title: {
      maxWidth: 830,
      margin: '0 auto',
      textAlign: 'center',

      fontSize: theme.typography.pxToRem(30),

      [theme.breakpoints.up('md')]: {
        fontSize: theme.typography.pxToRem(60),
      },
    },

    infoChip: {
      position: 'absolute',

      display: 'flex',
      alignItems: 'center',

      padding: theme.spacing(0.5, 2),
      minHeight: 45,

      borderRadius: 60,
      border: `1px solid ${alpha(theme.palette.common.white, 0.1)}`,
      background: alpha(theme.palette.common.white, 0.1),
      backdropFilter: 'blur(15px)',
      fontSize: theme.typography.pxToRem(15),

      [theme.breakpoints.up('md')]: {
        minHeight: 60,
        padding: theme.spacing(0.5, 3.75),
        fontSize: theme.typography.pxToRem(16),
      },
    },

    validatorPin: {
      width: 24,
      height: 24,
      position: 'absolute',
      transform: 'translate(-50%, -50%)',

      [theme.breakpoints.up('md')]: {
        width: small ? 48 : 60,
        height: small ? 48 : 60,
      },
    },

    validatorPinBlur: {
      position: 'absolute',
      zIndex: -1,
      top: 0,
      left: 0,
      filter: 'blur(7px)',
      width: '100%',
      height: '100%',
    },

    validatorPinImage: {
      width: '100%',
      height: '100%',
    },
  }));
