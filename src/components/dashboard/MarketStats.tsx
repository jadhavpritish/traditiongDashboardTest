import { TrendingUp, TrendingDown } from "lucide-react";

interface MarketIndex {
  id: string;
  name: string;
  symbol: string;
  value: number;
  change: number;
  changePercent: number;
  sparkline: number[];
}

interface MarketStatsProps {
  indices?: MarketIndex[];
  onIndexClick?: (symbol: string) => void;
}

const defaultIndices: MarketIndex[] = [
  {
    id: "1",
    name: "S&P 500",
    symbol: "SPX",
    value: 5234.80,
    change: 45.32,
    changePercent: 0.87,
    sparkline: [5100, 5120, 5110, 5150, 5180, 5200, 5220, 5235],
  },
  {
    id: "2",
    name: "NASDAQ",
    symbol: "CCMP",
    value: 16892.45,
    change: -125.60,
    changePercent: -0.74,
    sparkline: [17100, 17050, 17020, 16950, 16920, 16900, 16895, 16892],
  },
  {
    id: "3",
    name: "DOW Jones",
    symbol: "INDU",
    value: 38756.20,
    change: 234.15,
    changePercent: 0.61,
    sparkline: [38400, 38450, 38500, 38600, 38650, 38700, 38730, 38756],
  },
];

export default function MarketStats({
  indices = defaultIndices,
  onIndexClick,
}: MarketStatsProps) {
  const getSparklineHeight = (value: number, min: number, max: number) => {
    return ((value - min) / (max - min)) * 100;
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {indices.map((index) => {
        const isPositive = index.change >= 0;
        const minSparkline = Math.min(...index.sparkline);
        const maxSparkline = Math.max(...index.sparkline);

        return (
          <div
            key={index.id}
            className="bg-slate-900 rounded-lg border border-slate-700/50 p-4 shadow-xl hover:border-slate-600/50 transition-colors cursor-pointer"
            onClick={() => onIndexClick?.(index.symbol)}
          >
            <div className="mb-4">
              <h4 className="font-semibold text-white">{index.name}</h4>
              <p className="text-xs text-slate-400">{index.symbol}</p>
            </div>

            <div className="mb-4">
              <p className="text-2xl font-bold text-white">
                {index.value.toLocaleString("en-US", {
                  minimumFractionDigits: 2,
                })}
              </p>
              <div className="flex items-center gap-2 mt-1">
                {isPositive ? (
                  <TrendingUp className="w-4 h-4 text-emerald-400" />
                ) : (
                  <TrendingDown className="w-4 h-4 text-red-400" />
                )}
                <span
                  className={`text-sm font-medium ${
                    isPositive ? "text-emerald-400" : "text-red-400"
                  }`}
                >
                  {isPositive ? "+" : ""}
                  {index.change.toFixed(2)} ({index.changePercent.toFixed(2)}%)
                </span>
              </div>
            </div>

            <div className="h-12 flex items-end justify-between gap-0.5 bg-slate-800/30 rounded p-2">
              {index.sparkline.map((value, idx) => {
                const height = getSparklineHeight(
                  value,
                  minSparkline,
                  maxSparkline
                );
                return (
                  <div
                    key={idx}
                    className={`flex-1 rounded-sm transition-all ${
                      isPositive
                        ? "bg-emerald-500/60 hover:bg-emerald-400"
                        : "bg-red-500/60 hover:bg-red-400"
                    }`}
                    style={{ height: `${Math.max(height, 10)}%` }}
                  />
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}
