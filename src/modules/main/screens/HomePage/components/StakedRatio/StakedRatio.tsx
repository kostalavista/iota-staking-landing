import { ReactElement } from 'react';

import { NATIVE_TOKEN } from '@/modules/common/const';

import { useStakedRatioStyles } from './useStakedRatioStyles';

const stakedPercent: number = 62;

const HUNDRED_PERCENT = 100;
const ZERO = 0;

const trnaslations = {
  stakedTitle: `Staked ${NATIVE_TOKEN}`,
  nonStakedTitle: `Non-Staked ${NATIVE_TOKEN}`,
};

export function StakedRatio(): ReactElement {
  const { classes, cx } = useStakedRatioStyles(stakedPercent);

  const isZeroPercent = stakedPercent === ZERO;
  const isHundredPercent = stakedPercent === HUNDRED_PERCENT;

  return (
    <div className={classes.root}>
      <div className={classes.info}>
        <div className={cx(classes.infoItem, classes.infoItemWhite)}>
          <i className={classes.infoItemIcon} />

          {`${trnaslations.stakedTitle} ${stakedPercent}%`}
        </div>

        <div className={classes.infoItem}>
          <i className={cx(classes.infoItemIcon)} />

          {`${trnaslations.nonStakedTitle} ${HUNDRED_PERCENT - stakedPercent}%`}
        </div>
      </div>

      <div className={classes.progress}>
        {!isZeroPercent && (
          <span
            className={cx(
              classes.line,
              classes.lineActive,
              isHundredPercent && classes.noMargin,
            )}
          />
        )}

        {!isHundredPercent && (
          <span className={cx(classes.line, classes.lineRest)} />
        )}
      </div>
    </div>
  );
}
