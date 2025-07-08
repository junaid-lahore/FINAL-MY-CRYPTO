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
  TrendingUp,
  TrendingDown,
  Search,
  Star,
  BarChart3,
  Activity,
  DollarSign,
  Volume2,
  Clock,
  ArrowUpRight,
  ArrowDownRight,
  Filter,
  RefreshCw,
  Play,
  Pause,
  PieChart,
  Globe,
  Zap,
  Eye,
  Bell,
  Calculator,
  Target,
  AlertTriangle,
} from "lucide-react";

const MarketData = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("market_cap");
  const [activeTab, setActiveTab] = useState("all");
  const [watchlist, setWatchlist] = useState<string[]>([]);
  const [isRealTimeActive, setIsRealTimeActive] = useState(true);
  const [selectedTimeframe, setSelectedTimeframe] = useState("24h");

  // Enhanced cryptocurrency data with more currencies
  const [cryptoData, setCryptoData] = useState([
    {
      id: "bitcoin",
      symbol: "BTC",
      name: "Bitcoin",
      price: 43250.25,
      change_24h: 1247.89,
      change_percentage_24h: 3.2,
      market_cap: 848520000000,
      volume_24h: 18420000000,
      circulating_supply: 19654375,
      total_supply: 21000000,
      high_24h: 43850.12,
      low_24h: 41980.45,
      ath: 69045.0,
      ath_change_percentage: -37.41,
      market_cap_rank: 1,
      last_updated: new Date().toISOString(),
    },
    {
      id: "ethereum",
      symbol: "ETH",
      name: "Ethereum",
      price: 2745.8,
      change_24h: -44.32,
      change_percentage_24h: -1.6,
      market_cap: 330240000000,
      volume_24h: 12840000000,
      circulating_supply: 120280000,
      total_supply: null,
      high_24h: 2820.45,
      low_24h: 2698.12,
      ath: 4878.26,
      ath_change_percentage: -43.69,
      market_cap_rank: 2,
      last_updated: new Date().toISOString(),
    },
    {
      id: "tether",
      symbol: "USDT",
      name: "Tether",
      price: 1.0003,
      change_24h: 0.0003,
      change_percentage_24h: 0.03,
      market_cap: 75420000000,
      volume_24h: 28640000000,
      circulating_supply: 75400000000,
      total_supply: 75400000000,
      high_24h: 1.0008,
      low_24h: 0.9998,
      ath: 1.32,
      ath_change_percentage: -24.21,
      market_cap_rank: 3,
      last_updated: new Date().toISOString(),
    },
    {
      id: "bnb",
      symbol: "BNB",
      name: "BNB",
      price: 312.45,
      change_24h: 15.2,
      change_percentage_24h: 5.1,
      market_cap: 46840000000,
      volume_24h: 1240000000,
      circulating_supply: 149840000,
      total_supply: 200000000,
      high_24h: 318.92,
      low_24h: 295.14,
      ath: 686.31,
      ath_change_percentage: -54.46,
      market_cap_rank: 4,
      last_updated: new Date().toISOString(),
    },
    {
      id: "solana",
      symbol: "SOL",
      name: "Solana",
      price: 98.65,
      change_24h: 8.45,
      change_percentage_24h: 9.4,
      market_cap: 42820000000,
      volume_24h: 2140000000,
      circulating_supply: 434280000,
      total_supply: 587640000,
      high_24h: 102.85,
      low_24h: 89.42,
      ath: 259.96,
      ath_change_percentage: -62.05,
      market_cap_rank: 5,
      last_updated: new Date().toISOString(),
    },
    {
      id: "usd-coin",
      symbol: "USDC",
      name: "USD Coin",
      price: 1.0001,
      change_24h: 0.0001,
      change_percentage_24h: 0.01,
      market_cap: 28420000000,
      volume_24h: 4240000000,
      circulating_supply: 28420000000,
      total_supply: 28420000000,
      high_24h: 1.0005,
      low_24h: 0.9998,
      ath: 1.17,
      ath_change_percentage: -14.52,
      market_cap_rank: 6,
      last_updated: new Date().toISOString(),
    },
    {
      id: "cardano",
      symbol: "ADA",
      name: "Cardano",
      price: 0.485,
      change_24h: -0.025,
      change_percentage_24h: -4.9,
      market_cap: 17240000000,
      volume_24h: 524000000,
      circulating_supply: 35540000000,
      total_supply: 45000000000,
      high_24h: 0.524,
      low_24h: 0.478,
      ath: 3.1,
      ath_change_percentage: -84.35,
      market_cap_rank: 7,
      last_updated: new Date().toISOString(),
    },
    {
      id: "dogecoin",
      symbol: "DOGE",
      name: "Dogecoin",
      price: 0.08125,
      change_24h: 0.0045,
      change_percentage_24h: 5.86,
      market_cap: 11940000000,
      volume_24h: 684000000,
      circulating_supply: 147040000000,
      total_supply: null,
      high_24h: 0.0845,
      low_24h: 0.0765,
      ath: 0.7376,
      ath_change_percentage: -88.98,
      market_cap_rank: 8,
      last_updated: new Date().toISOString(),
    },
    {
      id: "avalanche-2",
      symbol: "AVAX",
      name: "Avalanche",
      price: 34.12,
      change_24h: 3.85,
      change_percentage_24h: 12.75,
      market_cap: 13240000000,
      volume_24h: 890000000,
      circulating_supply: 388200000,
      total_supply: 720000000,
      high_24h: 35.92,
      low_24h: 29.14,
      ath: 146.22,
      ath_change_percentage: -76.67,
      market_cap_rank: 9,
      last_updated: new Date().toISOString(),
    },
    {
      id: "polkadot",
      symbol: "DOT",
      name: "Polkadot",
      price: 7.23,
      change_24h: 0.15,
      change_percentage_24h: 2.1,
      market_cap: 9840000000,
      volume_24h: 184000000,
      circulating_supply: 1360000000,
      total_supply: null,
      high_24h: 7.45,
      low_24h: 6.98,
      ath: 55.0,
      ath_change_percentage: -86.85,
      market_cap_rank: 10,
      last_updated: new Date().toISOString(),
    },
    {
      id: "chainlink",
      symbol: "LINK",
      name: "Chainlink",
      price: 15.42,
      change_24h: 0.89,
      change_percentage_24h: 5.8,
      market_cap: 9240000000,
      volume_24h: 284000000,
      circulating_supply: 599000000,
      total_supply: 1000000000,
      high_24h: 15.98,
      low_24h: 14.52,
      ath: 52.7,
      ath_change_percentage: -70.74,
      market_cap_rank: 11,
      last_updated: new Date().toISOString(),
    },
    {
      id: "polygon",
      symbol: "MATIC",
      name: "Polygon",
      price: 0.89,
      change_24h: -0.02,
      change_percentage_24h: -2.2,
      market_cap: 8840000000,
      volume_24h: 365000000,
      circulating_supply: 9930000000,
      total_supply: 10000000000,
      high_24h: 0.92,
      low_24h: 0.86,
      ath: 2.92,
      ath_change_percentage: -69.52,
      market_cap_rank: 12,
      last_updated: new Date().toISOString(),
    },
  ]);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: amount < 1 ? 4 : 2,
      maximumFractionDigits: amount < 1 ? 4 : 2,
    }).format(amount);
  };

  const formatMarketCap = (amount: number) => {
    if (amount >= 1e12) return `$${(amount / 1e12).toFixed(2)}T`;
    if (amount >= 1e9) return `$${(amount / 1e9).toFixed(2)}B`;
    if (amount >= 1e6) return `$${(amount / 1e6).toFixed(2)}M`;
    return formatCurrency(amount);
  };

  const formatVolume = (amount: number) => {
    if (amount >= 1e9) return `$${(amount / 1e9).toFixed(2)}B`;
    if (amount >= 1e6) return `$${(amount / 1e6).toFixed(2)}M`;
    return formatCurrency(amount);
  };

  const toggleWatchlist = (symbol: string) => {
    setWatchlist((prev) =>
      prev.includes(symbol)
        ? prev.filter((s) => s !== symbol)
        : [...prev, symbol],
    );
  };

  const filteredData = cryptoData
    .filter(
      (crypto) =>
        crypto.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        crypto.symbol.toLowerCase().includes(searchQuery.toLowerCase()),
    )
    .filter((crypto) => {
      if (activeTab === "watchlist") return watchlist.includes(crypto.symbol);
      if (activeTab === "gainers") return crypto.change_percentage_24h > 0;
      if (activeTab === "losers") return crypto.change_percentage_24h < 0;
      if (activeTab === "defi")
        return ["UNI", "LINK", "AVAX", "DOT"].includes(crypto.symbol);
      if (activeTab === "stablecoins")
        return ["USDT", "USDC"].includes(crypto.symbol);
      return true;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case "price":
          return b.price - a.price;
        case "change":
          return b.change_percentage_24h - a.change_percentage_24h;
        case "volume":
          return b.volume_24h - a.volume_24h;
        default:
          return a.market_cap_rank - b.market_cap_rank;
      }
    });

  const marketStats = {
    totalMarketCap: cryptoData.reduce((sum, coin) => sum + coin.market_cap, 0),
    total24hVolume: cryptoData.reduce((sum, coin) => sum + coin.volume_24h, 0),
    btcDominance:
      ((cryptoData[0]?.market_cap || 0) /
        cryptoData.reduce((sum, coin) => sum + coin.market_cap, 0)) *
      100,
    activeCoins: cryptoData.length,
    marketCap24hChange: 2.15,
    fear_greed_index: 67,
  };

  // Enhanced real-time price updates
  useEffect(() => {
    if (!isRealTimeActive) return;

    const interval = setInterval(() => {
      setCryptoData((prevData) =>
        prevData.map((coin) => {
          const priceChange = (Math.random() - 0.5) * 0.002;
          const newPrice = coin.price * (1 + priceChange);
          const new24hChange =
            coin.change_percentage_24h + (Math.random() - 0.5) * 0.5;

          return {
            ...coin,
            price: newPrice,
            change_percentage_24h: new24hChange,
            change_24h: newPrice - newPrice / (1 + new24hChange / 100),
            last_updated: new Date().toISOString(),
          };
        }),
      );
    }, 2000);

    return () => clearInterval(interval);
  }, [isRealTimeActive]);

  return (
    <Layout>
      <div className="min-h-screen bg-gradient-to-br from-futuristic-black to-slate-900 text-slate-100">
        {/* Background Effects */}
        <div className="absolute inset-0 grid-pattern opacity-5"></div>

        <section className="py-4 sm:py-6 lg:py-8 relative z-10">
          <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-6 xl:px-8">
            {/* Enhanced Header */}
            <div className="mb-6 sm:mb-8">
              <div className="flex items-center space-x-1 sm:space-x-2 text-futuristic-text-muted mb-3 sm:mb-4 text-xs sm:text-sm overflow-x-auto">
                <Link
                  to="/"
                  className="hover:text-futuristic-cyan transition-colors whitespace-nowrap"
                >
                  Home
                </Link>
                <span>/</span>
                <span className="text-futuristic-text truncate">
                  Live Market Data
                </span>
              </div>

              <div className="flex flex-col space-y-4 lg:flex-row lg:items-center lg:justify-between lg:space-y-0">
                <div>
                  <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-futuristic-text mb-2">
                    Live{" "}
                    <span className="text-futuristic-cyan neon-text">
                      Market Data
                    </span>
                  </h1>
                  <p className="text-sm sm:text-base text-futuristic-text-muted mb-3 sm:mb-4">
                    Real-time cryptocurrency prices, market data, and
                    comprehensive analytics
                  </p>
                  <div className="flex flex-wrap items-center gap-2 sm:gap-4">
                    <Badge className="bg-futuristic-cyan/10 text-futuristic-cyan border-futuristic-cyan/30 text-xs">
                      <Activity className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2 animate-pulse" />
                      LIVE DATA
                    </Badge>
                    <Badge className="bg-green-500/10 text-green-400 border-green-500/30 text-xs">
                      Fear & Greed: {marketStats.fear_greed_index} (Greed)
                    </Badge>
                  </div>
                </div>
                <div className="flex items-center space-x-2 sm:space-x-3">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setIsRealTimeActive(!isRealTimeActive)}
                    className={`border-cyan-500/30 text-xs sm:text-sm h-8 sm:h-9 ${isRealTimeActive ? "text-green-400" : "text-slate-400"}`}
                  >
                    {isRealTimeActive ? (
                      <Pause className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2" />
                    ) : (
                      <Play className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2" />
                    )}
                    {isRealTimeActive ? "Live" : "Paused"}
                  </Button>
                  <Button
                    variant="outline"
                    className="border-cyan-500/30 text-cyan-400 hover:bg-cyan-500/10 text-xs sm:text-sm h-8 sm:h-9"
                  >
                    <RefreshCw className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2" />
                    <span className="hidden sm:inline">Refresh</span>
                  </Button>
                </div>
              </div>
            </div>

            {/* Enhanced Market Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4 lg:gap-6 mb-6 sm:mb-8">
              <Card className="bg-slate-900/50 border-slate-700/50 backdrop-blur-sm">
                <CardContent className="p-3 sm:p-4">
                  <div className="flex items-center space-x-1 sm:space-x-2 mb-2">
                    <DollarSign className="w-3 h-3 sm:w-4 sm:h-4 text-futuristic-cyan flex-shrink-0" />
                    <span className="text-futuristic-text-muted text-xs sm:text-sm truncate">
                      Market Cap
                    </span>
                  </div>
                  <div className="text-base sm:text-lg lg:text-xl font-bold text-futuristic-text truncate">
                    {formatMarketCap(marketStats.totalMarketCap)}
                  </div>
                  <div className="text-xs text-green-400 flex items-center mt-1">
                    <TrendingUp className="w-3 h-3 mr-1 flex-shrink-0" />+
                    {marketStats.marketCap24hChange}%
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-slate-900/50 border-slate-700/50 backdrop-blur-sm">
                <CardContent className="p-3 sm:p-4">
                  <div className="flex items-center space-x-1 sm:space-x-2 mb-2">
                    <Volume2 className="w-3 h-3 sm:w-4 sm:h-4 text-futuristic-cyan flex-shrink-0" />
                    <span className="text-futuristic-text-muted text-xs sm:text-sm truncate">
                      24h Volume
                    </span>
                  </div>
                  <div className="text-base sm:text-lg lg:text-xl font-bold text-futuristic-text truncate">
                    {formatVolume(marketStats.total24hVolume)}
                  </div>
                  <div className="text-xs text-futuristic-text-muted mt-1 truncate">
                    {marketStats.activeCoins} coins
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-slate-900/50 border-slate-700/50 backdrop-blur-sm">
                <CardContent className="p-3 sm:p-4">
                  <div className="flex items-center space-x-1 sm:space-x-2 mb-2">
                    <BarChart3 className="w-3 h-3 sm:w-4 sm:h-4 text-futuristic-cyan flex-shrink-0" />
                    <span className="text-futuristic-text-muted text-xs sm:text-sm truncate">
                      BTC Dominance
                    </span>
                  </div>
                  <div className="text-base sm:text-lg lg:text-xl font-bold text-futuristic-text">
                    {marketStats.btcDominance.toFixed(1)}%
                  </div>
                  <div className="text-xs text-futuristic-text-muted mt-1">
                    Market leader
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-slate-900/50 border-slate-700/50 backdrop-blur-sm col-span-2 sm:col-span-1">
                <CardContent className="p-3 sm:p-4">
                  <div className="flex items-center space-x-1 sm:space-x-2 mb-2">
                    <Globe className="w-3 h-3 sm:w-4 sm:h-4 text-futuristic-cyan flex-shrink-0" />
                    <span className="text-futuristic-text-muted text-xs sm:text-sm truncate">
                      Active Coins
                    </span>
                  </div>
                  <div className="text-base sm:text-lg lg:text-xl font-bold text-futuristic-text">
                    {marketStats.activeCoins.toLocaleString()}
                  </div>
                  <div className="text-xs text-futuristic-text-muted mt-1">
                    Tracked live
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-slate-900/50 border-slate-700/50 backdrop-blur-sm col-span-2 sm:col-span-2 lg:col-span-1">
                <CardContent className="p-3 sm:p-4">
                  <div className="flex items-center space-x-1 sm:space-x-2 mb-2">
                    <Target className="w-3 h-3 sm:w-4 sm:h-4 text-futuristic-cyan flex-shrink-0" />
                    <span className="text-futuristic-text-muted text-xs sm:text-sm truncate">
                      Fear & Greed
                    </span>
                  </div>
                  <div className="text-base sm:text-lg lg:text-xl font-bold text-green-400">
                    {marketStats.fear_greed_index}
                  </div>
                  <div className="text-xs text-green-400 mt-1">Greed</div>
                </CardContent>
              </Card>
            </div>

            {/* Enhanced Filters and Search */}
            <Card className="bg-slate-900/50 border-slate-700/50 backdrop-blur-sm mb-6 sm:mb-8">
              <CardContent className="p-4 sm:p-6">
                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
                    <div className="relative sm:col-span-2 lg:col-span-1">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-futuristic-text-muted" />
                      <Input
                        placeholder="Search crypto..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="pl-10 bg-futuristic-black border-futuristic-cyan/20 text-futuristic-text h-10 text-sm"
                      />
                    </div>

                    <Select value={sortBy} onValueChange={setSortBy}>
                      <SelectTrigger className="bg-futuristic-black border-futuristic-cyan/20 text-futuristic-text h-10 text-sm">
                        <SelectValue placeholder="Sort by" />
                      </SelectTrigger>
                      <SelectContent className="bg-futuristic-black border-futuristic-cyan/20">
                        <SelectItem value="market_cap">Market Cap</SelectItem>
                        <SelectItem value="price">Price</SelectItem>
                        <SelectItem value="change">24h Change</SelectItem>
                        <SelectItem value="volume">Volume</SelectItem>
                      </SelectContent>
                    </Select>

                    <Select
                      value={selectedTimeframe}
                      onValueChange={setSelectedTimeframe}
                    >
                      <SelectTrigger className="bg-futuristic-black border-futuristic-cyan/20 text-futuristic-text h-10 text-sm">
                        <SelectValue placeholder="Timeframe" />
                      </SelectTrigger>
                      <SelectContent className="bg-futuristic-black border-futuristic-cyan/20">
                        <SelectItem value="1h">1 Hour</SelectItem>
                        <SelectItem value="24h">24 Hours</SelectItem>
                        <SelectItem value="7d">7 Days</SelectItem>
                        <SelectItem value="30d">30 Days</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="flex flex-wrap gap-2 justify-center sm:justify-end">
                    <Button
                      variant="outline"
                      size="sm"
                      className="border-futuristic-cyan/30 text-futuristic-cyan hover:bg-futuristic-cyan/10 text-xs sm:text-sm h-8 sm:h-9"
                    >
                      <Calculator className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2" />
                      <span className="hidden sm:inline">Portfolio</span>
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      className="border-futuristic-cyan/30 text-futuristic-cyan hover:bg-futuristic-cyan/10 text-xs sm:text-sm h-8 sm:h-9"
                    >
                      <Bell className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2" />
                      <span className="hidden sm:inline">Alerts</span>
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Enhanced Market Tabs */}
            <Tabs
              value={activeTab}
              onValueChange={setActiveTab}
              className="mb-6 sm:mb-8"
            >
              <TabsList className="bg-futuristic-black border border-futuristic-cyan/20 w-full overflow-x-auto">
                <TabsTrigger
                  value="all"
                  className="data-[state=active]:bg-futuristic-cyan data-[state=active]:text-futuristic-black text-xs sm:text-sm flex-shrink-0"
                >
                  All Coins
                </TabsTrigger>
                <TabsTrigger
                  value="gainers"
                  className="data-[state=active]:bg-futuristic-cyan data-[state=active]:text-futuristic-black text-xs sm:text-sm flex-shrink-0"
                >
                  🚀 Gainers
                </TabsTrigger>
                <TabsTrigger
                  value="losers"
                  className="data-[state=active]:bg-futuristic-cyan data-[state=active]:text-futuristic-black text-xs sm:text-sm flex-shrink-0"
                >
                  📉 Losers
                </TabsTrigger>
                <TabsTrigger
                  value="defi"
                  className="data-[state=active]:bg-futuristic-cyan data-[state=active]:text-futuristic-black text-xs sm:text-sm flex-shrink-0"
                >
                  🔗 DeFi
                </TabsTrigger>
                <TabsTrigger
                  value="stablecoins"
                  className="data-[state=active]:bg-futuristic-cyan data-[state=active]:text-futuristic-black text-xs sm:text-sm flex-shrink-0"
                >
                  💰 Stable
                </TabsTrigger>
                <TabsTrigger
                  value="watchlist"
                  className="data-[state=active]:bg-futuristic-cyan data-[state=active]:text-futuristic-black text-xs sm:text-sm flex-shrink-0"
                >
                  ⭐ Watch ({watchlist.length})
                </TabsTrigger>
              </TabsList>

              <TabsContent value={activeTab} className="mt-4 sm:mt-6">
                {/* Enhanced Market Table */}
                <Card className="bg-slate-900/50 border-slate-700/50 backdrop-blur-sm">
                  <CardContent className="p-0">
                    {/* Desktop Table View */}
                    <div className="hidden lg:block">
                      {/* Enhanced Table Header */}
                      <div className="grid grid-cols-12 gap-4 p-4 border-b border-futuristic-cyan/20 bg-futuristic-black/30 text-futuristic-text-muted text-sm font-medium">
                        <div className="col-span-1">#</div>
                        <div className="col-span-3">Name</div>
                        <div className="col-span-2">Price</div>
                        <div className="col-span-2">24h Change</div>
                        <div className="col-span-2">Market Cap</div>
                        <div className="col-span-1">Volume</div>
                        <div className="col-span-1">Actions</div>
                      </div>

                      {/* Enhanced Table Body */}
                      <div className="divide-y divide-futuristic-cyan/10">
                        {filteredData.map((crypto, index) => (
                          <div
                            key={crypto.id}
                            className="grid grid-cols-12 gap-4 p-4 hover:bg-futuristic-black/20 transition-all duration-300 group"
                          >
                            <div className="col-span-1 text-futuristic-text-muted font-mono">
                              #{crypto.market_cap_rank}
                            </div>

                            <div className="col-span-3 flex items-center space-x-3">
                              <div className="relative">
                                <div className="w-10 h-10 bg-gradient-to-r from-futuristic-cyan/20 to-futuristic-purple/20 rounded-full flex items-center justify-center">
                                  <span className="text-futuristic-cyan font-semibold text-sm">
                                    {crypto.symbol}
                                  </span>
                                </div>
                                {isRealTimeActive && (
                                  <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                                )}
                              </div>
                              <div>
                                <div className="text-futuristic-text font-medium group-hover:text-futuristic-cyan transition-colors">
                                  {crypto.name}
                                </div>
                                <div className="text-futuristic-text-muted text-sm font-mono">
                                  {crypto.symbol}
                                </div>
                              </div>
                            </div>

                            <div className="col-span-2">
                              <div className="text-futuristic-text font-semibold font-mono">
                                {formatCurrency(crypto.price)}
                              </div>
                              <div className="text-futuristic-text-muted text-sm">
                                ATH: {formatCurrency(crypto.ath)}
                              </div>
                            </div>

                            <div className="col-span-2">
                              <div
                                className={`flex items-center font-semibold ${
                                  crypto.change_percentage_24h >= 0
                                    ? "text-green-400"
                                    : "text-red-400"
                                }`}
                              >
                                {crypto.change_percentage_24h >= 0 ? (
                                  <ArrowUpRight className="w-4 h-4 mr-1" />
                                ) : (
                                  <ArrowDownRight className="w-4 h-4 mr-1" />
                                )}
                                {Math.abs(crypto.change_percentage_24h).toFixed(
                                  2,
                                )}
                                %
                              </div>
                              <div className="text-futuristic-text-muted text-sm font-mono">
                                {crypto.change_24h >= 0 ? "+" : ""}
                                {formatCurrency(crypto.change_24h)}
                              </div>
                            </div>

                            <div className="col-span-2">
                              <div className="text-futuristic-text font-semibold">
                                {formatMarketCap(crypto.market_cap)}
                              </div>
                              <div className="text-futuristic-text-muted text-sm">
                                Supply:{" "}
                                {crypto.circulating_supply > 1e9
                                  ? `${(crypto.circulating_supply / 1e9).toFixed(1)}B`
                                  : `${(crypto.circulating_supply / 1e6).toFixed(1)}M`}
                              </div>
                            </div>

                            <div className="col-span-1">
                              <div className="text-futuristic-text font-medium">
                                {formatVolume(crypto.volume_24h)}
                              </div>
                            </div>

                            <div className="col-span-1 flex items-center space-x-1">
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => toggleWatchlist(crypto.symbol)}
                                className={`p-1 ${
                                  watchlist.includes(crypto.symbol)
                                    ? "text-yellow-400"
                                    : "text-futuristic-text-muted"
                                } hover:text-yellow-400`}
                              >
                                <Star
                                  className={`w-4 h-4 ${
                                    watchlist.includes(crypto.symbol)
                                      ? "fill-current"
                                      : ""
                                  }`}
                                />
                              </Button>
                              <Link to={`/spot`}>
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  className="p-1 text-futuristic-text-muted hover:text-futuristic-cyan opacity-0 group-hover:opacity-100 transition-all"
                                >
                                  <Zap className="w-4 h-4" />
                                </Button>
                              </Link>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Mobile Card View */}
                    <div className="lg:hidden space-y-3 p-4">
                      {filteredData.map((crypto, index) => (
                        <Card
                          key={crypto.id}
                          className="bg-slate-800/50 border-slate-600 hover:bg-slate-800/70 transition-colors"
                        >
                          <CardContent className="p-4">
                            <div className="flex items-center justify-between mb-3">
                              <div className="flex items-center space-x-3">
                                <div className="flex items-center">
                                  <span className="text-futuristic-text-muted text-xs font-mono mr-2">
                                    #{crypto.market_cap_rank}
                                  </span>
                                </div>
                                <div className="relative">
                                  <div className="w-8 h-8 bg-gradient-to-r from-futuristic-cyan/20 to-futuristic-purple/20 rounded-full flex items-center justify-center flex-shrink-0">
                                    <span className="text-futuristic-cyan font-semibold text-xs">
                                      {crypto.symbol}
                                    </span>
                                  </div>
                                  {isRealTimeActive && (
                                    <div className="absolute -top-1 -right-1 w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                                  )}
                                </div>
                                <div className="min-w-0">
                                  <div className="text-futuristic-text font-medium truncate text-sm">
                                    {crypto.name}
                                  </div>
                                  <div className="text-futuristic-text-muted text-xs font-mono">
                                    {crypto.symbol}
                                  </div>
                                </div>
                              </div>
                              <div className="text-right">
                                <div className="text-futuristic-text font-semibold font-mono text-sm">
                                  {formatCurrency(crypto.price)}
                                </div>
                                <div
                                  className={`flex items-center justify-end mt-1 text-xs font-semibold ${
                                    crypto.change_percentage_24h >= 0
                                      ? "text-green-400"
                                      : "text-red-400"
                                  }`}
                                >
                                  {crypto.change_percentage_24h >= 0 ? (
                                    <ArrowUpRight className="w-3 h-3 mr-1" />
                                  ) : (
                                    <ArrowDownRight className="w-3 h-3 mr-1" />
                                  )}
                                  {Math.abs(
                                    crypto.change_percentage_24h,
                                  ).toFixed(2)}
                                  %
                                </div>
                              </div>
                            </div>
                            <div className="grid grid-cols-2 gap-3 text-xs">
                              <div>
                                <div className="text-futuristic-text-muted">
                                  Market Cap
                                </div>
                                <div className="text-futuristic-text font-semibold">
                                  {formatMarketCap(crypto.market_cap)}
                                </div>
                              </div>
                              <div>
                                <div className="text-futuristic-text-muted">
                                  Volume (24h)
                                </div>
                                <div className="text-futuristic-text font-semibold">
                                  {formatVolume(crypto.volume_24h)}
                                </div>
                              </div>
                            </div>
                            <div className="flex items-center justify-between mt-3 pt-3 border-t border-slate-600">
                              <div className="text-xs text-futuristic-text-muted">
                                ATH: {formatCurrency(crypto.ath)}
                              </div>
                              <div className="flex items-center space-x-2">
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={() => toggleWatchlist(crypto.symbol)}
                                  className={`p-1 h-8 w-8 ${
                                    watchlist.includes(crypto.symbol)
                                      ? "text-yellow-400"
                                      : "text-futuristic-text-muted"
                                  } hover:text-yellow-400`}
                                >
                                  <Star
                                    className={`w-4 h-4 ${
                                      watchlist.includes(crypto.symbol)
                                        ? "fill-current"
                                        : ""
                                    }`}
                                  />
                                </Button>
                                <Link to={`/spot`}>
                                  <Button
                                    variant="ghost"
                                    size="sm"
                                    className="p-1 h-8 w-8 text-futuristic-text-muted hover:text-futuristic-cyan"
                                  >
                                    <Zap className="w-4 h-4" />
                                  </Button>
                                </Link>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {filteredData.length === 0 && (
                  <div className="text-center py-12">
                    <div className="text-futuristic-text-muted">
                      {activeTab === "watchlist"
                        ? "No coins in your watchlist yet. Click the star icon to add coins."
                        : "No cryptocurrencies found matching your search."}
                    </div>
                  </div>
                )}
              </TabsContent>
            </Tabs>

            {/* Enhanced Quick Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
              <Card className="bg-slate-900/50 border-slate-700/50 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-futuristic-text text-lg flex items-center">
                    <TrendingUp className="w-5 h-5 mr-2 text-green-400" />
                    Top Gainer (24h)
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {(() => {
                    const topGainer = cryptoData.reduce((max, coin) =>
                      coin.change_percentage_24h > max.change_percentage_24h
                        ? coin
                        : max,
                    );
                    return (
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="text-futuristic-text font-semibold">
                            {topGainer.name}
                          </div>
                          <div className="text-futuristic-text-muted text-sm">
                            {topGainer.symbol}
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-futuristic-text">
                            {formatCurrency(topGainer.price)}
                          </div>
                          <div className="text-green-400 font-semibold">
                            +{topGainer.change_percentage_24h.toFixed(2)}%
                          </div>
                        </div>
                      </div>
                    );
                  })()}
                </CardContent>
              </Card>

              <Card className="bg-slate-900/50 border-slate-700/50 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-futuristic-text text-lg flex items-center">
                    <TrendingDown className="w-5 h-5 mr-2 text-red-400" />
                    Top Loser (24h)
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {(() => {
                    const topLoser = cryptoData.reduce((min, coin) =>
                      coin.change_percentage_24h < min.change_percentage_24h
                        ? coin
                        : min,
                    );
                    return (
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="text-futuristic-text font-semibold">
                            {topLoser.name}
                          </div>
                          <div className="text-futuristic-text-muted text-sm">
                            {topLoser.symbol}
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-futuristic-text">
                            {formatCurrency(topLoser.price)}
                          </div>
                          <div className="text-red-400 font-semibold">
                            {topLoser.change_percentage_24h.toFixed(2)}%
                          </div>
                        </div>
                      </div>
                    );
                  })()}
                </CardContent>
              </Card>

              <Card className="bg-slate-900/50 border-slate-700/50 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-futuristic-text text-lg flex items-center">
                    <Volume2 className="w-5 h-5 mr-2 text-futuristic-cyan" />
                    Highest Volume
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {(() => {
                    const highestVolume = cryptoData.reduce((max, coin) =>
                      coin.volume_24h > max.volume_24h ? coin : max,
                    );
                    return (
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="text-futuristic-text font-semibold">
                            {highestVolume.name}
                          </div>
                          <div className="text-futuristic-text-muted text-sm">
                            {highestVolume.symbol}
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-futuristic-text">
                            {formatCurrency(highestVolume.price)}
                          </div>
                          <div className="text-futuristic-cyan font-semibold">
                            {formatVolume(highestVolume.volume_24h)}
                          </div>
                        </div>
                      </div>
                    );
                  })()}
                </CardContent>
              </Card>

              <Card className="bg-slate-900/50 border-slate-700/50 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-futuristic-text text-lg flex items-center">
                    <PieChart className="w-5 h-5 mr-2 text-futuristic-purple" />
                    Market Overview
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-futuristic-text-muted text-sm">
                        Market Cap
                      </span>
                      <span className="text-futuristic-text font-semibold">
                        {formatMarketCap(marketStats.totalMarketCap)}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-futuristic-text-muted text-sm">
                        24h Volume
                      </span>
                      <span className="text-futuristic-text font-semibold">
                        {formatVolume(marketStats.total24hVolume)}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-futuristic-text-muted text-sm">
                        BTC Dominance
                      </span>
                      <span className="text-futuristic-cyan font-semibold">
                        {marketStats.btcDominance.toFixed(1)}%
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
};

export default MarketData;
