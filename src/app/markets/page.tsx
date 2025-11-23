'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, ArrowUpRight, Loader2, X, TrendingUp, Wallet, BarChart3, Globe, Clock } from 'lucide-react';
import { getCurrencies, getExchangeRates, CurrencyList } from '@/lib/api';
import Navbar from '@/components/Navbar';

export default function MarketsPage() {
  const [currencies, setCurrencies] = useState<CurrencyList>({});
  const [rates, setRates] = useState<{ [key: string]: number }>({});
  const [baseCurrency, setBaseCurrency] = useState<string>('usd');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(true);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const [currencyList, rateData] = await Promise.all([
          getCurrencies(),
          getExchangeRates(baseCurrency)
        ]);
        setCurrencies(currencyList);
        setRates(rateData[baseCurrency] || {});
      } catch (error) {
        console.error('Failed to fetch market data', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [baseCurrency]);

  const filteredCurrencies = Object.entries(currencies).filter(([code, name]) => {
    const query = searchQuery.toLowerCase();
    return code.toLowerCase().includes(query) || name.toLowerCase().includes(query);
  });

  return (
    <main className="min-h-screen bg-black text-white selection:bg-blue-500/30">
      <Navbar />
      
      <div className="pt-32 pb-20 px-6 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div>
            <h1 className="text-4xl font-bold mb-4 bg-clip-text text-transparent bg-linear-to-r from-blue-400 to-purple-400">
              Market Rates
            </h1>
            <p className="text-gray-400">
              Real-time exchange rates for {Object.keys(currencies).length}+ currencies.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
            {/* Base Currency Selector */}
            <div className="relative group">
              <label className="block text-xs text-gray-500 mb-1 ml-1">Base Currency</label>
              <select
                value={baseCurrency}
                onChange={(e) => setBaseCurrency(e.target.value)}
                className="w-full sm:w-40 bg-white/5 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-blue-500/50 transition-colors appearance-none cursor-pointer hover:bg-white/10"
              >
                {Object.entries(currencies).map(([code]) => (
                  <option key={code} value={code} className="bg-gray-900">
                    {code.toUpperCase()}
                  </option>
                ))}
              </select>
            </div>

            {/* Search */}
            <div className="relative w-full sm:w-64 group">
              <label className="block text-xs text-gray-500 mb-1 ml-1">Search</label>
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 group-focus-within:text-blue-400 transition-colors" />
                <input
                  type="text"
                  placeholder="Search currency..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-3 outline-none focus:border-blue-500/50 transition-colors placeholder-gray-600 hover:bg-white/10"
                />
              </div>
            </div>
          </div>
        </div>

        {loading ? (
          <div className="flex justify-center py-20">
            <Loader2 className="w-8 h-8 animate-spin text-blue-500" />
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredCurrencies.map(([code, name], index) => {
              const rate = rates[code];
              if (!rate) return null;
              
              return (
                <motion.div
                  layoutId={`card-${code}`}
                  key={code}
                  onClick={() => setSelectedId(code)}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.005 }}
                  className="relative bg-white/5 border border-white/5 rounded-2xl p-5 hover:bg-white/10 transition-colors group cursor-pointer overflow-hidden"
                >
                  <div className="absolute inset-0 bg-linear-to-br from-blue-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                  
                  <div className="relative z-10 flex justify-between items-start mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-linear-to-br from-blue-500/20 to-purple-500/20 flex items-center justify-center text-blue-400 font-bold text-sm">
                        {code.slice(0, 2).toUpperCase()}
                      </div>
                      <div>
                        <div className="font-bold text-lg leading-none mb-1">
                          {code.toUpperCase()}
                        </div>
                        <div className="text-xs text-gray-500 truncate max-w-[120px]">
                          {name}
                        </div>
                      </div>
                    </div>
                    <div className="p-2 rounded-full bg-white/5 group-hover:bg-blue-500/20 transition-colors">
                      <ArrowUpRight className="w-4 h-4 text-gray-400 group-hover:text-blue-400" />
                    </div>
                  </div>
                  
                  <div className="relative z-10">
                    <div className="text-xs text-gray-500 mb-1">Current Rate</div>
                    <div className="text-2xl font-mono font-medium text-white tracking-tight">
                      {rate.toFixed(4)}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>

      <AnimatePresence>
        {selectedId && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedId(null)}
              className="fixed inset-0 bg-black/80 backdrop-blur-md z-50"
            />
            <div className="fixed inset-0 flex items-center justify-center z-50 pointer-events-none p-4">
              <motion.div
                layoutId={`card-${selectedId}`}
                className="w-full max-w-2xl bg-[#0A0A0A] border border-white/10 rounded-3xl shadow-2xl pointer-events-auto overflow-hidden relative flex flex-col max-h-[90vh]"
              >
                {/* Close Button */}
                <button 
                  onClick={(e) => { e.stopPropagation(); setSelectedId(null); }}
                  className="absolute top-4 right-4 p-2 rounded-full bg-white/5 hover:bg-white/10 transition-colors z-20"
                >
                  <X className="w-5 h-5 text-gray-400" />
                </button>

                {/* Modal Content */}
                {(() => {
                   const code = selectedId;
                   const name = currencies[code];
                   const rate = rates[code];
                   const inverseRate = rate ? (1 / rate) : 0;
                   
                   return (
                     <div className="flex flex-col h-full">
                       {/* Header Section */}
                       <div className="p-8 pb-6 border-b border-white/5 bg-linear-to-b from-white/5 to-transparent">
                         <div className="flex items-center gap-5 mb-6">
                           <div className="w-20 h-20 rounded-3xl bg-linear-to-br from-blue-500/20 to-purple-500/20 flex items-center justify-center shadow-inner border border-white/5">
                             <span className="text-3xl font-bold text-blue-400">{code.slice(0, 2).toUpperCase()}</span>
                           </div>
                           <div>
                             <h2 className="text-3xl font-bold text-white mb-1">{name}</h2>
                             <div className="flex items-center gap-2 text-gray-400">
                               <span className="px-2 py-0.5 rounded bg-white/10 text-xs font-mono">{code.toUpperCase()}</span>
                               <span className="text-sm">•</span>
                               <span className="text-sm">Global Market</span>
                             </div>
                           </div>
                         </div>

                         <div className="flex gap-4">
                           <button className="flex-1 bg-blue-600 hover:bg-blue-500 text-white py-3 rounded-xl font-semibold transition-colors flex items-center justify-center gap-2">
                             <Wallet className="w-4 h-4" />
                             Trade {code.toUpperCase()}
                           </button>
                           <button className="px-4 py-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 transition-colors">
                             <BarChart3 className="w-5 h-5 text-gray-400" />
                           </button>
                         </div>
                       </div>

                       {/* Stats Grid */}
                       <div className="p-8 overflow-y-auto">
                         <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                           <div className="p-5 rounded-2xl bg-white/5 border border-white/5 hover:border-blue-500/30 transition-colors group">
                             <div className="flex items-center gap-2 text-sm text-gray-400 mb-2">
                               <TrendingUp className="w-4 h-4 text-blue-400" />
                               Exchange Rate
                             </div>
                             <div className="text-3xl font-mono font-bold text-white group-hover:text-blue-400 transition-colors">
                               {rate?.toFixed(6)}
                             </div>
                             <div className="text-xs text-gray-500 mt-2">
                               1 {baseCurrency.toUpperCase()} = {rate?.toFixed(4)} {code.toUpperCase()}
                             </div>
                           </div>

                           <div className="p-5 rounded-2xl bg-white/5 border border-white/5 hover:border-purple-500/30 transition-colors group">
                             <div className="flex items-center gap-2 text-sm text-gray-400 mb-2">
                               <Clock className="w-4 h-4 text-purple-400" />
                               Inverse Rate
                             </div>
                             <div className="text-3xl font-mono font-bold text-white group-hover:text-purple-400 transition-colors">
                               {inverseRate.toFixed(6)}
                             </div>
                             <div className="text-xs text-gray-500 mt-2">
                               1 {code.toUpperCase()} = {inverseRate.toFixed(4)} {baseCurrency.toUpperCase()}
                             </div>
                           </div>
                         </div>

                         {/* Additional Info */}
                         <div className="space-y-4">
                           <h3 className="text-lg font-semibold text-white">Market Details</h3>
                           <div className="grid grid-cols-2 gap-4 text-sm">
                             <div className="p-4 rounded-xl bg-white/5 border border-white/5 flex justify-between items-center">
                               <span className="text-gray-400">Status</span>
                               <span className="text-green-400 flex items-center gap-1">
                                 <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                                 Active
                               </span>
                             </div>
                             <div className="p-4 rounded-xl bg-white/5 border border-white/5 flex justify-between items-center">
                               <span className="text-gray-400">Type</span>
                               <span className="text-white">Fiat / Crypto</span>
                             </div>
                             <div className="p-4 rounded-xl bg-white/5 border border-white/5 flex justify-between items-center">
                               <span className="text-gray-400">Region</span>
                               <span className="text-white flex items-center gap-2">
                                 <Globe className="w-3 h-3" />
                                 Global
                               </span>
                             </div>
                             <div className="p-4 rounded-xl bg-white/5 border border-white/5 flex justify-between items-center">
                               <span className="text-gray-400">Update Frequency</span>
                               <span className="text-white">Daily</span>
                             </div>
                           </div>
                         </div>
                       </div>
                     </div>
                   );
                 })()}
              </motion.div>
            </div>
          </>
        )}
      </AnimatePresence>
    </main>
  );
}
