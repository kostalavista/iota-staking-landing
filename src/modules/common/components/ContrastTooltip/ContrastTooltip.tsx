import { Tooltip } from '@mui/material';
import { withStyles } from 'tss-react/mui';

export const ContrastTooltip = withStyles(Tooltip, theme => ({
  tooltip: {
    padding: theme.spacing(0.75),
    backgroundColor: theme.palette.common.black,
    color: theme.palette.common.white,
    fontSize: theme.typography.pxToRem(12),
    borderRadius: 8,
    lineHeight: 1,
  },

  tooltipPlacementTop: {
    '&&&': {
      marginBottom: theme.spacing(1),

      [theme.breakpoints.up('md')]: {
        marginBottom: theme.spacing(1.5),
      },
    },
  },
}));
