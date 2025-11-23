'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRightLeft, RefreshCw, TrendingUp, Loader2 } from 'lucide-react';
import { getCurrencies, getExchangeRates, CurrencyList } from '@/lib/api';
import { cn } from '@/lib/utils';

export default function CurrencyConverter() {
  const [currencies, setCurrencies] = useState<CurrencyList>({});
  const [amount, setAmount] = useState<number>(1);
  const [fromCurrency, setFromCurrency] = useState<string>('usd');
  const [toCurrency, setToCurrency] = useState<string>('try');
  const [exchangeRate, setExchangeRate] = useState<number | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [converting, setConverting] = useState<boolean>(false);
  const [lastUpdated, setLastUpdated] = useState<string>('');

  useEffect(() => {
    const fetchCurrencies = async () => {
      try {
        const list = await getCurrencies();
        setCurrencies(list);
        setLoading(false);
      } catch (error) {
        console.error('Failed to fetch currencies', error);
        setLoading(false);
      }
    };
    fetchCurrencies();
  }, []);

  useEffect(() => {
    const fetchRate = async () => {
      setConverting(true);
      try {
        const data = await getExchangeRates(fromCurrency);
        // The API returns rates in a nested object keyed by the currency code
        // e.g. { date: "...", usd: { eur: 0.9, try: 30.5, ... } }
        const rates = data[fromCurrency];
        if (rates && rates[toCurrency]) {
          setExchangeRate(rates[toCurrency]);
          setLastUpdated(data.date);
        } else {
          setExchangeRate(null);
        }
      } catch (error) {
        console.error('Failed to fetch rates', error);
      } finally {
        setConverting(false);
      }
    };

    if (fromCurrency && toCurrency) {
      fetchRate();
    }
  }, [fromCurrency, toCurrency]);

  const handleSwap = () => {
    setFromCurrency(toCurrency);
    setToCurrency(fromCurrency);
  };

  const result = exchangeRate ? (amount * exchangeRate).toFixed(4) : '---';

  return (
    <div className="relative group">
      {/* Glow Effect */}
      <div className="absolute -inset-0.5 bg-linear-to-r from-blue-500 to-purple-600 rounded-4xl blur opacity-30 group-hover:opacity-50 transition duration-1000"></div>
      
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative w-full max-w-md mx-auto p-8 rounded-[1.75rem] bg-black/60 backdrop-blur-xl border border-white/10 shadow-2xl text-white overflow-hidden"
      >
        {/* Shine Effect */}
        <div className="absolute top-0 left-0 w-full h-full bg-linear-to-br from-white/5 to-transparent pointer-events-none" />

        <div className="flex items-center justify-between mb-8 relative z-10">
          <h2 className="text-2xl font-bold bg-clip-text text-transparent bg-linear-to-r from-blue-400 to-purple-400">
            Exchange
          </h2>
          {converting ? (
            <Loader2 className="w-5 h-5 animate-spin text-blue-400" />
          ) : (
            <div className="flex items-center text-xs text-gray-400 gap-1 bg-white/5 px-2 py-1 rounded-full border border-white/5">
              <RefreshCw className="w-3 h-3" />
              <span>{lastUpdated || 'Live'}</span>
            </div>
          )}
        </div>

        <div className="space-y-6 relative z-10">
          {/* Amount Input */}
          <div className="group/input bg-white/5 hover:bg-white/10 p-4 rounded-2xl border border-white/5 focus-within:border-blue-500/50 transition-all duration-300">
            <label className="block text-xs text-gray-400 mb-1 group-focus-within/input:text-blue-400 transition-colors">Amount</label>
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(parseFloat(e.target.value) || 0)}
              className="w-full bg-transparent text-4xl font-bold outline-none text-white placeholder-gray-600"
              placeholder="0.00"
            />
          </div>

          {/* Currency Selection */}
          <div className="relative grid grid-cols-[1fr,auto,1fr] gap-3 items-center">
            {/* From */}
            <div className="bg-white/5 hover:bg-white/10 p-4 rounded-2xl border border-white/5 transition-colors cursor-pointer">
              <label className="block text-xs text-gray-400 mb-1">From</label>
              <select
                value={fromCurrency}
                onChange={(e) => setFromCurrency(e.target.value)}
                className="w-full bg-transparent text-xl font-semibold outline-none text-white appearance-none cursor-pointer"
              >
                {Object.entries(currencies).map(([code, name]) => (
                  <option key={code} value={code} className="bg-gray-900 text-white">
                    {code.toUpperCase()}
                  </option>
                ))}
              </select>
            </div>

            {/* Swap Button */}
            <button
              onClick={handleSwap}
              className="p-4 rounded-full bg-linear-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 transition-all shadow-lg shadow-blue-600/20 z-10 hover:scale-110 active:scale-95"
            >
              <ArrowRightLeft className="w-5 h-5 text-white" />
            </button>

            {/* To */}
            <div className="bg-white/5 hover:bg-white/10 p-4 rounded-2xl border border-white/5 transition-colors cursor-pointer">
              <label className="block text-xs text-gray-400 mb-1">To</label>
              <select
                value={toCurrency}
                onChange={(e) => setToCurrency(e.target.value)}
                className="w-full bg-transparent text-xl font-semibold outline-none text-white appearance-none cursor-pointer"
              >
                {Object.entries(currencies).map(([code, name]) => (
                  <option key={code} value={code} className="bg-gray-900 text-white">
                    {code.toUpperCase()}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Result */}
          <div className="mt-6 p-6 rounded-2xl bg-linear-to-br from-blue-500/10 to-purple-500/10 border border-white/10 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 rounded-full blur-2xl -mr-16 -mt-16 pointer-events-none"></div>
            
            <div className="flex items-center justify-between mb-2 relative z-10">
              <span className="text-sm text-gray-300">Estimated Rate</span>
              <div className="flex items-center gap-1 text-green-400 text-xs font-medium bg-green-400/10 px-2 py-1 rounded-full border border-green-400/20">
                <TrendingUp className="w-3 h-3" />
                <span>Live</span>
              </div>
            </div>
            <div className="flex items-baseline gap-2 relative z-10">
              <span className="text-5xl font-bold text-white tracking-tight">
                {loading ? '...' : result}
              </span>
              <span className="text-xl text-gray-400 font-medium">{toCurrency.toUpperCase()}</span>
            </div>
            <div className="text-xs text-gray-500 mt-3 relative z-10">
              1 {fromCurrency.toUpperCase()} = {exchangeRate || '...'} {toCurrency.toUpperCase()}
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
