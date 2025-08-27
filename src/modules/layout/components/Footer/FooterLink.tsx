import { Link, LinkProps } from '@mui/material';
import { ReactElement } from 'react';

export function FooterLink(
  props: Omit<LinkProps, 'color' | 'underline'>,
): ReactElement {
  return (
    <Link
      color="textPrimary"
      rel="noreferrer"
      target="_blank"
      underline="hover"
      sx={{
        p: 1,
        m: -1,
      }}
      {...props}
    />
  );
}
