import { useEffect, useState, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Activity,
  AlertCircle,
  ArrowDownRight,
  ArrowUpRight,
  BarChart3,
  Bell,
  Bitcoin,
  Command,
  Copy,
  CreditCard,
  DollarSign,
  Download,
  Eye,
  Filter,
  Globe,
  type LucideIcon,
  LineChart,
  Lock,
  MessageSquare,
  Mic,
  Moon,
  PieChart,
  Plus,
  RefreshCw,
  Search,
  Send,
  Settings,
  Shield,
  Star,
  Sun,
  Target,
  Terminal,
  TrendingDown,
  TrendingUp,
  Users,
  Wallet,
  Zap,
  Volume2,
  ExternalLink,
  Minus,
  Clock,
  Database,
  Radio,
  CircleOff,
  Cpu,
  HardDrive,
  Wifi,
  Hexagon,
} from "lucide-react";

const Dashboard = () => {
  const navigate = useNavigate();
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [portfolioValue, setPortfolioValue] = useState(125847.32);
  const [totalGain, setTotalGain] = useState(18420.84);
  const [gainPercentage, setGainPercentage] = useState(17.12);
  const [currentTime, setCurrentTime] = useState(new Date());
  const [isLoading, setIsLoading] = useState(true);
  const [selectedAsset, setSelectedAsset] = useState("BTC");
  const [tradeAmount, setTradeAmount] = useState("");
  const [tradeAction, setTradeAction] = useState("buy");
  const [orderType, setOrderType] = useState("market");

  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Mock user data
  const user = {
    name: "John Doe",
    email: "john.doe@example.com",
    avatar:
      "https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg",
    joinedDate: "March 2024",
    verified: true,
    vipLevel: "Gold",
    tradingVolume: "2.4M",
  };

  // Simulate data loading
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  // Update time
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  // Mock crypto holdings with real-time updates
  const [holdings, setHoldings] = useState([
    {
      symbol: "BTC",
      name: "Bitcoin",
      amount: 2.45,
      value: 105862.5,
      price: 43250.25,
      change24h: 3.2,
      changePercent: 7.9,
      allocation: 84.1,
      volume24h: "28.5B",
      marketCap: "845.2B",
    },
    {
      symbol: "ETH",
      name: "Ethereum",
      amount: 5.8,
      value: 15925.64,
      price: 2745.8,
      change24h: -45.3,
      changePercent: -1.6,
      allocation: 12.7,
      volume24h: "12.8B",
      marketCap: "329.1B",
    },
    {
      symbol: "USDT",
      name: "Tether",
      amount: 3200,
      value: 3200.96,
      price: 1.0003,
      change24h: 0.0003,
      changePercent: 0.03,
      allocation: 2.5,
      volume24h: "45.2B",
      marketCap: "95.8B",
    },
    {
      symbol: "SOL",
      name: "Solana",
      amount: 8.5,
      value: 838.53,
      price: 98.65,
      change24h: 8.45,
      changePercent: 9.4,
      allocation: 0.7,
      volume24h: "3.2B",
      marketCap: "45.1B",
    },
  ]);

  // Market data for popular cryptocurrencies
  const marketData = [
    { symbol: "BTC/USDT", price: 43250.25, change: 7.9, volume: "28.5B" },
    { symbol: "ETH/USDT", price: 2745.8, change: -1.6, volume: "12.8B" },
    { symbol: "SOL/USDT", price: 98.65, change: 9.4, volume: "3.2B" },
    { symbol: "ADA/USDT", price: 0.485, change: -4.9, volume: "1.8B" },
    { symbol: "DOT/USDT", price: 7.23, change: 2.1, volume: "890M" },
    { symbol: "LINK/USDT", price: 15.42, change: 5.8, volume: "1.2B" },
    { symbol: "AVAX/USDT", price: 34.12, change: 12.3, volume: "890M" },
    { symbol: "MATIC/USDT", price: 0.89, change: -2.1, volume: "650M" },
  ];

  // Recent transactions
  const recentTransactions = [
    {
      id: 1,
      type: "buy",
      asset: "BTC",
      amount: 0.25,
      price: 43250.25,
      total: 10812.56,
      timestamp: "2025-01-15T14:30:00Z",
      status: "completed",
      fee: 10.81,
    },
    {
      id: 2,
      type: "sell",
      asset: "ETH",
      amount: 1.5,
      price: 2745.8,
      total: 4118.7,
      timestamp: "2025-01-15T12:15:00Z",
      status: "completed",
      fee: 4.12,
    },
    {
      id: 3,
      type: "buy",
      asset: "SOL",
      amount: 10,
      price: 98.65,
      total: 986.5,
      timestamp: "2025-01-15T09:45:00Z",
      status: "completed",
      fee: 0.99,
    },
  ];

  // Mock news
  const news = [
    {
      title: "Bitcoin Reaches New Weekly High",
      summary:
        "BTC breaks resistance at $43,000 amid institutional buying pressure",
      time: "2 hours ago",
      category: "Market",
      impact: "bullish",
    },
    {
      title: "Ethereum 2.0 Staking Rewards Increase",
      summary: "New protocol upgrade boosts staking yields to 5.2% annually",
      time: "4 hours ago",
      category: "Technology",
      impact: "bullish",
    },
    {
      title: "Major Bank Adopts Cryptocurrency",
      summary: "JPMorgan announces comprehensive crypto custody services",
      time: "6 hours ago",
      category: "Adoption",
      impact: "bullish",
    },
  ];

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      setHoldings((prevHoldings) =>
        prevHoldings.map((holding) => ({
          ...holding,
          price: holding.price + (Math.random() - 0.5) * holding.price * 0.001,
          changePercent: holding.changePercent + (Math.random() - 0.5) * 0.5,
        })),
      );

      setPortfolioValue((prev) => prev + (Math.random() - 0.5) * 100);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  // Particle effect
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;

    const particles: Particle[] = [];
    const particleCount = 100;

    class Particle {
      x: number;
      y: number;
      size: number;
      speedX: number;
      speedY: number;
      color: string;

      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 3 + 1;
        this.speedX = (Math.random() - 0.5) * 0.5;
        this.speedY = (Math.random() - 0.5) * 0.5;
        this.color = `rgba(${Math.floor(Math.random() * 100) + 100}, ${Math.floor(Math.random() * 100) + 150}, ${Math.floor(Math.random() * 55) + 200}, ${Math.random() * 0.5 + 0.2})`;
      }

      update() {
        this.x += this.speedX;
        this.y += this.speedY;

        if (this.x > canvas.width) this.x = 0;
        if (this.x < 0) this.x = canvas.width;
        if (this.y > canvas.height) this.y = 0;
        if (this.y < 0) this.y = canvas.height;
      }

      draw() {
        if (!ctx) return;
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle());
    }

    function animate() {
      if (!ctx || !canvas) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (const particle of particles) {
        particle.update();
        particle.draw();
      }

      requestAnimationFrame(animate);
    }

    animate();

    const handleResize = () => {
      if (!canvas) return;
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  // Toggle theme
  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };

  // Format time
  const formatTime = (date: Date) => {
    return date.toLocaleTimeString("en-US", {
      hour12: false,
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });
  };

  // Format date
  const formatDate = (date: Date) => {
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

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

  const handleTrade = () => {
    if (!tradeAmount || isNaN(Number(tradeAmount))) {
      alert("Please enter a valid amount");
      return;
    }

    const amount = Number(tradeAmount);
    const selectedCrypto = holdings.find((h) => h.symbol === selectedAsset);
    if (!selectedCrypto) return;

    const total = amount * selectedCrypto.price;

    alert(
      `${tradeAction.toUpperCase()} Order Placed:\n${amount} ${selectedAsset} at $${selectedCrypto.price}\nTotal: ${formatCurrency(total)}`,
    );
    setTradeAmount("");
  };

  return (
    <Layout>
      <div className="min-h-screen bg-gradient-to-br from-futuristic-black to-slate-900 text-slate-100 relative overflow-hidden">
        {/* Background particle effect */}
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full opacity-30"
        />

        {/* Loading overlay */}
        {isLoading && (
          <div className="absolute inset-0 bg-black/80 flex items-center justify-center z-50">
            <div className="flex flex-col items-center">
              <div className="relative w-24 h-24">
                <div className="absolute inset-0 border-4 border-cyan-500/30 rounded-full animate-ping"></div>
                <div className="absolute inset-2 border-4 border-t-cyan-500 border-r-transparent border-b-transparent border-l-transparent rounded-full animate-spin"></div>
                <div className="absolute inset-4 border-4 border-r-futuristic-purple border-t-transparent border-b-transparent border-l-transparent rounded-full animate-spin-slower"></div>
                <div className="absolute inset-6 border-4 border-b-blue-500 border-t-transparent border-r-transparent border-l-transparent rounded-full animate-spin-slower"></div>
                <div className="absolute inset-8 border-4 border-l-green-500 border-t-transparent border-r-transparent border-b-transparent rounded-full animate-spin"></div>
              </div>
              <div className="mt-4 text-cyan-500 font-mono text-sm tracking-wider">
                CRYPTO DASHBOARD LOADING
              </div>
            </div>
          </div>
        )}

        <div className="container mx-auto p-4 relative z-10">
          {/* Header */}
          <header className="flex items-center justify-between py-4 border-b border-slate-700/50 mb-6">
            <div className="flex items-center space-x-2">
              <div className="relative">
                <TrendingUp className="h-8 w-8 text-cyan-500 transition-all duration-300" />
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                MY CRYPTO TRADING
              </span>
            </div>

            <div className="flex items-center space-x-6">
              <div className="hidden md:flex items-center space-x-1 bg-slate-800/50 rounded-full px-3 py-1.5 border border-slate-700/50 backdrop-blur-sm">
                <Search className="h-4 w-4 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search cryptocurrencies..."
                  className="bg-transparent border-none focus:outline-none text-sm w-40 placeholder:text-slate-500"
                />
              </div>

              <div className="flex items-center space-x-3">
                <TooltipProvider>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="relative text-slate-400 hover:text-slate-100"
                      >
                        <Bell className="h-5 w-5" />
                        <span className="absolute -top-1 -right-1 h-2 w-2 bg-cyan-500 rounded-full animate-pulse"></span>
                      </Button>
                    </TooltipTrigger>
                    <TooltipContent>
                      <p>Notifications</p>
                    </TooltipContent>
                  </Tooltip>
                </TooltipProvider>

                <TooltipProvider>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={toggleTheme}
                        className="text-slate-400 hover:text-slate-100"
                      >
                        {theme === "dark" ? (
                          <Moon className="h-5 w-5" />
                        ) : (
                          <Sun className="h-5 w-5" />
                        )}
                      </Button>
                    </TooltipTrigger>
                    <TooltipContent>
                      <p>Toggle theme</p>
                    </TooltipContent>
                  </Tooltip>
                </TooltipProvider>

                <Avatar>
                  <AvatarImage src={user.avatar} alt="User" />
                  <AvatarFallback className="bg-slate-700 text-cyan-500">
                    {user.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </AvatarFallback>
                </Avatar>
              </div>
            </div>
          </header>

          {/* Main content */}
          <div className="grid grid-cols-12 gap-6">
            {/* Sidebar */}
            <div className="col-span-12 md:col-span-3 lg:col-span-2">
              <Card className="bg-slate-900/50 border-slate-700/50 backdrop-blur-sm h-full">
                <CardContent className="p-4">
                  <nav className="space-y-2">
                    <NavItem icon={Command} label="Dashboard" active />
                    <NavItem icon={Wallet} label="Assets" href="/assets" />
                    <NavItem
                      icon={Activity}
                      label="Overview"
                      href="/overview"
                    />
                    <NavItem icon={BarChart3} label="Spot" href="/spot" />
                    <NavItem icon={Target} label="Margin" href="/margin" />
                    <NavItem icon={Globe} label="P2P" href="/p2p" />
                    <NavItem
                      icon={TrendingUp}
                      label="Copy Trading"
                      href="/features/copy-trading"
                    />
                    <NavItem
                      icon={MessageSquare}
                      label="Trading Bots"
                      href="/trading-bots"
                    />
                    <NavItem
                      icon={Shield}
                      label="Security"
                      href="/features/security"
                    />
                    <NavItem
                      icon={Settings}
                      label="Settings"
                      href="/settings"
                    />
                  </nav>

                  <div className="mt-8 pt-6 border-t border-slate-700/50">
                    <div className="text-xs text-slate-500 mb-2 font-mono">
                      PORTFOLIO STATUS
                    </div>
                    <div className="space-y-3">
                      <StatusItem
                        label="Total Value"
                        value={Math.round((portfolioValue / 150000) * 100)}
                        color="cyan"
                      />
                      <StatusItem
                        label="Performance"
                        value={Math.round(gainPercentage + 25)}
                        color="green"
                      />
                      <StatusItem label="Risk Level" value={35} color="blue" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Main dashboard */}
            <div className="col-span-12 md:col-span-9 lg:col-span-7">
              <div className="grid gap-6">
                {/* Portfolio overview */}
                <Card className="bg-slate-900/50 border-slate-700/50 backdrop-blur-sm overflow-hidden">
                  <CardHeader className="border-b border-slate-700/50 pb-3">
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-slate-100 flex items-center">
                        <PieChart className="mr-2 h-5 w-5 text-cyan-500" />
                        Portfolio Overview
                      </CardTitle>
                      <div className="flex items-center space-x-2">
                        <Badge
                          variant="outline"
                          className="bg-slate-800/50 text-cyan-400 border-cyan-500/50 text-xs"
                        >
                          <div className="h-1.5 w-1.5 rounded-full bg-cyan-500 mr-1 animate-pulse"></div>
                          LIVE
                        </Badge>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8 text-slate-400"
                        >
                          <RefreshCw className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="p-6">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                      <MetricCard
                        title="Total Balance"
                        value={portfolioValue}
                        icon={Wallet}
                        trend="up"
                        color="cyan"
                        detail={`+${gainPercentage.toFixed(2)}% (24h)`}
                        isCurrency={true}
                      />
                      <MetricCard
                        title="24h P&L"
                        value={2847.32}
                        icon={TrendingUp}
                        trend="up"
                        color="green"
                        detail="+2.31% today"
                        isCurrency={true}
                      />
                      <MetricCard
                        title="Available"
                        value={8420.15}
                        icon={DollarSign}
                        trend="stable"
                        color="blue"
                        detail="Ready to trade"
                        isCurrency={true}
                      />
                    </div>

                    {/* Holdings Table */}
                    <div className="mt-8">
                      <div className="flex items-center justify-between mb-4">
                        <h3 className="text-lg font-semibold text-slate-100">
                          Your Holdings
                        </h3>
                        <Link to="/assets">
                          <Button
                            variant="outline"
                            size="sm"
                            className="border-cyan-500/30 text-cyan-400 hover:bg-cyan-500/10"
                          >
                            <Eye className="w-4 h-4 mr-2" />
                            View All
                          </Button>
                        </Link>
                      </div>

                      <div className="bg-slate-800/30 rounded-lg border border-slate-700/50 overflow-hidden">
                        <div className="grid grid-cols-12 text-xs text-slate-400 p-3 border-b border-slate-700/50 bg-slate-800/50">
                          <div className="col-span-3">Asset</div>
                          <div className="col-span-2">Price</div>
                          <div className="col-span-2">24h Change</div>
                          <div className="col-span-2">Holdings</div>
                          <div className="col-span-2">Value</div>
                          <div className="col-span-1">Action</div>
                        </div>

                        <div className="divide-y divide-slate-700/30">
                          {holdings.map((holding, index) => (
                            <HoldingRow key={index} holding={holding} />
                          ))}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Market Overview */}
                <Card className="bg-slate-900/50 border-slate-700/50 backdrop-blur-sm">
                  <CardHeader className="pb-2">
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-slate-100 flex items-center text-base">
                        <Globe className="mr-2 h-5 w-5 text-blue-500" />
                        Market Overview
                      </CardTitle>
                      <Link
                        to="/market-data"
                        className="text-cyan-400 hover:text-cyan-300 text-sm"
                      >
                        View All Markets{" "}
                        <ExternalLink className="w-4 h-4 inline ml-1" />
                      </Link>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {marketData.slice(0, 6).map((market, index) => (
                        <div
                          key={index}
                          className="flex items-center justify-between p-3 bg-slate-800/30 rounded-lg hover:bg-slate-800/50 transition-colors cursor-pointer"
                        >
                          <div>
                            <div className="text-slate-100 font-medium text-sm">
                              {market.symbol}
                            </div>
                            <div className="text-slate-400 text-xs">
                              Vol: {market.volume}
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="text-slate-100 font-semibold text-sm">
                              $
                              {formatNumber(
                                market.price,
                                market.price < 1 ? 4 : 2,
                              )}
                            </div>
                            <div
                              className={`text-xs flex items-center ${market.change >= 0 ? "text-green-400" : "text-red-400"}`}
                            >
                              {market.change >= 0 ? (
                                <TrendingUp className="w-3 h-3 mr-1" />
                              ) : (
                                <TrendingDown className="w-3 h-3 mr-1" />
                              )}
                              {Math.abs(market.change)}%
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {/* Trading Interface */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Quick Trade */}
                  <Card className="bg-slate-900/50 border-slate-700/50 backdrop-blur-sm">
                    <CardHeader className="pb-2">
                      <CardTitle className="text-slate-100 flex items-center text-base">
                        <Zap className="mr-2 h-5 w-5 text-cyan-500" />
                        Quick Trade
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      {/* Buy/Sell Toggle */}
                      <div className="flex bg-slate-800 rounded-lg p-1">
                        <Button
                          variant={tradeAction === "buy" ? "default" : "ghost"}
                          size="sm"
                          className={`flex-1 ${tradeAction === "buy" ? "bg-green-600 hover:bg-green-700" : "text-slate-300"}`}
                          onClick={() => setTradeAction("buy")}
                        >
                          Buy
                        </Button>
                        <Button
                          variant={tradeAction === "sell" ? "default" : "ghost"}
                          size="sm"
                          className={`flex-1 ${tradeAction === "sell" ? "bg-red-600 hover:bg-red-700" : "text-slate-300"}`}
                          onClick={() => setTradeAction("sell")}
                        >
                          Sell
                        </Button>
                      </div>

                      {/* Asset Selection */}
                      <div className="space-y-2">
                        <Label className="text-slate-300 text-xs">Asset</Label>
                        <Select
                          value={selectedAsset}
                          onValueChange={setSelectedAsset}
                        >
                          <SelectTrigger className="bg-slate-800 border-slate-700">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent className="bg-slate-800 border-slate-700">
                            {holdings.map((holding) => (
                              <SelectItem
                                key={holding.symbol}
                                value={holding.symbol}
                              >
                                <div className="flex items-center space-x-2">
                                  <span>{holding.symbol}</span>
                                  <span className="text-slate-400">
                                    ${formatNumber(holding.price)}
                                  </span>
                                </div>
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>

                      {/* Amount */}
                      <div className="space-y-2">
                        <Label className="text-slate-300 text-xs">Amount</Label>
                        <Input
                          type="number"
                          placeholder="0.00"
                          value={tradeAmount}
                          onChange={(e) => setTradeAmount(e.target.value)}
                          className="bg-slate-800 border-slate-700 text-slate-100"
                        />
                      </div>

                      {/* Trade Button */}
                      <Button
                        onClick={handleTrade}
                        className={`w-full ${
                          tradeAction === "buy"
                            ? "bg-green-600 hover:bg-green-700"
                            : "bg-red-600 hover:bg-red-700"
                        }`}
                      >
                        {tradeAction === "buy" ? "Buy" : "Sell"} {selectedAsset}
                      </Button>
                    </CardContent>
                  </Card>

                  {/* Recent Activity */}
                  <Card className="bg-slate-900/50 border-slate-700/50 backdrop-blur-sm">
                    <CardHeader className="pb-2">
                      <CardTitle className="text-slate-100 flex items-center text-base">
                        <Clock className="mr-2 h-5 w-5 text-futuristic-purple" />
                        Recent Activity
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        {recentTransactions.map((tx) => (
                          <div
                            key={tx.id}
                            className="flex items-center space-x-3 p-2 bg-slate-800/30 rounded"
                          >
                            <div
                              className={`w-8 h-8 rounded-full flex items-center justify-center ${
                                tx.type === "buy"
                                  ? "bg-green-500/20 text-green-400"
                                  : "bg-red-500/20 text-red-400"
                              }`}
                            >
                              {tx.type === "buy" ? (
                                <Plus className="w-4 h-4" />
                              ) : (
                                <Minus className="w-4 h-4" />
                              )}
                            </div>
                            <div className="flex-1">
                              <div className="text-slate-100 font-medium text-sm capitalize">
                                {tx.type} {tx.asset}
                              </div>
                              <div className="text-slate-400 text-xs">
                                {new Date(tx.timestamp).toLocaleTimeString()}
                              </div>
                            </div>
                            <div className="text-right">
                              <div className="text-slate-100 font-semibold text-sm">
                                {tx.amount} {tx.asset}
                              </div>
                              <div className="text-slate-400 text-xs">
                                ${formatNumber(tx.total)}
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>

            {/* Right sidebar */}
            <div className="col-span-12 lg:col-span-3">
              <div className="grid gap-6">
                {/* System time */}
                <Card className="bg-slate-900/50 border-slate-700/50 backdrop-blur-sm overflow-hidden">
                  <CardContent className="p-0">
                    <div className="bg-gradient-to-br from-slate-800 to-slate-900 p-6 border-b border-slate-700/50">
                      <div className="text-center">
                        <div className="text-xs text-slate-500 mb-1 font-mono">
                          MARKET TIME
                        </div>
                        <div className="text-3xl font-mono text-cyan-400 mb-1">
                          {formatTime(currentTime)}
                        </div>
                        <div className="text-sm text-slate-400">
                          {formatDate(currentTime)}
                        </div>
                      </div>
                    </div>
                    <div className="p-4">
                      <div className="grid grid-cols-1 gap-3">
                        <div className="bg-slate-800/50 rounded-md p-3 border border-slate-700/50">
                          <div className="text-xs text-slate-500 mb-1">
                            Market Status
                          </div>
                          <div className="text-sm font-mono text-green-400">
                            24/7 OPEN
                          </div>
                        </div>
                        <div className="bg-slate-800/50 rounded-md p-3 border border-slate-700/50">
                          <div className="text-xs text-slate-500 mb-1">
                            Next Update
                          </div>
                          <div className="text-sm font-mono text-slate-200">
                            Real-time
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Quick actions */}
                <Card className="bg-slate-900/50 border-slate-700/50 backdrop-blur-sm">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-slate-100 text-base">
                      Quick Actions
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 gap-3">
                      <ActionButton
                        icon={Plus}
                        label="Deposit"
                        href="/deposit"
                      />
                      <ActionButton
                        icon={Send}
                        label="Withdraw"
                        href="/withdraw"
                      />
                      <ActionButton
                        icon={Copy}
                        label="Copy Trade"
                        href="/features/copy-trading"
                      />
                      <ActionButton
                        icon={BarChart3}
                        label="Analyze"
                        href="/analyze"
                      />
                    </div>
                  </CardContent>
                </Card>

                {/* Market News */}
                <Card className="bg-slate-900/50 border-slate-700/50 backdrop-blur-sm">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-slate-100 text-base flex items-center">
                      <Bell className="mr-2 h-5 w-5 text-cyan-500" />
                      Market News
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {news.map((item, index) => (
                        <div
                          key={index}
                          className="p-2 bg-slate-800/30 rounded hover:bg-slate-800/50 transition-colors cursor-pointer"
                        >
                          <div className="text-slate-100 font-medium text-sm mb-1">
                            {item.title}
                          </div>
                          <div className="text-slate-400 text-xs mb-2">
                            {item.summary}
                          </div>
                          <div className="flex items-center justify-between">
                            <Badge variant="outline" className="text-xs">
                              {item.category}
                            </Badge>
                            <span className="text-slate-500 text-xs">
                              {item.time}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {/* Portfolio Allocation */}
                <Card className="bg-slate-900/50 border-slate-700/50 backdrop-blur-sm">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-slate-100 text-base">
                      Portfolio Allocation
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {holdings.map((holding, index) => (
                        <div key={index}>
                          <div className="flex items-center justify-between mb-1">
                            <div className="flex items-center space-x-2">
                              <div className="w-3 h-3 bg-cyan-500 rounded-sm"></div>
                              <span className="text-slate-300 font-medium text-sm">
                                {holding.symbol}
                              </span>
                            </div>
                            <span className="text-slate-300 text-sm">
                              {holding.allocation.toFixed(1)}%
                            </span>
                          </div>
                          <Progress
                            value={holding.allocation}
                            className="h-2 bg-slate-800"
                          >
                            <div
                              className="h-full bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full"
                              style={{ width: `${holding.allocation}%` }}
                            />
                          </Progress>
                        </div>
                      ))}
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

// Component for nav items
function NavItem({
  icon: Icon,
  label,
  active,
  href,
}: {
  icon: LucideIcon;
  label: string;
  active?: boolean;
  href?: string;
}) {
  if (href) {
    return (
      <Link to={href}>
        <Button
          variant="ghost"
          className={`w-full justify-start ${active ? "bg-slate-800/70 text-cyan-400" : "text-slate-400 hover:text-slate-100"}`}
        >
          <Icon className="mr-2 h-4 w-4" />
          {label}
        </Button>
      </Link>
    );
  }

  return (
    <Button
      variant="ghost"
      className={`w-full justify-start ${active ? "bg-slate-800/70 text-cyan-400" : "text-slate-400 hover:text-slate-100"}`}
    >
      <Icon className="mr-2 h-4 w-4" />
      {label}
    </Button>
  );
}

// Component for status items
function StatusItem({
  label,
  value,
  color,
}: {
  label: string;
  value: number;
  color: string;
}) {
  const getColor = () => {
    switch (color) {
      case "cyan":
        return "from-cyan-500 to-blue-500";
      case "green":
        return "from-green-500 to-emerald-500";
      case "blue":
        return "from-blue-500 to-indigo-500";
      case "purple":
        return "from-purple-500 to-pink-500";
      default:
        return "from-cyan-500 to-blue-500";
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-1">
        <div className="text-xs text-slate-400">{label}</div>
        <div className="text-xs text-slate-400">{value}%</div>
      </div>
      <div className="h-1.5 bg-slate-800 rounded-full overflow-hidden">
        <div
          className={`h-full bg-gradient-to-r ${getColor()} rounded-full`}
          style={{ width: `${value}%` }}
        ></div>
      </div>
    </div>
  );
}

// Component for metric cards
function MetricCard({
  title,
  value,
  icon: Icon,
  trend,
  color,
  detail,
  isCurrency = false,
}: {
  title: string;
  value: number;
  icon: LucideIcon;
  trend: "up" | "down" | "stable";
  color: string;
  detail: string;
  isCurrency?: boolean;
}) {
  const getColor = () => {
    switch (color) {
      case "cyan":
        return "from-cyan-500 to-blue-500 border-cyan-500/30";
      case "green":
        return "from-green-500 to-emerald-500 border-green-500/30";
      case "blue":
        return "from-blue-500 to-indigo-500 border-blue-500/30";
      case "purple":
        return "from-purple-500 to-pink-500 border-purple-500/30";
      default:
        return "from-cyan-500 to-blue-500 border-cyan-500/30";
    }
  };

  const getTrendIcon = () => {
    switch (trend) {
      case "up":
        return <TrendingUp className="h-4 w-4 text-green-500" />;
      case "down":
        return <TrendingDown className="h-4 w-4 text-red-500" />;
      case "stable":
        return <LineChart className="h-4 w-4 text-blue-500" />;
      default:
        return null;
    }
  };

  const formatValue = () => {
    if (isCurrency) {
      return new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
      }).format(value);
    }
    return `${value}%`;
  };

  return (
    <div
      className={`bg-slate-800/50 rounded-lg border ${getColor()} p-4 relative overflow-hidden`}
    >
      <div className="flex items-center justify-between mb-2">
        <div className="text-sm text-slate-400">{title}</div>
        <Icon className={`h-5 w-5 text-${color}-500`} />
      </div>
      <div className="text-2xl font-bold mb-1 bg-gradient-to-r bg-clip-text text-transparent from-slate-100 to-slate-300">
        {formatValue()}
      </div>
      <div className="text-xs text-slate-500">{detail}</div>
      <div className="absolute bottom-2 right-2 flex items-center">
        {getTrendIcon()}
      </div>
      <div className="absolute -bottom-6 -right-6 h-16 w-16 rounded-full bg-gradient-to-r opacity-20 blur-xl from-cyan-500 to-blue-500"></div>
    </div>
  );
}

// Holding row component
function HoldingRow({ holding }: { holding: any }) {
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

  return (
    <div className="grid grid-cols-12 py-3 px-3 text-sm hover:bg-slate-800/50">
      <div className="col-span-3 flex items-center space-x-3">
        <div className="w-8 h-8 bg-cyan-500/10 rounded-full flex items-center justify-center">
          <span className="text-cyan-400 font-semibold text-xs">
            {holding.symbol}
          </span>
        </div>
        <div>
          <div className="text-slate-100 font-medium">{holding.symbol}</div>
          <div className="text-slate-500 text-xs">{holding.name}</div>
        </div>
      </div>
      <div className="col-span-2 text-slate-100">
        ${formatNumber(holding.price, holding.price < 1 ? 4 : 2)}
      </div>
      <div className="col-span-2">
        <div
          className={`flex items-center ${holding.changePercent >= 0 ? "text-green-400" : "text-red-400"}`}
        >
          {holding.changePercent >= 0 ? (
            <TrendingUp className="w-3 h-3 mr-1" />
          ) : (
            <TrendingDown className="w-3 h-3 mr-1" />
          )}
          {Math.abs(holding.changePercent).toFixed(2)}%
        </div>
      </div>
      <div className="col-span-2 text-slate-100">
        {formatNumber(holding.amount)} {holding.symbol}
      </div>
      <div className="col-span-2 text-slate-100 font-semibold">
        {formatCurrency(holding.value)}
      </div>
      <div className="col-span-1">
        <Button
          variant="ghost"
          size="sm"
          className="text-cyan-400 hover:text-cyan-300 text-xs"
        >
          Trade
        </Button>
      </div>
    </div>
  );
}

// Action button component
function ActionButton({
  icon: Icon,
  label,
  href,
}: {
  icon: LucideIcon;
  label: string;
  href?: string;
}) {
  if (href) {
    return (
      <Link to={href}>
        <Button
          variant="outline"
          className="h-auto py-3 px-3 border-slate-700 bg-slate-800/50 hover:bg-slate-700/50 flex flex-col items-center justify-center space-y-1 w-full"
        >
          <Icon className="h-5 w-5 text-cyan-500" />
          <span className="text-xs">{label}</span>
        </Button>
      </Link>
    );
  }

  return (
    <Button
      variant="outline"
      className="h-auto py-3 px-3 border-slate-700 bg-slate-800/50 hover:bg-slate-700/50 flex flex-col items-center justify-center space-y-1 w-full"
    >
      <Icon className="h-5 w-5 text-cyan-500" />
      <span className="text-xs">{label}</span>
    </Button>
  );
}

export default Dashboard;
