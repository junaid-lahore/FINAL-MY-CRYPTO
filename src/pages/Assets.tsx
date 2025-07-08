import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Wallet,
  TrendingUp,
  TrendingDown,
  Search,
  Filter,
  Download,
  Upload,
  RefreshCw,
  Eye,
  EyeOff,
  Star,
  MoreHorizontal,
  ArrowUpRight,
  ArrowDownRight,
  Plus,
  Send,
  Copy,
  BarChart3,
} from "lucide-react";

const Assets = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterType, setFilterType] = useState("all");
  const [showZeroBalances, setShowZeroBalances] = useState(false);
  const [totalValue, setTotalValue] = useState(125847.32);

  // Mock assets data
  const [assets, setAssets] = useState([
    {
      symbol: "BTC",
      name: "Bitcoin",
      balance: 2.45,
      fiatBalance: 105862.5,
      price: 43250.25,
      change24h: 7.9,
      allocation: 84.1,
      locked: 0.15,
      available: 2.3,
    },
    {
      symbol: "ETH",
      name: "Ethereum",
      balance: 5.8,
      fiatBalance: 15925.64,
      price: 2745.8,
      change24h: -1.6,
      allocation: 12.7,
      locked: 0.2,
      available: 5.6,
    },
    {
      symbol: "USDT",
      name: "Tether",
      balance: 3200,
      fiatBalance: 3200.96,
      price: 1.0003,
      change24h: 0.03,
      allocation: 2.5,
      locked: 0,
      available: 3200,
    },
    {
      symbol: "SOL",
      name: "Solana",
      balance: 8.5,
      fiatBalance: 838.53,
      price: 98.65,
      change24h: 9.4,
      allocation: 0.7,
      locked: 0,
      available: 8.5,
    },
    {
      symbol: "ADA",
      name: "Cardano",
      balance: 0,
      fiatBalance: 0,
      price: 0.485,
      change24h: -4.9,
      allocation: 0,
      locked: 0,
      available: 0,
    },
    {
      symbol: "DOT",
      name: "Polkadot",
      balance: 0,
      fiatBalance: 0,
      price: 7.23,
      change24h: 2.1,
      allocation: 0,
      locked: 0,
      available: 0,
    },
  ]);

  // Mock transaction history
  const transactionHistory = [
    {
      id: 1,
      type: "deposit",
      asset: "BTC",
      amount: 0.5,
      fiatAmount: 21625.12,
      fee: 0.0005,
      status: "completed",
      timestamp: "2025-01-15T14:30:00Z",
      txHash: "0x1234...5678",
    },
    {
      id: 2,
      type: "withdrawal",
      asset: "ETH",
      amount: 1.5,
      fiatAmount: 4118.7,
      fee: 0.002,
      status: "completed",
      timestamp: "2025-01-15T12:15:00Z",
      txHash: "0x2345...6789",
    },
    {
      id: 3,
      type: "trade",
      asset: "SOL",
      amount: 10,
      fiatAmount: 986.5,
      fee: 0.99,
      status: "completed",
      timestamp: "2025-01-15T09:45:00Z",
      txHash: "0x3456...7890",
    },
  ];

  // Filter assets based on search and filter criteria
  const filteredAssets = assets.filter((asset) => {
    const matchesSearch =
      asset.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      asset.symbol.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesFilter =
      filterType === "all" ||
      (filterType === "holdings" && asset.balance > 0) ||
      (filterType === "favorites" && asset.symbol === "BTC"); // Mock favorites

    const matchesZeroBalance = showZeroBalances || asset.balance > 0;

    return matchesSearch && matchesFilter && matchesZeroBalance;
  });

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(amount);
  };

  const formatNumber = (num: number, decimals = 6) => {
    return new Intl.NumberFormat("en-US", {
      minimumFractionDigits: Math.min(decimals, 2),
      maximumFractionDigits: decimals,
    }).format(num);
  };

  const formatTime = (timestamp: string) => {
    return new Date(timestamp).toLocaleString();
  };

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      setAssets((prevAssets) =>
        prevAssets.map((asset) => ({
          ...asset,
          price: asset.price + (Math.random() - 0.5) * asset.price * 0.001,
          change24h: asset.change24h + (Math.random() - 0.5) * 0.5,
          fiatBalance:
            asset.balance *
            (asset.price + (Math.random() - 0.5) * asset.price * 0.001),
        })),
      );
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <Layout>
      <div className="min-h-screen bg-gradient-to-br from-futuristic-black to-slate-900 text-slate-100">
        <div className="container mx-auto p-6">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-bold text-futuristic-text mb-2">
                <Wallet className="inline mr-3 h-8 w-8 text-cyan-500" />
                My Assets
              </h1>
              <p className="text-futuristic-text-muted">
                Manage your cryptocurrency portfolio
              </p>
            </div>
            <div className="flex items-center space-x-3">
              <Button
                variant="outline"
                className="border-cyan-500/30 text-cyan-400 hover:bg-cyan-500/10"
              >
                <RefreshCw className="w-4 h-4 mr-2" />
                Refresh
              </Button>
              <Link to="/deposit">
                <Button className="bg-cyan-600 hover:bg-cyan-700">
                  <Plus className="w-4 h-4 mr-2" />
                  Deposit
                </Button>
              </Link>
            </div>
          </div>

          {/* Portfolio Summary */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <Card className="bg-slate-900/50 border-slate-700/50 backdrop-blur-sm">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-slate-400 text-sm">Total Balance</span>
                  <Wallet className="h-5 w-5 text-cyan-500" />
                </div>
                <div className="text-2xl font-bold text-slate-100 mb-1">
                  {formatCurrency(totalValue)}
                </div>
                <div className="flex items-center text-sm text-green-400">
                  <TrendingUp className="w-4 h-4 mr-1" />
                  +17.12% (24h)
                </div>
              </CardContent>
            </Card>

            <Card className="bg-slate-900/50 border-slate-700/50 backdrop-blur-sm">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-slate-400 text-sm">Available</span>
                  <ArrowUpRight className="h-5 w-5 text-green-500" />
                </div>
                <div className="text-2xl font-bold text-slate-100 mb-1">
                  {formatCurrency(8420.15)}
                </div>
                <div className="text-sm text-slate-400">Ready to trade</div>
              </CardContent>
            </Card>

            <Card className="bg-slate-900/50 border-slate-700/50 backdrop-blur-sm">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-slate-400 text-sm">In Orders</span>
                  <ArrowDownRight className="h-5 w-5 text-orange-500" />
                </div>
                <div className="text-2xl font-bold text-slate-100 mb-1">
                  {formatCurrency(2547.89)}
                </div>
                <div className="text-sm text-slate-400">Locked in trades</div>
              </CardContent>
            </Card>

            <Card className="bg-slate-900/50 border-slate-700/50 backdrop-blur-sm">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-slate-400 text-sm">Assets</span>
                  <BarChart3 className="h-5 w-5 text-blue-500" />
                </div>
                <div className="text-2xl font-bold text-slate-100 mb-1">
                  {filteredAssets.filter((a) => a.balance > 0).length}
                </div>
                <div className="text-sm text-slate-400">Holdings</div>
              </CardContent>
            </Card>
          </div>

          {/* Main Content */}
          <Tabs defaultValue="spot" className="w-full">
            <TabsList className="bg-slate-900/50 border border-slate-700/50 mb-6">
              <TabsTrigger
                value="spot"
                className="data-[state=active]:bg-cyan-600 data-[state=active]:text-white"
              >
                Spot
              </TabsTrigger>
              <TabsTrigger
                value="margin"
                className="data-[state=active]:bg-cyan-600 data-[state=active]:text-white"
              >
                Margin
              </TabsTrigger>
              <TabsTrigger
                value="futures"
                className="data-[state=active]:bg-cyan-600 data-[state=active]:text-white"
              >
                Futures
              </TabsTrigger>
              <TabsTrigger
                value="history"
                className="data-[state=active]:bg-cyan-600 data-[state=active]:text-white"
              >
                History
              </TabsTrigger>
            </TabsList>

            <TabsContent value="spot">
              <Card className="bg-slate-900/50 border-slate-700/50 backdrop-blur-sm">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-slate-100">
                      Spot Assets
                    </CardTitle>
                    <div className="flex items-center space-x-4">
                      {/* Search */}
                      <div className="relative">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
                        <Input
                          placeholder="Search assets..."
                          value={searchTerm}
                          onChange={(e) => setSearchTerm(e.target.value)}
                          className="pl-10 bg-slate-800 border-slate-700 text-slate-100 w-64"
                        />
                      </div>

                      {/* Filter */}
                      <Select value={filterType} onValueChange={setFilterType}>
                        <SelectTrigger className="w-32 bg-slate-800 border-slate-700">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent className="bg-slate-800 border-slate-700">
                          <SelectItem value="all">All</SelectItem>
                          <SelectItem value="holdings">Holdings</SelectItem>
                          <SelectItem value="favorites">Favorites</SelectItem>
                        </SelectContent>
                      </Select>

                      {/* Show Zero Balances */}
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setShowZeroBalances(!showZeroBalances)}
                        className={`border-slate-700 ${showZeroBalances ? "bg-cyan-600/20 text-cyan-400" : "text-slate-400"}`}
                      >
                        {showZeroBalances ? (
                          <Eye className="w-4 h-4" />
                        ) : (
                          <EyeOff className="w-4 h-4" />
                        )}
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  {/* Assets Table */}
                  <div className="overflow-hidden rounded-lg border border-slate-700/50">
                    <div className="bg-slate-800/50 px-6 py-3 border-b border-slate-700/50">
                      <div className="grid grid-cols-12 gap-4 text-xs font-medium text-slate-400 uppercase tracking-wider">
                        <div className="col-span-3">Asset</div>
                        <div className="col-span-2">Balance</div>
                        <div className="col-span-2">Available</div>
                        <div className="col-span-2">In Order</div>
                        <div className="col-span-2">Value (USD)</div>
                        <div className="col-span-1">Actions</div>
                      </div>
                    </div>

                    <div className="divide-y divide-slate-700/30">
                      {filteredAssets.map((asset) => (
                        <div
                          key={asset.symbol}
                          className="px-6 py-4 hover:bg-slate-800/30 transition-colors"
                        >
                          <div className="grid grid-cols-12 gap-4 items-center">
                            {/* Asset Info */}
                            <div className="col-span-3 flex items-center space-x-3">
                              <div className="w-10 h-10 bg-cyan-500/10 rounded-full flex items-center justify-center">
                                <span className="text-cyan-400 font-semibold text-sm">
                                  {asset.symbol}
                                </span>
                              </div>
                              <div>
                                <div className="font-semibold text-slate-100">
                                  {asset.symbol}
                                </div>
                                <div className="text-sm text-slate-400">
                                  {asset.name}
                                </div>
                              </div>
                              <Star className="w-4 h-4 text-slate-600 hover:text-yellow-400 cursor-pointer" />
                            </div>

                            {/* Balance */}
                            <div className="col-span-2">
                              <div className="font-semibold text-slate-100">
                                {formatNumber(asset.balance, 8)}
                              </div>
                              <div className="text-sm text-slate-400">
                                {formatCurrency(asset.fiatBalance)}
                              </div>
                            </div>

                            {/* Available */}
                            <div className="col-span-2">
                              <div className="text-slate-100">
                                {formatNumber(asset.available, 8)}
                              </div>
                            </div>

                            {/* In Order */}
                            <div className="col-span-2">
                              <div className="text-slate-100">
                                {formatNumber(asset.locked, 8)}
                              </div>
                            </div>

                            {/* Value */}
                            <div className="col-span-2">
                              <div className="font-semibold text-slate-100">
                                {formatCurrency(asset.fiatBalance)}
                              </div>
                              <div
                                className={`text-sm flex items-center ${
                                  asset.change24h >= 0
                                    ? "text-green-400"
                                    : "text-red-400"
                                }`}
                              >
                                {asset.change24h >= 0 ? (
                                  <TrendingUp className="w-3 h-3 mr-1" />
                                ) : (
                                  <TrendingDown className="w-3 h-3 mr-1" />
                                )}
                                {Math.abs(asset.change24h).toFixed(2)}%
                              </div>
                            </div>

                            {/* Actions */}
                            <div className="col-span-1 flex items-center space-x-2">
                              <Link to="/deposit">
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  className="text-cyan-400 hover:text-cyan-300"
                                >
                                  <Upload className="w-4 h-4" />
                                </Button>
                              </Link>
                              <Link to="/withdraw">
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  className="text-orange-400 hover:text-orange-300"
                                >
                                  <Download className="w-4 h-4" />
                                </Button>
                              </Link>
                              <Button
                                variant="ghost"
                                size="sm"
                                className="text-slate-400 hover:text-slate-300"
                              >
                                <MoreHorizontal className="w-4 h-4" />
                              </Button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="margin">
              <Card className="bg-slate-900/50 border-slate-700/50 backdrop-blur-sm">
                <CardContent className="p-12 text-center">
                  <div className="text-6xl mb-4">📊</div>
                  <h3 className="text-xl font-semibold text-slate-100 mb-2">
                    Margin Trading
                  </h3>
                  <p className="text-slate-400 mb-6">
                    Trade with leverage up to 10x. Amplify your gains (and
                    risks).
                  </p>
                  <Button className="bg-cyan-600 hover:bg-cyan-700">
                    Enable Margin Trading
                  </Button>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="futures">
              <Card className="bg-slate-900/50 border-slate-700/50 backdrop-blur-sm">
                <CardContent className="p-12 text-center">
                  <div className="text-6xl mb-4">🚀</div>
                  <h3 className="text-xl font-semibold text-slate-100 mb-2">
                    Futures Trading
                  </h3>
                  <p className="text-slate-400 mb-6">
                    Trade cryptocurrency futures with high leverage and advanced
                    tools.
                  </p>
                  <Button className="bg-cyan-600 hover:bg-cyan-700">
                    Start Futures Trading
                  </Button>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="history">
              <Card className="bg-slate-900/50 border-slate-700/50 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-slate-100">
                    Transaction History
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="overflow-hidden rounded-lg border border-slate-700/50">
                    <div className="bg-slate-800/50 px-6 py-3 border-b border-slate-700/50">
                      <div className="grid grid-cols-12 gap-4 text-xs font-medium text-slate-400 uppercase tracking-wider">
                        <div className="col-span-2">Type</div>
                        <div className="col-span-2">Asset</div>
                        <div className="col-span-2">Amount</div>
                        <div className="col-span-2">Value</div>
                        <div className="col-span-2">Fee</div>
                        <div className="col-span-2">Status</div>
                      </div>
                    </div>

                    <div className="divide-y divide-slate-700/30">
                      {transactionHistory.map((tx) => (
                        <div
                          key={tx.id}
                          className="px-6 py-4 hover:bg-slate-800/30 transition-colors"
                        >
                          <div className="grid grid-cols-12 gap-4 items-center">
                            <div className="col-span-2">
                              <Badge
                                variant="outline"
                                className={`${
                                  tx.type === "deposit"
                                    ? "bg-green-500/20 text-green-400 border-green-500/30"
                                    : tx.type === "withdrawal"
                                      ? "bg-red-500/20 text-red-400 border-red-500/30"
                                      : "bg-blue-500/20 text-blue-400 border-blue-500/30"
                                }`}
                              >
                                {tx.type}
                              </Badge>
                            </div>
                            <div className="col-span-2 text-slate-100 font-semibold">
                              {tx.asset}
                            </div>
                            <div className="col-span-2 text-slate-100">
                              {formatNumber(tx.amount, 8)}
                            </div>
                            <div className="col-span-2 text-slate-100">
                              {formatCurrency(tx.fiatAmount)}
                            </div>
                            <div className="col-span-2 text-slate-400">
                              {formatNumber(tx.fee, 8)}
                            </div>
                            <div className="col-span-2">
                              <Badge
                                variant="outline"
                                className="bg-green-500/20 text-green-400 border-green-500/30"
                              >
                                {tx.status}
                              </Badge>
                            </div>
                          </div>
                          <div className="mt-2 text-xs text-slate-500">
                            {formatTime(tx.timestamp)} • {tx.txHash}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </Layout>
  );
};

export default Assets;
