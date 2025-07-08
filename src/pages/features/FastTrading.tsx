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
import {
  Zap,
  Clock,
  Activity,
  TrendingUp,
  Target,
  BarChart3,
  ArrowRight,
  CheckCircle,
  Gauge,
  Cpu,
  Globe,
  Award,
  Bolt,
  Clock3,
} from "lucide-react";

const FastTrading = () => {
  const performanceMetrics = [
    {
      metric: "Order Execution",
      value: "< 10ms",
      description: "Lightning-fast order processing",
      icon: Bolt,
      improvement: "+99.9% reliability",
    },
    {
      metric: "Market Data Updates",
      value: "Real-time",
      description: "Live price feeds with zero delay",
      icon: Activity,
      improvement: "100,000+ updates/sec",
    },
    {
      metric: "Trade Matching",
      value: "Instant",
      description: "Advanced matching engine",
      icon: Target,
      improvement: "1M+ trades/sec capacity",
    },
    {
      metric: "System Uptime",
      value: "99.99%",
      description: "Ultra-reliable infrastructure",
      icon: Gauge,
      improvement: "99.99% SLA guarantee",
    },
  ];

  const speedFeatures = [
    {
      icon: Zap,
      title: "High-Frequency Trading Ready",
      description: "Built for professional traders who need speed",
      details: [
        "Sub-millisecond order execution",
        "Co-location server options available",
        "Direct market access (DMA)",
        "Advanced order types and algorithms",
      ],
      badge: "Pro",
    },
    {
      icon: Cpu,
      title: "Advanced Matching Engine",
      description: "State-of-the-art technology for instant trades",
      details: [
        "Custom-built matching engine",
        "Priority order processing",
        "Smart order routing",
        "Minimal slippage optimization",
      ],
      badge: "Technology",
    },
    {
      icon: Globe,
      title: "Global Server Network",
      description: "Worldwide infrastructure for optimal speed",
      details: [
        "Multi-region server deployment",
        "CDN-powered market data delivery",
        "Edge computing for reduced latency",
        "Redundant network connections",
      ],
      badge: "Infrastructure",
    },
    {
      icon: Clock,
      title: "Real-Time Analytics",
      description: "Instant market insights and execution data",
      details: [
        "Live P&L calculations",
        "Real-time risk monitoring",
        "Instant trade confirmations",
        "Live portfolio updates",
      ],
      badge: "Analytics",
    },
  ];

  const tradingTools = [
    {
      name: "One-Click Trading",
      description: "Execute trades instantly with single click",
      icon: Target,
      features: [
        "Preset order sizes",
        "Quick buy/sell buttons",
        "Hotkey support",
      ],
    },
    {
      name: "Advanced Order Types",
      description: "Sophisticated order management",
      icon: BarChart3,
      features: [
        "Stop-loss automation",
        "Take-profit orders",
        "Trailing stops",
      ],
    },
    {
      name: "Market Scanner",
      description: "Real-time market opportunity detection",
      icon: Activity,
      features: ["Price alerts", "Volume spikes", "Technical patterns"],
    },
    {
      name: "Smart Routing",
      description: "Optimal execution across exchanges",
      icon: TrendingUp,
      features: [
        "Best price finding",
        "Liquidity aggregation",
        "Slippage minimization",
      ],
    },
  ];

  return (
    <Layout>
      <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-cyan-900">
        {/* Hero Section */}
        <section className="relative py-20 px-4 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 to-blue-500/10" />
          <div className="absolute inset-0">
            <div className="absolute top-20 left-10 w-72 h-72 bg-cyan-500/20 rounded-full blur-3xl animate-pulse" />
            <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl animate-pulse delay-1000" />
          </div>

          <div className="relative max-w-7xl mx-auto text-center">
            <div className="flex justify-center mb-6">
              <div className="p-4 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 rounded-full border border-cyan-500/30">
                <Zap className="w-12 h-12 text-cyan-400" />
              </div>
            </div>

            <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
              Lightning-Fast Trading
            </h1>

            <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto">
              Experience trading at the speed of light with our cutting-edge
              technology. Execute orders in milliseconds, never miss an
              opportunity again.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                className="bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white px-8 py-3 text-lg"
                asChild
              >
                <Link to="/signup">
                  Start Fast Trading
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-cyan-500 text-cyan-400 hover:bg-cyan-500/10 px-8 py-3 text-lg"
                asChild
              >
                <Link to="/market-data">View Live Markets</Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Performance Metrics */}
        <section className="py-16 px-4">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-white mb-4">
                Performance That Sets Us Apart
              </h2>
              <p className="text-gray-400 text-lg max-w-2xl mx-auto">
                Our infrastructure is built for speed, reliability, and
                precision
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {performanceMetrics.map((metric, index) => (
                <Card
                  key={index}
                  className="bg-gray-800/50 border-gray-700 hover:border-cyan-500/50 transition-all duration-300 group"
                >
                  <CardHeader className="text-center">
                    <div className="mx-auto p-3 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 rounded-full w-fit group-hover:scale-110 transition-transform">
                      <metric.icon className="w-8 h-8 text-cyan-400" />
                    </div>
                    <CardTitle className="text-white text-2xl">
                      {metric.value}
                    </CardTitle>
                    <CardDescription className="text-cyan-400 font-semibold">
                      {metric.metric}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="text-center">
                    <p className="text-gray-300 mb-2">{metric.description}</p>
                    <Badge
                      variant="secondary"
                      className="bg-cyan-500/20 text-cyan-400 border-cyan-500/30"
                    >
                      {metric.improvement}
                    </Badge>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Speed Features */}
        <section className="py-16 px-4 bg-gray-900/50">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-white mb-4">
                Built for Speed
              </h2>
              <p className="text-gray-400 text-lg max-w-2xl mx-auto">
                Every component optimized for maximum performance and minimal
                latency
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {speedFeatures.map((feature, index) => (
                <Card
                  key={index}
                  className="bg-gray-800/50 border-gray-700 hover:border-cyan-500/50 transition-all duration-300 group"
                >
                  <CardHeader>
                    <div className="flex items-center justify-between mb-4">
                      <div className="p-3 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 rounded-lg group-hover:scale-110 transition-transform">
                        <feature.icon className="w-6 h-6 text-cyan-400" />
                      </div>
                      <Badge
                        variant="secondary"
                        className="bg-cyan-500/20 text-cyan-400 border-cyan-500/30"
                      >
                        {feature.badge}
                      </Badge>
                    </div>
                    <CardTitle className="text-white text-xl">
                      {feature.title}
                    </CardTitle>
                    <CardDescription className="text-gray-400">
                      {feature.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {feature.details.map((detail, detailIndex) => (
                        <li
                          key={detailIndex}
                          className="flex items-center text-gray-300"
                        >
                          <CheckCircle className="w-4 h-4 text-cyan-400 mr-3 flex-shrink-0" />
                          {detail}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Trading Tools */}
        <section className="py-16 px-4">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-white mb-4">
                Advanced Trading Tools
              </h2>
              <p className="text-gray-400 text-lg max-w-2xl mx-auto">
                Professional-grade tools designed for speed and efficiency
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {tradingTools.map((tool, index) => (
                <Card
                  key={index}
                  className="bg-gray-800/50 border-gray-700 hover:border-cyan-500/50 transition-all duration-300 group"
                >
                  <CardHeader className="text-center">
                    <div className="mx-auto p-3 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 rounded-full w-fit group-hover:scale-110 transition-transform">
                      <tool.icon className="w-6 h-6 text-cyan-400" />
                    </div>
                    <CardTitle className="text-white text-lg">
                      {tool.name}
                    </CardTitle>
                    <CardDescription className="text-gray-400">
                      {tool.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-1">
                      {tool.features.map((feature, featureIndex) => (
                        <li
                          key={featureIndex}
                          className="text-sm text-gray-300 flex items-center"
                        >
                          <div className="w-1.5 h-1.5 bg-cyan-400 rounded-full mr-2" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 px-4 bg-gradient-to-r from-cyan-500/10 to-blue-500/10">
          <div className="max-w-4xl mx-auto text-center">
            <div className="flex justify-center mb-6">
              <div className="p-4 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 rounded-full border border-cyan-500/30">
                <Clock3 className="w-8 h-8 text-cyan-400" />
              </div>
            </div>

            <h2 className="text-4xl font-bold text-white mb-4">
              Ready to Trade at Lightning Speed?
            </h2>

            <p className="text-gray-300 text-lg mb-8 max-w-2xl mx-auto">
              Join thousands of traders who chose speed and reliability. Start
              your fast trading journey today.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                className="bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white px-8 py-3 text-lg"
                asChild
              >
                <Link to="/signup">
                  Get Started Now
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-cyan-500 text-cyan-400 hover:bg-cyan-500/10 px-8 py-3 text-lg"
                asChild
              >
                <Link to="/contact">Contact Sales</Link>
              </Button>
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
};

export default FastTrading;
