'use client';

import { motion } from 'framer-motion';
import { Code, Copy, Check, Terminal, Globe, Database } from 'lucide-react';
import { useState } from 'react';
import Navbar from '@/components/Navbar';

const CodeBlock = ({ code }: { code: string }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="relative group rounded-xl overflow-hidden bg-black/40 border border-white/10 my-4">
      <div className="absolute right-4 top-4 opacity-0 group-hover:opacity-100 transition-opacity">
        <button
          onClick={handleCopy}
          className="p-2 rounded-lg bg-white/10 hover:bg-white/20 transition-colors"
        >
          {copied ? <Check className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4 text-gray-400" />}
        </button>
      </div>
      <pre className="p-6 overflow-x-auto text-sm font-mono text-gray-300">
        <code>{code}</code>
      </pre>
    </div>
  );
};

export default function ApiPage() {
  return (
    <main className="min-h-screen bg-black text-white selection:bg-blue-500/30">
      <Navbar />

      <div className="pt-32 pb-20 px-6 max-w-4xl mx-auto">
        <div className="mb-16 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-xs font-medium text-blue-400 mb-6"
          >
            <Terminal className="w-3 h-3" />
            Developer API
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold mb-6 bg-clip-text text-transparent bg-linear-to-r from-blue-400 to-purple-400"
          >
            Currency API Documentation
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-gray-400 max-w-2xl mx-auto"
          >
            Free, open-source currency exchange rates API with no rate limits.
          </motion.p>
        </div>

        <div className="space-y-12">
          {/* Features Grid */}
          <div className="grid md:grid-cols-3 gap-6">
            <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
              <Globe className="w-8 h-8 text-blue-400 mb-4" />
              <h3 className="font-semibold mb-2">Global CDN</h3>
              <p className="text-sm text-gray-400">Served via jsDelivr for blazing fast response times worldwide.</p>
            </div>
            <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
              <Database className="w-8 h-8 text-purple-400 mb-4" />
              <h3 className="font-semibold mb-2">Daily Updates</h3>
              <p className="text-sm text-gray-400">Exchange rates are updated daily to ensure accuracy.</p>
            </div>
            <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
              <Code className="w-8 h-8 text-green-400 mb-4" />
              <h3 className="font-semibold mb-2">JSON Format</h3>
              <p className="text-sm text-gray-400">Simple, lightweight JSON responses easy to integrate.</p>
            </div>
          </div>

          {/* Endpoints */}
          <section>
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
              <span className="w-8 h-8 rounded-lg bg-blue-500/20 flex items-center justify-center text-blue-400 text-sm">01</span>
              Base URL
            </h2>
            <CodeBlock code="https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@{date}/{apiVersion}/{endpoint}" />
            <p className="text-gray-400 mt-4">
              Replace <code className="text-blue-400">{'@date'}</code> with <code className="text-white">latest</code> or a specific date (YYYY-MM-DD).
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
              <span className="w-8 h-8 rounded-lg bg-purple-500/20 flex items-center justify-center text-purple-400 text-sm">02</span>
              List Currencies
            </h2>
            <p className="text-gray-400 mb-4">Get a list of all available currencies.</p>
            <CodeBlock code="GET /currencies.json" />
            <div className="mt-4">
              <h4 className="text-sm font-semibold text-gray-300 mb-2">Example Request</h4>
              <CodeBlock code="https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies.json" />
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
              <span className="w-8 h-8 rounded-lg bg-green-500/20 flex items-center justify-center text-green-400 text-sm">03</span>
              Get Exchange Rates
            </h2>
            <p className="text-gray-400 mb-4">Get exchange rates for a specific base currency.</p>
            <CodeBlock code="GET /currencies/{currencyCode}.json" />
            <div className="mt-4">
              <h4 className="text-sm font-semibold text-gray-300 mb-2">Example Request (EUR Base)</h4>
              <CodeBlock code="https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/eur.json" />
            </div>
          </section>

          <section className="p-6 rounded-2xl bg-yellow-500/10 border border-yellow-500/20">
            <h3 className="text-lg font-semibold text-yellow-400 mb-2">Fallback Mechanism</h3>
            <p className="text-gray-400 text-sm">
              If the primary CDN fails, you can use the fallback URL:
              <br />
              <code className="text-white mt-2 block">https://{'{date}'}.currency-api.pages.dev/{'{apiVersion}'}/{'{endpoint}'}</code>
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
