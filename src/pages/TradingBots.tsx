import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Progress } from "@/components/ui/progress";
import {
  Bot,
  Zap,
  TrendingUp,
  TrendingDown,
  Settings,
  Play,
  Pause,
  Square,
  BarChart3,
  Target,
  Shield,
  Clock,
  DollarSign,
  Activity,
  ArrowRight,
  Plus,
  Edit,
  Trash2,
  Copy,
  Award,
  AlertTriangle,
  CheckCircle,
  Eye,
  RefreshCw,
  Cpu,
  Brain,
  LineChart,
  PieChart,
} from "lucide-react";

const TradingBots = () => {
  const [activeTab, setActiveTab] = useState("my-bots");
  const [selectedBot, setSelectedBot] = useState<string | null>(null);
  const [isCreatingBot, setIsCreatingBot] = useState(false);

  // Mock trading bots data
  const myBots = [
    {
      id: 1,
      name: "BTC Grid Bot",
      type: "Grid Trading",
      status: "active",
      pair: "BTC/USDT",
      investment: 5000,
      profit: 847.32,
      profitPercent: 16.95,
      runtime: "7 days",
      trades: 156,
      winRate: 68.5,
      lastTrade: "2 minutes ago",
      config: {
        gridCount: 20,
        upperPrice: 45000,
        lowerPrice: 40000,
        gridSpacing: 1.25,
      },
    },
    {
      id: 2,
      name: "ETH DCA Bot",
      type: "DCA (Dollar Cost Average)",
      status: "active",
      pair: "ETH/USDT",
      investment: 3000,
      profit: 234.56,
      profitPercent: 7.82,
      runtime: "14 days",
      trades: 28,
      winRate: 100,
      lastTrade: "1 hour ago",
      config: {
        interval: "daily",
        amount: 100,
        duration: "30 days",
      },
    },
    {
      id: 3,
      name: "SOL Momentum Bot",
      type: "Momentum Trading",
      status: "paused",
      pair: "SOL/USDT",
      investment: 2000,
      profit: -45.23,
      profitPercent: -2.26,
      runtime: "3 days",
      trades: 89,
      winRate: 42.7,
      lastTrade: "6 hours ago",
      config: {
        rsi: { period: 14, buyBelow: 30, sellAbove: 70 },
        macd: { fast: 12, slow: 26, signal: 9 },
      },
    },
  ];

  const botTemplates = [
    {
      id: "grid-basic",
      name: "Grid Trading Bot",
      description: "Automated buy low, sell high strategy in sideways markets",
      type: "Grid Trading",
      difficulty: "Beginner",
      minInvestment: 100,
      avgReturn: "12-18%",
      riskLevel: "Medium",
      features: [
        "Automated grid orders",
        "Profit from volatility",
        "Sideways market optimized",
        "Risk management included",
      ],
      icon: BarChart3,
      color: "blue",
      popular: true,
    },
    {
      id: "dca-smart",
      name: "Smart DCA Bot",
      description: "Dollar Cost Averaging with smart timing algorithms",
      type: "DCA",
      difficulty: "Beginner",
      minInvestment: 50,
      avgReturn: "8-15%",
      riskLevel: "Low",
      features: [
        "Regular automated purchases",
        "Smart market timing",
        "Reduced volatility impact",
        "Long-term growth focused",
      ],
      icon: TrendingUp,
      color: "green",
      popular: false,
    },
    {
      id: "momentum-pro",
      name: "Momentum Trading Bot",
      description: "Advanced momentum and trend following strategies",
      type: "Momentum",
      difficulty: "Advanced",
      minInvestment: 500,
      avgReturn: "20-35%",
      riskLevel: "High",
      features: [
        "Technical indicator based",
        "Trend following strategy",
        "Quick profit taking",
        "Advanced risk controls",
      ],
      icon: Zap,
      color: "yellow",
      popular: false,
    },
    {
      id: "arbitrage-ai",
      name: "AI Arbitrage Bot",
      description: "Machine learning powered arbitrage opportunities",
      type: "Arbitrage",
      difficulty: "Expert",
      minInvestment: 1000,
      avgReturn: "15-25%",
      riskLevel: "Medium",
      features: [
        "AI-powered analysis",
        "Cross-exchange arbitrage",
        "Real-time opportunities",
        "Advanced algorithms",
      ],
      icon: Brain,
      color: "purple",
      popular: true,
    },
    {
      id: "futures-hedge",
      name: "Futures Hedging Bot",
      description: "Automated hedging strategies for risk management",
      type: "Hedging",
      difficulty: "Expert",
      minInvestment: 2000,
      avgReturn: "10-20%",
      riskLevel: "Low",
      features: [
        "Portfolio hedging",
        "Futures market access",
        "Risk minimization",
        "Professional strategies",
      ],
      icon: Shield,
      color: "gray",
      popular: false,
    },
    {
      id: "scalping-fast",
      name: "High-Frequency Scalping",
      description: "Ultra-fast scalping for quick profits",
      type: "Scalping",
      difficulty: "Expert",
      minInvestment: 1500,
      avgReturn: "25-40%",
      riskLevel: "High",
      features: [
        "High-frequency trading",
        "Microsecond execution",
        "Scalping strategies",
        "Professional grade",
      ],
      icon: Cpu,
      color: "red",
      popular: false,
    },
  ];

  const botStats = {
    totalBots: 3,
    activeBots: 2,
    totalProfit: 1036.65,
    totalInvestment: 10000,
    avgReturn: 10.37,
    totalTrades: 273,
    avgWinRate: 70.1,
  };

  const performanceData = [
    { date: "Jan 1", profit: 0 },
    { date: "Jan 8", profit: 150 },
    { date: "Jan 15", profit: 320 },
    { date: "Jan 22", profit: 580 },
    { date: "Jan 29", profit: 750 },
    { date: "Feb 5", profit: 920 },
    { date: "Feb 12", profit: 1036 },
  ];

  const botActions = {
    start: (botId: number) => {
      console.log(`Starting bot ${botId}`);
    },
    pause: (botId: number) => {
      console.log(`Pausing bot ${botId}`);
    },
    stop: (botId: number) => {
      console.log(`Stopping bot ${botId}`);
    },
    edit: (botId: number) => {
      console.log(`Editing bot ${botId}`);
    },
    delete: (botId: number) => {
      console.log(`Deleting bot ${botId}`);
    },
  };

  return (
    <Layout>
      <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-purple-900">
        {/* Hero Section */}
        <section className="relative py-16 px-4 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-purple-500/10 to-cyan-500/10" />
          <div className="absolute inset-0">
            <div className="absolute top-20 left-10 w-72 h-72 bg-purple-500/20 rounded-full blur-3xl animate-pulse" />
            <div className="absolute bottom-20 right-10 w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl animate-pulse delay-1000" />
          </div>

          <div className="relative max-w-7xl mx-auto text-center">
            <div className="flex justify-center mb-6">
              <div className="p-4 bg-gradient-to-r from-purple-500/20 to-cyan-500/20 rounded-full border border-purple-500/30">
                <Bot className="w-12 h-12 text-purple-400" />
              </div>
            </div>

            <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
              Trading Bots
            </h1>

            <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto">
              Automate your trading with AI-powered bots. Trade 24/7 while you
              sleep with advanced algorithms and proven strategies.
            </p>

            {/* Bot Statistics */}
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4 max-w-5xl mx-auto">
              <Card className="bg-gray-800/50 border-gray-700">
                <CardContent className="p-4 text-center">
                  <div className="text-lg font-bold text-purple-400">
                    {botStats.totalBots}
                  </div>
                  <div className="text-xs text-gray-400">Total Bots</div>
                </CardContent>
              </Card>
              <Card className="bg-gray-800/50 border-gray-700">
                <CardContent className="p-4 text-center">
                  <div className="text-lg font-bold text-green-400">
                    {botStats.activeBots}
                  </div>
                  <div className="text-xs text-gray-400">Active</div>
                </CardContent>
              </Card>
              <Card className="bg-gray-800/50 border-gray-700">
                <CardContent className="p-4 text-center">
                  <div className="text-lg font-bold text-cyan-400">
                    ${botStats.totalProfit.toFixed(0)}
                  </div>
                  <div className="text-xs text-gray-400">Total Profit</div>
                </CardContent>
              </Card>
              <Card className="bg-gray-800/50 border-gray-700">
                <CardContent className="p-4 text-center">
                  <div className="text-lg font-bold text-blue-400">
                    ${(botStats.totalInvestment / 1000).toFixed(0)}K
                  </div>
                  <div className="text-xs text-gray-400">Invested</div>
                </CardContent>
              </Card>
              <Card className="bg-gray-800/50 border-gray-700">
                <CardContent className="p-4 text-center">
                  <div className="text-lg font-bold text-green-400">
                    {botStats.avgReturn.toFixed(1)}%
                  </div>
                  <div className="text-xs text-gray-400">Avg Return</div>
                </CardContent>
              </Card>
              <Card className="bg-gray-800/50 border-gray-700">
                <CardContent className="p-4 text-center">
                  <div className="text-lg font-bold text-yellow-400">
                    {botStats.totalTrades}
                  </div>
                  <div className="text-xs text-gray-400">Total Trades</div>
                </CardContent>
              </Card>
              <Card className="bg-gray-800/50 border-gray-700">
                <CardContent className="p-4 text-center">
                  <div className="text-lg font-bold text-green-400">
                    {botStats.avgWinRate.toFixed(1)}%
                  </div>
                  <div className="text-xs text-gray-400">Win Rate</div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Main Trading Bots Interface */}
        <section className="py-8 px-4">
          <div className="max-w-7xl mx-auto">
            <Card className="bg-gray-800/50 border-gray-700 shadow-lg shadow-purple-500/10">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-white text-2xl">
                    Trading Bot Dashboard
                  </CardTitle>
                  <div className="flex items-center space-x-2">
                    <Badge className="bg-green-500/20 text-green-400 border-green-500/30">
                      <div className="w-2 h-2 bg-green-400 rounded-full mr-2 animate-pulse"></div>
                      {botStats.activeBots} Active
                    </Badge>
                    <Dialog
                      open={isCreatingBot}
                      onOpenChange={setIsCreatingBot}
                    >
                      <DialogTrigger asChild>
                        <Button className="bg-purple-600 hover:bg-purple-700">
                          <Plus className="w-4 h-4 mr-2" />
                          Create Bot
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="bg-gray-800 border-gray-700 max-w-2xl">
                        <DialogHeader>
                          <DialogTitle className="text-white">
                            Create New Trading Bot
                          </DialogTitle>
                          <DialogDescription className="text-gray-400">
                            Choose a bot template and configure your automated
                            trading strategy.
                          </DialogDescription>
                        </DialogHeader>
                        <div className="grid grid-cols-2 gap-4 max-h-96 overflow-y-auto">
                          {botTemplates.map((template) => (
                            <Card
                              key={template.id}
                              className="bg-gray-700 border-gray-600 cursor-pointer hover:border-purple-500/50 transition-all"
                            >
                              <CardContent className="p-4">
                                <div className="flex items-center space-x-2 mb-2">
                                  <template.icon
                                    className={`w-5 h-5 text-${template.color}-400`}
                                  />
                                  <div className="text-white font-medium text-sm">
                                    {template.name}
                                  </div>
                                  {template.popular && (
                                    <Badge className="bg-yellow-500/20 text-yellow-400 text-xs">
                                      Popular
                                    </Badge>
                                  )}
                                </div>
                                <div className="text-xs text-gray-400 mb-2">
                                  {template.description}
                                </div>
                                <div className="space-y-1">
                                  <div className="flex justify-between text-xs">
                                    <span className="text-gray-400">
                                      Min Investment:
                                    </span>
                                    <span className="text-white">
                                      ${template.minInvestment}
                                    </span>
                                  </div>
                                  <div className="flex justify-between text-xs">
                                    <span className="text-gray-400">
                                      Avg Return:
                                    </span>
                                    <span className="text-green-400">
                                      {template.avgReturn}
                                    </span>
                                  </div>
                                  <div className="flex justify-between text-xs">
                                    <span className="text-gray-400">Risk:</span>
                                    <Badge
                                      variant="secondary"
                                      className={`text-xs ${
                                        template.riskLevel === "Low"
                                          ? "bg-green-500/20 text-green-400"
                                          : template.riskLevel === "Medium"
                                            ? "bg-yellow-500/20 text-yellow-400"
                                            : "bg-red-500/20 text-red-400"
                                      }`}
                                    >
                                      {template.riskLevel}
                                    </Badge>
                                  </div>
                                </div>
                                <Button
                                  size="sm"
                                  className="w-full mt-3 bg-purple-600 hover:bg-purple-700"
                                >
                                  Select Template
                                </Button>
                              </CardContent>
                            </Card>
                          ))}
                        </div>
                      </DialogContent>
                    </Dialog>
                  </div>
                </div>
              </CardHeader>

              <CardContent>
                <Tabs value={activeTab} onValueChange={setActiveTab}>
                  <TabsList className="bg-gray-900 border border-gray-700">
                    <TabsTrigger
                      value="my-bots"
                      className="data-[state=active]:bg-purple-600 data-[state=active]:text-white"
                    >
                      <Bot className="w-4 h-4 mr-2" />
                      My Bots ({botStats.totalBots})
                    </TabsTrigger>
                    <TabsTrigger
                      value="templates"
                      className="data-[state=active]:bg-purple-600 data-[state=active]:text-white"
                    >
                      <Award className="w-4 h-4 mr-2" />
                      Bot Templates
                    </TabsTrigger>
                    <TabsTrigger
                      value="performance"
                      className="data-[state=active]:bg-purple-600 data-[state=active]:text-white"
                    >
                      <BarChart3 className="w-4 h-4 mr-2" />
                      Performance
                    </TabsTrigger>
                  </TabsList>

                  <TabsContent value="my-bots">
                    <div className="space-y-4">
                      {myBots.length > 0 ? (
                        myBots.map((bot) => (
                          <Card
                            key={bot.id}
                            className="bg-gray-700/50 border-gray-600"
                          >
                            <CardContent className="p-6">
                              <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                                {/* Bot Info */}
                                <div className="lg:col-span-2">
                                  <div className="flex items-center justify-between mb-4">
                                    <div>
                                      <div className="flex items-center space-x-2">
                                        <h3 className="text-white font-semibold text-lg">
                                          {bot.name}
                                        </h3>
                                        <Badge
                                          className={`${
                                            bot.status === "active"
                                              ? "bg-green-500/20 text-green-400 border-green-500/30"
                                              : "bg-yellow-500/20 text-yellow-400 border-yellow-500/30"
                                          }`}
                                        >
                                          {bot.status}
                                        </Badge>
                                      </div>
                                      <div className="text-gray-400 text-sm">
                                        {bot.type} • {bot.pair}
                                      </div>
                                    </div>
                                    <div className="flex items-center space-x-2">
                                      {bot.status === "active" ? (
                                        <Button
                                          size="sm"
                                          variant="outline"
                                          className="border-yellow-500/40 text-yellow-400"
                                          onClick={() =>
                                            botActions.pause(bot.id)
                                          }
                                        >
                                          <Pause className="w-4 h-4" />
                                        </Button>
                                      ) : (
                                        <Button
                                          size="sm"
                                          className="bg-green-600 hover:bg-green-700"
                                          onClick={() =>
                                            botActions.start(bot.id)
                                          }
                                        >
                                          <Play className="w-4 h-4" />
                                        </Button>
                                      )}
                                      <Button
                                        size="sm"
                                        variant="outline"
                                        className="border-gray-500/40 text-gray-400"
                                        onClick={() => botActions.edit(bot.id)}
                                      >
                                        <Settings className="w-4 h-4" />
                                      </Button>
                                    </div>
                                  </div>

                                  <div className="grid grid-cols-2 gap-4">
                                    <div className="bg-gray-800/50 rounded-lg p-3">
                                      <div className="text-gray-400 text-xs">
                                        Investment
                                      </div>
                                      <div className="text-white font-semibold">
                                        ${bot.investment.toLocaleString()}
                                      </div>
                                    </div>
                                    <div className="bg-gray-800/50 rounded-lg p-3">
                                      <div className="text-gray-400 text-xs">
                                        Runtime
                                      </div>
                                      <div className="text-white font-semibold">
                                        {bot.runtime}
                                      </div>
                                    </div>
                                    <div className="bg-gray-800/50 rounded-lg p-3">
                                      <div className="text-gray-400 text-xs">
                                        Trades
                                      </div>
                                      <div className="text-white font-semibold">
                                        {bot.trades}
                                      </div>
                                    </div>
                                    <div className="bg-gray-800/50 rounded-lg p-3">
                                      <div className="text-gray-400 text-xs">
                                        Win Rate
                                      </div>
                                      <div className="text-green-400 font-semibold">
                                        {bot.winRate}%
                                      </div>
                                    </div>
                                  </div>
                                </div>

                                {/* Performance */}
                                <div>
                                  <div className="text-center mb-4">
                                    <div className="text-gray-400 text-sm">
                                      Total Profit
                                    </div>
                                    <div
                                      className={`text-2xl font-bold ${
                                        bot.profit >= 0
                                          ? "text-green-400"
                                          : "text-red-400"
                                      }`}
                                    >
                                      {bot.profit >= 0 ? "+" : ""}$
                                      {bot.profit.toFixed(2)}
                                    </div>
                                    <div
                                      className={`text-sm ${
                                        bot.profitPercent >= 0
                                          ? "text-green-400"
                                          : "text-red-400"
                                      }`}
                                    >
                                      {bot.profitPercent >= 0 ? "+" : ""}
                                      {bot.profitPercent.toFixed(2)}%
                                    </div>
                                  </div>

                                  <div className="space-y-2">
                                    <div className="flex justify-between text-sm">
                                      <span className="text-gray-400">
                                        Performance
                                      </span>
                                      <span
                                        className={
                                          bot.profit >= 0
                                            ? "text-green-400"
                                            : "text-red-400"
                                        }
                                      >
                                        {Math.abs(bot.profitPercent).toFixed(1)}
                                        %
                                      </span>
                                    </div>
                                    <Progress
                                      value={Math.min(
                                        Math.abs(bot.profitPercent),
                                        100,
                                      )}
                                      className="h-2 bg-gray-700"
                                    >
                                      <div
                                        className={`h-full rounded-full ${
                                          bot.profit >= 0
                                            ? "bg-gradient-to-r from-green-500 to-emerald-500"
                                            : "bg-gradient-to-r from-red-500 to-pink-500"
                                        }`}
                                        style={{
                                          width: `${Math.min(Math.abs(bot.profitPercent), 100)}%`,
                                        }}
                                      />
                                    </Progress>
                                  </div>
                                </div>

                                {/* Quick Actions */}
                                <div className="space-y-3">
                                  <div className="text-gray-400 text-sm">
                                    Quick Actions
                                  </div>
                                  <div className="space-y-2">
                                    <Button
                                      variant="outline"
                                      size="sm"
                                      className="w-full border-gray-600 text-gray-300"
                                    >
                                      <Eye className="w-4 h-4 mr-2" />
                                      View Details
                                    </Button>
                                    <Button
                                      variant="outline"
                                      size="sm"
                                      className="w-full border-gray-600 text-gray-300"
                                    >
                                      <Copy className="w-4 h-4 mr-2" />
                                      Clone Bot
                                    </Button>
                                    <Button
                                      variant="outline"
                                      size="sm"
                                      className="w-full border-red-500/40 text-red-400"
                                      onClick={() => botActions.delete(bot.id)}
                                    >
                                      <Trash2 className="w-4 h-4 mr-2" />
                                      Delete
                                    </Button>
                                  </div>

                                  <div className="pt-2 border-t border-gray-600">
                                    <div className="text-xs text-gray-400">
                                      Last trade: {bot.lastTrade}
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </CardContent>
                          </Card>
                        ))
                      ) : (
                        <div className="text-center py-12">
                          <Bot className="w-16 h-16 text-gray-500 mx-auto mb-4" />
                          <h3 className="text-white text-lg font-semibold mb-2">
                            No Trading Bots Yet
                          </h3>
                          <p className="text-gray-400 mb-6">
                            Create your first trading bot to start automated
                            trading
                          </p>
                          <Button
                            className="bg-purple-600 hover:bg-purple-700"
                            onClick={() => setIsCreatingBot(true)}
                          >
                            <Plus className="w-4 h-4 mr-2" />
                            Create Your First Bot
                          </Button>
                        </div>
                      )}
                    </div>
                  </TabsContent>

                  <TabsContent value="templates">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {botTemplates.map((template) => (
                        <Card
                          key={template.id}
                          className="bg-gray-700/50 border-gray-600 hover:border-purple-500/50 transition-all duration-300 group"
                        >
                          <CardHeader>
                            <div className="flex items-center justify-between">
                              <div className="flex items-center space-x-2">
                                <div
                                  className={`p-2 bg-${template.color}-500/20 rounded-lg`}
                                >
                                  <template.icon
                                    className={`w-6 h-6 text-${template.color}-400`}
                                  />
                                </div>
                                <div>
                                  <CardTitle className="text-white text-lg">
                                    {template.name}
                                  </CardTitle>
                                  <div className="text-gray-400 text-sm">
                                    {template.type}
                                  </div>
                                </div>
                              </div>
                              {template.popular && (
                                <Badge className="bg-yellow-500/20 text-yellow-400">
                                  Popular
                                </Badge>
                              )}
                            </div>
                          </CardHeader>
                          <CardContent>
                            <CardDescription className="text-gray-400 mb-4">
                              {template.description}
                            </CardDescription>

                            <div className="space-y-3 mb-4">
                              <div className="flex justify-between">
                                <span className="text-gray-400 text-sm">
                                  Difficulty:
                                </span>
                                <Badge
                                  variant="secondary"
                                  className={`text-xs ${
                                    template.difficulty === "Beginner"
                                      ? "bg-green-500/20 text-green-400"
                                      : template.difficulty === "Advanced"
                                        ? "bg-yellow-500/20 text-yellow-400"
                                        : "bg-red-500/20 text-red-400"
                                  }`}
                                >
                                  {template.difficulty}
                                </Badge>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-gray-400 text-sm">
                                  Min Investment:
                                </span>
                                <span className="text-white">
                                  ${template.minInvestment}
                                </span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-gray-400 text-sm">
                                  Avg Return:
                                </span>
                                <span className="text-green-400">
                                  {template.avgReturn}
                                </span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-gray-400 text-sm">
                                  Risk Level:
                                </span>
                                <Badge
                                  variant="secondary"
                                  className={`text-xs ${
                                    template.riskLevel === "Low"
                                      ? "bg-green-500/20 text-green-400"
                                      : template.riskLevel === "Medium"
                                        ? "bg-yellow-500/20 text-yellow-400"
                                        : "bg-red-500/20 text-red-400"
                                  }`}
                                >
                                  {template.riskLevel}
                                </Badge>
                              </div>
                            </div>

                            <div className="space-y-2 mb-4">
                              <div className="text-gray-400 text-sm">
                                Features:
                              </div>
                              {template.features.map((feature, index) => (
                                <div
                                  key={index}
                                  className="flex items-center text-xs text-gray-300"
                                >
                                  <CheckCircle className="w-3 h-3 text-green-400 mr-2 flex-shrink-0" />
                                  {feature}
                                </div>
                              ))}
                            </div>

                            <Button className="w-full bg-purple-600 hover:bg-purple-700 group-hover:scale-105 transition-transform">
                              Use This Template
                              <ArrowRight className="w-4 h-4 ml-2" />
                            </Button>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </TabsContent>

                  <TabsContent value="performance">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                      {/* Performance Chart */}
                      <Card className="bg-gray-700/50 border-gray-600">
                        <CardHeader>
                          <CardTitle className="text-white">
                            Portfolio Performance
                          </CardTitle>
                        </CardHeader>
                        <CardContent>
                          <div className="h-64 flex items-end justify-between space-x-2">
                            {performanceData.map((data, index) => (
                              <div
                                key={index}
                                className="flex-1 flex flex-col items-center"
                              >
                                <div
                                  className="w-full bg-gradient-to-t from-purple-500 to-cyan-500 rounded-t"
                                  style={{
                                    height: `${(data.profit / 1200) * 100}%`,
                                  }}
                                ></div>
                                <div className="text-xs text-gray-400 mt-2 transform -rotate-45">
                                  {data.date}
                                </div>
                              </div>
                            ))}
                          </div>
                        </CardContent>
                      </Card>

                      {/* Performance Metrics */}
                      <div className="space-y-6">
                        <Card className="bg-gray-700/50 border-gray-600">
                          <CardHeader>
                            <CardTitle className="text-white">
                              Overall Statistics
                            </CardTitle>
                          </CardHeader>
                          <CardContent className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                              <div className="bg-gray-800/50 rounded-lg p-3">
                                <div className="text-gray-400 text-xs">
                                  Total Profit
                                </div>
                                <div className="text-green-400 font-bold text-lg">
                                  +${botStats.totalProfit.toFixed(2)}
                                </div>
                              </div>
                              <div className="bg-gray-800/50 rounded-lg p-3">
                                <div className="text-gray-400 text-xs">ROI</div>
                                <div className="text-green-400 font-bold text-lg">
                                  +{botStats.avgReturn.toFixed(1)}%
                                </div>
                              </div>
                              <div className="bg-gray-800/50 rounded-lg p-3">
                                <div className="text-gray-400 text-xs">
                                  Win Rate
                                </div>
                                <div className="text-green-400 font-bold text-lg">
                                  {botStats.avgWinRate.toFixed(1)}%
                                </div>
                              </div>
                              <div className="bg-gray-800/50 rounded-lg p-3">
                                <div className="text-gray-400 text-xs">
                                  Total Trades
                                </div>
                                <div className="text-white font-bold text-lg">
                                  {botStats.totalTrades}
                                </div>
                              </div>
                            </div>
                          </CardContent>
                        </Card>

                        <Card className="bg-gray-700/50 border-gray-600">
                          <CardHeader>
                            <CardTitle className="text-white">
                              Bot Performance
                            </CardTitle>
                          </CardHeader>
                          <CardContent>
                            <div className="space-y-4">
                              {myBots.map((bot) => (
                                <div
                                  key={bot.id}
                                  className="flex items-center justify-between"
                                >
                                  <div>
                                    <div className="text-white font-medium">
                                      {bot.name}
                                    </div>
                                    <div className="text-gray-400 text-sm">
                                      {bot.pair}
                                    </div>
                                  </div>
                                  <div className="text-right">
                                    <div
                                      className={`font-semibold ${
                                        bot.profit >= 0
                                          ? "text-green-400"
                                          : "text-red-400"
                                      }`}
                                    >
                                      {bot.profit >= 0 ? "+" : ""}$
                                      {bot.profit.toFixed(2)}
                                    </div>
                                    <div
                                      className={`text-sm ${
                                        bot.profitPercent >= 0
                                          ? "text-green-400"
                                          : "text-red-400"
                                      }`}
                                    >
                                      {bot.profitPercent >= 0 ? "+" : ""}
                                      {bot.profitPercent.toFixed(2)}%
                                    </div>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </CardContent>
                        </Card>
                      </div>
                    </div>
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="py-16 px-4 bg-gray-900/50">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-white mb-4">
                Why Use Trading Bots?
              </h2>
              <p className="text-gray-400 text-lg max-w-2xl mx-auto">
                Automate your trading with advanced algorithms and proven
                strategies
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card className="bg-gray-800/50 border-gray-700 hover:border-purple-500/50 transition-all duration-300">
                <CardContent className="p-6 text-center">
                  <Clock className="w-12 h-12 text-purple-400 mx-auto mb-4" />
                  <h3 className="text-white font-bold mb-2">24/7 Trading</h3>
                  <p className="text-gray-400 text-sm">
                    Never miss opportunities with round-the-clock automated
                    trading
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-gray-800/50 border-gray-700 hover:border-purple-500/50 transition-all duration-300">
                <CardContent className="p-6 text-center">
                  <Brain className="w-12 h-12 text-purple-400 mx-auto mb-4" />
                  <h3 className="text-white font-bold mb-2">Emotion-Free</h3>
                  <p className="text-gray-400 text-sm">
                    Remove emotions from trading with systematic algorithmic
                    decisions
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-gray-800/50 border-gray-700 hover:border-purple-500/50 transition-all duration-300">
                <CardContent className="p-6 text-center">
                  <Zap className="w-12 h-12 text-purple-400 mx-auto mb-4" />
                  <h3 className="text-white font-bold mb-2">Lightning Fast</h3>
                  <p className="text-gray-400 text-sm">
                    Execute trades in milliseconds to capture market
                    opportunities
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-gray-800/50 border-gray-700 hover:border-purple-500/50 transition-all duration-300">
                <CardContent className="p-6 text-center">
                  <Target className="w-12 h-12 text-purple-400 mx-auto mb-4" />
                  <h3 className="text-white font-bold mb-2">
                    Proven Strategies
                  </h3>
                  <p className="text-gray-400 text-sm">
                    Use time-tested strategies optimized by professional traders
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 px-4 bg-gradient-to-r from-purple-500/10 to-cyan-500/10">
          <div className="max-w-4xl mx-auto text-center">
            <div className="flex justify-center mb-6">
              <div className="p-4 bg-gradient-to-r from-purple-500/20 to-cyan-500/20 rounded-full border border-purple-500/30">
                <Bot className="w-8 h-8 text-purple-400" />
              </div>
            </div>

            <h2 className="text-4xl font-bold text-white mb-4">
              Start Automated Trading Today
            </h2>

            <p className="text-gray-300 text-lg mb-8 max-w-2xl mx-auto">
              Join thousands of traders who use our AI-powered bots to trade
              cryptocurrencies automatically while they sleep.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                className="bg-gradient-to-r from-purple-500 to-cyan-500 hover:from-purple-600 hover:to-cyan-600 text-white px-8 py-3 text-lg"
                onClick={() => setIsCreatingBot(true)}
              >
                Create Your First Bot
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-purple-500 text-purple-400 hover:bg-purple-500/10 px-8 py-3 text-lg"
                asChild
              >
                <Link to="/learn">Learn About Bots</Link>
              </Button>
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
};

export default TradingBots;
