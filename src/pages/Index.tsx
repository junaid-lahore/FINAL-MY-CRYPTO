import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { useTraders } from "@/context/TraderContext";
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
import { Progress } from "@/components/ui/progress";
import {
  CurrencyCounter,
  UserCounter,
  PercentageCounter,
} from "@/components/ui/animated-counter";
import {
  TrendingUp,
  TrendingDown,
  Shield,
  Zap,
  Globe,
  BookOpen,
  Wallet,
  AlertTriangle,
  ArrowRight,
  BarChart3,
  Lock,
  Clock,
  Star,
  Award,
  DollarSign,
  Target,
  Activity,
  Search,
  Filter,
  PlayCircle,
  PauseCircle,
  Eye,
} from "lucide-react";

// Comprehensive cryptocurrency data
const cryptoData = [
  {
    symbol: "BTC",
    name: "Bitcoin",
    price: 43250.25,
    change: 3.2,
    changePercent: 7.9,
    marketCap: 847500000000,
    volume24h: 28500000000,
    rank: 1,
  },
  {
    symbol: "ETH",
    name: "Ethereum",
    price: 2745.8,
    change: -45.3,
    changePercent: -1.6,
    marketCap: 330200000000,
    volume24h: 15200000000,
    rank: 2,
  },
  {
    symbol: "USDT",
    name: "Tether",
    price: 1.0003,
    change: 0.0003,
    changePercent: 0.03,
    marketCap: 135800000000,
    volume24h: 52300000000,
    rank: 3,
  },
  {
    symbol: "BNB",
    name: "BNB",
    price: 312.45,
    change: 15.2,
    changePercent: 5.1,
    marketCap: 48200000000,
    volume24h: 1800000000,
    rank: 4,
  },
  {
    symbol: "SOL",
    name: "Solana",
    price: 98.65,
    change: 8.45,
    changePercent: 9.4,
    marketCap: 46800000000,
    volume24h: 3200000000,
    rank: 5,
  },
  {
    symbol: "ADA",
    name: "Cardano",
    price: 0.485,
    change: -0.025,
    changePercent: -4.9,
    marketCap: 17200000000,
    volume24h: 890000000,
    rank: 6,
  },
];

const marketStats = {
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

const chartData = {
  BTC: {
    price: 43250.25,
    change: 7.9,
    sparkline: [41200, 42100, 41800, 42500, 43000, 42800, 43250],
  },
  ETH: {
    price: 2745.8,
    change: -1.6,
    sparkline: [2800, 2750, 2900, 2850, 2780, 2760, 2745],
  },
  USDT: {
    price: 1.0003,
    change: 0.03,
    sparkline: [1.0, 1.001, 0.999, 1.0, 1.001, 1.0, 1.0003],
  },
  SOL: {
    price: 98.65,
    change: 9.4,
    sparkline: [89, 92, 95, 98, 94, 96, 98.65],
  },
  BNB: {
    price: 312.45,
    change: 5.1,
    sparkline: [295, 300, 305, 310, 308, 312, 312.45],
  },
};

const features = [
  {
    icon: Activity,
    title: "Copy Trading",
    description:
      "Follow and automatically copy trades from top-performing traders with verified track records.",
    link: "/features/copy-trading",
  },
  {
    icon: Shield,
    title: "Secure",
    description:
      "Institutional-grade security with cold storage and multi-layer protection protocols.",
    link: "/features/security",
  },
  {
    icon: Zap,
    title: "Fast",
    description:
      "High-speed order matching engine with lightning-fast execution and real-time updates.",
    link: "/features/fast-trading",
  },
  {
    icon: Globe,
    title: "Global",
    description:
      "24/7 worldwide access with support for multiple currencies and payment methods.",
    link: "/features/global-access",
  },
];

const tutorials = [
  {
    icon: Wallet,
    title: "How to Buy Crypto",
    description:
      "Step-by-step guide to purchasing your first cryptocurrency safely and securely.",
    link: "/learn/how-to-buy",
  },
  {
    icon: Lock,
    title: "Setting Up a Wallet",
    description:
      "Learn how to create and secure your digital wallet for maximum protection.",
    link: "/learn/wallet-setup",
  },
  {
    icon: AlertTriangle,
    title: "Understanding Risks",
    description:
      "Important information about cryptocurrency risks and how to manage them.",
    link: "/learn/understanding-risks",
  },
  {
    icon: BarChart3,
    title: "Technical Analysis",
    description:
      "Master the basics of reading charts and understanding market trends.",
    link: "/learn/technical-analysis",
  },
];

const blogPosts = [
  {
    id: 1,
    title: "Bitcoin Reaches New All-Time High",
    excerpt:
      "Cryptocurrency markets surge as institutional adoption continues to grow worldwide.",
    image: "https://news.az/photos/2025/01/1737358377.jpg",
    readTime: "5 min read",
    date: "2 hours ago",
  },
  {
    id: 2,
    title: "Ethereum 2.0 Staking Guide",
    excerpt:
      "Everything you need to know about participating in Ethereum's proof-of-stake consensus.",
    image:
      "https://images.ctfassets.net/bfjfs7jy18xi/7ikehGBoCf93zdzPUfgsut/12ee2c7afdc2eeef20fa1dfd511b640f/Moeda_de_Ethereum_sobre_graficos_de_investimento.jpg",
    readTime: "8 min read",
    date: "1 day ago",
  },
  {
    id: 3,
    title: "DeFi Security Best Practices",
    excerpt:
      "Protect your investments with these essential security measures for DeFi protocols.",
    image: "https://miro.medium.com/v2/resize:fit:1400/0*IBIvJeUq4bxHD5k8",
    readTime: "6 min read",
    date: "3 days ago",
  },
];

// Particle effect component
const ParticleBackground = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;

    const particles: any[] = [];
    const particleCount = 50;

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

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full opacity-30"
    />
  );
};

const CryptoTicker = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % cryptoData.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-futuristic-gray py-4 border-y border-futuristic-cyan/20 shadow-lg shadow-futuristic-cyan/5 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-futuristic-cyan/5 via-transparent to-futuristic-purple/5"></div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex items-center overflow-hidden">
          <div className="flex items-center space-x-2 mr-8">
            <Activity className="h-4 w-4 text-futuristic-cyan animate-pulse" />
            <h3 className="text-sm font-medium text-futuristic-text-muted whitespace-nowrap">
              Live Prices:
            </h3>
          </div>
          <div className="flex items-center space-x-8 animate-scroll">
            {cryptoData.concat(cryptoData).map((crypto, index) => (
              <div
                key={`${crypto.symbol}-${index}`}
                className="flex items-center space-x-2 min-w-max hover:scale-105 transition-transform duration-300 bg-futuristic-black/30 rounded-lg px-3 py-2 border border-futuristic-cyan/10"
              >
                <span className="text-sm font-medium text-futuristic-text">
                  {crypto.symbol}
                </span>
                <span className="text-sm text-futuristic-text font-mono">
                  ${crypto.price.toLocaleString()}
                </span>
                <span
                  className={`text-xs flex items-center font-medium ${
                    crypto.changePercent >= 0
                      ? "text-green-400"
                      : "text-red-400"
                  }`}
                >
                  {crypto.changePercent >= 0 ? (
                    <TrendingUp className="h-3 w-3 mr-1" />
                  ) : (
                    <TrendingDown className="h-3 w-3 mr-1" />
                  )}
                  {Math.abs(crypto.changePercent)}%
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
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

const Index = () => {
  const [activeChartTab, setActiveChartTab] = useState("BTC");
  const { traders, loading, error, lastUpdated } = useTraders();

  // Transform traders data for homepage display
  const tradingPros = traders.slice(0, 3).map((trader) => ({
    id: trader.id,
    name: trader.name,
    title: trader.title,
    image: `${trader.image}?v=${lastUpdated}`, // Cache busting
    rating: trader.rating,
    successRate: trader.successRate,
    totalGains: trader.totalGains,
    experience: trader.experience,
    specialty: trader.specialty,
    story: trader.story,
    achievements: trader.achievements.slice(0, 3), // Show first 3 achievements
  }));

  // Show loading/error states
  if (loading) {
    return (
      <Layout>
        <div className="min-h-screen bg-gradient-to-br from-futuristic-black via-futuristic-dark to-futuristic-gray flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-futuristic-cyan mx-auto mb-4"></div>
            <div className="text-futuristic-text">Loading...</div>
          </div>
        </div>
      </Layout>
    );
  }

  if (error) {
    return (
      <Layout>
        <div className="min-h-screen bg-gradient-to-br from-futuristic-black via-futuristic-dark to-futuristic-gray flex items-center justify-center">
          <div className="text-center">
            <div className="text-red-400 mb-4">Error: {error}</div>
            <Button onClick={() => window.location.reload()}>Retry</Button>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-futuristic-black via-futuristic-dark to-futuristic-gray py-20 md:py-32 overflow-hidden">
        {/* Background Image with Blur */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://www.luxalgo.com/blog/content/images/2025/02/image-1739649035604.jpeg"
            alt="Trading platform background"
            className="w-full h-full object-cover blur-xs opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-futuristic-black/60 via-futuristic-dark/50 to-futuristic-gray/60"></div>
        </div>
        <ParticleBackground />
        <div className="absolute inset-0 grid-pattern opacity-20 z-10"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-futuristic-cyan/5 via-transparent to-futuristic-purple/5 z-10"></div>

        {/* Floating elements */}
        <div className="absolute top-20 left-10 w-24 h-24 bg-futuristic-cyan/10 rounded-full blur-xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-32 h-32 bg-futuristic-purple/10 rounded-full blur-xl animate-pulse delay-1000"></div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center z-10">
          <div className="mb-6 flex justify-center">
            <Badge className="bg-futuristic-cyan/10 text-futuristic-cyan border-futuristic-cyan/30 px-4 py-2">
              <Activity className="w-4 h-4 mr-2 animate-pulse" />
              NEXUS CRYPTO PLATFORM
            </Badge>
          </div>

          <h1 className="text-4xl md:text-6xl font-bold text-futuristic-text mb-6">
            Welcome to{" "}
            <span className="text-futuristic-cyan neon-text">MY CRYPTO</span>
          </h1>
          <h2 className="text-xl md:text-2xl text-futuristic-text-muted mb-8 max-w-3xl mx-auto">
            Your Gateway to Digital Currency
          </h2>
          <p className="text-lg text-futuristic-text-muted mb-10 max-w-2xl mx-auto">
            Experience secure, fast, and reliable cryptocurrency trading with
            institutional-grade security and 24/7 global access.
          </p>

          {/* Stats row */}
          <div className="grid grid-cols-3 gap-4 sm:gap-8 max-w-2xl mx-auto mb-10 px-2 sm:px-4">
            <div className="text-center">
              <div className="text-lg sm:text-2xl md:text-3xl font-bold text-futuristic-cyan">
                <CurrencyCounter
                  value={2400000000}
                  duration={2500}
                  delay={500}
                />
              </div>
              <div className="text-xs sm:text-sm text-futuristic-text-muted">
                Trading Volume
              </div>
            </div>
            <div className="text-center">
              <div className="text-lg sm:text-2xl md:text-3xl font-bold text-futuristic-cyan">
                <UserCounter value={500000} duration={2500} delay={750} />
              </div>
              <div className="text-xs sm:text-sm text-futuristic-text-muted">
                Active Users
              </div>
            </div>
            <div className="text-center">
              <div className="text-lg sm:text-2xl md:text-3xl font-bold text-futuristic-cyan">
                <PercentageCounter value={99.9} duration={2500} delay={1000} />
              </div>
              <div className="text-xs sm:text-sm text-futuristic-text-muted">
                Uptime
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/signup">
              <Button
                size="lg"
                className="bg-futuristic-cyan text-futuristic-black hover:bg-futuristic-cyan-dark font-semibold px-8 py-3 text-lg futuristic-button neon-pulse"
              >
                Start Trading
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link to="/learn">
              <Button
                size="lg"
                variant="outline"
                className="border-futuristic-cyan/40 text-futuristic-cyan hover:bg-futuristic-cyan/10 hover:border-futuristic-cyan hover:shadow-lg hover:shadow-futuristic-cyan/20 px-8 py-3 text-lg transition-all duration-300"
              >
                Learn More
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Live Crypto Ticker */}
      <CryptoTicker />

      {/* Featured Charts Section */}
      <section className="py-16 bg-futuristic-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-futuristic-text mb-4">
              Live Market Dashboard
            </h2>
            <p className="text-futuristic-text-muted text-lg max-w-2xl mx-auto">
              Real-time cryptocurrency data and market insights for all major
              digital currencies
            </p>
          </div>

          {/* Market Statistics */}
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4 mb-8">
            <Card className="bg-futuristic-gray border-futuristic-cyan/20 hover:border-futuristic-cyan/40 transition-all duration-300">
              <CardContent className="p-4 text-center">
                <div className="text-lg font-bold text-futuristic-cyan">
                  ${(marketStats.totalMarketCap / 1e12).toFixed(2)}T
                </div>
                <div className="text-xs text-futuristic-text-muted">
                  Total Market Cap
                </div>
              </CardContent>
            </Card>
            <Card className="bg-futuristic-gray border-futuristic-cyan/20 hover:border-futuristic-cyan/40 transition-all duration-300">
              <CardContent className="p-4 text-center">
                <div className="text-lg font-bold text-futuristic-cyan">
                  ${(marketStats.totalVolume24h / 1e9).toFixed(1)}B
                </div>
                <div className="text-xs text-futuristic-text-muted">
                  24h Volume
                </div>
              </CardContent>
            </Card>
            <Card className="bg-futuristic-gray border-futuristic-cyan/20 hover:border-futuristic-cyan/40 transition-all duration-300">
              <CardContent className="p-4 text-center">
                <div className="text-lg font-bold text-futuristic-cyan">
                  {marketStats.btcDominance}%
                </div>
                <div className="text-xs text-futuristic-text-muted">
                  BTC Dominance
                </div>
              </CardContent>
            </Card>
            <Card className="bg-futuristic-gray border-futuristic-cyan/20 hover:border-futuristic-cyan/40 transition-all duration-300">
              <CardContent className="p-4 text-center">
                <div className="text-lg font-bold text-futuristic-cyan">
                  {marketStats.activeCoins.toLocaleString()}
                </div>
                <div className="text-xs text-futuristic-text-muted">
                  Active Coins
                </div>
              </CardContent>
            </Card>
            <Card className="bg-futuristic-gray border-futuristic-cyan/20 hover:border-futuristic-cyan/40 transition-all duration-300">
              <CardContent className="p-4 text-center">
                <div className="text-lg font-bold text-green-400">
                  {marketStats.fearGreedIndex}
                </div>
                <div className="text-xs text-futuristic-text-muted">
                  Fear & Greed
                </div>
              </CardContent>
            </Card>
            <Card className="bg-futuristic-gray border-futuristic-cyan/20 hover:border-futuristic-cyan/40 transition-all duration-300">
              <CardContent className="p-4 text-center">
                <div className="text-lg font-bold text-futuristic-cyan">
                  {marketStats.markets.toLocaleString()}
                </div>
                <div className="text-xs text-futuristic-text-muted">
                  Markets
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Featured Charts */}
          <div className="mb-8">
            <Card className="bg-futuristic-gray border-futuristic-cyan/20 shadow-lg shadow-futuristic-cyan/10">
              <CardHeader>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-bold text-futuristic-text">
                    Featured Markets
                  </h3>
                  <div className="flex items-center space-x-2">
                    <Badge className="bg-green-500/20 text-green-400 border-green-500/30">
                      <div className="w-2 h-2 bg-green-400 rounded-full mr-2 animate-pulse"></div>
                      Live
                    </Badge>
                  </div>
                </div>
                <Tabs value={activeChartTab} onValueChange={setActiveChartTab}>
                  <TabsList className="bg-futuristic-black border border-futuristic-cyan/20">
                    {Object.keys(chartData).map((symbol) => (
                      <TabsTrigger
                        key={symbol}
                        value={symbol}
                        className="data-[state=active]:bg-futuristic-cyan data-[state=active]:text-futuristic-black data-[state=active]:shadow-lg data-[state=active]:shadow-futuristic-cyan/20 transition-all duration-300"
                      >
                        {symbol}
                      </TabsTrigger>
                    ))}
                  </TabsList>
                  {Object.entries(chartData).map(([symbol, data]) => (
                    <TabsContent key={symbol} value={symbol} className="mt-6">
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div className="md:col-span-2">
                          <div className="flex items-center justify-between mb-4">
                            <div>
                              <h3 className="text-2xl font-bold text-futuristic-text">
                                ${data.price.toLocaleString()}
                              </h3>
                              <Badge
                                variant={
                                  data.change >= 0 ? "default" : "destructive"
                                }
                                className={`${
                                  data.change >= 0
                                    ? "bg-green-500/10 text-green-400 border-green-500/20 shadow-sm shadow-green-400/20"
                                    : "bg-red-500/10 text-red-400 border-red-500/20 shadow-sm shadow-red-400/20"
                                } transition-all duration-300`}
                              >
                                {data.change >= 0 ? "+" : ""}
                                {data.change}%
                              </Badge>
                            </div>
                            <div
                              className={`${data.change >= 0 ? "text-green-400" : "text-red-400"}`}
                            >
                              <MiniChart data={data.sparkline} />
                            </div>
                          </div>
                        </div>
                        <div>
                          <Link to="/market-data">
                            <Button className="w-full bg-futuristic-cyan/10 text-futuristic-cyan border border-futuristic-cyan/30 hover:bg-futuristic-cyan hover:text-futuristic-black transition-all duration-300">
                              <BarChart3 className="mr-2 h-4 w-4" />
                              View Advanced Charts
                            </Button>
                          </Link>
                        </div>
                      </div>
                    </TabsContent>
                  ))}
                </Tabs>
              </CardHeader>
            </Card>
          </div>

          {/* Quick Actions */}
          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="bg-futuristic-gray border-futuristic-cyan/20 hover:border-futuristic-cyan/40 transition-all duration-300 group">
              <CardContent className="p-6 text-center">
                <TrendingUp className="w-12 h-12 text-green-400 mx-auto mb-4 group-hover:scale-110 transition-transform" />
                <h3 className="text-futuristic-text font-bold mb-2">
                  Top Gainers
                </h3>
                <p className="text-futuristic-text-muted text-sm mb-4">
                  Discover cryptocurrencies with the highest 24h gains
                </p>
                <Link to="/market-data">
                  <Button
                    variant="outline"
                    className="border-green-400/40 text-green-400 hover:bg-green-400/10"
                  >
                    View Gainers
                  </Button>
                </Link>
              </CardContent>
            </Card>

            <Card className="bg-futuristic-gray border-futuristic-cyan/20 hover:border-futuristic-cyan/40 transition-all duration-300 group">
              <CardContent className="p-6 text-center">
                <Activity className="w-12 h-12 text-futuristic-cyan mx-auto mb-4 group-hover:scale-110 transition-transform" />
                <h3 className="text-futuristic-text font-bold mb-2">
                  Volume Leaders
                </h3>
                <p className="text-futuristic-text-muted text-sm mb-4">
                  Explore coins with the highest trading volumes
                </p>
                <Link to="/market-data">
                  <Button
                    variant="outline"
                    className="border-futuristic-cyan/40 text-futuristic-cyan hover:bg-futuristic-cyan/10"
                  >
                    View Volume
                  </Button>
                </Link>
              </CardContent>
            </Card>

            <Card className="bg-futuristic-gray border-futuristic-cyan/20 hover:border-futuristic-cyan/40 transition-all duration-300 group">
              <CardContent className="p-6 text-center">
                <BarChart3 className="w-12 h-12 text-futuristic-cyan mx-auto mb-4 group-hover:scale-110 transition-transform" />
                <h3 className="text-futuristic-text font-bold mb-2">
                  Start Trading
                </h3>
                <p className="text-futuristic-text-muted text-sm mb-4">
                  Begin your cryptocurrency trading journey today
                </p>
                <Link to="/spot">
                  <Button className="bg-futuristic-cyan text-futuristic-black hover:bg-futuristic-cyan-dark">
                    Trade Now
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-futuristic-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-futuristic-text mb-12 text-center">
            Why Choose MY CRYPTO?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <Link
                key={index}
                to={feature.link}
                className="transform transition-all duration-300 hover:scale-105"
              >
                <Card className="bg-futuristic-gray border-futuristic-cyan/20 hover:border-futuristic-cyan/60 transition-all duration-300 hover:shadow-xl hover:shadow-futuristic-cyan/20 group cursor-pointer h-full">
                  <CardHeader className="text-center">
                    <div className="mx-auto w-16 h-16 bg-futuristic-cyan/10 rounded-full flex items-center justify-center mb-4 group-hover:bg-futuristic-cyan/20 transition-all duration-300">
                      <feature.icon className="h-8 w-8 text-futuristic-cyan group-hover:scale-110 transition-transform duration-300" />
                    </div>
                    <CardTitle className="text-futuristic-text">
                      {feature.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-futuristic-text-muted text-center">
                      {feature.description}
                    </CardDescription>
                    <div className="mt-4 text-center">
                      <span className="text-futuristic-cyan hover:text-futuristic-cyan-dark font-medium flex items-center justify-center transition-all duration-300 group-hover:scale-105">
                        Learn More
                        <ArrowRight className="ml-1 h-4 w-4" />
                      </span>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Tutorials Section */}
      <section className="py-16 bg-futuristic-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-futuristic-text mb-12 text-center">
            Beginner Guides
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {tutorials.map((tutorial, index) => (
              <Card
                key={index}
                className="bg-futuristic-gray border-futuristic-cyan/20 hover:border-futuristic-cyan/60 transition-all duration-300 hover:transform hover:scale-105 hover:shadow-lg hover:shadow-futuristic-cyan/20 group"
              >
                <CardHeader>
                  <div className="w-12 h-12 bg-futuristic-cyan/10 rounded-lg flex items-center justify-center mb-3 group-hover:bg-futuristic-cyan/20 transition-all duration-300">
                    <tutorial.icon className="h-6 w-6 text-futuristic-cyan group-hover:scale-110 transition-transform duration-300" />
                  </div>
                  <CardTitle className="text-futuristic-text text-lg">
                    {tutorial.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-futuristic-text-muted mb-4">
                    {tutorial.description}
                  </CardDescription>
                  <Link
                    to={tutorial.link}
                    className="text-futuristic-cyan hover:text-futuristic-cyan-dark font-medium flex items-center transition-all duration-300 hover:scale-105"
                  >
                    Read Guide
                    <ArrowRight className="ml-1 h-4 w-4" />
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Trading Pros Section */}
      <section className="py-16 bg-futuristic-black relative overflow-hidden">
        <div className="absolute inset-0 grid-pattern opacity-10"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-12">
            <div className="flex justify-center mb-4">
              <Badge className="bg-futuristic-cyan/10 text-futuristic-cyan border-futuristic-cyan/30 px-4 py-2">
                <Award className="w-4 h-4 mr-2" />
                FEATURED TRADING PROS
              </Badge>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-futuristic-text mb-4">
              Learn from the <span className="text-futuristic-cyan">Best</span>
            </h2>
            <p className="text-futuristic-text-muted max-w-2xl mx-auto">
              Get insights and strategies from our top-performing traders who
              have achieved exceptional results in the crypto markets.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {tradingPros.map((pro, index) => (
              <Card
                key={pro.id}
                className="bg-futuristic-gray border-futuristic-cyan/20 hover:border-futuristic-cyan/60 transition-all duration-500 hover:transform hover:scale-105 hover:shadow-2xl hover:shadow-futuristic-cyan/20 group relative overflow-hidden"
              >
                {/* Background glow effect */}
                <div className="absolute -inset-1 bg-gradient-to-r from-futuristic-cyan/20 to-futuristic-purple/20 rounded-lg blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                <div className="relative bg-futuristic-gray rounded-lg">
                  <CardHeader className="text-center pb-2">
                    <div className="relative mx-auto mb-4">
                      <Avatar className="w-24 h-24 border-4 border-futuristic-cyan/30 group-hover:border-futuristic-cyan transition-colors duration-300">
                        <AvatarImage
                          src={pro.image}
                          alt={pro.name}
                          className="object-cover"
                        />
                        <AvatarFallback className="bg-futuristic-cyan/10 text-futuristic-cyan text-xl">
                          {pro.name
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </AvatarFallback>
                      </Avatar>
                      <div className="absolute -bottom-2 -right-2 bg-futuristic-cyan text-futuristic-black rounded-full p-1">
                        <Star className="w-4 h-4 fill-current" />
                      </div>
                    </div>

                    <CardTitle className="text-futuristic-text text-xl mb-1">
                      {pro.name}
                    </CardTitle>
                    <CardDescription className="text-futuristic-cyan text-sm font-medium mb-3">
                      {pro.title}
                    </CardDescription>

                    {/* Rating */}
                    <div className="flex items-center justify-center space-x-1 mb-4">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-4 h-4 ${
                            i < Math.floor(pro.rating)
                              ? "text-futuristic-cyan fill-current"
                              : "text-futuristic-text-muted"
                          }`}
                        />
                      ))}
                      <span className="text-futuristic-text text-sm ml-2">
                        {pro.rating}
                      </span>
                    </div>
                  </CardHeader>

                  <CardContent className="space-y-4">
                    {/* Stats */}
                    <div className="grid grid-cols-2 gap-4">
                      <div className="bg-futuristic-black/50 rounded-lg p-3 border border-futuristic-cyan/10">
                        <div className="text-futuristic-cyan text-lg font-bold">
                          {pro.totalGains}
                        </div>
                        <div className="text-futuristic-text-muted text-xs">
                          Total Gains
                        </div>
                      </div>
                      <div className="bg-futuristic-black/50 rounded-lg p-3 border border-futuristic-cyan/10">
                        <div className="text-futuristic-cyan text-lg font-bold">
                          {pro.successRate}%
                        </div>
                        <div className="text-futuristic-text-muted text-xs">
                          Success Rate
                        </div>
                      </div>
                    </div>

                    {/* Specialty & Experience */}
                    <div className="space-y-2">
                      <div className="flex justify-between items-center text-sm">
                        <span className="text-futuristic-text-muted">
                          Specialty:
                        </span>
                        <span className="text-futuristic-text">
                          {pro.specialty}
                        </span>
                      </div>
                      <div className="flex justify-between items-center text-sm">
                        <span className="text-futuristic-text-muted">
                          Experience:
                        </span>
                        <span className="text-futuristic-text">
                          {pro.experience}
                        </span>
                      </div>
                    </div>

                    {/* Success Rate Progress */}
                    <div className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-futuristic-text-muted">
                          Performance
                        </span>
                        <span className="text-sm text-futuristic-cyan">
                          {pro.successRate}%
                        </span>
                      </div>
                      <Progress
                        value={pro.successRate}
                        className="h-2 bg-futuristic-black"
                      >
                        <div
                          className="h-full bg-gradient-to-r from-futuristic-cyan to-futuristic-purple rounded-full"
                          style={{ width: `${pro.successRate}%` }}
                        />
                      </Progress>
                    </div>

                    {/* Story preview */}
                    <p className="text-futuristic-text-muted text-sm leading-relaxed">
                      {pro.story}
                    </p>

                    {/* Achievements */}
                    <div className="space-y-2">
                      <div className="text-sm font-medium text-futuristic-text">
                        Key Achievements:
                      </div>
                      <div className="space-y-1">
                        {pro.achievements.slice(0, 2).map((achievement, i) => (
                          <div
                            key={i}
                            className="flex items-center text-xs text-futuristic-text-muted"
                          >
                            <Target className="w-3 h-3 text-futuristic-cyan mr-2 flex-shrink-0" />
                            {achievement}
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* View Profile Button */}
                    <Link to={`/trader-profile/${pro.id}`}>
                      <Button
                        className="w-full bg-futuristic-cyan/10 text-futuristic-cyan border border-futuristic-cyan/30 hover:bg-futuristic-cyan hover:text-futuristic-black transition-all duration-300"
                        variant="outline"
                      >
                        View Full Profile
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Button>
                    </Link>
                  </CardContent>
                </div>
              </Card>
            ))}
          </div>

          {/* Call to action */}
          <div className="text-center mt-12">
            <p className="text-futuristic-text-muted mb-6">
              Want to become a featured trading pro? Start your journey today.
            </p>
            <Link to="/signup">
              <Button
                size="lg"
                className="bg-futuristic-cyan text-futuristic-black hover:bg-futuristic-cyan-dark font-semibold px-8 py-3 futuristic-button"
              >
                <DollarSign className="mr-2 h-5 w-5" />
                Start Trading Like a Pro
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* About Us Section */}
      <section className="py-16 bg-futuristic-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-futuristic-text mb-6">
                Who We Are
              </h2>
              <p className="text-futuristic-text-muted mb-6 leading-relaxed">
                MY CRYPTO is a leading cryptocurrency exchange platform
                dedicated to providing secure, reliable, and user-friendly
                trading services. Founded by a team of blockchain experts and
                financial professionals, we're committed to making digital
                currency accessible to everyone.
              </p>
              <p className="text-futuristic-text-muted mb-6 leading-relaxed">
                Our mission is to bridge the gap between traditional finance and
                the future of digital assets. With institutional-grade security,
                cutting-edge technology, and 24/7 customer support, we ensure
                that your trading experience is both safe and seamless.
              </p>
              <p className="text-futuristic-text-muted leading-relaxed">
                Join millions of users worldwide who trust MY CRYPTO for their
                cryptocurrency trading needs. Whether you're a beginner or an
                experienced trader, we provide the tools and resources you need
                to succeed in the digital economy.
              </p>
            </div>
            <div className="relative">
              <div className="aspect-square bg-gradient-to-br from-futuristic-cyan/20 to-futuristic-gray rounded-2xl overflow-hidden border border-futuristic-cyan/20 shadow-2xl shadow-futuristic-cyan/10 relative">
                <img
                  src="https://invidiatrade.com/wp-content/uploads/2024/12/best-trading-platform2-1.jpg"
                  alt="Futuristic digital technology representing our innovative approach"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-futuristic-black/80 via-futuristic-black/40 to-transparent"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <TrendingUp className="h-24 w-24 text-futuristic-cyan mx-auto mb-4 neon-glow" />
                    <p className="text-futuristic-text font-semibold text-lg">
                      Trusted by millions
                    </p>
                    <p className="text-futuristic-text-muted">worldwide</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Blog Preview Section */}
      <section className="py-16 bg-futuristic-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-futuristic-text mb-12 text-center">
            Latest News & Insights
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {blogPosts.map((post) => (
              <Card
                key={post.id}
                className="bg-futuristic-gray border-futuristic-cyan/20 hover:border-futuristic-cyan/60 transition-all duration-300 group overflow-hidden hover:shadow-xl hover:shadow-futuristic-cyan/20 hover:transform hover:scale-105"
              >
                <div className="aspect-video bg-futuristic-black relative overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-futuristic-black/80 to-transparent" />
                  <div className="absolute inset-0 bg-gradient-to-t from-futuristic-cyan/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
                <CardHeader>
                  <div className="flex items-center justify-between text-xs text-futuristic-text-muted mb-2">
                    <span>{post.date}</span>
                    <span>{post.readTime}</span>
                  </div>
                  <CardTitle className="text-futuristic-text text-lg line-clamp-2">
                    {post.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-futuristic-text-muted mb-4 line-clamp-2">
                    {post.excerpt}
                  </CardDescription>
                  <Link
                    to={`/blog/${post.id}`}
                    className="text-futuristic-cyan hover:text-futuristic-cyan-dark font-medium flex items-center transition-all duration-300 hover:scale-105"
                  >
                    Read More
                    <ArrowRight className="ml-1 h-4 w-4" />
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
