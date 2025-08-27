import { ReactElement } from 'react';

import { alpha, Box } from '@mui/material';

interface INavDotProps {
  isActive: boolean;
  onClick?: () => void;
}

export function NavDot({ isActive, onClick }: INavDotProps): ReactElement {
  const isClickable = Boolean(onClick);
  return (
    <Box
      component="button"
      onClick={onClick}
      sx={{
        display: 'flex',
        p: 1,
        m: -1,
        border: 0,
        bgcolor: 'transparent',
        cursor: isActive || !isClickable ? 'default' : 'pointer',

        '&:before': {
          content: '""',
          display: 'block',
          width: 10,
          height: 10,
          borderRadius: '50%',
          backgroundColor: theme =>
            isActive
              ? theme.palette.primary.main
              : alpha(theme.palette.common.white, 0.2),
          transition: theme =>
            theme.transitions.create('background-color', {
              duration: theme.transitions.duration.short,
            }),
        },

        ...(isClickable
          ? {
              '&:hover': {
                '&:before': {
                  backgroundColor: theme =>
                    isActive
                      ? theme.palette.primary.main
                      : alpha(theme.palette.primary.main, 0.5),
                },
              },
            }
          : {}),
      }}
    />
  );
}
