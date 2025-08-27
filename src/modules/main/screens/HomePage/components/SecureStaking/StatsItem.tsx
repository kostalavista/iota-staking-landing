import { Typography } from '@mui/material';
import { ReactElement } from 'react';
import { useSecureStakingStyles } from './useSecureStakingStyles';

interface IStatsItemProps {
  title: string;
  value: string;
}

export function StatsItem({ title, value }: IStatsItemProps): ReactElement {
  const { classes } = useSecureStakingStyles();

  return (
    <div className={classes.statsItem}>
      <Typography className={classes.statsItemTitle}>{title}</Typography>

      <Typography className={classes.statsItemValue}>{value}</Typography>
    </div>
  );
}
