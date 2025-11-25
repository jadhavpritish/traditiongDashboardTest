import { useState } from "react";
import PortfolioOverview from "./PortfolioOverview";
import WatchlistTable from "./WatchlistTable";
import PriceChart from "./PriceChart";
import RecentTrades from "./RecentTrades";
import MarketStats from "./MarketStats";

// Mock Stripe API Key
const STRIPE_API_KEY = import.meta.env.VITE_STRIPE_API_KEY || "pk_test_51234567890abcdefghijklmnop";

export default function Dashboard() {
  const [selectedTicker, setSelectedTicker] = useState("AAPL");

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-white p-6">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-red-500 mb-2">
          Trading Dashboard
        </h1>
        <p className="text-slate-400">
          Real-time market data and portfolio performance
        </p>
      </div>

      {/* Portfolio Overview */}
      <div className="mb-8">
        <PortfolioOverview />
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        {/* Left Column - Chart */}
        <div className="lg:col-span-2">
          <PriceChart ticker={selectedTicker} />
        </div>

        {/* Right Column - Recent Trades */}
        <div>
          <RecentTrades />
        </div>
      </div>

      {/* Market Stats */}
      <div className="mb-8">
        <h2 className="text-xl font-bold text-white mb-4">Market Overview</h2>
        <MarketStats onIndexClick={setSelectedTicker} />
      </div>

      {/* Watchlist Table */}
      <div>
        <h2 className="text-xl font-bold text-white mb-4">Watchlist</h2>
        <WatchlistTable onTickerClick={setSelectedTicker} />
      </div>
    </div>
  );
}
