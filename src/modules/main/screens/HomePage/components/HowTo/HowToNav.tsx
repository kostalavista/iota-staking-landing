'use client';

import { Stack } from '@mui/material';
import { ReactElement } from 'react';
import { NavDot } from './NavDot';

interface IHowToNavProps {
  count: number;
  activeIndex: number;
  onClick?: (index: number) => void;
}

export function HowToNav({
  count,
  activeIndex,
  onClick,
}: IHowToNavProps): ReactElement {
  return (
    <Stack
      spacing={2}
      sx={{
        display: { xs: 'none', md: 'flex' },
        position: 'absolute',
        right: '100%',
        top: '50%',
        transform: 'translateY(-50%)',
        mr: { md: 1, lg: 2 },
      }}
    >
      {Array.from({ length: count }).map((_, index) => {
        const handleClick = onClick ? () => onClick(index) : undefined;
        return (
          <NavDot
            key={index}
            isActive={index === activeIndex}
            onClick={handleClick}
          />
        );
      })}
    </Stack>
  );
}
