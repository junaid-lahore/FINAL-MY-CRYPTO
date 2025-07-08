import { useState } from "react";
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
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Activity,
  Copy,
  TrendingUp,
  Users,
  Star,
  Target,
  DollarSign,
  BarChart3,
  ArrowRight,
  CheckCircle,
  Shield,
  Zap,
  Clock,
  Award,
} from "lucide-react";

const CopyTrading = () => {
  const [activeTab, setActiveTab] = useState("overview");

  const topTraders = [
    {
      id: 1,
      name: "Marcus Chen",
      title: "Senior Crypto Strategist",
      image:
        "https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg",
      rating: 4.9,
      followers: 45200,
      copiers: 12800,
      totalReturn: "+2,400%",
      monthlyReturn: "+18.5%",
      winRate: 94.2,
      riskScore: 6.2,
      minCopyAmount: 100,
      maxCopyAmount: 50000,
    },
    {
      id: 2,
      name: "Sarah Johnson",
      title: "Algorithmic Trading Expert",
      image:
        "https://images.pexels.com/photos/7172986/pexels-photo-7172986.jpeg",
      rating: 4.8,
      followers: 38500,
      copiers: 9200,
      totalReturn: "+1,850%",
      monthlyReturn: "+15.2%",
      winRate: 91.3,
      riskScore: 4.8,
      minCopyAmount: 200,
      maxCopyAmount: 25000,
    },
    {
      id: 3,
      name: "Alex Rodriguez",
      title: "Futures Trading Specialist",
      image:
        "https://images.pexels.com/photos/12437056/pexels-photo-12437056.jpeg",
      rating: 4.7,
      followers: 52000,
      copiers: 15600,
      totalReturn: "+3,200%",
      monthlyReturn: "+22.1%",
      winRate: 89.1,
      riskScore: 7.8,
      minCopyAmount: 500,
      maxCopyAmount: 100000,
    },
  ];

  const howItWorks = [
    {
      step: 1,
      title: "Choose a Trader",
      description:
        "Browse our top-performing traders and analyze their strategies",
      icon: Users,
      details: [
        "View detailed trader profiles and performance history",
        "Analyze risk levels and trading strategies",
        "Read reviews from other copiers",
        "Check real-time portfolio allocation",
      ],
    },
    {
      step: 2,
      title: "Set Your Parameters",
      description: "Configure your copy trading settings and risk management",
      icon: Target,
      details: [
        "Set minimum and maximum copy amounts",
        "Choose proportion of trades to copy (10%-100%)",
        "Set stop-loss and take-profit levels",
        "Configure risk management rules",
      ],
    },
    {
      step: 3,
      title: "Start Copying",
      description: "Your account automatically mirrors the trader's positions",
      icon: Copy,
      details: [
        "Trades are executed in real-time",
        "Proportional position sizing based on your capital",
        "Automatic risk management applied",
        "24/7 monitoring and execution",
      ],
    },
    {
      step: 4,
      title: "Monitor & Optimize",
      description: "Track performance and adjust your copy trading strategy",
      icon: BarChart3,
      details: [
        "Real-time performance tracking",
        "Detailed analytics and reports",
        "Adjust copy settings anytime",
        "Switch traders or stop copying instantly",
      ],
    },
  ];

  const benefits = [
    {
      icon: TrendingUp,
      title: "Proven Performance",
      description:
        "Copy from traders with verified track records and consistent profits",
      stats: "Average 15-25% monthly returns",
    },
    {
      icon: Shield,
      title: "Risk Management",
      description:
        "Built-in risk controls and stop-loss mechanisms protect your capital",
      stats: "Maximum 10% daily drawdown limits",
    },
    {
      icon: Zap,
      title: "Instant Execution",
      description: "Trades are copied in real-time with minimal latency",
      stats: "< 50ms execution time",
    },
    {
      icon: Clock,
      title: "24/7 Trading",
      description:
        "Never miss opportunities with round-the-clock automated trading",
      stats: "365 days active monitoring",
    },
  ];

  const pricing = [
    {
      name: "Starter",
      description: "Perfect for beginners",
      price: "Free",
      features: [
        "Copy up to 3 traders",
        "$100 - $1,000 copy amounts",
        "Basic analytics",
        "Email notifications",
        "Standard support",
      ],
      popular: false,
    },
    {
      name: "Professional",
      description: "For serious copy traders",
      price: "$29/month",
      features: [
        "Copy up to 10 traders",
        "$100 - $10,000 copy amounts",
        "Advanced analytics",
        "Real-time notifications",
        "Priority support",
        "Risk management tools",
      ],
      popular: true,
    },
    {
      name: "Enterprise",
      description: "For institutional clients",
      price: "$99/month",
      features: [
        "Unlimited trader copying",
        "No copy amount limits",
        "White-label solution",
        "Custom risk parameters",
        "Dedicated account manager",
        "API access",
      ],
      popular: false,
    },
  ];

  return (
    <Layout>
      <div className="min-h-screen bg-futuristic-dark">
        {/* Background Effects */}
        <div className="absolute inset-0 grid-pattern opacity-5"></div>

        <section className="py-12 relative z-10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Breadcrumb */}
            <div className="flex items-center space-x-2 text-futuristic-text-muted mb-8">
              <Link
                to="/"
                className="hover:text-futuristic-cyan transition-colors"
              >
                Home
              </Link>
              <span>/</span>
              <span className="text-futuristic-text">Copy Trading</span>
            </div>

            {/* Header */}
            <div className="text-center mb-16">
              <Badge className="bg-futuristic-cyan/10 text-futuristic-cyan border-futuristic-cyan/30 px-4 py-2 mb-6">
                <Copy className="w-4 h-4 mr-2" />
                COPY TRADING PLATFORM
              </Badge>
              <h1 className="text-5xl md:text-6xl font-bold text-futuristic-text mb-6">
                Copy the{" "}
                <span className="text-futuristic-cyan neon-text">Best</span>
              </h1>
              <p className="text-xl text-futuristic-text-muted max-w-3xl mx-auto leading-relaxed mb-8">
                Follow and automatically copy trades from top-performing
                traders. Leverage expert strategies without the learning curve.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link to="/signup">
                  <Button
                    size="lg"
                    className="bg-futuristic-cyan text-futuristic-black hover:bg-futuristic-cyan-dark font-semibold px-8 py-3 text-lg futuristic-button"
                  >
                    Start Copy Trading
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-futuristic-cyan/40 text-futuristic-cyan hover:bg-futuristic-cyan/10 px-8 py-3 text-lg"
                >
                  View Top Traders
                </Button>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-16">
              <Card className="bg-futuristic-gray border-futuristic-cyan/20 text-center">
                <CardContent className="p-6">
                  <div className="text-3xl font-bold text-futuristic-cyan mb-2">
                    500K+
                  </div>
                  <div className="text-futuristic-text-muted">
                    Active Copiers
                  </div>
                </CardContent>
              </Card>
              <Card className="bg-futuristic-gray border-futuristic-cyan/20 text-center">
                <CardContent className="p-6">
                  <div className="text-3xl font-bold text-futuristic-cyan mb-2">
                    2,500+
                  </div>
                  <div className="text-futuristic-text-muted">
                    Expert Traders
                  </div>
                </CardContent>
              </Card>
              <Card className="bg-futuristic-gray border-futuristic-cyan/20 text-center">
                <CardContent className="p-6">
                  <div className="text-3xl font-bold text-futuristic-cyan mb-2">
                    $2.4B+
                  </div>
                  <div className="text-futuristic-text-muted">
                    Total Copied Volume
                  </div>
                </CardContent>
              </Card>
              <Card className="bg-futuristic-gray border-futuristic-cyan/20 text-center">
                <CardContent className="p-6">
                  <div className="text-3xl font-bold text-futuristic-cyan mb-2">
                    94.5%
                  </div>
                  <div className="text-futuristic-text-muted">Success Rate</div>
                </CardContent>
              </Card>
            </div>

            {/* Main Content Tabs */}
            <Tabs
              value={activeTab}
              onValueChange={setActiveTab}
              className="mb-16"
            >
              <TabsList className="bg-futuristic-black border border-futuristic-cyan/20 mb-8">
                <TabsTrigger
                  value="overview"
                  className="data-[state=active]:bg-futuristic-cyan data-[state=active]:text-futuristic-black"
                >
                  Overview
                </TabsTrigger>
                <TabsTrigger
                  value="traders"
                  className="data-[state=active]:bg-futuristic-cyan data-[state=active]:text-futuristic-black"
                >
                  Top Traders
                </TabsTrigger>
                <TabsTrigger
                  value="how-it-works"
                  className="data-[state=active]:bg-futuristic-cyan data-[state=active]:text-futuristic-black"
                >
                  How It Works
                </TabsTrigger>
                <TabsTrigger
                  value="pricing"
                  className="data-[state=active]:bg-futuristic-cyan data-[state=active]:text-futuristic-black"
                >
                  Pricing
                </TabsTrigger>
              </TabsList>

              {/* Overview Tab */}
              <TabsContent value="overview">
                <div className="space-y-16">
                  {/* Benefits */}
                  <div>
                    <h2 className="text-3xl font-bold text-futuristic-text text-center mb-12">
                      Why Choose Copy Trading?
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                      {benefits.map((benefit, index) => (
                        <Card
                          key={index}
                          className="bg-futuristic-gray border-futuristic-cyan/20 hover:border-futuristic-cyan/60 transition-all duration-300 group"
                        >
                          <CardContent className="p-6 text-center">
                            <div className="w-16 h-16 bg-futuristic-cyan/10 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-futuristic-cyan/20 transition-colors">
                              <benefit.icon className="h-8 w-8 text-futuristic-cyan" />
                            </div>
                            <h3 className="text-futuristic-text font-semibold text-lg mb-3">
                              {benefit.title}
                            </h3>
                            <p className="text-futuristic-text-muted text-sm mb-4">
                              {benefit.description}
                            </p>
                            <div className="text-futuristic-cyan font-medium text-sm">
                              {benefit.stats}
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </div>

                  {/* Featured Trader */}
                  <div className="bg-gradient-to-r from-futuristic-cyan/5 to-futuristic-purple/5 rounded-2xl p-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                      <div>
                        <h3 className="text-2xl font-bold text-futuristic-text mb-4">
                          Featured Trader of the Month
                        </h3>
                        <div className="flex items-center space-x-4 mb-6">
                          <Avatar className="w-16 h-16 border-2 border-futuristic-cyan">
                            <AvatarImage
                              src={topTraders[0].image}
                              alt={topTraders[0].name}
                            />
                            <AvatarFallback>
                              {topTraders[0].name
                                .split(" ")
                                .map((n) => n[0])
                                .join("")}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <div className="text-futuristic-text font-semibold text-lg">
                              {topTraders[0].name}
                            </div>
                            <div className="text-futuristic-cyan">
                              {topTraders[0].title}
                            </div>
                            <div className="flex items-center space-x-1">
                              {[...Array(5)].map((_, i) => (
                                <Star
                                  key={i}
                                  className={`w-4 h-4 ${i < Math.floor(topTraders[0].rating) ? "text-futuristic-cyan fill-current" : "text-futuristic-text-muted"}`}
                                />
                              ))}
                              <span className="text-futuristic-text ml-2">
                                {topTraders[0].rating}
                              </span>
                            </div>
                          </div>
                        </div>
                        <div className="grid grid-cols-2 gap-4 mb-6">
                          <div>
                            <div className="text-futuristic-cyan text-2xl font-bold">
                              {topTraders[0].totalReturn}
                            </div>
                            <div className="text-futuristic-text-muted text-sm">
                              Total Return
                            </div>
                          </div>
                          <div>
                            <div className="text-futuristic-cyan text-2xl font-bold">
                              {topTraders[0].winRate}%
                            </div>
                            <div className="text-futuristic-text-muted text-sm">
                              Win Rate
                            </div>
                          </div>
                        </div>
                        <Link to={`/trader-profile/${topTraders[0].id}`}>
                          <Button className="bg-futuristic-cyan text-futuristic-black hover:bg-futuristic-cyan-dark">
                            Copy This Trader
                            <Copy className="ml-2 h-4 w-4" />
                          </Button>
                        </Link>
                      </div>
                      <div className="bg-futuristic-black/30 rounded-lg p-6">
                        <h4 className="text-futuristic-text font-semibold mb-4">
                          Performance Chart
                        </h4>
                        <div className="h-48 relative">
                          <svg viewBox="0 0 300 150" className="w-full h-full">
                            <defs>
                              <linearGradient
                                id="performanceGradient"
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
                              d="M0,120 Q75,80 150,60 T300,30"
                              stroke="rgb(0, 200, 255)"
                              strokeWidth="3"
                              fill="none"
                            />
                            <path
                              d="M0,120 Q75,80 150,60 T300,30 L300,150 L0,150 Z"
                              fill="url(#performanceGradient)"
                            />
                          </svg>
                          <div className="absolute top-4 right-4 text-futuristic-cyan font-bold">
                            +{topTraders[0].monthlyReturn}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </TabsContent>

              {/* Top Traders Tab */}
              <TabsContent value="traders">
                <div className="space-y-6">
                  <h2 className="text-3xl font-bold text-futuristic-text text-center mb-8">
                    Top Performing Traders
                  </h2>
                  {topTraders.map((trader, index) => (
                    <Card
                      key={trader.id}
                      className="bg-futuristic-gray border-futuristic-cyan/20 hover:border-futuristic-cyan/60 transition-all duration-300"
                    >
                      <CardContent className="p-6">
                        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 items-center">
                          <div className="flex items-center space-x-4">
                            <div className="text-futuristic-cyan font-bold text-2xl">
                              #{index + 1}
                            </div>
                            <Avatar className="w-16 h-16 border-2 border-futuristic-cyan">
                              <AvatarImage
                                src={trader.image}
                                alt={trader.name}
                              />
                              <AvatarFallback>
                                {trader.name
                                  .split(" ")
                                  .map((n) => n[0])
                                  .join("")}
                              </AvatarFallback>
                            </Avatar>
                            <div>
                              <div className="text-futuristic-text font-semibold text-lg">
                                {trader.name}
                              </div>
                              <div className="text-futuristic-cyan text-sm">
                                {trader.title}
                              </div>
                              <div className="flex items-center space-x-1 mt-1">
                                {[...Array(5)].map((_, i) => (
                                  <Star
                                    key={i}
                                    className={`w-3 h-3 ${i < Math.floor(trader.rating) ? "text-futuristic-cyan fill-current" : "text-futuristic-text-muted"}`}
                                  />
                                ))}
                                <span className="text-futuristic-text text-xs ml-1">
                                  {trader.rating}
                                </span>
                              </div>
                            </div>
                          </div>

                          <div className="grid grid-cols-2 gap-4">
                            <div>
                              <div className="text-futuristic-cyan font-bold">
                                {trader.totalReturn}
                              </div>
                              <div className="text-futuristic-text-muted text-xs">
                                Total Return
                              </div>
                            </div>
                            <div>
                              <div className="text-futuristic-cyan font-bold">
                                {trader.winRate}%
                              </div>
                              <div className="text-futuristic-text-muted text-xs">
                                Win Rate
                              </div>
                            </div>
                          </div>

                          <div className="grid grid-cols-2 gap-4">
                            <div>
                              <div className="text-futuristic-text font-medium">
                                {trader.followers.toLocaleString()}
                              </div>
                              <div className="text-futuristic-text-muted text-xs">
                                Followers
                              </div>
                            </div>
                            <div>
                              <div className="text-futuristic-text font-medium">
                                {trader.copiers.toLocaleString()}
                              </div>
                              <div className="text-futuristic-text-muted text-xs">
                                Copiers
                              </div>
                            </div>
                          </div>

                          <div className="flex space-x-2">
                            <Link
                              to={`/trader-profile/${trader.id}`}
                              className="flex-1"
                            >
                              <Button
                                variant="outline"
                                className="w-full border-futuristic-cyan/40 text-futuristic-cyan hover:bg-futuristic-cyan/10"
                              >
                                View Profile
                              </Button>
                            </Link>
                            <Button className="flex-1 bg-futuristic-cyan text-futuristic-black hover:bg-futuristic-cyan-dark">
                              <Copy className="w-4 h-4 mr-2" />
                              Copy
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              {/* How It Works Tab */}
              <TabsContent value="how-it-works">
                <div className="space-y-12">
                  <h2 className="text-3xl font-bold text-futuristic-text text-center mb-8">
                    How Copy Trading Works
                  </h2>
                  <div className="space-y-8">
                    {howItWorks.map((step, index) => (
                      <Card
                        key={index}
                        className="bg-futuristic-gray border-futuristic-cyan/20"
                      >
                        <CardContent className="p-8">
                          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                            <div className="flex items-start space-x-6">
                              <div className="w-16 h-16 bg-futuristic-cyan text-futuristic-black rounded-full flex items-center justify-center font-bold text-xl flex-shrink-0">
                                {step.step}
                              </div>
                              <div>
                                <h3 className="text-futuristic-text font-bold text-xl mb-3">
                                  {step.title}
                                </h3>
                                <p className="text-futuristic-text-muted leading-relaxed">
                                  {step.description}
                                </p>
                              </div>
                            </div>
                            <div>
                              <ul className="space-y-3">
                                {step.details.map((detail, i) => (
                                  <li
                                    key={i}
                                    className="flex items-start space-x-3"
                                  >
                                    <CheckCircle className="w-5 h-5 text-futuristic-cyan mt-0.5 flex-shrink-0" />
                                    <span className="text-futuristic-text-muted text-sm">
                                      {detail}
                                    </span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              </TabsContent>

              {/* Pricing Tab */}
              <TabsContent value="pricing">
                <div className="space-y-12">
                  <div className="text-center">
                    <h2 className="text-3xl font-bold text-futuristic-text mb-4">
                      Choose Your Plan
                    </h2>
                    <p className="text-futuristic-text-muted max-w-2xl mx-auto">
                      Select the perfect copy trading plan for your investment
                      strategy and budget.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {pricing.map((plan, index) => (
                      <Card
                        key={index}
                        className={`relative ${plan.popular ? "border-futuristic-cyan shadow-2xl shadow-futuristic-cyan/20" : "border-futuristic-cyan/20"} bg-futuristic-gray`}
                      >
                        {plan.popular && (
                          <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                            <Badge className="bg-futuristic-cyan text-futuristic-black px-4 py-1">
                              Most Popular
                            </Badge>
                          </div>
                        )}
                        <CardHeader className="text-center pb-2">
                          <CardTitle className="text-futuristic-text text-xl">
                            {plan.name}
                          </CardTitle>
                          <CardDescription className="text-futuristic-text-muted">
                            {plan.description}
                          </CardDescription>
                          <div className="py-4">
                            <div className="text-4xl font-bold text-futuristic-cyan">
                              {plan.price}
                            </div>
                            {plan.price !== "Free" && (
                              <div className="text-futuristic-text-muted text-sm">
                                per month
                              </div>
                            )}
                          </div>
                        </CardHeader>
                        <CardContent>
                          <ul className="space-y-3 mb-6">
                            {plan.features.map((feature, i) => (
                              <li
                                key={i}
                                className="flex items-start space-x-3"
                              >
                                <CheckCircle className="w-5 h-5 text-futuristic-cyan mt-0.5 flex-shrink-0" />
                                <span className="text-futuristic-text-muted text-sm">
                                  {feature}
                                </span>
                              </li>
                            ))}
                          </ul>
                          <Button
                            className={`w-full ${plan.popular ? "bg-futuristic-cyan text-futuristic-black hover:bg-futuristic-cyan-dark" : "border-futuristic-cyan/40 text-futuristic-cyan hover:bg-futuristic-cyan/10"}`}
                            variant={plan.popular ? "default" : "outline"}
                          >
                            {plan.price === "Free"
                              ? "Get Started Free"
                              : "Choose Plan"}
                          </Button>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              </TabsContent>
            </Tabs>

            {/* CTA Section */}
            <div className="text-center bg-gradient-to-r from-futuristic-cyan/10 to-futuristic-purple/10 rounded-2xl p-12">
              <h2 className="text-3xl font-bold text-futuristic-text mb-4">
                Ready to Start Copy Trading?
              </h2>
              <p className="text-futuristic-text-muted mb-8 max-w-2xl mx-auto">
                Join thousands of successful investors who are already profiting
                from copy trading. Start with as little as $100.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link to="/signup">
                  <Button
                    size="lg"
                    className="bg-futuristic-cyan text-futuristic-black hover:bg-futuristic-cyan-dark font-semibold px-8 py-3"
                  >
                    Start Copy Trading Now
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
                <Link to="/learn">
                  <Button
                    size="lg"
                    variant="outline"
                    className="border-futuristic-cyan/40 text-futuristic-cyan hover:bg-futuristic-cyan/10 px-8 py-3"
                  >
                    Learn More
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
};

export default CopyTrading;
