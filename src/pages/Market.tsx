import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import { useIsMobile } from "@/hooks/useMediaQuery";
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
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Slider } from "@/components/ui/slider";
import {
  TrendingUp,
  TrendingDown,
  BarChart3,
  DollarSign,
  Activity,
  Search,
  Filter,
  Star,
  Eye,
  ArrowRight,
  PlayCircle,
  PauseCircle,
  RefreshCw,
  Zap,
  Globe,
  Clock,
  Target,
  LineChart,
  PieChart,
  BarChart2,
  Volume2,
  Gauge,
  Brain,
  AlertTriangle,
  CheckCircle,
  TrendingUpIcon,
  Calendar,
  Award,
} from "lucide-react";

const Market = () => {
  const [activeTab, setActiveTab] = useState("live-prices");
  const [selectedCrypto, setSelectedCrypto] = useState("BTC");
  const [selectedTimeframe, setSelectedTimeframe] = useState("1D");
  const [isLiveUpdates, setIsLiveUpdates] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [priceAlerts, setPriceAlerts] = useState([]);

  // Comprehensive market data
  const marketData = [
    {
      rank: 1,
      symbol: "BTC",
      name: "Bitcoin",
      price: 43250.25,
      change24h: 1847.32,
      changePercent24h: 4.47,
      volume24h: 28500000000,
      marketCap: 847500000000,
      supply: 19600000,
      high24h: 43580.5,
      low24h: 41203.18,
      ath: 69045.0,
      athDate: "2021-11-10",
      category: "layer1",
      sparkline: [41200, 42100, 41800, 42500, 43000, 42800, 43250],
      dominance: 51.3,
    },
    {
      rank: 2,
      symbol: "ETH",
      name: "Ethereum",
      price: 2745.8,
      change24h: -45.3,
      changePercent24h: -1.62,
      volume24h: 15200000000,
      marketCap: 330200000000,
      supply: 120280000,
      high24h: 2891.2,
      low24h: 2721.45,
      ath: 4878.26,
      athDate: "2021-11-10",
      category: "layer1",
      sparkline: [2800, 2750, 2900, 2850, 2780, 2760, 2745],
      dominance: 20.0,
    },
    {
      rank: 3,
      symbol: "USDT",
      name: "Tether",
      price: 1.0003,
      change24h: 0.0003,
      changePercent24h: 0.03,
      volume24h: 52300000000,
      marketCap: 135800000000,
      supply: 135800000000,
      high24h: 1.0012,
      low24h: 0.9995,
      ath: 1.32,
      athDate: "2018-07-24",
      category: "stablecoin",
      sparkline: [1.0, 1.001, 0.999, 1.0, 1.001, 1.0, 1.0003],
      dominance: 8.2,
    },
    {
      rank: 4,
      symbol: "BNB",
      name: "BNB",
      price: 312.45,
      change24h: 15.2,
      changePercent24h: 5.12,
      volume24h: 1800000000,
      marketCap: 48200000000,
      supply: 154321000,
      high24h: 325.8,
      low24h: 297.25,
      ath: 692.09,
      athDate: "2021-05-03",
      category: "exchange",
      sparkline: [295, 300, 305, 310, 308, 312, 312.45],
      dominance: 2.9,
    },
    {
      rank: 5,
      symbol: "SOL",
      name: "Solana",
      price: 98.65,
      change24h: 8.45,
      changePercent24h: 9.37,
      volume24h: 3200000000,
      marketCap: 46800000000,
      supply: 474500000,
      high24h: 102.35,
      low24h: 90.12,
      ath: 259.96,
      athDate: "2021-11-06",
      category: "layer1",
      sparkline: [89, 92, 95, 98, 94, 96, 98.65],
      dominance: 2.8,
    },
    {
      rank: 6,
      symbol: "USDC",
      name: "USD Coin",
      price: 1.0001,
      change24h: 0.0001,
      changePercent24h: 0.01,
      volume24h: 8900000000,
      marketCap: 42100000000,
      supply: 42100000000,
      high24h: 1.0008,
      low24h: 0.9996,
      ath: 1.17,
      athDate: "2019-05-08",
      category: "stablecoin",
      sparkline: [1.0, 1.0001, 0.9999, 1.0, 1.0001, 1.0, 1.0001],
      dominance: 2.5,
    },
    {
      rank: 7,
      symbol: "XRP",
      name: "Ripple",
      price: 0.625,
      change24h: -0.012,
      changePercent24h: -1.88,
      volume24h: 2100000000,
      marketCap: 35600000000,
      supply: 99988000000,
      high24h: 0.648,
      low24h: 0.601,
      ath: 3.84,
      athDate: "2018-01-04",
      category: "payment",
      sparkline: [0.64, 0.63, 0.61, 0.62, 0.625, 0.63, 0.625],
      dominance: 2.2,
    },
    {
      rank: 8,
      symbol: "ADA",
      name: "Cardano",
      price: 0.485,
      change24h: -0.025,
      changePercent24h: -4.9,
      volume24h: 890000000,
      marketCap: 17200000000,
      supply: 35450000000,
      high24h: 0.512,
      low24h: 0.471,
      ath: 3.09,
      athDate: "2021-09-02",
      category: "layer1",
      sparkline: [0.51, 0.5, 0.48, 0.47, 0.485, 0.49, 0.485],
      dominance: 1.0,
    },
    {
      rank: 9,
      symbol: "AVAX",
      name: "Avalanche",
      price: 28.45,
      change24h: 2.15,
      changePercent24h: 8.17,
      volume24h: 450000000,
      marketCap: 12800000000,
      supply: 450000000,
      high24h: 29.8,
      low24h: 26.3,
      ath: 146.22,
      athDate: "2021-11-21",
      category: "layer1",
      sparkline: [26, 27, 28, 29, 27.5, 28.5, 28.45],
      dominance: 0.8,
    },
    {
      rank: 10,
      symbol: "DOGE",
      name: "Dogecoin",
      price: 0.088,
      change24h: 0.005,
      changePercent24h: 6.02,
      volume24h: 1200000000,
      marketCap: 12600000000,
      supply: 143200000000,
      high24h: 0.092,
      low24h: 0.083,
      ath: 0.74,
      athDate: "2021-05-08",
      category: "meme",
      sparkline: [0.083, 0.085, 0.087, 0.089, 0.086, 0.088, 0.088],
      dominance: 0.8,
    },
  ];

  // Global market statistics
  const globalStats = {
    totalMarketCap: 1650000000000,
    totalVolume24h: 89500000000,
    btcDominance: 51.3,
    ethDominance: 20.0,
    marketCapChange24h: 2.35,
    activeCoins: 2840,
    markets: 8650,
    fearGreedIndex: 68,
    fearGreedLabel: "Greed",
  };

  // Market analysis data
  const marketAnalysis = {
    sentiment: "Bullish",
    trend: "Upward",
    volatility: "Moderate",
    recommendation: "Hold/Buy",
    confidence: 78,
    keyLevels: {
      support: 42000,
      resistance: 45000,
    },
    technicalIndicators: {
      rsi: 64.5,
      macd: "Bullish",
      sma20: 41850,
      sma50: 40200,
      bollinger: "Neutral",
    },
  };

  // News and insights
  const marketNews = [
    {
      id: 1,
      title: "Bitcoin Breaks $43K Resistance",
      summary: "BTC shows strong momentum as institutional buying continues",
      time: "2 hours ago",
      category: "Price Action",
      impact: "bullish",
      source: "CryptoDaily",
    },
    {
      id: 2,
      title: "Ethereum Layer 2 Adoption Surges",
      summary: "L2 solutions see 300% increase in transaction volume",
      time: "4 hours ago",
      category: "Technology",
      impact: "bullish",
      source: "DeFi Pulse",
    },
    {
      id: 3,
      title: "Fed Rate Decision Approaches",
      summary: "Markets anticipate potential impact on crypto assets",
      time: "6 hours ago",
      category: "Macro",
      impact: "neutral",
      source: "Financial Times",
    },
  ];

  const categories = [
    { id: "all", name: "All Cryptocurrencies", count: marketData.length },
    { id: "layer1", name: "Layer 1", count: 5 },
    { id: "defi", name: "DeFi", count: 12 },
    { id: "stablecoin", name: "Stablecoins", count: 3 },
    { id: "exchange", name: "Exchange Tokens", count: 4 },
    { id: "meme", name: "Meme Coins", count: 8 },
  ];

  const timeframes = [
    { id: "1H", name: "1 Hour" },
    { id: "4H", name: "4 Hours" },
    { id: "1D", name: "1 Day" },
    { id: "1W", name: "1 Week" },
    { id: "1M", name: "1 Month" },
    { id: "1Y", name: "1 Year" },
  ];

  // Simulate real-time updates
  useEffect(() => {
    if (!isLiveUpdates) return;

    const interval = setInterval(() => {
      // Simulate price updates
    }, 3000);

    return () => clearInterval(interval);
  }, [isLiveUpdates]);

  const filteredData = marketData.filter((crypto) => {
    const matchesSearch =
      searchQuery === "" ||
      crypto.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      crypto.symbol.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory =
      selectedCategory === "all" || crypto.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const formatCurrency = (amount: number) => {
    if (amount >= 1e12) return `$${(amount / 1e12).toFixed(2)}T`;
    if (amount >= 1e9) return `$${(amount / 1e9).toFixed(2)}B`;
    if (amount >= 1e6) return `$${(amount / 1e6).toFixed(2)}M`;
    if (amount >= 1e3) return `$${(amount / 1e3).toFixed(2)}K`;
    return `$${amount.toFixed(2)}`;
  };

  const MiniChart = ({ data }: { data: number[] }) => {
    const max = Math.max(...data);
    const min = Math.min(...data);
    const range = max - min;

    return (
      <div className="h-12 w-20 relative">
        <svg viewBox="0 0 80 48" className="absolute inset-0 w-full h-full">
          <polyline
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            points={data
              .map((value, index) => {
                const x = (index / (data.length - 1)) * 80;
                const y = 48 - ((value - min) / range) * 48;
                return `${x},${y}`;
              })
              .join(" ")}
          />
        </svg>
      </div>
    );
  };

  return (
    <Layout>
      <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-cyan-900">
        {/* Hero Section */}
        <section className="relative py-8 sm:py-12 lg:py-16 px-3 sm:px-4 lg:px-6 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 to-blue-500/10" />
          <div className="absolute inset-0">
            <div className="absolute top-20 left-10 w-72 h-72 bg-cyan-500/20 rounded-full blur-3xl animate-pulse" />
            <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl animate-pulse delay-1000" />
          </div>

          <div className="relative max-w-7xl mx-auto text-center">
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold mb-4 sm:mb-6 bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
              Market Hub
            </h1>
            <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-gray-300 mb-6 sm:mb-8 max-w-3xl mx-auto px-2">
              Comprehensive cryptocurrency market data, advanced charts, and
              professional trading analysis tools.
            </p>

            {/* Global Market Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2 sm:gap-3 lg:gap-4 max-w-4xl mx-auto">
              <Card className="bg-gray-800/50 border-gray-700">
                <CardContent className="p-2 sm:p-3 lg:p-4 text-center">
                  <div className="text-sm sm:text-base lg:text-lg font-bold text-cyan-400 truncate">
                    {formatCurrency(globalStats.totalMarketCap)}
                  </div>
                  <div className="text-xs text-gray-400">Market Cap</div>
                </CardContent>
              </Card>
              <Card className="bg-gray-800/50 border-gray-700">
                <CardContent className="p-2 sm:p-3 lg:p-4 text-center">
                  <div className="text-sm sm:text-base lg:text-lg font-bold text-cyan-400 truncate">
                    {formatCurrency(globalStats.totalVolume24h)}
                  </div>
                  <div className="text-xs text-gray-400">24h Volume</div>
                </CardContent>
              </Card>
              <Card className="bg-gray-800/50 border-gray-700">
                <CardContent className="p-2 sm:p-3 lg:p-4 text-center">
                  <div className="text-sm sm:text-base lg:text-lg font-bold text-cyan-400">
                    {globalStats.btcDominance}%
                  </div>
                  <div className="text-xs text-gray-400">BTC Dominance</div>
                </CardContent>
              </Card>
              <Card className="bg-gray-800/50 border-gray-700 col-span-2 sm:col-span-1">
                <CardContent className="p-2 sm:p-3 lg:p-4 text-center">
                  <div className="text-sm sm:text-base lg:text-lg font-bold text-green-400">
                    {globalStats.fearGreedIndex}
                  </div>
                  <div className="text-xs text-gray-400">Fear & Greed</div>
                </CardContent>
              </Card>
              <Card className="bg-gray-800/50 border-gray-700 col-span-2 sm:col-span-2 lg:col-span-1">
                <CardContent className="p-2 sm:p-3 lg:p-4 text-center">
                  <div className="text-sm sm:text-base lg:text-lg font-bold text-cyan-400">
                    {globalStats.activeCoins.toLocaleString()}
                  </div>
                  <div className="text-xs text-gray-400">Active Coins</div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Main Market Interface */}
        <section className="py-4 sm:py-6 lg:py-8 px-3 sm:px-4 lg:px-6">
          <div className="max-w-7xl mx-auto">
            <Card className="bg-gray-800/50 border-gray-700 shadow-lg shadow-cyan-500/10">
              <CardHeader className="p-4 sm:p-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <CardTitle className="text-white text-lg sm:text-xl lg:text-2xl">
                    Market Dashboard
                  </CardTitle>
                  <div className="flex items-center space-x-2 flex-wrap gap-2">
                    <Badge className="bg-green-500/20 text-green-400 border-green-500/30 text-xs">
                      <div className="w-2 h-2 bg-green-400 rounded-full mr-2 animate-pulse"></div>
                      Live Data
                    </Badge>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setIsLiveUpdates(!isLiveUpdates)}
                      className={`border-cyan-500/40 text-xs sm:text-sm ${
                        isLiveUpdates
                          ? "text-green-400 border-green-500/40"
                          : "text-gray-400"
                      }`}
                    >
                      {isLiveUpdates ? (
                        <PauseCircle className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2" />
                      ) : (
                        <PlayCircle className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2" />
                      )}
                      <span className="hidden sm:inline">
                        {isLiveUpdates ? "Pause" : "Resume"}
                      </span>
                    </Button>
                  </div>
                </div>
              </CardHeader>

              <CardContent className="p-4 sm:p-6">
                <Tabs value={activeTab} onValueChange={setActiveTab}>
                  <TabsList className="bg-gray-900 border border-gray-700 w-full overflow-x-auto">
                    <TabsTrigger
                      value="live-prices"
                      className="data-[state=active]:bg-cyan-600 data-[state=active]:text-white text-xs sm:text-sm flex-shrink-0"
                    >
                      <TrendingUp className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2" />
                      <span className="hidden sm:inline">Live </span>Prices
                    </TabsTrigger>
                    <TabsTrigger
                      value="advanced-charts"
                      className="data-[state=active]:bg-cyan-600 data-[state=active]:text-white text-xs sm:text-sm flex-shrink-0"
                    >
                      <BarChart3 className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2" />
                      Charts
                    </TabsTrigger>
                    <TabsTrigger
                      value="market-analysis"
                      className="data-[state=active]:bg-cyan-600 data-[state=active]:text-white text-xs sm:text-sm flex-shrink-0"
                    >
                      <Brain className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2" />
                      Analysis
                    </TabsTrigger>
                  </TabsList>

                  <TabsContent value="live-prices">
                    <div className="space-y-4 sm:space-y-6">
                      {/* Search and Filters */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
                        <div className="relative sm:col-span-2 lg:col-span-1">
                          <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                          <Input
                            placeholder="Search crypto..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="bg-gray-700 border-gray-600 text-white pl-10 h-10 text-sm"
                          />
                        </div>
                        <Select
                          value={selectedCategory}
                          onValueChange={setSelectedCategory}
                        >
                          <SelectTrigger className="bg-gray-700 border-gray-600 h-10 text-sm">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent className="bg-gray-800 border-gray-700">
                            {categories.map((category) => (
                              <SelectItem key={category.id} value={category.id}>
                                {category.name} ({category.count})
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <Button
                          variant="outline"
                          className="border-cyan-500/40 text-cyan-400 h-10 text-xs sm:text-sm"
                        >
                          <Filter className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2" />
                          <span className="hidden sm:inline">More </span>Filters
                        </Button>
                        <Link to="/market-data">
                          <Button className="w-full bg-cyan-600 hover:bg-cyan-700 h-10 text-xs sm:text-sm">
                            <Eye className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2" />
                            <span className="hidden sm:inline">Full </span>
                            Market Data
                          </Button>
                        </Link>
                      </div>

                      {/* Live Market Data Section */}
                      <Card className="bg-gray-800/50 border-gray-700 shadow-lg shadow-cyan-500/10 overflow-hidden">
                        <CardHeader className="p-4 sm:p-6">
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                            <CardTitle className="text-white text-lg sm:text-xl">
                              Live Market Data
                            </CardTitle>
                            <div className="flex items-center space-x-2 flex-wrap gap-2">
                              <Badge className="bg-green-500/20 text-green-400 border-green-500/30 text-xs">
                                <div className="w-2 h-2 bg-green-400 rounded-full mr-2 animate-pulse"></div>
                                Live Updates
                              </Badge>
                              <Link to="/market-data">
                                <Button
                                  variant="outline"
                                  size="sm"
                                  className="border-cyan-500/40 text-cyan-400 hover:bg-cyan-500/10 text-xs sm:text-sm h-8 sm:h-9"
                                >
                                  <Eye className="mr-1 sm:mr-2 h-3 w-3 sm:h-4 sm:w-4" />
                                  <span className="hidden sm:inline">
                                    Full{" "}
                                  </span>
                                  Dashboard
                                </Button>
                              </Link>
                            </div>
                          </div>
                        </CardHeader>
                        <CardContent className="p-0">
                          {/* Desktop Table View */}
                          <div className="hidden lg:block overflow-x-auto">
                            <table className="w-full">
                              <thead className="bg-gray-900/50 border-b border-gray-700">
                                <tr>
                                  <th className="text-left p-4 text-gray-400 font-medium text-sm">
                                    #
                                  </th>
                                  <th className="text-left p-4 text-gray-400 font-medium text-sm">
                                    Name
                                  </th>
                                  <th className="text-right p-4 text-gray-400 font-medium text-sm">
                                    Price
                                  </th>
                                  <th className="text-right p-4 text-gray-400 font-medium text-sm">
                                    24h %
                                  </th>
                                  <th className="text-right p-4 text-gray-400 font-medium text-sm">
                                    Market Cap
                                  </th>
                                  <th className="text-right p-4 text-gray-400 font-medium text-sm">
                                    Volume (24h)
                                  </th>
                                  <th className="text-right p-4 text-gray-400 font-medium text-sm">
                                    Chart
                                  </th>
                                </tr>
                              </thead>
                              <tbody>
                                {filteredData.slice(0, 10).map((crypto) => (
                                  <tr
                                    key={crypto.symbol}
                                    className="border-b border-gray-700/50 hover:bg-gray-800/30 transition-colors duration-200"
                                  >
                                    <td className="p-4">
                                      <div className="flex items-center">
                                        <span className="text-gray-400 text-sm font-mono">
                                          {crypto.rank}
                                        </span>
                                        {crypto.rank <= 3 && (
                                          <Star className="w-3 h-3 text-cyan-400 ml-2" />
                                        )}
                                      </div>
                                    </td>
                                    <td className="p-4">
                                      <div className="flex items-center space-x-3">
                                        <div className="w-8 h-8 bg-cyan-500/20 rounded-full flex items-center justify-center">
                                          <span className="text-cyan-400 text-xs font-bold">
                                            {crypto.symbol.slice(0, 2)}
                                          </span>
                                        </div>
                                        <div>
                                          <div className="text-white font-medium">
                                            {crypto.name}
                                          </div>
                                          <div className="text-gray-400 text-xs">
                                            {crypto.symbol}
                                          </div>
                                        </div>
                                      </div>
                                    </td>
                                    <td className="p-4 text-right">
                                      <span className="text-white font-mono">
                                        $
                                        {crypto.price < 1
                                          ? crypto.price.toFixed(4)
                                          : crypto.price.toLocaleString()}
                                      </span>
                                    </td>
                                    <td className="p-4 text-right">
                                      <div className="flex items-center justify-end">
                                        {crypto.changePercent24h >= 0 ? (
                                          <TrendingUp className="w-3 h-3 text-green-400 mr-1" />
                                        ) : (
                                          <TrendingDown className="w-3 h-3 text-red-400 mr-1" />
                                        )}
                                        <span
                                          className={`font-medium ${
                                            crypto.changePercent24h >= 0
                                              ? "text-green-400"
                                              : "text-red-400"
                                          }`}
                                        >
                                          {crypto.changePercent24h >= 0
                                            ? "+"
                                            : ""}
                                          {crypto.changePercent24h.toFixed(2)}%
                                        </span>
                                      </div>
                                    </td>
                                    <td className="p-4 text-right">
                                      <span className="text-white font-mono">
                                        {formatCurrency(crypto.marketCap)}
                                      </span>
                                    </td>
                                    <td className="p-4 text-right">
                                      <span className="text-white font-mono">
                                        {formatCurrency(crypto.volume24h)}
                                      </span>
                                    </td>
                                    <td className="p-4 text-right">
                                      <div
                                        className={`w-16 h-8 ${
                                          crypto.changePercent24h >= 0
                                            ? "text-green-400"
                                            : "text-red-400"
                                        }`}
                                      >
                                        <MiniChart data={crypto.sparkline} />
                                      </div>
                                    </td>
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>

                          {/* Mobile Card View */}
                          <div className="lg:hidden space-y-3 p-4">
                            {filteredData.slice(0, 10).map((crypto) => (
                              <Card
                                key={crypto.symbol}
                                className="bg-gray-700/50 border-gray-600 hover:bg-gray-700/70 transition-colors"
                              >
                                <CardContent className="p-4">
                                  <div className="flex items-center justify-between mb-3">
                                    <div className="flex items-center space-x-3">
                                      <div className="flex items-center">
                                        <span className="text-gray-400 text-xs font-mono mr-2">
                                          #{crypto.rank}
                                        </span>
                                        {crypto.rank <= 3 && (
                                          <Star className="w-3 h-3 text-cyan-400" />
                                        )}
                                      </div>
                                      <div className="w-8 h-8 bg-cyan-500/20 rounded-full flex items-center justify-center flex-shrink-0">
                                        <span className="text-cyan-400 text-xs font-bold">
                                          {crypto.symbol.slice(0, 2)}
                                        </span>
                                      </div>
                                      <div className="min-w-0">
                                        <div className="text-white font-medium truncate">
                                          {crypto.name}
                                        </div>
                                        <div className="text-gray-400 text-xs">
                                          {crypto.symbol}
                                        </div>
                                      </div>
                                    </div>
                                    <div className="text-right">
                                      <div className="text-white font-mono text-sm">
                                        $
                                        {crypto.price < 1
                                          ? crypto.price.toFixed(4)
                                          : crypto.price.toLocaleString()}
                                      </div>
                                      <div className="flex items-center justify-end mt-1">
                                        {crypto.changePercent24h >= 0 ? (
                                          <TrendingUp className="w-3 h-3 text-green-400 mr-1" />
                                        ) : (
                                          <TrendingDown className="w-3 h-3 text-red-400 mr-1" />
                                        )}
                                        <span
                                          className={`text-xs font-medium ${
                                            crypto.changePercent24h >= 0
                                              ? "text-green-400"
                                              : "text-red-400"
                                          }`}
                                        >
                                          {crypto.changePercent24h >= 0
                                            ? "+"
                                            : ""}
                                          {crypto.changePercent24h.toFixed(2)}%
                                        </span>
                                      </div>
                                    </div>
                                  </div>
                                  <div className="grid grid-cols-2 gap-3 text-xs">
                                    <div>
                                      <div className="text-gray-400">
                                        Market Cap
                                      </div>
                                      <div className="text-white font-mono">
                                        {formatCurrency(crypto.marketCap)}
                                      </div>
                                    </div>
                                    <div>
                                      <div className="text-gray-400">
                                        Volume (24h)
                                      </div>
                                      <div className="text-white font-mono">
                                        {formatCurrency(crypto.volume24h)}
                                      </div>
                                    </div>
                                  </div>
                                </CardContent>
                              </Card>
                            ))}
                          </div>
                          <div className="p-4 bg-gray-900/30 border-t border-gray-700 text-center">
                            <Link to="/market-data">
                              <Button className="bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 hover:bg-cyan-500 hover:text-black transition-all duration-300">
                                View All {marketData.length}+ Cryptocurrencies
                                <ArrowRight className="ml-2 h-4 w-4" />
                              </Button>
                            </Link>
                          </div>
                        </CardContent>
                      </Card>
                    </div>
                  </TabsContent>

                  <TabsContent value="advanced-charts">
                    <div className="space-y-6">
                      {/* Chart Controls */}
                      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                        <Select
                          value={selectedCrypto}
                          onValueChange={setSelectedCrypto}
                        >
                          <SelectTrigger className="bg-gray-700 border-gray-600">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent className="bg-gray-800 border-gray-700">
                            {marketData.slice(0, 10).map((crypto) => (
                              <SelectItem
                                key={crypto.symbol}
                                value={crypto.symbol}
                              >
                                <div className="flex items-center space-x-2">
                                  <span>{crypto.symbol}</span>
                                  <span className="text-gray-400">
                                    {crypto.name}
                                  </span>
                                </div>
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>

                        <Select
                          value={selectedTimeframe}
                          onValueChange={setSelectedTimeframe}
                        >
                          <SelectTrigger className="bg-gray-700 border-gray-600">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent className="bg-gray-800 border-gray-700">
                            {timeframes.map((timeframe) => (
                              <SelectItem
                                key={timeframe.id}
                                value={timeframe.id}
                              >
                                {timeframe.name}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>

                        <Button
                          variant="outline"
                          className="border-cyan-500/40 text-cyan-400"
                        >
                          <BarChart2 className="w-4 h-4 mr-2" />
                          Candlestick
                        </Button>

                        <Button
                          variant="outline"
                          className="border-cyan-500/40 text-cyan-400"
                        >
                          <Volume2 className="w-4 h-4 mr-2" />
                          Volume
                        </Button>

                        <Button
                          variant="outline"
                          className="border-cyan-500/40 text-cyan-400"
                        >
                          <Target className="w-4 h-4 mr-2" />
                          Indicators
                        </Button>
                      </div>

                      {/* Chart Display */}
                      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                        <div className="lg:col-span-3">
                          <Card className="bg-gray-800/50 border-gray-700">
                            <CardHeader>
                              <div className="flex items-center justify-between">
                                <CardTitle className="text-white">
                                  {selectedCrypto}/USDT Advanced Chart
                                </CardTitle>
                                <div className="flex items-center space-x-2">
                                  <Badge className="bg-cyan-500/20 text-cyan-400">
                                    {selectedTimeframe}
                                  </Badge>
                                  <Button
                                    variant="ghost"
                                    size="sm"
                                    className="text-gray-400"
                                  >
                                    <RefreshCw className="w-4 h-4" />
                                  </Button>
                                </div>
                              </div>
                            </CardHeader>
                            <CardContent>
                              <div className="h-96 bg-gray-900/50 rounded-lg border border-gray-700 flex items-center justify-center">
                                <div className="text-center">
                                  <BarChart3 className="w-16 h-16 text-gray-500 mx-auto mb-4" />
                                  <h3 className="text-white text-lg font-semibold mb-2">
                                    Advanced Trading Chart
                                  </h3>
                                  <p className="text-gray-400 mb-4">
                                    Professional candlestick chart with
                                    technical indicators
                                  </p>
                                  <div className="flex items-center justify-center space-x-4 text-sm text-gray-500">
                                    <div className="flex items-center">
                                      <div className="w-3 h-3 bg-green-400 rounded mr-2"></div>
                                      MACD: Bullish
                                    </div>
                                    <div className="flex items-center">
                                      <div className="w-3 h-3 bg-yellow-400 rounded mr-2"></div>
                                      RSI: 64.5
                                    </div>
                                    <div className="flex items-center">
                                      <div className="w-3 h-3 bg-blue-400 rounded mr-2"></div>
                                      Volume: High
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </CardContent>
                          </Card>
                        </div>

                        <div className="space-y-4">
                          {/* Technical Indicators */}
                          <Card className="bg-gray-800/50 border-gray-700">
                            <CardHeader>
                              <CardTitle className="text-white text-lg">
                                Technical Indicators
                              </CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-3">
                              <div className="flex justify-between">
                                <span className="text-gray-400">RSI (14):</span>
                                <span className="text-yellow-400">64.5</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-gray-400">MACD:</span>
                                <span className="text-green-400">Bullish</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-gray-400">SMA (20):</span>
                                <span className="text-white">$41,850</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-gray-400">SMA (50):</span>
                                <span className="text-white">$40,200</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-gray-400">
                                  Bollinger:
                                </span>
                                <span className="text-blue-400">Neutral</span>
                              </div>
                            </CardContent>
                          </Card>

                          {/* Price Levels */}
                          <Card className="bg-gray-800/50 border-gray-700">
                            <CardHeader>
                              <CardTitle className="text-white text-lg">
                                Key Levels
                              </CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-3">
                              <div className="flex justify-between">
                                <span className="text-gray-400">
                                  Resistance:
                                </span>
                                <span className="text-red-400">$45,000</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-gray-400">Support:</span>
                                <span className="text-green-400">$42,000</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-gray-400">24h High:</span>
                                <span className="text-white">$43,581</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-gray-400">24h Low:</span>
                                <span className="text-white">$41,203</span>
                              </div>
                            </CardContent>
                          </Card>

                          {/* Quick Actions */}
                          <Card className="bg-gray-800/50 border-gray-700">
                            <CardHeader>
                              <CardTitle className="text-white text-lg">
                                Quick Actions
                              </CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-2">
                              <Link to="/spot">
                                <Button className="w-full bg-green-600 hover:bg-green-700">
                                  Trade Now
                                </Button>
                              </Link>
                              <Button
                                variant="outline"
                                className="w-full border-cyan-500/40 text-cyan-400"
                              >
                                Set Price Alert
                              </Button>
                              <Button
                                variant="outline"
                                className="w-full border-gray-600 text-gray-300"
                              >
                                Add to Watchlist
                              </Button>
                            </CardContent>
                          </Card>
                        </div>
                      </div>
                    </div>
                  </TabsContent>

                  <TabsContent value="market-analysis">
                    <div className="space-y-6">
                      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                        {/* Market Overview */}
                        <div className="lg:col-span-2 space-y-6">
                          <Card className="bg-gray-800/50 border-gray-700">
                            <CardHeader>
                              <CardTitle className="text-white">
                                Market Overview & Analysis
                              </CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                <div className="bg-gray-700/50 rounded-lg p-3">
                                  <div className="text-gray-400 text-xs">
                                    Sentiment
                                  </div>
                                  <div className="text-green-400 font-bold">
                                    {marketAnalysis.sentiment}
                                  </div>
                                </div>
                                <div className="bg-gray-700/50 rounded-lg p-3">
                                  <div className="text-gray-400 text-xs">
                                    Trend
                                  </div>
                                  <div className="text-green-400 font-bold">
                                    {marketAnalysis.trend}
                                  </div>
                                </div>
                                <div className="bg-gray-700/50 rounded-lg p-3">
                                  <div className="text-gray-400 text-xs">
                                    Volatility
                                  </div>
                                  <div className="text-yellow-400 font-bold">
                                    {marketAnalysis.volatility}
                                  </div>
                                </div>
                                <div className="bg-gray-700/50 rounded-lg p-3">
                                  <div className="text-gray-400 text-xs">
                                    Confidence
                                  </div>
                                  <div className="text-cyan-400 font-bold">
                                    {marketAnalysis.confidence}%
                                  </div>
                                </div>
                              </div>

                              <div className="space-y-4">
                                <div>
                                  <h4 className="text-white font-semibold mb-2">
                                    Market Recommendation
                                  </h4>
                                  <div className="bg-green-500/20 border border-green-500/30 rounded-lg p-4">
                                    <div className="flex items-center space-x-2 mb-2">
                                      <CheckCircle className="w-5 h-5 text-green-400" />
                                      <span className="text-green-400 font-semibold">
                                        {marketAnalysis.recommendation}
                                      </span>
                                    </div>
                                    <p className="text-gray-300 text-sm">
                                      Current market conditions show bullish
                                      momentum with strong institutional
                                      support. Technical indicators suggest
                                      continued upward movement with moderate
                                      volatility expected.
                                    </p>
                                  </div>
                                </div>

                                <div>
                                  <h4 className="text-white font-semibold mb-2">
                                    Technical Analysis Summary
                                  </h4>
                                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                      <div className="flex justify-between">
                                        <span className="text-gray-400">
                                          RSI (14):
                                        </span>
                                        <span className="text-yellow-400">
                                          {
                                            marketAnalysis.technicalIndicators
                                              .rsi
                                          }
                                        </span>
                                      </div>
                                      <div className="flex justify-between">
                                        <span className="text-gray-400">
                                          MACD:
                                        </span>
                                        <span className="text-green-400">
                                          {
                                            marketAnalysis.technicalIndicators
                                              .macd
                                          }
                                        </span>
                                      </div>
                                      <div className="flex justify-between">
                                        <span className="text-gray-400">
                                          Bollinger:
                                        </span>
                                        <span className="text-blue-400">
                                          {
                                            marketAnalysis.technicalIndicators
                                              .bollinger
                                          }
                                        </span>
                                      </div>
                                    </div>
                                    <div className="space-y-2">
                                      <div className="flex justify-between">
                                        <span className="text-gray-400">
                                          SMA (20):
                                        </span>
                                        <span className="text-white">
                                          $
                                          {marketAnalysis.technicalIndicators.sma20.toLocaleString()}
                                        </span>
                                      </div>
                                      <div className="flex justify-between">
                                        <span className="text-gray-400">
                                          SMA (50):
                                        </span>
                                        <span className="text-white">
                                          $
                                          {marketAnalysis.technicalIndicators.sma50.toLocaleString()}
                                        </span>
                                      </div>
                                      <div className="flex justify-between">
                                        <span className="text-gray-400">
                                          Support:
                                        </span>
                                        <span className="text-green-400">
                                          $
                                          {marketAnalysis.keyLevels.support.toLocaleString()}
                                        </span>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </CardContent>
                          </Card>

                          {/* Market News */}
                          <Card className="bg-gray-800/50 border-gray-700">
                            <CardHeader>
                              <CardTitle className="text-white">
                                Market News & Insights
                              </CardTitle>
                            </CardHeader>
                            <CardContent>
                              <div className="space-y-4">
                                {marketNews.map((news) => (
                                  <div
                                    key={news.id}
                                    className="border-b border-gray-700/50 last:border-b-0 pb-4 last:pb-0"
                                  >
                                    <div className="flex items-start justify-between mb-2">
                                      <h4 className="text-white font-medium">
                                        {news.title}
                                      </h4>
                                      <Badge
                                        className={`ml-2 ${
                                          news.impact === "bullish"
                                            ? "bg-green-500/20 text-green-400"
                                            : news.impact === "bearish"
                                              ? "bg-red-500/20 text-red-400"
                                              : "bg-gray-500/20 text-gray-400"
                                        }`}
                                      >
                                        {news.impact}
                                      </Badge>
                                    </div>
                                    <p className="text-gray-400 text-sm mb-2">
                                      {news.summary}
                                    </p>
                                    <div className="flex items-center justify-between text-xs">
                                      <div className="flex items-center space-x-2">
                                        <Badge variant="secondary">
                                          {news.category}
                                        </Badge>
                                        <span className="text-gray-500">
                                          {news.source}
                                        </span>
                                      </div>
                                      <span className="text-gray-500">
                                        {news.time}
                                      </span>
                                    </div>
                                  </div>
                                ))}
                              </div>
                            </CardContent>
                          </Card>
                        </div>

                        {/* Sidebar */}
                        <div className="space-y-6">
                          {/* Fear & Greed Index */}
                          <Card className="bg-gray-800/50 border-gray-700">
                            <CardHeader>
                              <CardTitle className="text-white text-lg">
                                Fear & Greed Index
                              </CardTitle>
                            </CardHeader>
                            <CardContent className="text-center">
                              <div className="relative w-32 h-32 mx-auto mb-4">
                                <div className="absolute inset-0 rounded-full border-8 border-gray-700"></div>
                                <div
                                  className="absolute inset-0 rounded-full border-8 border-green-400"
                                  style={{
                                    clipPath: `polygon(50% 50%, 50% 0%, ${50 + globalStats.fearGreedIndex * 0.5}% 0%, 100% 50%, 50% 50%)`,
                                  }}
                                ></div>
                                <div className="absolute inset-0 flex items-center justify-center">
                                  <div>
                                    <div className="text-2xl font-bold text-green-400">
                                      {globalStats.fearGreedIndex}
                                    </div>
                                    <div className="text-xs text-gray-400">
                                      {globalStats.fearGreedLabel}
                                    </div>
                                  </div>
                                </div>
                              </div>
                              <p className="text-gray-400 text-sm">
                                Market sentiment is currently showing greed,
                                indicating bullish investor behavior.
                              </p>
                            </CardContent>
                          </Card>

                          {/* Top Movers */}
                          <Card className="bg-gray-800/50 border-gray-700">
                            <CardHeader>
                              <CardTitle className="text-white text-lg">
                                Top Movers (24h)
                              </CardTitle>
                            </CardHeader>
                            <CardContent>
                              <div className="space-y-3">
                                <div>
                                  <div className="text-green-400 text-sm font-medium mb-2">
                                    Gainers
                                  </div>
                                  {marketData
                                    .filter(
                                      (crypto) => crypto.changePercent24h > 0,
                                    )
                                    .slice(0, 3)
                                    .map((crypto) => (
                                      <div
                                        key={crypto.symbol}
                                        className="flex items-center justify-between"
                                      >
                                        <span className="text-white text-sm">
                                          {crypto.symbol}
                                        </span>
                                        <span className="text-green-400 text-sm">
                                          +{crypto.changePercent24h.toFixed(2)}%
                                        </span>
                                      </div>
                                    ))}
                                </div>
                                <div>
                                  <div className="text-red-400 text-sm font-medium mb-2">
                                    Losers
                                  </div>
                                  {marketData
                                    .filter(
                                      (crypto) => crypto.changePercent24h < 0,
                                    )
                                    .slice(0, 3)
                                    .map((crypto) => (
                                      <div
                                        key={crypto.symbol}
                                        className="flex items-center justify-between"
                                      >
                                        <span className="text-white text-sm">
                                          {crypto.symbol}
                                        </span>
                                        <span className="text-red-400 text-sm">
                                          {crypto.changePercent24h.toFixed(2)}%
                                        </span>
                                      </div>
                                    ))}
                                </div>
                              </div>
                            </CardContent>
                          </Card>

                          {/* Market Actions */}
                          <Card className="bg-gray-800/50 border-gray-700">
                            <CardHeader>
                              <CardTitle className="text-white text-lg">
                                Quick Actions
                              </CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-3">
                              <Link to="/spot">
                                <Button className="w-full bg-green-600 hover:bg-green-700">
                                  <TrendingUp className="w-4 h-4 mr-2" />
                                  Start Trading
                                </Button>
                              </Link>
                              <Link to="/p2p">
                                <Button className="w-full bg-blue-600 hover:bg-blue-700">
                                  <Globe className="w-4 h-4 mr-2" />
                                  P2P Trading
                                </Button>
                              </Link>
                              <Link to="/trading-bots">
                                <Button className="w-full bg-purple-600 hover:bg-purple-700">
                                  <Zap className="w-4 h-4 mr-2" />
                                  Trading Bots
                                </Button>
                              </Link>
                              <Link to="/market-data">
                                <Button
                                  variant="outline"
                                  className="w-full border-cyan-500/40 text-cyan-400"
                                >
                                  <BarChart3 className="w-4 h-4 mr-2" />
                                  Full Market Data
                                </Button>
                              </Link>
                            </CardContent>
                          </Card>
                        </div>
                      </div>
                    </div>
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>
          </div>
        </section>
      </div>
    </Layout>
  );
};

export default Market;
