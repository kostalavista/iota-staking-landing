import { Box, BoxProps } from '@mui/material';
import { ReactElement } from 'react';

import { useValidatorsMapStyles } from './useValidatorsMapStyles';

export function InfoChip({ className, ...restProps }: BoxProps): ReactElement {
  const { classes, cx } = useValidatorsMapStyles();

  return (
    <Box
      {...restProps}
      className={cx(classes.infoChip, className)}
      component="span"
    />
  );
}
