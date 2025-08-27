import {
  Box,
  Container,
  Grid2 as Grid,
  Link,
  Stack,
  Typography,
} from '@mui/material';
import { ReactElement } from 'react';

import {
  DISCORD_LINK, DOCS_LINK,
  EMAIL_CONTACT,
  PRIVACY_POLICY_LINK,
  TERMS_LINK,
  X_LINK,
} from '@/modules/common/const';

import { FooterLink } from './FooterLink';
import { SocialLink } from './SocialLink';

const currentYear = new Date().getFullYear();

const translations = {
  allRightsReserved: (year: number) => `© ${year} All rights reserved`,
  discord: 'Discord',
  reddit: 'Reddit',
  x: 'X',
  docs: 'Docs',
  privacyPolicy: 'Privacy Policy',
  terms: 'Terms',
  comingSoon: 'Coming soon',
};

export function Footer(): ReactElement {
  return (
    <Box component="footer" sx={{ py: { xs: 2, lg: 7.5 } }}>
      <Container maxWidth={false} sx={{ maxWidth: 1308 }}>
        <Grid container>
          <Grid size="grow">
            <Stack direction={{ lg: 'row' }} spacing={{ lg: 2.5 }}>
              <Typography color="textSecondary">
                {translations.allRightsReserved(currentYear)}
              </Typography>

              {EMAIL_CONTACT && (
                <Link
                  href={`mailto:${EMAIL_CONTACT}`}
                  color="textSecondary"
                  underline="hover"
                >
                  {EMAIL_CONTACT}
                </Link>
              )}
            </Stack>
          </Grid>

          <Grid
            size={{ xs: 'auto', lg: 'grow' }}
            order={{ lg: 1 }}
            sx={{ position: 'relative', zIndex: 1 }}
          >
            <Stack
              spacing={{ xs: 0.5, lg: 2.5 }}
              direction={{ lg: 'row-reverse' }}
              sx={{ textAlign: 'right' }}
            >
              <SocialLink href={DISCORD_LINK}>
                {translations.discord}
              </SocialLink>

              <SocialLink href={X_LINK}>{translations.x}</SocialLink>
            </Stack>
          </Grid>

          <Grid
            size={{ xs: 12, lg: 'auto' }}
            sx={{ mt: { xs: '-22px', lg: 0 } }}
          >
            <Stack spacing={2.5} direction="row">
              {DOCS_LINK && (
                <FooterLink href={DOCS_LINK}>
                  {translations.docs}
                </FooterLink>
              )}

              {PRIVACY_POLICY_LINK && (
                <FooterLink href={PRIVACY_POLICY_LINK}>
                  {translations.privacyPolicy}
                </FooterLink>
              )}

              {TERMS_LINK && (
                <FooterLink href={TERMS_LINK}>{translations.terms}</FooterLink>
              )}
            </Stack>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
