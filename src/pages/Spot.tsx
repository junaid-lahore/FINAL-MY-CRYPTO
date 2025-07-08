import { useState, useEffect } from "react";
import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  BarChart3,
  TrendingUp,
  TrendingDown,
  RefreshCw,
  Star,
  Filter,
  Search,
  Volume2,
  Target,
  Zap,
  Clock,
  ArrowUpRight,
  ArrowDownRight,
  Play,
  Pause,
} from "lucide-react";

const Spot = () => {
  const [selectedPair, setSelectedPair] = useState("BTC/USDT");
  const [orderType, setOrderType] = useState("limit");
  const [tradeAction, setTradeAction] = useState("buy");
  const [buyAmount, setBuyAmount] = useState("");
  const [buyPrice, setBuyPrice] = useState("");
  const [sellAmount, setSellAmount] = useState("");
  const [sellPrice, setSellPrice] = useState("");
  const [isRealTime, setIsRealTime] = useState(true);

  // Mock trading pairs data
  const [tradingPairs, setTradingPairs] = useState([
    {
      symbol: "BTC/USDT",
      baseAsset: "BTC",
      quoteAsset: "USDT",
      price: 43250.25,
      change24h: 7.9,
      volume24h: "28.5B",
      high24h: 44200.0,
      low24h: 42100.0,
    },
    {
      symbol: "ETH/USDT",
      baseAsset: "ETH",
      quoteAsset: "USDT",
      price: 2745.8,
      change24h: -1.6,
      volume24h: "12.8B",
      high24h: 2890.0,
      low24h: 2650.0,
    },
    {
      symbol: "SOL/USDT",
      baseAsset: "SOL",
      quoteAsset: "USDT",
      price: 98.65,
      change24h: 9.4,
      volume24h: "3.2B",
      high24h: 105.0,
      low24h: 89.5,
    },
    {
      symbol: "ADA/USDT",
      baseAsset: "ADA",
      quoteAsset: "USDT",
      price: 0.485,
      change24h: -4.9,
      volume24h: "1.8B",
      high24h: 0.52,
      low24h: 0.46,
    },
    {
      symbol: "DOT/USDT",
      baseAsset: "DOT",
      quoteAsset: "USDT",
      price: 7.23,
      change24h: 2.1,
      volume24h: "890M",
      high24h: 7.85,
      low24h: 6.95,
    },
  ]);

  // Mock order book data
  const [orderBook, setOrderBook] = useState({
    bids: [
      { price: 43248.25, amount: 0.125, total: 5406.03 },
      { price: 43245.1, amount: 0.234, total: 10119.35 },
      { price: 43242.85, amount: 0.156, total: 6745.88 },
      { price: 43240.2, amount: 0.089, total: 3848.38 },
      { price: 43238.75, amount: 0.298, total: 12885.15 },
      { price: 43236.5, amount: 0.167, total: 7220.5 },
      { price: 43234.9, amount: 0.201, total: 8690.21 },
      { price: 43232.15, amount: 0.134, total: 5793.11 },
    ],
    asks: [
      { price: 43252.85, amount: 0.098, total: 4238.78 },
      { price: 43255.4, amount: 0.187, total: 8088.76 },
      { price: 43258.75, amount: 0.145, total: 6272.52 },
      { price: 43261.2, amount: 0.223, total: 9647.23 },
      { price: 43264.85, amount: 0.156, total: 6749.32 },
      { price: 43267.5, amount: 0.289, total: 12504.29 },
      { price: 43270.15, amount: 0.198, total: 8567.49 },
      { price: 43273.8, amount: 0.167, total: 7226.72 },
    ],
  });

  // Mock recent trades
  const [recentTrades, setRecentTrades] = useState([
    { price: 43250.25, amount: 0.045, time: "14:32:12", type: "buy" },
    { price: 43248.1, amount: 0.12, time: "14:32:08", type: "sell" },
    { price: 43251.0, amount: 0.089, time: "14:32:05", type: "buy" },
    { price: 43249.5, amount: 0.156, time: "14:32:01", type: "sell" },
    { price: 43252.8, amount: 0.078, time: "14:31:58", type: "buy" },
    { price: 43247.2, amount: 0.203, time: "14:31:55", type: "sell" },
  ]);

  // Mock open orders
  const [openOrders, setOpenOrders] = useState([
    {
      id: 1,
      pair: "BTC/USDT",
      type: "limit",
      side: "buy",
      amount: 0.1,
      price: 42500,
      filled: 0,
      status: "open",
      timestamp: "2025-01-15T10:30:00Z",
    },
    {
      id: 2,
      pair: "ETH/USDT",
      type: "limit",
      side: "sell",
      amount: 2,
      price: 2800,
      filled: 0.5,
      status: "partial",
      timestamp: "2025-01-15T08:15:00Z",
    },
  ]);

  const selectedPairData = tradingPairs.find((p) => p.symbol === selectedPair);

  const formatNumber = (num: number, decimals = 2) => {
    return new Intl.NumberFormat("en-US", {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    }).format(num);
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(amount);
  };

  // Simulate real-time updates
  useEffect(() => {
    if (!isRealTime) return;

    const interval = setInterval(() => {
      setTradingPairs((prev) =>
        prev.map((pair) => ({
          ...pair,
          price: pair.price + (Math.random() - 0.5) * pair.price * 0.001,
          change24h: pair.change24h + (Math.random() - 0.5) * 0.5,
        })),
      );

      // Update order book
      setOrderBook((prev) => ({
        bids: prev.bids.map((bid) => ({
          ...bid,
          price: bid.price + (Math.random() - 0.5) * bid.price * 0.0001,
          amount: bid.amount + (Math.random() - 0.5) * 0.05,
        })),
        asks: prev.asks.map((ask) => ({
          ...ask,
          price: ask.price + (Math.random() - 0.5) * ask.price * 0.0001,
          amount: ask.amount + (Math.random() - 0.5) * 0.05,
        })),
      }));

      // Add new recent trade
      if (Math.random() > 0.7) {
        const currentPrice = selectedPairData?.price || 43250;
        const newTrade = {
          price: currentPrice + (Math.random() - 0.5) * currentPrice * 0.0001,
          amount: Math.random() * 0.2,
          time: new Date().toLocaleTimeString(),
          type: Math.random() > 0.5 ? "buy" : "sell",
        };

        setRecentTrades((prev) => [newTrade, ...prev.slice(0, 19)]);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [isRealTime, selectedPairData?.price]);

  const handleBuyOrder = () => {
    if (!buyAmount || !buyPrice) {
      alert("Please enter amount and price");
      return;
    }

    const amount = parseFloat(buyAmount);
    const price = parseFloat(buyPrice);
    const total = amount * price;

    alert(
      `BUY Order Placed:\n${amount} ${selectedPairData?.baseAsset} at $${price}\nTotal: ${formatCurrency(total)}`,
    );
    setBuyAmount("");
    setBuyPrice("");
  };

  const handleSellOrder = () => {
    if (!sellAmount || !sellPrice) {
      alert("Please enter amount and price");
      return;
    }

    const amount = parseFloat(sellAmount);
    const price = parseFloat(sellPrice);
    const total = amount * price;

    alert(
      `SELL Order Placed:\n${amount} ${selectedPairData?.baseAsset} at $${price}\nTotal: ${formatCurrency(total)}`,
    );
    setSellAmount("");
    setSellPrice("");
  };

  return (
    <Layout>
      <div className="min-h-screen bg-gradient-to-br from-futuristic-black to-slate-900 text-slate-100">
        <div className="container mx-auto p-4">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-3xl font-bold text-futuristic-text mb-2">
                <BarChart3 className="inline mr-3 h-8 w-8 text-cyan-500" />
                Spot Trading
              </h1>
              <p className="text-futuristic-text-muted">
                Trade cryptocurrencies with real-time market data
              </p>
            </div>
            <div className="flex items-center space-x-3">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setIsRealTime(!isRealTime)}
                className={`border-cyan-500/30 ${isRealTime ? "text-green-400" : "text-slate-400"}`}
              >
                {isRealTime ? (
                  <Pause className="w-4 h-4 mr-2" />
                ) : (
                  <Play className="w-4 h-4 mr-2" />
                )}
                {isRealTime ? "Live" : "Paused"}
              </Button>
              <Button
                variant="outline"
                className="border-cyan-500/30 text-cyan-400 hover:bg-cyan-500/10"
              >
                <RefreshCw className="w-4 h-4 mr-2" />
                Refresh
              </Button>
            </div>
          </div>

          {/* Main Trading Interface */}
          <div className="grid grid-cols-12 gap-4">
            {/* Left Panel - Trading Pairs */}
            <div className="col-span-12 lg:col-span-3">
              <Card className="bg-slate-900/50 border-slate-700/50 backdrop-blur-sm h-full">
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-slate-100 text-lg">
                      Trading Pairs
                    </CardTitle>
                    <div className="flex items-center space-x-2">
                      <Button variant="ghost" size="sm">
                        <Search className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="sm">
                        <Filter className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {tradingPairs.map((pair) => (
                      <div
                        key={pair.symbol}
                        className={`p-3 rounded-lg cursor-pointer transition-colors ${
                          selectedPair === pair.symbol
                            ? "bg-cyan-500/20 border border-cyan-500/50"
                            : "hover:bg-slate-800/50"
                        }`}
                        onClick={() => setSelectedPair(pair.symbol)}
                      >
                        <div className="flex items-center justify-between">
                          <div>
                            <div className="font-semibold text-slate-100 text-sm">
                              {pair.symbol}
                            </div>
                            <div className="text-xs text-slate-400">
                              Vol: {pair.volume24h}
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="text-slate-100 font-semibold text-sm">
                              $
                              {formatNumber(pair.price, pair.price < 1 ? 4 : 2)}
                            </div>
                            <div
                              className={`text-xs flex items-center ${
                                pair.change24h >= 0
                                  ? "text-green-400"
                                  : "text-red-400"
                              }`}
                            >
                              {pair.change24h >= 0 ? (
                                <TrendingUp className="w-3 h-3 mr-1" />
                              ) : (
                                <TrendingDown className="w-3 h-3 mr-1" />
                              )}
                              {Math.abs(pair.change24h).toFixed(2)}%
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Center Panel - Chart & Order Book */}
            <div className="col-span-12 lg:col-span-6">
              <div className="space-y-4">
                {/* Price Chart */}
                <Card className="bg-slate-900/50 border-slate-700/50 backdrop-blur-sm">
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle className="text-slate-100 text-lg">
                          {selectedPair}
                        </CardTitle>
                        <div className="flex items-center space-x-4 mt-1">
                          <div className="text-2xl font-bold text-slate-100">
                            ${formatNumber(selectedPairData?.price || 0, 2)}
                          </div>
                          <div
                            className={`flex items-center ${
                              (selectedPairData?.change24h || 0) >= 0
                                ? "text-green-400"
                                : "text-red-400"
                            }`}
                          >
                            {(selectedPairData?.change24h || 0) >= 0 ? (
                              <TrendingUp className="w-4 h-4 mr-1" />
                            ) : (
                              <TrendingDown className="w-4 h-4 mr-1" />
                            )}
                            {Math.abs(selectedPairData?.change24h || 0).toFixed(
                              2,
                            )}
                            %
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Badge
                          variant="outline"
                          className="bg-green-500/20 text-green-400 border-green-500/30"
                        >
                          24h High: $
                          {formatNumber(selectedPairData?.high24h || 0, 2)}
                        </Badge>
                        <Badge
                          variant="outline"
                          className="bg-red-500/20 text-red-400 border-red-500/30"
                        >
                          24h Low: $
                          {formatNumber(selectedPairData?.low24h || 0, 2)}
                        </Badge>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="h-80 bg-slate-800/30 rounded-lg border border-slate-700/50 p-4 relative">
                      {/* Mock Chart */}
                      <div className="h-full w-full flex items-end justify-between px-4">
                        {Array.from({ length: 50 }, (_, i) => {
                          const height = Math.random() * 80 + 20;
                          const isGreen = Math.random() > 0.5;

                          return (
                            <div
                              key={i}
                              className="flex flex-col items-center"
                              style={{ width: "2%" }}
                            >
                              <div
                                className={`w-full ${
                                  isGreen ? "bg-green-500" : "bg-red-500"
                                } rounded-t-sm`}
                                style={{ height: `${height}%` }}
                              />
                            </div>
                          );
                        })}
                      </div>

                      {/* Chart Controls */}
                      <div className="absolute top-4 right-4 flex space-x-2">
                        {["1m", "5m", "15m", "1h", "4h", "1d"].map(
                          (timeframe) => (
                            <button
                              key={timeframe}
                              className="px-2 py-1 text-xs bg-slate-800/50 text-slate-300 hover:bg-cyan-500/20 rounded"
                            >
                              {timeframe}
                            </button>
                          ),
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Order Book & Recent Trades */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Order Book */}
                  <Card className="bg-slate-900/50 border-slate-700/50 backdrop-blur-sm">
                    <CardHeader className="pb-3">
                      <CardTitle className="text-slate-100 text-base">
                        Order Book
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-1">
                        {/* Asks */}
                        <div className="space-y-1">
                          {orderBook.asks
                            .slice(0, 5)
                            .reverse()
                            .map((ask, index) => (
                              <div
                                key={index}
                                className="grid grid-cols-3 text-xs"
                              >
                                <span className="text-red-400">
                                  {formatNumber(ask.price, 2)}
                                </span>
                                <span className="text-slate-300 text-center">
                                  {ask.amount.toFixed(3)}
                                </span>
                                <span className="text-slate-500 text-right">
                                  {formatNumber(ask.total, 0)}
                                </span>
                              </div>
                            ))}
                        </div>

                        {/* Current Price */}
                        <div className="border-t border-b border-cyan-500/30 py-2 text-center">
                          <div className="text-cyan-400 font-bold">
                            ${formatNumber(selectedPairData?.price || 0, 2)}
                          </div>
                        </div>

                        {/* Bids */}
                        <div className="space-y-1">
                          {orderBook.bids.slice(0, 5).map((bid, index) => (
                            <div
                              key={index}
                              className="grid grid-cols-3 text-xs"
                            >
                              <span className="text-green-400">
                                {formatNumber(bid.price, 2)}
                              </span>
                              <span className="text-slate-300 text-center">
                                {bid.amount.toFixed(3)}
                              </span>
                              <span className="text-slate-500 text-right">
                                {formatNumber(bid.total, 0)}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Recent Trades */}
                  <Card className="bg-slate-900/50 border-slate-700/50 backdrop-blur-sm">
                    <CardHeader className="pb-3">
                      <CardTitle className="text-slate-100 text-base">
                        Recent Trades
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-1">
                        <div className="grid grid-cols-3 text-xs text-slate-400 mb-2">
                          <span>Price</span>
                          <span className="text-center">Amount</span>
                          <span className="text-right">Time</span>
                        </div>
                        {recentTrades.slice(0, 10).map((trade, index) => (
                          <div key={index} className="grid grid-cols-3 text-xs">
                            <span
                              className={
                                trade.type === "buy"
                                  ? "text-green-400"
                                  : "text-red-400"
                              }
                            >
                              {formatNumber(trade.price, 2)}
                            </span>
                            <span className="text-slate-300 text-center">
                              {trade.amount.toFixed(3)}
                            </span>
                            <span className="text-slate-500 text-right">
                              {trade.time}
                            </span>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>

            {/* Right Panel - Trading Form */}
            <div className="col-span-12 lg:col-span-3">
              <div className="space-y-4">
                {/* Trading Form */}
                <Card className="bg-slate-900/50 border-slate-700/50 backdrop-blur-sm">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-slate-100 text-lg flex items-center">
                      <Zap className="w-5 h-5 mr-2 text-cyan-500" />
                      Trade {selectedPairData?.baseAsset}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <Tabs defaultValue="buy" className="w-full">
                      <TabsList className="grid w-full grid-cols-2 bg-slate-800">
                        <TabsTrigger
                          value="buy"
                          className="data-[state=active]:bg-green-600 data-[state=active]:text-white"
                        >
                          Buy
                        </TabsTrigger>
                        <TabsTrigger
                          value="sell"
                          className="data-[state=active]:bg-red-600 data-[state=active]:text-white"
                        >
                          Sell
                        </TabsTrigger>
                      </TabsList>

                      <TabsContent value="buy" className="space-y-4 mt-4">
                        <div className="space-y-3">
                          <div>
                            <Label className="text-slate-300 text-sm">
                              Order Type
                            </Label>
                            <Select
                              value={orderType}
                              onValueChange={setOrderType}
                            >
                              <SelectTrigger className="bg-slate-800 border-slate-700">
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent className="bg-slate-800 border-slate-700">
                                <SelectItem value="market">Market</SelectItem>
                                <SelectItem value="limit">Limit</SelectItem>
                                <SelectItem value="stop">Stop Limit</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>

                          {orderType === "limit" && (
                            <div>
                              <Label className="text-slate-300 text-sm">
                                Price ({selectedPairData?.quoteAsset})
                              </Label>
                              <Input
                                type="number"
                                placeholder="0.00"
                                value={buyPrice}
                                onChange={(e) => setBuyPrice(e.target.value)}
                                className="bg-slate-800 border-slate-700 text-slate-100"
                              />
                            </div>
                          )}

                          <div>
                            <Label className="text-slate-300 text-sm">
                              Amount ({selectedPairData?.baseAsset})
                            </Label>
                            <Input
                              type="number"
                              placeholder="0.00"
                              value={buyAmount}
                              onChange={(e) => setBuyAmount(e.target.value)}
                              className="bg-slate-800 border-slate-700 text-slate-100"
                            />
                            <div className="text-xs text-slate-500 mt-1">
                              Available: 8,420.15 USDT
                            </div>
                          </div>

                          <div className="grid grid-cols-4 gap-2">
                            {["25%", "50%", "75%", "100%"].map((percent) => (
                              <Button
                                key={percent}
                                variant="outline"
                                size="sm"
                                className="border-slate-700 text-slate-300 hover:bg-slate-700 text-xs"
                              >
                                {percent}
                              </Button>
                            ))}
                          </div>

                          <Button
                            onClick={handleBuyOrder}
                            className="w-full bg-green-600 hover:bg-green-700"
                          >
                            Buy {selectedPairData?.baseAsset}
                          </Button>
                        </div>
                      </TabsContent>

                      <TabsContent value="sell" className="space-y-4 mt-4">
                        <div className="space-y-3">
                          <div>
                            <Label className="text-slate-300 text-sm">
                              Order Type
                            </Label>
                            <Select
                              value={orderType}
                              onValueChange={setOrderType}
                            >
                              <SelectTrigger className="bg-slate-800 border-slate-700">
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent className="bg-slate-800 border-slate-700">
                                <SelectItem value="market">Market</SelectItem>
                                <SelectItem value="limit">Limit</SelectItem>
                                <SelectItem value="stop">Stop Limit</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>

                          {orderType === "limit" && (
                            <div>
                              <Label className="text-slate-300 text-sm">
                                Price ({selectedPairData?.quoteAsset})
                              </Label>
                              <Input
                                type="number"
                                placeholder="0.00"
                                value={sellPrice}
                                onChange={(e) => setSellPrice(e.target.value)}
                                className="bg-slate-800 border-slate-700 text-slate-100"
                              />
                            </div>
                          )}

                          <div>
                            <Label className="text-slate-300 text-sm">
                              Amount ({selectedPairData?.baseAsset})
                            </Label>
                            <Input
                              type="number"
                              placeholder="0.00"
                              value={sellAmount}
                              onChange={(e) => setSellAmount(e.target.value)}
                              className="bg-slate-800 border-slate-700 text-slate-100"
                            />
                            <div className="text-xs text-slate-500 mt-1">
                              Available: 2.45 BTC
                            </div>
                          </div>

                          <div className="grid grid-cols-4 gap-2">
                            {["25%", "50%", "75%", "100%"].map((percent) => (
                              <Button
                                key={percent}
                                variant="outline"
                                size="sm"
                                className="border-slate-700 text-slate-300 hover:bg-slate-700 text-xs"
                              >
                                {percent}
                              </Button>
                            ))}
                          </div>

                          <Button
                            onClick={handleSellOrder}
                            className="w-full bg-red-600 hover:bg-red-700"
                          >
                            Sell {selectedPairData?.baseAsset}
                          </Button>
                        </div>
                      </TabsContent>
                    </Tabs>
                  </CardContent>
                </Card>

                {/* Open Orders */}
                <Card className="bg-slate-900/50 border-slate-700/50 backdrop-blur-sm">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-slate-100 text-base flex items-center">
                      <Target className="w-5 h-5 mr-2 text-cyan-500" />
                      Open Orders
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {openOrders.length > 0 ? (
                        openOrders.map((order) => (
                          <div
                            key={order.id}
                            className="p-3 bg-slate-800/30 rounded-lg"
                          >
                            <div className="flex items-center justify-between mb-2">
                              <div className="flex items-center space-x-2">
                                <Badge
                                  variant="outline"
                                  className={`${
                                    order.side === "buy"
                                      ? "bg-green-500/20 text-green-400 border-green-500/30"
                                      : "bg-red-500/20 text-red-400 border-red-500/30"
                                  } text-xs`}
                                >
                                  {order.side.toUpperCase()}
                                </Badge>
                                <span className="text-slate-100 font-medium text-sm">
                                  {order.pair}
                                </span>
                              </div>
                              <Button
                                variant="ghost"
                                size="sm"
                                className="text-red-400 hover:text-red-300"
                              >
                                Cancel
                              </Button>
                            </div>
                            <div className="text-xs text-slate-400">
                              {order.amount} @ ${order.price}
                            </div>
                            <div className="flex items-center justify-between mt-2">
                              <span className="text-xs text-slate-500">
                                Filled:{" "}
                                {((order.filled / order.amount) * 100).toFixed(
                                  1,
                                )}
                                %
                              </span>
                              <Badge variant="outline" className="text-xs">
                                {order.status}
                              </Badge>
                            </div>
                          </div>
                        ))
                      ) : (
                        <div className="text-center text-slate-400 text-sm py-4">
                          No open orders
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Spot;
