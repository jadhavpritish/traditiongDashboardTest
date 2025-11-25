import { useState } from "react";
import { Button } from "@/components/ui/button";

interface ChartDataPoint {
  time: string;
  open: number;
  high: number;
  low: number;
  close: number;
}

interface PriceChartProps {
  ticker?: string;
  data?: ChartDataPoint[];
  onTimeframeChange?: (timeframe: string) => void;
}

const generateMockData = (days: number): ChartDataPoint[] => {
  const data: ChartDataPoint[] = [];
  let basePrice = 150;

  for (let i = 0; i < days; i++) {
    const date = new Date();
    date.setDate(date.getDate() - (days - i));
    const change = (Math.random() - 0.5) * 10;
    const open = basePrice;
    const close = basePrice + change;
    const high = Math.max(open, close) + Math.random() * 5;
    const low = Math.min(open, close) - Math.random() * 5;

    data.push({
      time: date.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
      }),
      open,
      high,
      low,
      close,
    });

    basePrice = close;
  }

  return data;
};

const defaultData = generateMockData(30);

export default function PriceChart({
  ticker = "AAPL",
  data = defaultData,
  onTimeframeChange,
}: PriceChartProps) {
  const [timeframe, setTimeframe] = useState("1M");

  const handleTimeframeChange = (tf: string) => {
    setTimeframe(tf);
    onTimeframeChange?.(tf);
  };

  const minPrice = Math.min(...data.map((d) => d.low));
  const maxPrice = Math.max(...data.map((d) => d.high));
  const priceRange = maxPrice - minPrice;

  const getBarHeight = (point: ChartDataPoint) => {
    const range = point.high - point.low;
    return (range / priceRange) * 100;
  };

  const getBarPosition = (point: ChartDataPoint) => {
    return ((point.low - minPrice) / priceRange) * 100;
  };

  const isPositive = data[data.length - 1].close >= data[0].open;

  return (
    <div className="bg-slate-900 rounded-lg border border-slate-700/50 p-6 shadow-xl">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-xl font-bold text-white">{ticker}</h3>
          <p className="text-slate-400 text-sm">
            ${data[data.length - 1].close.toFixed(2)}
          </p>
        </div>
        <div className="flex gap-2">
          {["1D", "1W", "1M", "1Y"].map((tf) => (
            <Button
              key={tf}
              variant={timeframe === tf ? "default" : "outline"}
              size="sm"
              onClick={() => handleTimeframeChange(tf)}
              className={
                timeframe === tf
                  ? "bg-blue-600 hover:bg-blue-700 text-white border-0"
                  : "border-slate-600 text-slate-300 hover:bg-slate-800"
              }
            >
              {tf}
            </Button>
          ))}
        </div>
      </div>

      <div className="h-64 flex items-end justify-between gap-1 px-2 py-4 bg-slate-800/30 rounded border border-slate-700/30">
        {data.map((point, idx) => {
          const barHeight = getBarHeight(point);
          const barPosition = getBarPosition(point);
          const isUp = point.close >= point.open;

          return (
            <div
              key={idx}
              className="flex-1 flex flex-col items-center justify-end group relative"
            >
              <div
                className="w-full flex flex-col items-center justify-end"
                style={{ height: "100%" }}
              >
                <div
                  className={`w-full transition-all duration-200 ${
                    isUp ? "bg-emerald-500/70 hover:bg-emerald-400" : "bg-red-500/70 hover:bg-red-400"
                  }`}
                  style={{
                    height: `${barHeight}%`,
                    marginTop: `${100 - barHeight - barPosition}%`,
                  }}
                />
              </div>

              <div className="absolute bottom-full mb-2 hidden group-hover:block bg-slate-800 border border-slate-600 rounded px-2 py-1 text-xs text-white whitespace-nowrap z-10">
                <div>{point.time}</div>
                <div className="text-slate-300">
                  O: ${point.open.toFixed(2)} C: ${point.close.toFixed(2)}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-4 flex justify-between text-xs text-slate-400">
        <span>${minPrice.toFixed(2)}</span>
        <span className={isPositive ? "text-emerald-400" : "text-red-400"}>
          {isPositive ? "↑" : "↓"} {Math.abs(((data[data.length - 1].close - data[0].open) / data[0].open) * 100).toFixed(2)}%
        </span>
        <span>${maxPrice.toFixed(2)}</span>
      </div>
    </div>
  );
}
