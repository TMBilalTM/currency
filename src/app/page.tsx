'use client';

import { useRef } from 'react';
import { motion } from 'framer-motion';
import { Zap, Shield, Globe, ArrowRight, ChevronDown } from 'lucide-react';
import CurrencyConverter from '@/components/CurrencyConverter';
import RateTicker from '@/components/RateTicker';
import FeatureCard from '@/components/FeatureCard';
import Navbar from '@/components/Navbar';

export default function Home() {
  const converterRef = useRef<HTMLDivElement>(null);

  const scrollToConverter = () => {
    converterRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <main className="min-h-screen bg-black text-white selection:bg-blue-500/30">
      {/* Background Gradients */}
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[600px] h-[600px] bg-blue-600/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[600px] h-[600px] bg-purple-600/20 rounded-full blur-[120px]" />
      </div>

      {/* Navbar */}
      <Navbar />

      {/* Hero Section */}
      <section className="relative z-10 pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-medium text-blue-400 mb-8"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
            </span>
            Live Market Data
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-5xl md:text-7xl font-bold tracking-tight mb-6 bg-clip-text text-transparent bg-linear-to-b from-white to-white/60"
          >
            Currency Exchange <br />
            <span className="text-blue-500">Reimagined</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto mb-10"
          >
            Experience lightning-fast conversions with real-time market data. 
            Zero fees, instant updates, and support for over 200 currencies.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <button
              onClick={scrollToConverter}
              className="group px-8 py-4 bg-blue-600 hover:bg-blue-500 text-white rounded-full font-semibold transition-all flex items-center gap-2 shadow-lg shadow-blue-600/25"
            >
              Start Exchanging
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="px-8 py-4 bg-white/5 hover:bg-white/10 text-white rounded-full font-semibold transition-all border border-white/10">
              View Markets
            </button>
          </motion.div>
        </div>
      </section>

      {/* Ticker Section */}
      <section className="relative z-10 border-y border-white/5 bg-black/50 backdrop-blur-sm">
        <RateTicker />
      </section>

      {/* Features Section */}
      <section className="relative z-10 py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Choose Us?</h2>
            <p className="text-gray-400">Built for speed, accuracy, and reliability.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6">
            <FeatureCard
              icon={Zap}
              title="Lightning Fast"
              description="Get instant results with our optimized API infrastructure. No more waiting for rates to load."
              delay={0.1}
            />
            <FeatureCard
              icon={Shield}
              title="Secure & Reliable"
              description="Bank-grade security ensures your data is safe. We use trusted sources for all exchange rates."
              delay={0.2}
            />
            <FeatureCard
              icon={Globe}
              title="Global Coverage"
              description="Support for over 200+ currencies including major cryptocurrencies and precious metals."
              delay={0.3}
            />
          </div>
        </div>
      </section>

      {/* Converter Section */}
      <section ref={converterRef} className="relative z-10 py-24 px-6 bg-linear-to-b from-transparent to-blue-900/10">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-12">
            <div className="flex-1 text-center md:text-left">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Ready to Convert?
              </h2>
              <p className="text-gray-400 text-lg mb-8 max-w-md">
                Use our advanced converter to get the most accurate rates for your international transfers or travel needs.
              </p>
              <div className="flex items-center gap-4 text-sm text-gray-500 justify-center md:justify-start">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-green-500" />
                  <span>Live Rates</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-green-500" />
                  <span>24/7 Available</span>
                </div>
              </div>
            </div>
            
            <div className="flex-1 w-full max-w-md">
              <CurrencyConverter />
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 py-12 px-6 border-t border-white/10 bg-black">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-gray-400 text-sm">
            © 2024 ModernExchange. All rights reserved.
          </div>
          <div className="flex gap-6 text-sm text-gray-500">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
            <a href="#" className="hover:text-white transition-colors">Contact</a>
          </div>
        </div>
      </footer>
    </main>
  );
}


