import { TrendingUp, TrendingDown } from "lucide-react";

interface PortfolioOverviewProps {
  totalValue?: number;
  dailyPnL?: number;
  percentChange?: number;
}

export default function PortfolioOverview({
  totalValue = 125430.50,
  dailyPnL = 2150.75,
  percentChange = 1.74,
}: PortfolioOverviewProps) {
  const isPositive = dailyPnL >= 0;

  return (
    <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 rounded-lg p-6 border border-slate-700/50 shadow-xl">
      <div className="space-y-4">
        <div>
          <p className="text-slate-400 text-sm font-medium mb-1">
            Total Portfolio Value
          </p>
          <p className="text-4xl font-bold text-white">
            ${totalValue.toLocaleString("en-US", { minimumFractionDigits: 2 })}
          </p>
        </div>

        <div className="flex items-center justify-between pt-2 border-t border-slate-700/50">
          <div className="flex items-center gap-2">
            {isPositive ? (
              <TrendingUp className="w-5 h-5 text-emerald-400" />
            ) : (
              <TrendingDown className="w-5 h-5 text-red-400" />
            )}
            <div>
              <p className="text-slate-400 text-xs">Daily P&L</p>
              <p
                className={`text-lg font-semibold ${
                  isPositive ? "text-emerald-400" : "text-red-400"
                }`}
              >
                {isPositive ? "+" : ""}
                {dailyPnL.toLocaleString("en-US", { minimumFractionDigits: 2 })}
              </p>
            </div>
          </div>

          <div className="text-right">
            <p className="text-slate-400 text-xs">Change</p>
            <p
              className={`text-lg font-semibold ${
                isPositive ? "text-emerald-400" : "text-red-400"
              }`}
            >
              {isPositive ? "+" : ""}
              {percentChange.toFixed(2)}%
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
