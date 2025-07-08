import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { useTrader } from "@/context/TraderContext";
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
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Star,
  Award,
  TrendingUp,
  TrendingDown,
  Target,
  ArrowRight,
  Copy,
  Heart,
  Share2,
  Calendar,
  DollarSign,
  Activity,
  BarChart3,
  PieChart,
  Users,
  Shield,
  Zap,
  Globe,
  CheckCircle,
  Clock,
  AlertTriangle,
} from "lucide-react";

// Using centralized data source from context

const TraderProfile = () => {
  const { id } = useParams();
  const { trader, loading, error } = useTrader(id!);
  const [activeTab, setActiveTab] = useState("overview");
  const [isFollowing, setIsFollowing] = useState(false);
  const [isCopying, setIsCopying] = useState(false);

  // Show loading state
  if (loading) {
    return (
      <Layout>
        <div className="min-h-screen bg-futuristic-dark flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-futuristic-cyan mx-auto mb-4"></div>
            <div className="text-futuristic-text">
              Loading trader profile...
            </div>
          </div>
        </div>
      </Layout>
    );
  }

  // Show error state
  if (error) {
    return (
      <Layout>
        <div className="min-h-screen bg-futuristic-dark flex items-center justify-center">
          <div className="text-center">
            <div className="text-red-400 mb-4">Error: {error}</div>
            <Link to="/">
              <Button className="bg-futuristic-cyan text-futuristic-black">
                Return to Homepage
              </Button>
            </Link>
          </div>
        </div>
      </Layout>
    );
  }

  if (!trader) {
    return (
      <Layout>
        <div className="min-h-screen bg-futuristic-dark flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-futuristic-text mb-4">
              Trader Not Found
            </h1>
            <Link to="/">
              <Button className="bg-futuristic-cyan text-futuristic-black">
                Return to Homepage
              </Button>
            </Link>
          </div>
        </div>
      </Layout>
    );
  }

  const PerformanceChart = () => (
    <div className="h-64 w-full bg-futuristic-black/30 rounded-lg border border-futuristic-cyan/20 p-4 relative">
      <div className="absolute top-4 left-4">
        <div className="text-sm text-futuristic-text-muted">
          Portfolio Value
        </div>
        <div className="text-2xl font-bold text-futuristic-cyan">$50.2M</div>
        <div className="text-sm text-green-400">+12.5% (30d)</div>
      </div>

      {/* Mock chart lines */}
      <div className="absolute bottom-4 left-4 right-4 h-32">
        <svg viewBox="0 0 300 100" className="w-full h-full">
          <defs>
            <linearGradient id="gradient" x1="0%" y1="0%" x2="0%" y2="100%">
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
            d="M0,80 Q75,20 150,40 T300,30"
            stroke="rgb(0, 200, 255)"
            strokeWidth="2"
            fill="none"
          />
          <path
            d="M0,80 Q75,20 150,40 T300,30 L300,100 L0,100 Z"
            fill="url(#gradient)"
          />
        </svg>
      </div>
    </div>
  );

  return (
    <Layout>
      <div className="min-h-screen bg-futuristic-dark">
        {/* Background Effects */}
        <div className="absolute inset-0 grid-pattern opacity-5"></div>

        <section className="py-4 sm:py-6 lg:py-8 relative z-10">
          <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-6 xl:px-8">
            {/* Header */}
            <div className="mb-4 sm:mb-6 lg:mb-8">
              <div className="flex items-center space-x-1 sm:space-x-2 text-xs sm:text-sm text-futuristic-text-muted mb-3 sm:mb-4 overflow-x-auto">
                <Link
                  to="/"
                  className="hover:text-futuristic-cyan transition-colors whitespace-nowrap"
                >
                  Home
                </Link>
                <span>/</span>
                <Link
                  to="/#trading-pros"
                  className="hover:text-futuristic-cyan transition-colors whitespace-nowrap"
                >
                  Trading Pros
                </Link>
                <span>/</span>
                <span className="text-futuristic-text truncate">
                  {trader.name}
                </span>
              </div>
            </div>

            {/* Trader Header */}
            <Card className="bg-futuristic-gray border-futuristic-cyan/20 shadow-2xl shadow-futuristic-cyan/10 mb-8">
              <CardContent className="p-4 sm:p-6 lg:p-8">
                <div className="space-y-6">
                  {/* Mobile: Avatar and Basic Info */}
                  <div className="flex items-start space-x-4">
                    <div className="relative flex-shrink-0">
                      <Avatar className="w-16 h-16 sm:w-20 sm:h-20 lg:w-24 lg:h-24 border-4 border-futuristic-cyan">
                        <AvatarImage
                          src={`${trader.image}?v=${trader.lastUpdated || Date.now()}`}
                          alt={trader.name}
                          className="object-cover"
                        />
                        <AvatarFallback className="bg-futuristic-cyan/10 text-futuristic-cyan text-lg sm:text-xl lg:text-2xl">
                          {trader.name
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </AvatarFallback>
                      </Avatar>
                      {trader.verified && (
                        <div className="absolute -bottom-1 -right-1 sm:-bottom-2 sm:-right-2 bg-futuristic-cyan text-futuristic-black rounded-full p-1">
                          <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6 fill-current" />
                        </div>
                      )}
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex flex-col sm:flex-row sm:items-center gap-2 mb-3">
                        <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-futuristic-text truncate">
                          {trader.name}
                        </h1>
                        <Badge className="bg-futuristic-cyan/10 text-futuristic-cyan border-futuristic-cyan/30 text-xs sm:text-sm w-fit">
                          {trader.title}
                        </Badge>
                      </div>

                      <div className="flex items-center space-x-1 mb-3">
                        <div className="flex items-center space-x-1">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className={`w-3 h-3 sm:w-4 sm:h-4 ${
                                i < Math.floor(trader.rating)
                                  ? "text-futuristic-cyan fill-current"
                                  : "text-futuristic-text-muted"
                              }`}
                            />
                          ))}
                          <span className="text-futuristic-text ml-1 text-sm sm:text-base">
                            {trader.rating}
                          </span>
                        </div>
                      </div>

                      {/* Mobile: Location and Join Date in separate lines */}
                      <div className="space-y-1 mb-4">
                        <div className="text-xs sm:text-sm text-futuristic-text-muted">
                          📍 {trader.location}
                        </div>
                        <div className="text-xs sm:text-sm text-futuristic-text-muted">
                          🗓️ Joined {trader.joinedDate}
                        </div>
                      </div>

                      {/* Stats Grid */}
                      <div className="grid grid-cols-3 gap-3 sm:gap-4 lg:gap-6">
                        <div>
                          <div className="text-base sm:text-lg lg:text-xl font-bold text-futuristic-cyan">
                            {trader.followers > 999
                              ? `${(trader.followers / 1000).toFixed(1)}k`
                              : trader.followers.toLocaleString()}
                          </div>
                          <div className="text-xs sm:text-sm text-futuristic-text-muted">
                            Followers
                          </div>
                        </div>
                        <div>
                          <div className="text-base sm:text-lg lg:text-xl font-bold text-futuristic-cyan">
                            {trader.copiers > 999
                              ? `${(trader.copiers / 1000).toFixed(1)}k`
                              : trader.copiers.toLocaleString()}
                          </div>
                          <div className="text-xs sm:text-sm text-futuristic-text-muted">
                            Copiers
                          </div>
                        </div>
                        <div>
                          <div className="text-base sm:text-lg lg:text-xl font-bold text-futuristic-cyan">
                            {trader.experience}
                          </div>
                          <div className="text-xs sm:text-sm text-futuristic-text-muted">
                            Experience
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <Button
                      onClick={() => setIsCopying(!isCopying)}
                      className={`${
                        isCopying
                          ? "bg-green-600 text-white"
                          : "bg-futuristic-cyan text-futuristic-black hover:bg-futuristic-cyan-dark"
                      } font-semibold futuristic-button transition-all duration-300 h-10 sm:h-12`}
                    >
                      <Copy className="mr-2 h-4 w-4" />
                      {isCopying ? "Copying" : "Copy Trader"}
                    </Button>

                    <Button
                      onClick={() => setIsFollowing(!isFollowing)}
                      variant="outline"
                      className={`${
                        isFollowing
                          ? "border-green-500 text-green-400 bg-green-500/10"
                          : "border-futuristic-cyan/40 text-futuristic-cyan hover:bg-futuristic-cyan/10"
                      } transition-all duration-300 h-10 sm:h-12`}
                    >
                      <Heart
                        className={`mr-2 h-4 w-4 ${isFollowing ? "fill-current" : ""}`}
                      />
                      {isFollowing ? "Following" : "Follow"}
                    </Button>

                    <Button
                      variant="outline"
                      className="border-futuristic-cyan/40 text-futuristic-cyan hover:bg-futuristic-cyan/10 transition-all duration-300 h-10 sm:h-12"
                    >
                      <Share2 className="mr-2 h-4 w-4" />
                      Share
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Stats Cards */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-6 mb-6 sm:mb-8">
              <Card className="bg-futuristic-gray border-futuristic-cyan/20">
                <CardContent className="p-3 sm:p-4 text-center">
                  <div className="text-lg sm:text-xl lg:text-2xl font-bold text-futuristic-cyan">
                    {trader.totalGains}
                  </div>
                  <div className="text-xs sm:text-sm text-futuristic-text-muted">
                    Total Gains
                  </div>
                </CardContent>
              </Card>
              <Card className="bg-futuristic-gray border-futuristic-cyan/20">
                <CardContent className="p-3 sm:p-4 text-center">
                  <div className="text-lg sm:text-xl lg:text-2xl font-bold text-futuristic-cyan">
                    {trader.successRate}%
                  </div>
                  <div className="text-xs sm:text-sm text-futuristic-text-muted">
                    Success Rate
                  </div>
                </CardContent>
              </Card>
              <Card className="bg-futuristic-gray border-futuristic-cyan/20">
                <CardContent className="p-3 sm:p-4 text-center">
                  <div className="text-lg sm:text-xl lg:text-2xl font-bold text-futuristic-cyan">
                    {trader.stats.totalTrades}
                  </div>
                  <div className="text-xs sm:text-sm text-futuristic-text-muted">
                    Total Trades
                  </div>
                </CardContent>
              </Card>
              <Card className="bg-futuristic-gray border-futuristic-cyan/20">
                <CardContent className="p-3 sm:p-4 text-center">
                  <div className="text-lg sm:text-xl lg:text-2xl font-bold text-futuristic-cyan">
                    {trader.stats.sharpeRatio}
                  </div>
                  <div className="text-xs sm:text-sm text-futuristic-text-muted">
                    Sharpe Ratio
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Main Content Tabs */}
            <Tabs
              value={activeTab}
              onValueChange={setActiveTab}
              className="w-full"
            >
              <TabsList className="bg-futuristic-black border border-futuristic-cyan/20 mb-6 sm:mb-8 w-full overflow-x-auto">
                <TabsTrigger
                  value="overview"
                  className="data-[state=active]:bg-futuristic-cyan data-[state=active]:text-futuristic-black text-xs sm:text-sm flex-shrink-0"
                >
                  Overview
                </TabsTrigger>
                <TabsTrigger
                  value="performance"
                  className="data-[state=active]:bg-futuristic-cyan data-[state=active]:text-futuristic-black text-xs sm:text-sm flex-shrink-0"
                >
                  Performance
                </TabsTrigger>
                <TabsTrigger
                  value="portfolio"
                  className="data-[state=active]:bg-futuristic-cyan data-[state=active]:text-futuristic-black text-xs sm:text-sm flex-shrink-0"
                >
                  Portfolio
                </TabsTrigger>
                <TabsTrigger
                  value="trades"
                  className="data-[state=active]:bg-futuristic-cyan data-[state=active]:text-futuristic-black text-xs sm:text-sm flex-shrink-0"
                >
                  Trades
                </TabsTrigger>
                <TabsTrigger
                  value="reviews"
                  className="data-[state=active]:bg-futuristic-cyan data-[state=active]:text-futuristic-black text-xs sm:text-sm flex-shrink-0"
                >
                  Reviews
                </TabsTrigger>
              </TabsList>

              {/* Overview Tab */}
              <TabsContent value="overview" className="space-y-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  {/* About */}
                  <Card className="bg-futuristic-gray border-futuristic-cyan/20">
                    <CardHeader>
                      <CardTitle className="text-futuristic-text">
                        About {trader.name}
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-futuristic-text-muted leading-relaxed mb-6">
                        {trader.bio}
                      </p>
                      <p className="text-futuristic-text-muted leading-relaxed">
                        {trader.story}
                      </p>
                    </CardContent>
                  </Card>

                  {/* Achievements */}
                  <Card className="bg-futuristic-gray border-futuristic-cyan/20">
                    <CardHeader>
                      <CardTitle className="text-futuristic-text flex items-center">
                        <Award className="mr-2 h-5 w-5 text-futuristic-cyan" />
                        Key Achievements
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        {trader.achievements.map((achievement, index) => (
                          <div
                            key={index}
                            className="flex items-start space-x-3"
                          >
                            <Target className="w-4 h-4 text-futuristic-cyan mt-1 flex-shrink-0" />
                            <span className="text-futuristic-text-muted text-sm">
                              {achievement}
                            </span>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Performance Chart */}
                <Card className="bg-futuristic-gray border-futuristic-cyan/20">
                  <CardHeader>
                    <CardTitle className="text-futuristic-text">
                      Performance Overview
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <PerformanceChart />
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Performance Tab */}
              <TabsContent value="performance" className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  <Card className="bg-futuristic-gray border-futuristic-cyan/20">
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between mb-4">
                        <div className="text-futuristic-text-muted">
                          Win Rate
                        </div>
                        <TrendingUp className="h-5 w-5 text-green-400" />
                      </div>
                      <div className="text-3xl font-bold text-futuristic-cyan mb-2">
                        {trader.stats.winRate}%
                      </div>
                      <Progress
                        value={trader.stats.winRate}
                        className="h-2 bg-futuristic-black"
                      >
                        <div
                          className="h-full bg-gradient-to-r from-green-500 to-futuristic-cyan rounded-full"
                          style={{ width: `${trader.stats.winRate}%` }}
                        />
                      </Progress>
                    </CardContent>
                  </Card>

                  <Card className="bg-futuristic-gray border-futuristic-cyan/20">
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between mb-4">
                        <div className="text-futuristic-text-muted">
                          Avg Return
                        </div>
                        <BarChart3 className="h-5 w-5 text-futuristic-cyan" />
                      </div>
                      <div className="text-3xl font-bold text-futuristic-cyan mb-2">
                        {trader.stats.avgReturn}%
                      </div>
                      <div className="text-sm text-green-400">Per trade</div>
                    </CardContent>
                  </Card>

                  <Card className="bg-futuristic-gray border-futuristic-cyan/20">
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between mb-4">
                        <div className="text-futuristic-text-muted">
                          Max Drawdown
                        </div>
                        <TrendingDown className="h-5 w-5 text-red-400" />
                      </div>
                      <div className="text-3xl font-bold text-red-400 mb-2">
                        {trader.stats.maxDrawdown}%
                      </div>
                      <div className="text-sm text-futuristic-text-muted">
                        Lowest point
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Detailed Performance Chart */}
                <Card className="bg-futuristic-gray border-futuristic-cyan/20">
                  <CardHeader>
                    <CardTitle className="text-futuristic-text">
                      Detailed Performance Analysis
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="h-96 w-full bg-futuristic-black/30 rounded-lg border border-futuristic-cyan/20 p-6">
                      <div className="grid grid-cols-2 gap-8 h-full">
                        <div>
                          <h3 className="text-futuristic-text mb-4">
                            Risk Metrics
                          </h3>
                          <div className="space-y-4">
                            <div className="flex justify-between items-center">
                              <span className="text-futuristic-text-muted">
                                Sharpe Ratio
                              </span>
                              <span className="text-futuristic-cyan font-semibold">
                                {trader.stats.sharpeRatio}
                              </span>
                            </div>
                            <div className="flex justify-between items-center">
                              <span className="text-futuristic-text-muted">
                                Risk Score
                              </span>
                              <Badge
                                className={`${
                                  trader.stats.riskScore < 5
                                    ? "bg-green-500/20 text-green-400"
                                    : trader.stats.riskScore < 7
                                      ? "bg-yellow-500/20 text-yellow-400"
                                      : "bg-red-500/20 text-red-400"
                                }`}
                              >
                                {trader.stats.riskScore}/10
                              </Badge>
                            </div>
                            <div className="flex justify-between items-center">
                              <span className="text-futuristic-text-muted">
                                Total Trades
                              </span>
                              <span className="text-futuristic-cyan font-semibold">
                                {trader.stats.totalTrades}
                              </span>
                            </div>
                          </div>
                        </div>
                        <div>
                          <h3 className="text-futuristic-text mb-4">
                            Monthly Performance
                          </h3>
                          <div className="space-y-3">
                            {["Jan", "Feb", "Mar", "Apr", "May", "Jun"].map(
                              (month, index) => (
                                <div
                                  key={month}
                                  className="flex items-center space-x-3"
                                >
                                  <span className="text-futuristic-text-muted w-8">
                                    {month}
                                  </span>
                                  <div className="flex-1 h-2 bg-futuristic-black rounded-full overflow-hidden">
                                    <div
                                      className="h-full bg-gradient-to-r from-futuristic-cyan to-green-400 rounded-full"
                                      style={{
                                        width: `${Math.random() * 60 + 20}%`,
                                      }}
                                    />
                                  </div>
                                  <span className="text-futuristic-cyan text-sm">
                                    +{(Math.random() * 20 + 5).toFixed(1)}%
                                  </span>
                                </div>
                              ),
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Portfolio Tab */}
              <TabsContent value="portfolio" className="space-y-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  {/* Portfolio Allocation */}
                  <Card className="bg-futuristic-gray border-futuristic-cyan/20">
                    <CardHeader>
                      <CardTitle className="text-futuristic-text flex items-center">
                        <PieChart className="mr-2 h-5 w-5 text-futuristic-cyan" />
                        Portfolio Allocation
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {trader.portfolio.map((asset, index) => (
                          <div key={index} className="space-y-2">
                            <div className="flex justify-between items-center">
                              <div className="flex items-center space-x-2">
                                <div className="w-3 h-3 rounded-full bg-futuristic-cyan"></div>
                                <span className="text-futuristic-text font-medium">
                                  {asset.name}
                                </span>
                                <span className="text-futuristic-text-muted text-sm">
                                  ({asset.symbol})
                                </span>
                              </div>
                              <div className="text-right">
                                <div className="text-futuristic-cyan font-semibold">
                                  {asset.percentage}%
                                </div>
                                <div className="text-futuristic-text-muted text-sm">
                                  {asset.amount}
                                </div>
                              </div>
                            </div>
                            <Progress
                              value={asset.percentage}
                              className="h-2 bg-futuristic-black"
                            >
                              <div
                                className="h-full bg-gradient-to-r from-futuristic-cyan to-futuristic-purple rounded-full"
                                style={{ width: `${asset.percentage}%` }}
                              />
                            </Progress>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>

                  {/* Portfolio Stats */}
                  <Card className="bg-futuristic-gray border-futuristic-cyan/20">
                    <CardHeader>
                      <CardTitle className="text-futuristic-text">
                        Portfolio Statistics
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-6">
                        <div className="grid grid-cols-2 gap-4">
                          <div className="bg-futuristic-black/30 rounded-lg p-4">
                            <div className="text-futuristic-cyan text-2xl font-bold">
                              $50.2M
                            </div>
                            <div className="text-futuristic-text-muted text-sm">
                              Total Value
                            </div>
                          </div>
                          <div className="bg-futuristic-black/30 rounded-lg p-4">
                            <div className="text-green-400 text-2xl font-bold">
                              +12.5%
                            </div>
                            <div className="text-futuristic-text-muted text-sm">
                              30d Change
                            </div>
                          </div>
                        </div>

                        <div className="space-y-3">
                          <div className="flex justify-between">
                            <span className="text-futuristic-text-muted">
                              Best Performer
                            </span>
                            <span className="text-green-400">SOL (+18.2%)</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-futuristic-text-muted">
                              Worst Performer
                            </span>
                            <span className="text-red-400">MATIC (-3.1%)</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-futuristic-text-muted">
                              Portfolio Beta
                            </span>
                            <span className="text-futuristic-cyan">1.24</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-futuristic-text-muted">
                              Diversification Score
                            </span>
                            <span className="text-futuristic-cyan">8.6/10</span>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>

              {/* Recent Trades Tab */}
              <TabsContent value="trades" className="space-y-8">
                <Card className="bg-futuristic-gray border-futuristic-cyan/20">
                  <CardHeader>
                    <CardTitle className="text-futuristic-text">
                      Recent Trading Activity
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {trader.recentTrades.map((trade, index) => (
                        <div
                          key={index}
                          className="bg-futuristic-black/30 rounded-lg p-4 border border-futuristic-cyan/10"
                        >
                          <div className="grid grid-cols-6 gap-4 items-center">
                            <div>
                              <div className="text-futuristic-text font-medium">
                                {trade.asset}
                              </div>
                              <div className="text-futuristic-text-muted text-sm">
                                {trade.date}
                              </div>
                            </div>
                            <div>
                              <Badge
                                className={`${
                                  trade.action === "BUY" ||
                                  trade.action === "LONG"
                                    ? "bg-green-500/20 text-green-400"
                                    : "bg-red-500/20 text-red-400"
                                }`}
                              >
                                {trade.action}
                              </Badge>
                            </div>
                            <div>
                              <div className="text-futuristic-text">
                                {trade.amount}
                              </div>
                              <div className="text-futuristic-text-muted text-sm">
                                Amount
                              </div>
                            </div>
                            <div>
                              <div className="text-futuristic-text">
                                {trade.price}
                              </div>
                              <div className="text-futuristic-text-muted text-sm">
                                Price
                              </div>
                            </div>
                            <div>
                              <div className="text-green-400 font-semibold">
                                {trade.profit}
                              </div>
                              <div className="text-futuristic-text-muted text-sm">
                                P&L
                              </div>
                            </div>
                            <div>
                              <Badge
                                className={`${
                                  trade.status === "closed"
                                    ? "bg-futuristic-cyan/20 text-futuristic-cyan"
                                    : "bg-yellow-500/20 text-yellow-400"
                                }`}
                              >
                                {trade.status}
                              </Badge>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Reviews Tab */}
              <TabsContent value="reviews" className="space-y-8">
                <Card className="bg-futuristic-gray border-futuristic-cyan/20">
                  <CardHeader>
                    <CardTitle className="text-futuristic-text">
                      User Reviews
                    </CardTitle>
                    <CardDescription className="text-futuristic-text-muted">
                      What other traders are saying about {trader.name}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-6">
                      {trader.reviews.map((review, index) => (
                        <div
                          key={index}
                          className="bg-futuristic-black/30 rounded-lg p-4 border border-futuristic-cyan/10"
                        >
                          <div className="flex items-start justify-between mb-3">
                            <div className="flex items-center space-x-3">
                              <Avatar className="w-10 h-10">
                                <AvatarFallback className="bg-futuristic-cyan/10 text-futuristic-cyan text-sm">
                                  {review.user.charAt(0)}
                                </AvatarFallback>
                              </Avatar>
                              <div>
                                <div className="text-futuristic-text font-medium">
                                  {review.user}
                                </div>
                                <div className="flex items-center space-x-1">
                                  {[...Array(5)].map((_, i) => (
                                    <Star
                                      key={i}
                                      className={`w-3 h-3 ${
                                        i < review.rating
                                          ? "text-futuristic-cyan fill-current"
                                          : "text-futuristic-text-muted"
                                      }`}
                                    />
                                  ))}
                                </div>
                              </div>
                            </div>
                            <div className="text-futuristic-text-muted text-sm">
                              {review.date}
                            </div>
                          </div>
                          <p className="text-futuristic-text-muted">
                            {review.comment}
                          </p>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </section>
      </div>
    </Layout>
  );
};

export default TraderProfile;
