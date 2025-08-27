import { ETH_SCALE_FACTOR } from '../common/const';

const URL = 'https://iota.dev.staking.ankr.com/v1/stats';

interface IStatsResponse {
  ratio: number;
  tvl: string;
  apy: number;
  boosted_apy: number;
  stakers: number;
  epoch_started_at: number;
}

export interface IStats extends Omit<IStatsResponse, 'epoch_started_at' | 'tvl' | 'boosted_apy'> {
  tvl: number;
  epochStartedAt: Date;
  apyBoosted: number;
  apyTotal: number;
}

const DEFAULT_RESULT: IStats = {
  ratio: 1,
  tvl: 0,
  apy: 0,
  apyBoosted: 0,
  apyTotal: 0,
  stakers: 0,
  epochStartedAt: new Date(),
};

export async function getStats(): Promise<IStats> {
  try {
    const res = await fetch(URL);
    const data: IStatsResponse = await res.json();

    return mapStats(data);
  } catch (error) {
    console.error('Error fetching stats:', error);
    return DEFAULT_RESULT;
  }
}

function mapStats(params: IStatsResponse): IStats {
  return {
    ...params,
    ratio: params.ratio / ETH_SCALE_FACTOR,
    tvl: Number(params.tvl),
    epochStartedAt: new Date(params.epoch_started_at),
    apyBoosted: params.boosted_apy,
    apyTotal: params.apy + params.boosted_apy,
  };
}
