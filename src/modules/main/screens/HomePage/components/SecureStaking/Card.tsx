import { ReactElement, ReactNode } from 'react';

import { Typography } from '@mui/material';
import { useSecureStakingStyles } from './useSecureStakingStyles';

type AvailableClasses = 'root' | 'cardImage';

interface ICardProps {
  children?: ReactNode;
  title: string;
  description: string;
  className?: string;
  classes?: Partial<Record<AvailableClasses, string>>;
  imageSlot?: ReactNode;
}

export function Card({
  children,
  title,
  description,
  className,
  classes,
  imageSlot,
}: ICardProps): ReactElement {
  const { classes: classNames, cx } = useSecureStakingStyles();

  return (
    <div className={cx(classNames.card, classes?.root, className)}>
      <div className={cx(classNames.cardImage, classes?.cardImage)}>
        {imageSlot}
      </div>

      <div className={classNames.cardContent}>
        <Typography variant="h4" mb={1.25}>
          {title}
        </Typography>

        <Typography color="textSecondary">{description}</Typography>
      </div>

      {children}
    </div>
  );
}
