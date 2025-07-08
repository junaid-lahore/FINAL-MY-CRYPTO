import { useState, useEffect } from "react";
import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Activity,
  TrendingUp,
  TrendingDown,
  DollarSign,
  Wallet,
  BarChart3,
  PieChart,
  Target,
  Calendar,
  ArrowUpRight,
  ArrowDownRight,
  RefreshCw,
  Download,
  Eye,
  AlertCircle,
  CheckCircle,
  Clock,
} from "lucide-react";

const Overview = () => {
  const [timeframe, setTimeframe] = useState("7d");
  const [portfolioValue, setPortfolioValue] = useState(125847.32);
  const [totalGain, setTotalGain] = useState(18420.84);
  const [gainPercentage, setGainPercentage] = useState(17.12);

  // Mock portfolio data
  const [portfolioData, setPortfolioData] = useState({
    totalBalance: 125847.32,
    availableBalance: 8420.15,
    inOrders: 2547.89,
    totalPnL: 18420.84,
    dailyPnL: 2847.32,
    weeklyPnL: 5682.41,
    monthlyPnL: 18420.84,
  });

  // Mock asset allocation
  const assetAllocation = [
    {
      symbol: "BTC",
      name: "Bitcoin",
      value: 105862.5,
      allocation: 84.1,
      change24h: 7.9,
      amount: 2.45,
    },
    {
      symbol: "ETH",
      name: "Ethereum",
      value: 15925.64,
      allocation: 12.7,
      change24h: -1.6,
      amount: 5.8,
    },
    {
      symbol: "USDT",
      name: "Tether",
      value: 3200.96,
      allocation: 2.5,
      change24h: 0.03,
      amount: 3200,
    },
    {
      symbol: "SOL",
      name: "Solana",
      value: 838.53,
      allocation: 0.7,
      change24h: 9.4,
      amount: 8.5,
    },
  ];

  // Mock performance metrics
  const performanceMetrics = [
    { label: "Total Return", value: "17.12%", trend: "up", color: "green" },
    { label: "Sharpe Ratio", value: "1.45", trend: "up", color: "blue" },
    { label: "Max Drawdown", value: "-5.8%", trend: "down", color: "red" },
    { label: "Win Rate", value: "68.5%", trend: "up", color: "green" },
    { label: "Avg. Trade", value: "$342", trend: "up", color: "cyan" },
    { label: "Best Trade", value: "$2,150", trend: "up", color: "green" },
  ];

  // Mock risk analysis
  const riskMetrics = [
    { label: "Portfolio Risk", value: 65, color: "orange", status: "Medium" },
    { label: "Diversification", value: 78, color: "green", status: "Good" },
    { label: "Volatility", value: 45, color: "blue", status: "Moderate" },
    { label: "Liquidity", value: 92, color: "green", status: "High" },
  ];

  // Mock trading activity
  const tradingActivity = [
    {
      date: "2025-01-15",
      trades: 8,
      volume: 45620.32,
      pnl: 1250.45,
      fees: 22.81,
    },
    {
      date: "2025-01-14",
      trades: 12,
      volume: 62340.18,
      pnl: -850.22,
      fees: 31.17,
    },
    {
      date: "2025-01-13",
      trades: 6,
      volume: 28950.67,
      pnl: 2150.83,
      fees: 14.48,
    },
    {
      date: "2025-01-12",
      trades: 15,
      volume: 78920.44,
      pnl: 650.12,
      fees: 39.46,
    },
    {
      date: "2025-01-11",
      trades: 9,
      volume: 34580.91,
      pnl: 1850.67,
      fees: 17.29,
    },
  ];

  // Mock alerts and notifications
  const alerts = [
    {
      type: "price",
      message: "Bitcoin reached your target price of $43,000",
      time: "2 hours ago",
      status: "new",
    },
    {
      type: "portfolio",
      message: "Portfolio gained 5% in the last 24 hours",
      time: "4 hours ago",
      status: "read",
    },
    {
      type: "risk",
      message: "Portfolio risk level increased to Medium",
      time: "1 day ago",
      status: "read",
    },
  ];

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(amount);
  };

  const formatNumber = (num: number, decimals = 2) => {
    return new Intl.NumberFormat("en-US", {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    }).format(num);
  };

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
    });
  };

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      setPortfolioValue((prev) => prev + (Math.random() - 0.5) * 100);
      setTotalGain((prev) => prev + (Math.random() - 0.5) * 50);
      setGainPercentage((prev) => prev + (Math.random() - 0.5) * 0.5);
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
                <Activity className="inline mr-3 h-8 w-8 text-cyan-500" />
                Portfolio Overview
              </h1>
              <p className="text-futuristic-text-muted">
                Comprehensive analysis of your trading performance
              </p>
            </div>
            <div className="flex items-center space-x-3">
              <Select value={timeframe} onValueChange={setTimeframe}>
                <SelectTrigger className="w-32 bg-slate-800 border-slate-700">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-slate-800 border-slate-700">
                  <SelectItem value="1d">1 Day</SelectItem>
                  <SelectItem value="7d">7 Days</SelectItem>
                  <SelectItem value="30d">30 Days</SelectItem>
                  <SelectItem value="90d">90 Days</SelectItem>
                  <SelectItem value="1y">1 Year</SelectItem>
                </SelectContent>
              </Select>
              <Button
                variant="outline"
                className="border-cyan-500/30 text-cyan-400 hover:bg-cyan-500/10"
              >
                <RefreshCw className="w-4 h-4 mr-2" />
                Refresh
              </Button>
              <Button
                variant="outline"
                className="border-cyan-500/30 text-cyan-400 hover:bg-cyan-500/10"
              >
                <Download className="w-4 h-4 mr-2" />
                Export
              </Button>
            </div>
          </div>

          {/* Main Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <Card className="bg-slate-900/50 border-slate-700/50 backdrop-blur-sm relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-transparent"></div>
              <CardContent className="p-6 relative">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-slate-400 text-sm">
                    Total Portfolio
                  </span>
                  <Wallet className="h-5 w-5 text-cyan-500" />
                </div>
                <div className="text-2xl font-bold text-slate-100 mb-1">
                  {formatCurrency(portfolioValue)}
                </div>
                <div className="flex items-center text-sm text-green-400">
                  <TrendingUp className="w-4 h-4 mr-1" />+
                  {gainPercentage.toFixed(2)}% ({timeframe})
                </div>
              </CardContent>
            </Card>

            <Card className="bg-slate-900/50 border-slate-700/50 backdrop-blur-sm">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-slate-400 text-sm">
                    P&L ({timeframe})
                  </span>
                  <DollarSign className="h-5 w-5 text-green-500" />
                </div>
                <div className="text-2xl font-bold text-green-400 mb-1">
                  +{formatCurrency(totalGain)}
                </div>
                <div className="text-sm text-slate-400">
                  +{gainPercentage.toFixed(2)}% gain
                </div>
              </CardContent>
            </Card>

            <Card className="bg-slate-900/50 border-slate-700/50 backdrop-blur-sm">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-slate-400 text-sm">Available</span>
                  <ArrowUpRight className="h-5 w-5 text-blue-500" />
                </div>
                <div className="text-2xl font-bold text-slate-100 mb-1">
                  {formatCurrency(portfolioData.availableBalance)}
                </div>
                <div className="text-sm text-slate-400">Ready to trade</div>
              </CardContent>
            </Card>

            <Card className="bg-slate-900/50 border-slate-700/50 backdrop-blur-sm">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-slate-400 text-sm">Risk Level</span>
                  <AlertCircle className="h-5 w-5 text-orange-500" />
                </div>
                <div className="text-2xl font-bold text-orange-400 mb-1">
                  Medium
                </div>
                <div className="text-sm text-slate-400">65/100</div>
              </CardContent>
            </Card>
          </div>

          {/* Main Content */}
          <Tabs defaultValue="performance" className="w-full">
            <TabsList className="bg-slate-900/50 border border-slate-700/50 mb-6">
              <TabsTrigger
                value="performance"
                className="data-[state=active]:bg-cyan-600 data-[state=active]:text-white"
              >
                Performance
              </TabsTrigger>
              <TabsTrigger
                value="allocation"
                className="data-[state=active]:bg-cyan-600 data-[state=active]:text-white"
              >
                Allocation
              </TabsTrigger>
              <TabsTrigger
                value="activity"
                className="data-[state=active]:bg-cyan-600 data-[state=active]:text-white"
              >
                Activity
              </TabsTrigger>
              <TabsTrigger
                value="risk"
                className="data-[state=active]:bg-cyan-600 data-[state=active]:text-white"
              >
                Risk Analysis
              </TabsTrigger>
            </TabsList>

            {/* Performance Tab */}
            <TabsContent value="performance">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Portfolio Chart */}
                <div className="lg:col-span-2">
                  <Card className="bg-slate-900/50 border-slate-700/50 backdrop-blur-sm">
                    <CardHeader>
                      <CardTitle className="text-slate-100">
                        Portfolio Performance
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="h-80 bg-slate-800/30 rounded-lg border border-slate-700/50 p-4 relative">
                        <div className="absolute top-4 left-4">
                          <div className="text-cyan-400 text-2xl font-bold">
                            {formatCurrency(portfolioValue)}
                          </div>
                          <div className="text-green-400 text-sm">
                            +{gainPercentage.toFixed(2)}% ({timeframe})
                          </div>
                        </div>

                        {/* Mock chart */}
                        <div className="absolute bottom-4 left-4 right-4 h-48">
                          <svg viewBox="0 0 400 150" className="w-full h-full">
                            <defs>
                              <linearGradient
                                id="portfolioGradient"
                                x1="0%"
                                y1="0%"
                                x2="0%"
                                y2="100%"
                              >
                                <stop
                                  offset="0%"
                                  stopColor="rgb(0, 200, 255)"
                                  stopOpacity="0.3"
                                />
                                <stop
                                  offset="100%"
                                  stopColor="rgb(0, 200, 255)"
                                  stopOpacity="0"
                                />
                              </linearGradient>
                            </defs>
                            <path
                              d="M0,120 Q50,100 100,80 Q150,60 200,40 Q250,30 300,20 Q350,15 400,10"
                              stroke="rgb(0, 200, 255)"
                              strokeWidth="3"
                              fill="none"
                            />
                            <path
                              d="M0,120 Q50,100 100,80 Q150,60 200,40 Q250,30 300,20 Q350,15 400,10 L400,150 L0,150 Z"
                              fill="url(#portfolioGradient)"
                            />
                          </svg>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Performance Metrics */}
                <div>
                  <Card className="bg-slate-900/50 border-slate-700/50 backdrop-blur-sm">
                    <CardHeader>
                      <CardTitle className="text-slate-100">
                        Key Metrics
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {performanceMetrics.map((metric, index) => (
                          <div
                            key={index}
                            className="flex items-center justify-between p-3 bg-slate-800/30 rounded-lg"
                          >
                            <div>
                              <div className="text-slate-300 text-sm">
                                {metric.label}
                              </div>
                              <div
                                className={`font-semibold ${
                                  metric.color === "green"
                                    ? "text-green-400"
                                    : metric.color === "red"
                                      ? "text-red-400"
                                      : metric.color === "blue"
                                        ? "text-blue-400"
                                        : "text-cyan-400"
                                }`}
                              >
                                {metric.value}
                              </div>
                            </div>
                            <div>
                              {metric.trend === "up" ? (
                                <TrendingUp className="w-4 h-4 text-green-400" />
                              ) : (
                                <TrendingDown className="w-4 h-4 text-red-400" />
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </TabsContent>

            {/* Allocation Tab */}
            <TabsContent value="allocation">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Asset Allocation */}
                <Card className="bg-slate-900/50 border-slate-700/50 backdrop-blur-sm">
                  <CardHeader>
                    <CardTitle className="text-slate-100">
                      Asset Allocation
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-6">
                      {assetAllocation.map((asset, index) => (
                        <div key={index} className="space-y-2">
                          <div className="flex justify-between items-center">
                            <div className="flex items-center space-x-3">
                              <div className="w-10 h-10 bg-cyan-500/10 rounded-full flex items-center justify-center">
                                <span className="text-cyan-400 font-semibold text-sm">
                                  {asset.symbol}
                                </span>
                              </div>
                              <div>
                                <div className="text-slate-100 font-medium">
                                  {asset.name}
                                </div>
                                <div className="text-slate-400 text-sm">
                                  {formatNumber(
                                    asset.amount,
                                    asset.symbol === "USDT" ? 0 : 6,
                                  )}{" "}
                                  {asset.symbol}
                                </div>
                              </div>
                            </div>
                            <div className="text-right">
                              <div className="text-slate-100 font-semibold">
                                {asset.allocation.toFixed(1)}%
                              </div>
                              <div className="text-slate-400 text-sm">
                                {formatCurrency(asset.value)}
                              </div>
                            </div>
                          </div>
                          <Progress
                            value={asset.allocation}
                            className="h-2 bg-slate-800"
                          >
                            <div
                              className="h-full bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full"
                              style={{ width: `${asset.allocation}%` }}
                            />
                          </Progress>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {/* Portfolio Breakdown */}
                <Card className="bg-slate-900/50 border-slate-700/50 backdrop-blur-sm">
                  <CardHeader>
                    <CardTitle className="text-slate-100">
                      Portfolio Breakdown
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="bg-slate-800/30 rounded-lg p-4">
                        <div className="text-center mb-4">
                          <div className="w-32 h-32 mx-auto bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full flex items-center justify-center">
                            <PieChart className="w-16 h-16 text-white" />
                          </div>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div className="text-center">
                            <div className="text-xl font-bold text-cyan-400">
                              4
                            </div>
                            <div className="text-sm text-slate-400">Assets</div>
                          </div>
                          <div className="text-center">
                            <div className="text-xl font-bold text-green-400">
                              84.1%
                            </div>
                            <div className="text-sm text-slate-400">
                              Top Asset
                            </div>
                          </div>
                          <div className="text-center">
                            <div className="text-xl font-bold text-blue-400">
                              2.5%
                            </div>
                            <div className="text-sm text-slate-400">
                              Stablecoins
                            </div>
                          </div>
                          <div className="text-center">
                            <div className="text-xl font-bold text-purple-400">
                              97.5%
                            </div>
                            <div className="text-sm text-slate-400">Crypto</div>
                          </div>
                        </div>
                      </div>

                      <div className="space-y-3">
                        <div className="flex justify-between">
                          <span className="text-slate-400">
                            Diversification
                          </span>
                          <span className="text-green-400">Good</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-400">Risk Level</span>
                          <span className="text-orange-400">Medium</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-400">Liquidity</span>
                          <span className="text-green-400">High</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* Activity Tab */}
            <TabsContent value="activity">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Trading Activity */}
                <div className="lg:col-span-2">
                  <Card className="bg-slate-900/50 border-slate-700/50 backdrop-blur-sm">
                    <CardHeader>
                      <CardTitle className="text-slate-100">
                        Trading Activity
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="overflow-hidden rounded-lg border border-slate-700/50">
                        <div className="bg-slate-800/50 px-6 py-3 border-b border-slate-700/50">
                          <div className="grid grid-cols-6 gap-4 text-xs font-medium text-slate-400 uppercase tracking-wider">
                            <div>Date</div>
                            <div>Trades</div>
                            <div>Volume</div>
                            <div>P&L</div>
                            <div>Fees</div>
                            <div>Status</div>
                          </div>
                        </div>

                        <div className="divide-y divide-slate-700/30">
                          {tradingActivity.map((activity, index) => (
                            <div
                              key={index}
                              className="px-6 py-4 hover:bg-slate-800/30 transition-colors"
                            >
                              <div className="grid grid-cols-6 gap-4 items-center text-sm">
                                <div className="text-slate-100">
                                  {formatDate(activity.date)}
                                </div>
                                <div className="text-slate-300">
                                  {activity.trades}
                                </div>
                                <div className="text-slate-300">
                                  {formatCurrency(activity.volume)}
                                </div>
                                <div
                                  className={
                                    activity.pnl >= 0
                                      ? "text-green-400"
                                      : "text-red-400"
                                  }
                                >
                                  {activity.pnl >= 0 ? "+" : ""}
                                  {formatCurrency(activity.pnl)}
                                </div>
                                <div className="text-slate-400">
                                  {formatCurrency(activity.fees)}
                                </div>
                                <div>
                                  <Badge
                                    variant="outline"
                                    className="bg-green-500/20 text-green-400 border-green-500/30"
                                  >
                                    Complete
                                  </Badge>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Alerts & Notifications */}
                <div>
                  <Card className="bg-slate-900/50 border-slate-700/50 backdrop-blur-sm">
                    <CardHeader>
                      <CardTitle className="text-slate-100">
                        Recent Alerts
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {alerts.map((alert, index) => (
                          <div
                            key={index}
                            className={`p-3 rounded-lg border ${
                              alert.status === "new"
                                ? "bg-cyan-500/10 border-cyan-500/30"
                                : "bg-slate-800/30 border-slate-700/30"
                            }`}
                          >
                            <div className="flex items-start space-x-3">
                              <div className="mt-1">
                                {alert.type === "price" ? (
                                  <Target className="w-4 h-4 text-cyan-500" />
                                ) : alert.type === "portfolio" ? (
                                  <TrendingUp className="w-4 h-4 text-green-500" />
                                ) : (
                                  <AlertCircle className="w-4 h-4 text-orange-500" />
                                )}
                              </div>
                              <div className="flex-1">
                                <div className="text-slate-100 text-sm">
                                  {alert.message}
                                </div>
                                <div className="text-slate-500 text-xs mt-1 flex items-center">
                                  <Clock className="w-3 h-3 mr-1" />
                                  {alert.time}
                                </div>
                              </div>
                              {alert.status === "new" && (
                                <div className="w-2 h-2 bg-cyan-500 rounded-full"></div>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </TabsContent>

            {/* Risk Analysis Tab */}
            <TabsContent value="risk">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Risk Metrics */}
                <Card className="bg-slate-900/50 border-slate-700/50 backdrop-blur-sm">
                  <CardHeader>
                    <CardTitle className="text-slate-100">
                      Risk Assessment
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-6">
                      {riskMetrics.map((metric, index) => (
                        <div key={index}>
                          <div className="flex items-center justify-between mb-2">
                            <div className="text-slate-300">{metric.label}</div>
                            <div className="flex items-center space-x-2">
                              <Badge
                                variant="outline"
                                className={`${
                                  metric.color === "green"
                                    ? "bg-green-500/20 text-green-400 border-green-500/30"
                                    : metric.color === "orange"
                                      ? "bg-orange-500/20 text-orange-400 border-orange-500/30"
                                      : "bg-blue-500/20 text-blue-400 border-blue-500/30"
                                }`}
                              >
                                {metric.status}
                              </Badge>
                              <span className="text-slate-300 text-sm">
                                {metric.value}/100
                              </span>
                            </div>
                          </div>
                          <Progress
                            value={metric.value}
                            className="h-3 bg-slate-800"
                          >
                            <div
                              className={`h-full rounded-full ${
                                metric.color === "green"
                                  ? "bg-green-500"
                                  : metric.color === "orange"
                                    ? "bg-orange-500"
                                    : "bg-blue-500"
                              }`}
                              style={{ width: `${metric.value}%` }}
                            />
                          </Progress>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {/* Risk Recommendations */}
                <Card className="bg-slate-900/50 border-slate-700/50 backdrop-blur-sm">
                  <CardHeader>
                    <CardTitle className="text-slate-100">
                      Recommendations
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="p-4 bg-green-500/10 border border-green-500/30 rounded-lg">
                        <div className="flex items-start space-x-3">
                          <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                          <div>
                            <div className="font-semibold text-green-400 mb-1">
                              Good Diversification
                            </div>
                            <div className="text-green-300 text-sm">
                              Your portfolio is well-diversified across multiple
                              assets, reducing concentration risk.
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="p-4 bg-orange-500/10 border border-orange-500/30 rounded-lg">
                        <div className="flex items-start space-x-3">
                          <AlertCircle className="w-5 h-5 text-orange-500 mt-0.5 flex-shrink-0" />
                          <div>
                            <div className="font-semibold text-orange-400 mb-1">
                              Monitor Volatility
                            </div>
                            <div className="text-orange-300 text-sm">
                              Consider reducing position sizes during high
                              volatility periods to protect gains.
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="p-4 bg-blue-500/10 border border-blue-500/30 rounded-lg">
                        <div className="flex items-start space-x-3">
                          <Target className="w-5 h-5 text-blue-500 mt-0.5 flex-shrink-0" />
                          <div>
                            <div className="font-semibold text-blue-400 mb-1">
                              Set Stop Losses
                            </div>
                            <div className="text-blue-300 text-sm">
                              Implement stop-loss orders to limit downside risk
                              on major positions.
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="p-4 bg-cyan-500/10 border border-cyan-500/30 rounded-lg">
                        <div className="flex items-start space-x-3">
                          <Eye className="w-5 h-5 text-cyan-500 mt-0.5 flex-shrink-0" />
                          <div>
                            <div className="font-semibold text-cyan-400 mb-1">
                              Regular Review
                            </div>
                            <div className="text-cyan-300 text-sm">
                              Review and rebalance your portfolio monthly to
                              maintain optimal allocation.
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </Layout>
  );
};

export default Overview;
