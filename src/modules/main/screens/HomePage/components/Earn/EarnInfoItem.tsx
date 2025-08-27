import { ReactElement, ReactNode } from 'react';

import { Typography } from '@mui/material';
import Image from 'next/image';
import { useEarnStyles } from './useEarnStyles';

interface IEarnInfoItemProps {
  iconSrc: string;
  title: string;
  description: string;
  additionalInfo?: ReactNode;
}

export function EarnInfoItem({
  iconSrc,
  title,
  description,
  additionalInfo,
}: IEarnInfoItemProps): ReactElement {
  const { classes } = useEarnStyles();

  return (
    <div className={classes.item}>
      <div className={classes.itemIconBox}>
        <div className={classes.itemIcon}>
          <Image unoptimized src={iconSrc} width={78} height={78} alt={title} />
        </div>

        {additionalInfo && (
          <div className={classes.itemAdditional}>{additionalInfo}</div>
        )}
      </div>

      <Typography
        className={classes.itemTitle}
        variant="h3"
        dangerouslySetInnerHTML={{ __html: title }}
      />

      <Typography className={classes.itemDescr}>{description}</Typography>
    </div>
  );
}
