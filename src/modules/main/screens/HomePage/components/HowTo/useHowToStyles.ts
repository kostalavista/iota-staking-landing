import { makeStyles } from 'tss-react/mui';

export const useHowToStyles = makeStyles()(theme => ({
  root: {},

  sickyBox: {
    position: 'sticky',
    top: 'calc(50vh - 315px)',

    [theme.breakpoints.up('md')]: {
      top: 'calc(50vh - 380px)',
    },
  },

  frame: {
    position: 'relative',
    height: 540,
    background:
      'radial-gradient(366% 148% at 58% 140%, #121B2B 20%, rgba(133, 121, 217, 0.94) 28%, rgba(158, 141, 255, 0.80) 36%, rgba(136, 123, 222, 0.78) 43%, rgba(73, 72, 126, 0.36) 58%, rgba(54, 56, 97, 0.30) 69%, rgba(54, 56, 97, 0.30) 83%, rgba(158, 141, 255, 0.30) 100%), linear-gradient(0deg, rgba(255, 255, 255, 0.10) 0%, rgba(255, 255, 255, 0.10) 100%), linear-gradient(0deg, #000 0%, #000 100%), rgba(255, 255, 255, 0.10)',

    [theme.breakpoints.up('md')]: {
      height: 480,
      background:
        'radial-gradient(130% 366% at 136% 130%, #121B2B 20%, rgba(133, 121, 217, 0.94) 28%, rgba(158, 141, 255, 0.80) 36%, rgba(136, 123, 222, 0.78) 43%, rgba(73, 72, 126, 0.36) 58%, rgba(54, 56, 97, 0.30) 70%, rgba(54, 56, 97, 0.30) 83%, rgba(158, 141, 255, 0.30) 100%), linear-gradient(0deg, rgba(255, 255, 255, 0.10) 0%, rgba(255, 255, 255, 0.10) 100%), #000',
    },
  },
}));
