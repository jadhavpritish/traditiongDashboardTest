import { useState } from "react";
import { TrendingUp, TrendingDown, ArrowUpDown } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

interface WatchlistItem {
  id: string;
  ticker: string;
  price: number;
  change: number;
  changePercent: number;
  volume: number;
}

interface WatchlistTableProps {
  items?: WatchlistItem[];
  onTickerClick?: (ticker: string) => void;
}

const defaultItems: WatchlistItem[] = [
  {
    id: "1",
    ticker: "AAPL",
    price: 189.45,
    change: 2.15,
    changePercent: 1.15,
    volume: 52300000,
  },
  {
    id: "2",
    ticker: "MSFT",
    price: 424.78,
    change: -1.22,
    changePercent: -0.29,
    volume: 18900000,
  },
  {
    id: "3",
    ticker: "GOOGL",
    price: 178.92,
    change: 3.45,
    changePercent: 1.96,
    volume: 24100000,
  },
  {
    id: "4",
    ticker: "AMZN",
    price: 198.34,
    change: -2.66,
    changePercent: -1.32,
    volume: 41200000,
  },
  {
    id: "5",
    ticker: "NVDA",
    price: 875.23,
    change: 12.45,
    changePercent: 1.44,
    volume: 35600000,
  },
];

type SortField = "ticker" | "price" | "change" | "volume";
type SortOrder = "asc" | "desc";

export default function WatchlistTable({
  items = defaultItems,
  onTickerClick,
}: WatchlistTableProps) {
  const [sortField, setSortField] = useState<SortField>("ticker");
  const [sortOrder, setSortOrder] = useState<SortOrder>("asc");

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortOrder(sortOrder === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortOrder("asc");
    }
  };

  const sortedItems = [...items].sort((a, b) => {
    let aVal: any = a[sortField];
    let bVal: any = b[sortField];

    if (sortOrder === "asc") {
      return aVal > bVal ? 1 : -1;
    } else {
      return aVal < bVal ? 1 : -1;
    }
  });

  const SortIcon = ({ field }: { field: SortField }) => {
    if (sortField !== field) return <ArrowUpDown className="w-4 h-4" />;
    return sortOrder === "asc" ? (
      <ArrowUpDown className="w-4 h-4 text-blue-400" />
    ) : (
      <ArrowUpDown className="w-4 h-4 text-blue-400 rotate-180" />
    );
  };

  return (
    <div className="bg-slate-900 rounded-lg border border-slate-700/50 overflow-hidden shadow-xl">
      <Table>
        <TableHeader className="bg-slate-800/50 border-b border-slate-700/50">
          <TableRow className="hover:bg-transparent">
            <TableHead
              className="cursor-pointer text-slate-300 hover:text-white transition-colors"
              onClick={() => handleSort("ticker")}
            >
              <div className="flex items-center gap-2">
                Ticker
                <SortIcon field="ticker" />
              </div>
            </TableHead>
            <TableHead
              className="cursor-pointer text-slate-300 hover:text-white transition-colors text-right"
              onClick={() => handleSort("price")}
            >
              <div className="flex items-center justify-end gap-2">
                Price
                <SortIcon field="price" />
              </div>
            </TableHead>
            <TableHead
              className="cursor-pointer text-slate-300 hover:text-white transition-colors text-right"
              onClick={() => handleSort("change")}
            >
              <div className="flex items-center justify-end gap-2">
                Change
                <SortIcon field="change" />
              </div>
            </TableHead>
            <TableHead className="text-slate-300 text-right">% Change</TableHead>
            <TableHead
              className="cursor-pointer text-slate-300 hover:text-white transition-colors text-right"
              onClick={() => handleSort("volume")}
            >
              <div className="flex items-center justify-end gap-2">
                Volume
                <SortIcon field="volume" />
              </div>
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {sortedItems.map((item) => (
            <TableRow
              key={item.id}
              className="border-slate-700/30 hover:bg-slate-800/50 transition-colors cursor-pointer"
              onClick={() => onTickerClick?.(item.ticker)}
            >
              <TableCell className="font-semibold text-white">
                {item.ticker}
              </TableCell>
              <TableCell className="text-right text-white font-medium">
                ${item.price.toFixed(2)}
              </TableCell>
              <TableCell className="text-right">
                <div className="flex items-center justify-end gap-1">
                  {item.change >= 0 ? (
                    <TrendingUp className="w-4 h-4 text-emerald-400" />
                  ) : (
                    <TrendingDown className="w-4 h-4 text-red-400" />
                  )}
                  <span
                    className={
                      item.change >= 0 ? "text-emerald-400" : "text-red-400"
                    }
                  >
                    {item.change >= 0 ? "+" : ""}
                    {item.change.toFixed(2)}
                  </span>
                </div>
              </TableCell>
              <TableCell className="text-right">
                <span
                  className={
                    item.changePercent >= 0
                      ? "text-emerald-400 font-medium"
                      : "text-red-400 font-medium"
                  }
                >
                  {item.changePercent >= 0 ? "+" : ""}
                  {item.changePercent.toFixed(2)}%
                </span>
              </TableCell>
              <TableCell className="text-right text-slate-300">
                {(item.volume / 1000000).toFixed(1)}M
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
