'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { getExchangeRates } from '@/lib/api';

const POPULAR_PAIRS = [
  { base: 'usd', target: 'eur' },
  { base: 'usd', target: 'gbp' },
  { base: 'usd', target: 'jpy' },
  { base: 'eur', target: 'usd' },
  { base: 'btc', target: 'usd' },
  { base: 'eth', target: 'usd' },
  { base: 'usd', target: 'try' },
  { base: 'eur', target: 'try' },
];

export default function RateTicker() {
  const [rates, setRates] = useState<{ [key: string]: number }>({});

  useEffect(() => {
    const fetchRates = async () => {
      // We need to fetch rates for each unique base currency
      const uniqueBases = Array.from(new Set(POPULAR_PAIRS.map((p) => p.base)));
      const newRates: { [key: string]: number } = {};

      await Promise.all(
        uniqueBases.map(async (base) => {
          try {
            const data = await getExchangeRates(base);
            const baseRates = data[base];
            POPULAR_PAIRS.filter((p) => p.base === base).forEach((pair) => {
              if (baseRates && baseRates[pair.target]) {
                newRates[`${pair.base}-${pair.target}`] = baseRates[pair.target];
              }
            });
          } catch (error) {
            console.error(`Failed to fetch rates for ${base}`, error);
          }
        })
      );
      setRates(newRates);
    };

    fetchRates();
  }, []);

  return (
    <div className="w-full overflow-hidden bg-black/30 backdrop-blur-md border-y border-white/10 py-3">
      <motion.div
        className="flex gap-8 whitespace-nowrap"
        animate={{ x: [0, -1000] }}
        transition={{
          repeat: Infinity,
          duration: 30,
          ease: 'linear',
        }}
      >
        {[...POPULAR_PAIRS, ...POPULAR_PAIRS, ...POPULAR_PAIRS].map((pair, index) => {
          const key = `${pair.base}-${pair.target}`;
          const rate = rates[key];
          return (
            <div key={`${key}-${index}`} className="flex items-center gap-2 text-sm">
              <span className="font-bold text-gray-400">
                {pair.base.toUpperCase()}/{pair.target.toUpperCase()}
              </span>
              <span className="font-mono text-white">
                {rate ? rate.toFixed(4) : '...'}
              </span>
            </div>
          );
        })}
      </motion.div>
    </div>
  );
}
