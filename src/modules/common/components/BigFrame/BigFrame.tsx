'use client';

import { Box, BoxProps } from '@mui/material';
import Image from 'next/image';
import { ReactElement } from 'react';

import { useBigFrameStyles } from './useBigFrameStyles';

interface IBigFrameProps extends BoxProps {
  imageSrc?: string;
}

export function BigFrame({
  imageSrc,
  sx,
  children,
  className,
  ...restProps
}: IBigFrameProps): ReactElement {
  const { classes, cx } = useBigFrameStyles();

  return (
    <Box
      {...restProps}
      className={cx(classes.root, className)}
      sx={{
        zIndex: 0,
        ...sx,
      }}
    >
      {imageSrc && (
        <Image
          fill
          className={classes.image}
          src={imageSrc}
          alt=""
          quality={95}
        />
      )}
      {children}
    </Box>
  );
}
