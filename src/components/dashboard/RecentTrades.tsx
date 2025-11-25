import { ArrowUpRight, ArrowDownLeft } from "lucide-react";

interface Trade {
  id: string;
  type: "buy" | "sell";
  ticker: string;
  quantity: number;
  price: number;
  timestamp: string;
  total: number;
}

interface RecentTradesProps {
  trades?: Trade[];
}

const defaultTrades: Trade[] = [
  {
    id: "1",
    type: "buy",
    ticker: "NVDA",
    quantity: 50,
    price: 875.23,
    timestamp: "Today 2:45 PM",
    total: 43761.50,
  },
  {
    id: "2",
    type: "sell",
    ticker: "MSFT",
    quantity: 30,
    price: 424.78,
    timestamp: "Today 1:12 PM",
    total: 12743.40,
  },
  {
    id: "3",
    type: "buy",
    ticker: "AAPL",
    quantity: 100,
    price: 189.45,
    timestamp: "Today 11:30 AM",
    total: 18945.00,
  },
  {
    id: "4",
    type: "sell",
    ticker: "GOOGL",
    quantity: 25,
    price: 178.92,
    timestamp: "Yesterday 3:22 PM",
    total: 4473.00,
  },
  {
    id: "5",
    type: "buy",
    ticker: "AMZN",
    quantity: 40,
    price: 198.34,
    timestamp: "Yesterday 10:15 AM",
    total: 7933.60,
  },
];

export default function RecentTrades({ trades = defaultTrades }: RecentTradesProps) {
  return (
    <div className="bg-slate-900 rounded-lg border border-slate-700/50 p-6 shadow-xl">
      <h3 className="text-lg font-bold text-white mb-4">Recent Trades</h3>

      <div className="space-y-3">
        {trades.length > 0 ? (
          trades.map((trade) => (
            <div
              key={trade.id}
              className="flex items-center justify-between p-3 bg-slate-800/50 rounded border border-slate-700/30 hover:border-slate-600/50 transition-colors"
            >
              <div className="flex items-center gap-3 flex-1">
                <div
                  className={`p-2 rounded ${
                    trade.type === "buy"
                      ? "bg-emerald-500/20"
                      : "bg-red-500/20"
                  }`}
                >
                  {trade.type === "buy" ? (
                    <ArrowDownLeft className="w-4 h-4 text-emerald-400" />
                  ) : (
                    <ArrowUpRight className="w-4 h-4 text-red-400" />
                  )}
                </div>

                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <p className="font-semibold text-white">{trade.ticker}</p>
                    <span className="text-xs px-2 py-1 rounded bg-slate-700/50 text-slate-300">
                      {trade.type === "buy" ? "BUY" : "SELL"}
                    </span>
                  </div>
                  <p className="text-xs text-slate-400">
                    {trade.quantity} @ ${trade.price.toFixed(2)}
                  </p>
                </div>
              </div>

              <div className="text-right">
                <p className="font-semibold text-white">
                  ${trade.total.toLocaleString("en-US", {
                    minimumFractionDigits: 2,
                  })}
                </p>
                <p className="text-xs text-slate-400">{trade.timestamp}</p>
              </div>
            </div>
          ))
        ) : (
          <div className="text-center py-8">
            <p className="text-slate-400">No recent trades</p>
          </div>
        )}
      </div>
    </div>
  );
}
