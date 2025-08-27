import { Box, BoxProps } from '@mui/material';
import { ReactElement } from 'react';

interface ISectionProps extends BoxProps {
  centered?: boolean;
}

export function Section({
  sx,
  centered,
  ...restProps
}: ISectionProps): ReactElement {
  return (
    <Box
      sx={{
        py: { xs: 6, md: 9.5 },
        my: centered ? 'auto' : undefined,
        ...sx,
      }}
      component="section"
      {...restProps}
    />
  );
}
