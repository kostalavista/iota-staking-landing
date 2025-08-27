import { CssBaseline, ThemeProvider } from '@mui/material';
import { AppRouterCacheProvider } from '@mui/material-nextjs/v15-appRouter';
import InitColorSchemeScript from '@mui/material/InitColorSchemeScript';
import { Inter } from 'next/font/google';
import { ReactNode } from 'react';

import { Footer, LayoutStyles } from '@/modules/layout';
import { darkTheme } from '@/modules/theme';

import './fonts.css';

const inter = Inter({ subsets: ['latin'] });

export default function RootLayout(props: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={inter.className}>
      <head>
        <title>
          SWIRL Staking - Maximize Your IOTA Earnings with Liquid Staking
        </title>

        <meta
          name="description"
          content="Effortlessly stake your IOTA with SWIRL and maximize your rewards. Enjoy the benefits of liquid staking while keeping full control of your assets."
        />

        <meta
          name="keywords"
          content="SWIRL, IOTA liquid staking, IOTA staking, stIOTA, crypto staking, DeFi, earn IOTA, staking rewards"
        />

        <meta
          property="og:title"
          content="SWIRL Staking - Maximize Your IOTA Earnings with Liquid Staking"
        />

        <meta
          property="og:description"
          content="Stake IOTA seamlessly with SWIRL and earn rewards without locking your assets. Experience the future of DeFi staking today."
        />

        <meta property="og:image" content="/assets/preview.jpg" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:type" content="website" />
      </head>
      <body>
        <InitColorSchemeScript attribute="class" />

        <AppRouterCacheProvider options={{ enableCssLayer: true }}>
          <ThemeProvider theme={darkTheme}>
            <CssBaseline />

            <LayoutStyles />

            <main>{props.children}</main>

            <Footer />
          </ThemeProvider>
        </AppRouterCacheProvider>
      </body>
    </html>
  );
}
