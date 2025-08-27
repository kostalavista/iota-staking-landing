'use client';

import {
  Box,
  BoxProps,
  Button,
  Container,
  Stack,
  Typography,
} from '@mui/material';
import { AnimatePresence, useScroll } from 'framer-motion';
import Image, { StaticImageData } from 'next/image';
import { ReactElement, useEffect, useRef, useState } from 'react';

import { BigFrame } from '@/modules/common/components/BigFrame';
import { Section } from '@/modules/common/components/Section';
import { STAKED_TOKEN, START_STAKING_LINK } from '@/modules/common/const';

import { HowToSlide } from '../HowToSlide';
import firstStepImg from './assets/step-1.png';
import secondStepImg from './assets/step-2.png';
import thirdStepImg from './assets/step-3.png';
import fourthStepImg from './assets/step-4.png';
import { HowToNav } from './HowToNav';
import { useHowToStyles } from './useHowToStyles';

/**
 * Enable to better understand how scroll tracking works
 */
const isDebugActive = false;

interface ISlide {
  title: string;
  description: string;
  image: StaticImageData;
  imageSx?: BoxProps['sx'];
}

const slides: ISlide[] = [
  {
    title: 'Select "Stake Now" to begin staking and connect your wallet',
    description: `Alternatively, you can trade tokens for ${STAKED_TOKEN} on exchanges for the same effect`,
    image: firstStepImg,
    imageSx: {
      transform: 'scale(1.6) translate(0.6%, 0%)',
    },
  },
  {
    title: `Choose an amount of IOTA to stake and receive ${STAKED_TOKEN}`,
    description: `${STAKED_TOKEN} tokens represent your staked IOTA and their value grows over time to reflect your rewards`,
    image: secondStepImg,
  },
  {
    title: 'Approve the transaction to kick off your staking journey',
    description:
      'Check your staking exposure and earned rewards any time on the dashboard',
    image: thirdStepImg,
  },
  {
    title: `Unstake or sell your ${STAKED_TOKEN} at any time to exit staking`,
    description: `Choose the option to unstake via your Swirl dashboard or trade your ${STAKED_TOKEN} on exchanges`,
    image: fourthStepImg,
  },
];

const slidesCount = slides.length;
const maxSlideIndex = slidesCount - 1;

const translations = {
  title: 'How to liquid stake IOTA with Swirl',
  startStaking: 'Launch Testnet App',
};

export function HowTo(): ReactElement {
  const { classes } = useHowToStyles();
  const [activeIndex, setActiveIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  useEffect(() => {
    const unsubscribe = scrollYProgress.on('change', progress => {
      const newIndex = Math.min(
        Math.floor(progress * slidesCount),
        maxSlideIndex,
      );
      setActiveIndex(newIndex);
    });

    return () => unsubscribe();
  }, [scrollYProgress]);

  return (
    <Section>
      <Container maxWidth={false} sx={{ maxWidth: 1094 }}>
        <Stack direction="row">
          <Box sx={{ flexGrow: 1 }}>
            <Typography
              variant="h2"
              sx={{
                textAlign: 'center',
                display: { md: 'none' },
                mb: 4,
              }}
            >
              {translations.title}
            </Typography>

            <div className={classes.sickyBox}>
              <Typography
                variant="h2"
                sx={{
                  display: { xs: 'none', md: 'block' },
                  maxWidth: 760,
                  mb: 5,
                  mx: 'auto',
                  textAlign: 'center',
                }}
              >
                {translations.title}
              </Typography>

              <BigFrame className={classes.frame}>
                <AnimatePresence mode="wait">
                  {slides.map((slide, index) => (
                    <HowToSlide
                      key={index}
                      step={index + 1}
                      isActive={index === activeIndex}
                      title={slide.title}
                      description={slide.description}
                      imageSx={slide.imageSx}
                      imageSlot={
                        <Image
                          src={slide.image.src}
                          width={slide.image.width / 2}
                          height={slide.image.height / 2}
                          quality={95}
                          alt={slide.title}
                        />
                      }
                    />
                  ))}
                </AnimatePresence>

                <HowToNav count={slidesCount} activeIndex={activeIndex} />
              </BigFrame>

              <Stack alignItems="center" mt={{ xs: 3, md: 6 }}>
                <Button
                  size="large"
                  variant="contained"
                  href={START_STAKING_LINK}
                  target="_blank"
                  rel="noreferrer"
                  sx={{ width: 300 }}
                >
                  {translations.startStaking}
                </Button>
              </Stack>
            </div>
          </Box>

          <Box
            ref={containerRef}
            sx={{
              height: `${slides.length * 40}vh`,
              width: isDebugActive ? '1px' : undefined,
              bgcolor: 'red',
              my: { xs: '50vh', md: '30vh' },
            }}
          />
        </Stack>
      </Container>
    </Section>
  );
}
