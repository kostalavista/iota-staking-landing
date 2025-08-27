import { Typography } from '@mui/material';
import { ReactElement, ReactNode } from 'react';
import { useAboutStyles } from './useAboutStyles';

interface IAboutCardProps {
  className?: string;
  description: string;
  title: string;
  imageSlot: ReactNode;
}

export function AboutCard({
  className,
  description,
  imageSlot,
  title,
}: IAboutCardProps): ReactElement {
  const { classes, cx } = useAboutStyles();

  return (
    <div className={cx(classes.card, className)}>
      <div className={classes.cardImage}>{imageSlot}</div>

      <div className={classes.cardContent}>
        <Typography className={classes.cardTitle}>{title}</Typography>

        <Typography className={classes.cardDescr}>{description}</Typography>
      </div>
    </div>
  );
}
