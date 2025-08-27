'use client';

import { alpha, createTheme, darken } from '@mui/material';

const FONT_INTER = 'Inter';
const FONT_AVENTA = 'Aventa';
const BASE_FONT_FAMILY = `${FONT_INTER}, sans-serif`;
const HEADINGS_FONT_FAMILY = `${FONT_AVENTA}, sans-serif`;

const TEN_SECONDS = 10 * 1000;

const theme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: '#9E8DFF',
    },
    background: {
      default: '#000',
    },
    text: {
      primary: '#fff',
      secondary: alpha('#fff', 0.6),
    },
  },
  shape: {
    borderRadius: 8,
  },
});

export const darkTheme = createTheme({
  cssVariables: { colorSchemeSelector: 'class' },
  palette: theme.palette,
  shape: theme.shape,
  typography: {
    fontFamily: BASE_FONT_FAMILY,

    allVariants: {
      letterSpacing: '-0.01em',
    },

    body1: {
      lineHeight: 1.35,
    },

    h1: {
      fontFamily: HEADINGS_FONT_FAMILY,
      fontWeight: 700,
      fontSize: theme.typography.pxToRem(80),
      letterSpacing: '-0.05em',
      lineHeight: 0.92,

      [theme.breakpoints.up('md')]: {
        fontSize: theme.typography.pxToRem(140),
      },
    },

    h2: {
      fontFamily: HEADINGS_FONT_FAMILY,
      fontSize: theme.typography.pxToRem(42),
      fontWeight: 400,
      lineHeight: 1.05,
      letterSpacing: '-0.02em',

      [theme.breakpoints.up('md')]: {
        fontSize: theme.typography.pxToRem(60),
      },
    },

    h3: {
      fontFamily: HEADINGS_FONT_FAMILY,
      fontSize: theme.typography.pxToRem(30),
      fontWeight: 400,
      lineHeight: 1.1,
      letterSpacing: '-0.01em',

      [theme.breakpoints.up('md')]: {
        fontSize: theme.typography.pxToRem(42),
      },
    },

    h4: {
      fontSize: theme.typography.pxToRem(22),
      fontWeight: 600,
      lineHeight: 1.2,
      letterSpacing: '-0.01em',

      [theme.breakpoints.up('md')]: {
        fontSize: theme.typography.pxToRem(27),
      },
    },
  },
  components: {
    MuiContainer: {
      styleOverrides: {
        root: {
          paddingLeft: theme.spacing(1.25),
          paddingRight: theme.spacing(1.25),

          [theme.breakpoints.up('sm')]: {
            paddingLeft: theme.spacing(2),
            paddingRight: theme.spacing(2),
          },

          [theme.breakpoints.up('md')]: {
            paddingLeft: theme.spacing(3),
            paddingRight: theme.spacing(3),
          },
        },

        maxWidthLg: {
          [theme.breakpoints.up('lg')]: {
            maxWidth: 1440,
          },
        },
      },
    },

    MuiStack: {
      defaultProps: {
        useFlexGap: true,
      },
    },

    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: 'none',
          boxShadow: 'none',
          fontSize: '1rem',

          '&:hover, &:focus': {
            boxShadow: 'none',
          },
        },

        containedPrimary: {
          background: `
            linear-gradient(180deg, rgba(242, 244, 247, 0.16) 0%,
            ${alpha(theme.palette.common.white, 0)} 100%),
            ${theme.palette.primary.main}`,
          backgroundBlendMode: 'plus-lighter, normal',
          boxShadow:
            '0px 2.5px 2.5px 0px rgba(255, 255, 255, 0.10) inset, 0px -2.5px 2.5px 0px rgba(0, 0, 0, 0.10) inset, 0px 2px 4px -1px rgba(42, 42, 42, 0.16), 0px 1px 1px 0px rgba(42, 42, 42, 0.08)',

          '&:hover, &:focus': {
            background: `
            linear-gradient(180deg, rgba(242, 244, 247, 0.16) 0%,
            ${alpha(theme.palette.common.white, 0)} 100%),
            ${darken(theme.palette.primary.main, 0.05)}`,

            boxShadow:
              '0px 2.5px 2.5px 0px rgba(255, 255, 255, 0.10) inset, 0px -2.5px 2.5px 0px rgba(0, 0, 0, 0.10) inset, 0px 2px 4px -1px rgba(42, 42, 42, 0.16), 0px 1px 1px 0px rgba(42, 42, 42, 0.08)',
          },
        },

        sizeLarge: {
          height: 66,
          padding: theme.spacing(2, 4),
          borderRadius: 18,
          fontWeight: 700,
          letterSpacing: '-0.02em',

          [theme.breakpoints.up('md')]: {
            height: 72,
          },
        },
      },
    },

    MuiTooltip: {
      defaultProps: {
        enterTouchDelay: 0,
        leaveTouchDelay: TEN_SECONDS,
      },
    },
  },
});
