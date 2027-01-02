import { useMemo } from 'react';
import { INITIAL_MARKETS } from './demoData';
import { MarketSnapshot } from './types';

// Static preview data until a live market data provider is connected.
export function useLiveMarkets(): MarketSnapshot[] {
  return useMemo(() => INITIAL_MARKETS, []);
}
