'use client';

import { Box, BoxProps, Grid2 as Grid, Typography } from '@mui/material';
import { motion } from 'framer-motion';
import { ReactElement } from 'react';

import { useHowToSlideStyles } from './useHowToSlideStyles';

interface IHowToSlideProps {
  step: number;
  title: string;
  description: string;
  isActive?: boolean;
  className?: string;
  imageSlot?: ReactElement;
  imageSx?: BoxProps['sx'];
}

export function HowToSlide({
  step,
  title,
  description,
  isActive,
  imageSlot,
  className,
  imageSx,
}: IHowToSlideProps): ReactElement {
  const { classes, cx } = useHowToSlideStyles();

  return (
    <motion.div
      className={cx(classes.root, className)}
      initial={{ opacity: 0, scale: 0.98, visibility: 'hidden' }}
      animate={{
        opacity: isActive ? 1 : 0,
        scale: isActive ? 1 : 0.98,
        visibility: isActive ? 'visible' : 'hidden',
      }}
      transition={{ duration: 0.3 }}
    >
      <Grid
        container
        spacing={3}
        sx={{
          height: { xs: '100%', md: 'auto' },
          alignItems: { md: 'center' },
        }}
      >
        <Grid size={{ xs: 12, md: 6 }}>
          <div className={classes.step}>Step {step}</div>

          <Typography variant="h3" className={classes.title}>
            {title}
          </Typography>

          <Typography className={classes.description}>{description}</Typography>
        </Grid>

        <Grid size={{ xs: 12, md: 6 }}>
          <Box className={classes.image} sx={imageSx}>
            {imageSlot}
          </Box>
        </Grid>
      </Grid>
    </motion.div>
  );
}
