'use client';

import { Link, LinkProps } from '@mui/material';
import { ReactElement } from 'react';

export function SocialLink({
  href,
  children,
}: Pick<LinkProps, 'children' | 'href'>): ReactElement {
  return (
    <Link
      href={href}
      target="_blank"
      rel="noreferrer"
      color="textPrimary"
      underline="hover"
      textTransform="uppercase"
      sx={{
        padding: theme => ({
          xs: theme.spacing(0, 1),
          lg: theme.spacing(1),
        }),
        margin: theme => ({
          xs: theme.spacing(0, -1),
          lg: theme.spacing(-1),
        }),
      }}
    >
      {children}
    </Link>
  );
}
