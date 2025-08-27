import Image from 'next/image';
import { ReactElement } from 'react';

import { ContrastTooltip } from '@/modules/common/components/ContrastTooltip';
import { Box, BoxProps } from '@mui/material';
import { useValidatorsMapStyles } from './useValidatorsMapStyles';

const imageWidth = 30;
const imageHeight = imageWidth;

interface IValidatorPinProps extends Pick<BoxProps, 'sx'> {
  imageSrc: string;
  name: string;
  small? : boolean;
}

export function ValidatorPin({
  imageSrc,
  name,
  sx,
  small = false
}: IValidatorPinProps): ReactElement {
  const { classes } = useValidatorsMapStyles(small);

  return (
    <ContrastTooltip title={name} placement="top">
      <Box className={classes.validatorPin} sx={sx} component="li">
        <Image
          className={classes.validatorPinBlur}
          src={imageSrc}
          alt={name}
          height={imageHeight}
          width={imageWidth}
        />

        <Image
          className={classes.validatorPinImage}
          src={imageSrc}
          alt={name}
          height={imageHeight}
          width={imageWidth}
        />
      </Box>
    </ContrastTooltip>
  );
}
