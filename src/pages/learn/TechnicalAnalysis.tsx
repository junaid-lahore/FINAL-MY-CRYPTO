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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  BarChart3,
  TrendingUp,
  TrendingDown,
  Target,
  Clock,
  Zap,
  BookOpen,
  ArrowRight,
  CheckCircle,
  AlertTriangle,
  LineChart,
  Activity,
  Eye,
} from "lucide-react";

const TechnicalAnalysis = () => {
  const [activeTab, setActiveTab] = useState("basics");

  const chartPatterns = [
    {
      name: "Support and Resistance",
      description: "Key price levels where buying or selling pressure emerges",
      type: "Foundation",
      difficulty: "Beginner",
      explanation:
        "Support is a price level where demand is strong enough to prevent further decline. Resistance is where selling pressure prevents further price increases.",
      signals: [
        "Price bounces off support level multiple times",
        "Price fails to break above resistance level",
        "Higher volume at these levels confirms strength",
      ],
      trading: [
        "Buy near support levels with stop-loss below",
        "Sell near resistance levels or wait for breakout",
        "Breakouts above resistance become new support",
      ],
    },
    {
      name: "Trend Lines",
      description: "Lines connecting price highs or lows to identify trends",
      type: "Trend",
      difficulty: "Beginner",
      explanation:
        "Uptrend lines connect successive lows, downtrend lines connect successive highs. They help identify trend direction and potential reversal points.",
      signals: [
        "Price respects the trend line multiple times",
        "Higher lows in uptrends, lower highs in downtrends",
        "Breaking trend line may signal reversal",
      ],
      trading: [
        "Buy near uptrend line in uptrends",
        "Sell near downtrend line in downtrends",
        "Wait for confirmation after trend line breaks",
      ],
    },
    {
      name: "Moving Averages",
      description: "Smoothed price data to identify trend direction",
      type: "Trend",
      difficulty: "Beginner",
      explanation:
        "Moving averages smooth out price fluctuations. Common types include Simple (SMA) and Exponential (EMA). They act as dynamic support/resistance.",
      signals: [
        "Price above MA indicates uptrend",
        "Price below MA indicates downtrend",
        "MA crossovers signal trend changes",
      ],
      trading: [
        "Buy when price is above moving average",
        "Sell when price falls below moving average",
        "Use multiple timeframes for confirmation",
      ],
    },
    {
      name: "RSI (Relative Strength Index)",
      description: "Momentum oscillator measuring speed and change of price",
      type: "Momentum",
      difficulty: "Intermediate",
      explanation:
        "RSI ranges from 0-100. Values above 70 suggest overbought conditions, below 30 suggest oversold. It helps identify potential reversal points.",
      signals: [
        "RSI > 70: Potentially overbought",
        "RSI < 30: Potentially oversold",
        "Divergence between price and RSI signals weakening trend",
      ],
      trading: [
        "Consider selling when RSI > 70",
        "Consider buying when RSI < 30",
        "Wait for confirmation from price action",
      ],
    },
    {
      name: "MACD",
      description: "Moving Average Convergence Divergence indicator",
      type: "Momentum",
      difficulty: "Intermediate",
      explanation:
        "MACD shows relationship between two moving averages. It consists of MACD line, signal line, and histogram. Crossovers generate signals.",
      signals: [
        "MACD line crosses above signal line: Bullish",
        "MACD line crosses below signal line: Bearish",
        "Histogram shows momentum strength",
      ],
      trading: [
        "Buy on bullish MACD crossover",
        "Sell on bearish MACD crossover",
        "Use in conjunction with trend analysis",
      ],
    },
    {
      name: "Candlestick Patterns",
      description: "Price patterns that show market sentiment",
      type: "Pattern",
      difficulty: "Intermediate",
      explanation:
        "Candlesticks show open, high, low, close prices. Patterns like doji, hammer, engulfing provide insights into market psychology.",
      signals: [
        "Doji: Indecision, potential reversal",
        "Hammer: Bullish reversal at bottom",
        "Engulfing: Strong reversal signal",
      ],
      trading: [
        "Look for patterns at key support/resistance",
        "Confirm with volume and other indicators",
        "Set stops based on pattern invalidation",
      ],
    },
  ];

  const tradingStrategies = [
    {
      strategy: "Trend Following",
      description: "Trade in the direction of the established trend",
      timeframe: "Medium to Long-term",
      riskLevel: "Medium",
      tools: ["Moving Averages", "Trend Lines", "MACD"],
      entry: [
        "Wait for pullbacks to moving average in uptrend",
        "Buy breakouts above resistance",
        "Confirm with volume increase",
      ],
      exit: [
        "Sell when trend line breaks",
        "Exit below key moving average",
        "Take profits at resistance levels",
      ],
      pros: [
        "Works well in trending markets",
        "Clear rules",
        "Good risk/reward",
      ],
      cons: [
        "Poor performance in sideways markets",
        "Late entries",
        "Whipsaws",
      ],
    },
    {
      strategy: "Mean Reversion",
      description: "Trade against extreme price movements expecting reversal",
      timeframe: "Short to Medium-term",
      riskLevel: "High",
      tools: ["RSI", "Bollinger Bands", "Support/Resistance"],
      entry: [
        "Buy when RSI < 30 at support",
        "Sell when RSI > 70 at resistance",
        "Look for oversold/overbought conditions",
      ],
      exit: [
        "Exit when RSI returns to neutral (50)",
        "Take profits at moving average",
        "Stop loss beyond support/resistance",
      ],
      pros: ["Quick profits", "High win rate", "Works in range-bound markets"],
      cons: [
        "Can be caught in strong trends",
        "Requires precise timing",
        "High stress",
      ],
    },
    {
      strategy: "Breakout Trading",
      description: "Trade price breakouts from consolidation patterns",
      timeframe: "Short to Medium-term",
      riskLevel: "Medium-High",
      tools: ["Volume", "Support/Resistance", "Volatility indicators"],
      entry: [
        "Buy breakout above resistance with volume",
        "Enter on retest of broken resistance as support",
        "Confirm with momentum indicators",
      ],
      exit: [
        "Take profits at next resistance level",
        "Exit if price falls back into range",
        "Trail stops as trend develops",
      ],
      pros: ["Catches big moves early", "Clear entry signals", "Good momentum"],
      cons: ["Many false breakouts", "Requires quick decisions", "Gap risk"],
    },
  ];

  const timeframes = [
    {
      timeframe: "1 Minute - 15 Minutes",
      type: "Scalping",
      description: "Very short-term trades, multiple trades per day",
      suitableFor: "Full-time traders, high risk tolerance",
      indicators: ["1-min RSI", "5-min moving averages", "Volume"],
      pros: ["Quick profits", "Many opportunities", "Less overnight risk"],
      cons: ["High stress", "High fees", "Requires constant attention"],
    },
    {
      timeframe: "1 Hour - 4 Hours",
      type: "Day Trading",
      description: "Trades closed within the same day",
      suitableFor: "Active traders, moderate risk tolerance",
      indicators: ["Hourly MACD", "4H moving averages", "RSI"],
      pros: ["No overnight risk", "Good opportunities", "Manageable stress"],
      cons: [
        "Requires daily attention",
        "Missing longer trends",
        "Day job conflict",
      ],
    },
    {
      timeframe: "Daily - Weekly",
      type: "Swing Trading",
      description: "Trades held for days to weeks",
      suitableFor: "Part-time traders, busy professionals",
      indicators: ["Daily charts", "Weekly trends", "Long-term MA"],
      pros: ["Less time intensive", "Catches major moves", "Less stressful"],
      cons: ["Overnight gaps", "Fewer opportunities", "Longer to see results"],
    },
    {
      timeframe: "Monthly+",
      type: "Position Trading",
      description: "Long-term trades based on fundamental trends",
      suitableFor: "Long-term investors, low maintenance",
      indicators: ["Monthly charts", "200-day MA", "Long-term trends"],
      pros: ["Low maintenance", "Major trend capture", "Less emotional"],
      cons: [
        "Requires patience",
        "Large drawdowns",
        "Missing short-term opportunities",
      ],
    },
  ];

  const riskManagement = [
    {
      principle: "Position Sizing",
      description: "Never risk more than 1-2% of your account per trade",
      implementation: [
        "Calculate position size based on stop loss distance",
        "Use position sizing calculators",
        "Reduce size in volatile markets",
        "Increase size only with proven strategies",
      ],
    },
    {
      principle: "Stop Losses",
      description: "Always have a predetermined exit point for losing trades",
      implementation: [
        "Set stops based on technical levels, not arbitrary percentages",
        "Don't move stops against you",
        "Use trailing stops in profitable trades",
        "Accept small losses to avoid large ones",
      ],
    },
    {
      principle: "Risk-Reward Ratio",
      description: "Aim for at least 1:2 risk-reward ratio",
      implementation: [
        "Measure potential profit vs. potential loss before entering",
        "Only take trades with favorable risk-reward",
        "Let winners run, cut losers short",
        "Track your average risk-reward over time",
      ],
    },
    {
      principle: "Diversification",
      description: "Don't put all eggs in one basket",
      implementation: [
        "Trade multiple cryptocurrencies",
        "Use different strategies",
        "Spread trades across time",
        "Don't correlate all positions",
      ],
    },
  ];

  return (
    <Layout>
      <div className="min-h-screen bg-futuristic-dark">
        {/* Background Effects */}
        <div className="absolute inset-0 grid-pattern opacity-5"></div>

        <section className="py-12 relative z-10">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Breadcrumb */}
            <div className="flex items-center space-x-2 text-futuristic-text-muted mb-8">
              <Link
                to="/"
                className="hover:text-futuristic-cyan transition-colors"
              >
                Home
              </Link>
              <span>/</span>
              <Link
                to="/learn"
                className="hover:text-futuristic-cyan transition-colors"
              >
                Learn
              </Link>
              <span>/</span>
              <span className="text-futuristic-text">Technical Analysis</span>
            </div>

            {/* Header */}
            <div className="text-center mb-12">
              <Badge className="bg-futuristic-cyan/10 text-futuristic-cyan border-futuristic-cyan/30 px-4 py-2 mb-4">
                <BarChart3 className="w-4 h-4 mr-2" />
                TRADING GUIDE
              </Badge>
              <h1 className="text-4xl md:text-5xl font-bold text-futuristic-text mb-6">
                Technical{" "}
                <span className="text-futuristic-cyan neon-text">Analysis</span>
              </h1>
              <p className="text-xl text-futuristic-text-muted max-w-3xl mx-auto leading-relaxed">
                Master the art of reading charts and understanding market trends
                to make informed trading decisions.
              </p>
            </div>

            {/* Warning */}
            <Card className="bg-yellow-500/5 border-yellow-500/20 mb-12">
              <CardHeader>
                <CardTitle className="text-futuristic-text text-lg flex items-center">
                  <AlertTriangle className="w-5 h-5 text-yellow-400 mr-2" />
                  Important Disclaimer
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-futuristic-text-muted">
                  Technical analysis is not a guarantee of future price
                  movements. It's a tool for probability assessment. Always
                  combine technical analysis with proper risk management and
                  never risk more than you can afford to lose.
                </p>
              </CardContent>
            </Card>

            {/* Tabs Navigation */}
            <Tabs
              value={activeTab}
              onValueChange={setActiveTab}
              className="mb-12"
            >
              <TabsList className="bg-futuristic-black border border-futuristic-cyan/20 mb-8">
                <TabsTrigger
                  value="basics"
                  className="data-[state=active]:bg-futuristic-cyan data-[state=active]:text-futuristic-black"
                >
                  Chart Basics
                </TabsTrigger>
                <TabsTrigger
                  value="indicators"
                  className="data-[state=active]:bg-futuristic-cyan data-[state=active]:text-futuristic-black"
                >
                  Indicators
                </TabsTrigger>
                <TabsTrigger
                  value="strategies"
                  className="data-[state=active]:bg-futuristic-cyan data-[state=active]:text-futuristic-black"
                >
                  Strategies
                </TabsTrigger>
                <TabsTrigger
                  value="timeframes"
                  className="data-[state=active]:bg-futuristic-cyan data-[state=active]:text-futuristic-black"
                >
                  Timeframes
                </TabsTrigger>
                <TabsTrigger
                  value="risk"
                  className="data-[state=active]:bg-futuristic-cyan data-[state=active]:text-futuristic-black"
                >
                  Risk Management
                </TabsTrigger>
              </TabsList>

              {/* Chart Basics Tab */}
              <TabsContent value="basics">
                <div className="space-y-8">
                  <Card className="bg-futuristic-gray border-futuristic-cyan/20">
                    <CardHeader>
                      <CardTitle className="text-futuristic-text text-2xl">
                        Understanding Price Charts
                      </CardTitle>
                      <CardDescription className="text-futuristic-text-muted">
                        Learn to read and interpret cryptocurrency price charts
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <h3 className="text-futuristic-text font-semibold mb-3">
                            Chart Types:
                          </h3>
                          <ul className="space-y-2">
                            <li className="flex items-start space-x-2">
                              <LineChart className="w-4 h-4 text-futuristic-cyan mt-0.5 flex-shrink-0" />
                              <div>
                                <span className="text-futuristic-text font-medium">
                                  Line Charts:{" "}
                                </span>
                                <span className="text-futuristic-text-muted text-sm">
                                  Simple price movement over time
                                </span>
                              </div>
                            </li>
                            <li className="flex items-start space-x-2">
                              <BarChart3 className="w-4 h-4 text-futuristic-cyan mt-0.5 flex-shrink-0" />
                              <div>
                                <span className="text-futuristic-text font-medium">
                                  Bar Charts:{" "}
                                </span>
                                <span className="text-futuristic-text-muted text-sm">
                                  Show open, high, low, close prices
                                </span>
                              </div>
                            </li>
                            <li className="flex items-start space-x-2">
                              <Activity className="w-4 h-4 text-futuristic-cyan mt-0.5 flex-shrink-0" />
                              <div>
                                <span className="text-futuristic-text font-medium">
                                  Candlesticks:{" "}
                                </span>
                                <span className="text-futuristic-text-muted text-sm">
                                  Most popular, shows price action clearly
                                </span>
                              </div>
                            </li>
                          </ul>
                        </div>
                        <div>
                          <h3 className="text-futuristic-text font-semibold mb-3">
                            Key Elements:
                          </h3>
                          <ul className="space-y-2">
                            <li className="flex items-start space-x-2">
                              <CheckCircle className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                              <span className="text-futuristic-text-muted text-sm">
                                <strong>Price axis (Y):</strong> Shows price
                                levels
                              </span>
                            </li>
                            <li className="flex items-start space-x-2">
                              <CheckCircle className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                              <span className="text-futuristic-text-muted text-sm">
                                <strong>Time axis (X):</strong> Shows time
                                progression
                              </span>
                            </li>
                            <li className="flex items-start space-x-2">
                              <CheckCircle className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                              <span className="text-futuristic-text-muted text-sm">
                                <strong>Volume:</strong> Shows trading activity
                              </span>
                            </li>
                            <li className="flex items-start space-x-2">
                              <CheckCircle className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                              <span className="text-futuristic-text-muted text-sm">
                                <strong>Indicators:</strong> Mathematical
                                calculations based on price
                              </span>
                            </li>
                          </ul>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Basic Concepts */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <Card className="bg-futuristic-gray border-futuristic-cyan/20">
                      <CardHeader>
                        <CardTitle className="text-futuristic-text text-lg flex items-center">
                          <TrendingUp className="w-5 h-5 text-green-400 mr-2" />
                          Trend Identification
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <ul className="space-y-2 text-sm">
                          <li className="text-futuristic-text-muted">
                            • <strong>Uptrend:</strong> Higher highs and higher
                            lows
                          </li>
                          <li className="text-futuristic-text-muted">
                            • <strong>Downtrend:</strong> Lower highs and lower
                            lows
                          </li>
                          <li className="text-futuristic-text-muted">
                            • <strong>Sideways:</strong> Price moves in a range
                          </li>
                        </ul>
                      </CardContent>
                    </Card>

                    <Card className="bg-futuristic-gray border-futuristic-cyan/20">
                      <CardHeader>
                        <CardTitle className="text-futuristic-text text-lg flex items-center">
                          <Target className="w-5 h-5 text-futuristic-cyan mr-2" />
                          Support & Resistance
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <ul className="space-y-2 text-sm">
                          <li className="text-futuristic-text-muted">
                            • <strong>Support:</strong> Price level where buying
                            pressure emerges
                          </li>
                          <li className="text-futuristic-text-muted">
                            • <strong>Resistance:</strong> Price level where
                            selling pressure emerges
                          </li>
                          <li className="text-futuristic-text-muted">
                            • <strong>Role Reversal:</strong> Support becomes
                            resistance and vice versa
                          </li>
                        </ul>
                      </CardContent>
                    </Card>

                    <Card className="bg-futuristic-gray border-futuristic-cyan/20">
                      <CardHeader>
                        <CardTitle className="text-futuristic-text text-lg flex items-center">
                          <Activity className="w-5 h-5 text-futuristic-purple mr-2" />
                          Volume Analysis
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <ul className="space-y-2 text-sm">
                          <li className="text-futuristic-text-muted">
                            • <strong>Confirmation:</strong> Volume should
                            confirm price moves
                          </li>
                          <li className="text-futuristic-text-muted">
                            • <strong>Breakouts:</strong> High volume validates
                            breakouts
                          </li>
                          <li className="text-futuristic-text-muted">
                            • <strong>Divergence:</strong> Price vs volume
                            disagreement warns of reversal
                          </li>
                        </ul>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              </TabsContent>

              {/* Indicators Tab */}
              <TabsContent value="indicators">
                <div className="space-y-6">
                  {chartPatterns.map((pattern, index) => (
                    <Card
                      key={index}
                      className="bg-futuristic-gray border-futuristic-cyan/20"
                    >
                      <CardHeader>
                        <div className="flex items-center justify-between">
                          <div>
                            <CardTitle className="text-futuristic-text text-xl">
                              {pattern.name}
                            </CardTitle>
                            <CardDescription className="text-futuristic-text-muted">
                              {pattern.description}
                            </CardDescription>
                          </div>
                          <div className="flex space-x-2">
                            <Badge
                              className={`${
                                pattern.type === "Foundation"
                                  ? "bg-blue-500/20 text-blue-400"
                                  : pattern.type === "Trend"
                                    ? "bg-green-500/20 text-green-400"
                                    : pattern.type === "Momentum"
                                      ? "bg-purple-500/20 text-purple-400"
                                      : "bg-yellow-500/20 text-yellow-400"
                              }`}
                            >
                              {pattern.type}
                            </Badge>
                            <Badge
                              className={`${
                                pattern.difficulty === "Beginner"
                                  ? "bg-green-500/20 text-green-400"
                                  : "bg-yellow-500/20 text-yellow-400"
                              }`}
                            >
                              {pattern.difficulty}
                            </Badge>
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-6">
                          <p className="text-futuristic-text-muted">
                            {pattern.explanation}
                          </p>

                          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                              <h4 className="text-futuristic-text font-semibold mb-3">
                                📊 Key Signals:
                              </h4>
                              <ul className="space-y-2">
                                {pattern.signals.map((signal, i) => (
                                  <li
                                    key={i}
                                    className="flex items-start space-x-2"
                                  >
                                    <Eye className="w-4 h-4 text-futuristic-cyan mt-0.5 flex-shrink-0" />
                                    <span className="text-futuristic-text-muted text-sm">
                                      {signal}
                                    </span>
                                  </li>
                                ))}
                              </ul>
                            </div>

                            <div>
                              <h4 className="text-futuristic-text font-semibold mb-3">
                                💡 Trading Application:
                              </h4>
                              <ul className="space-y-2">
                                {pattern.trading.map((tip, i) => (
                                  <li
                                    key={i}
                                    className="flex items-start space-x-2"
                                  >
                                    <Target className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                                    <span className="text-futuristic-text-muted text-sm">
                                      {tip}
                                    </span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              {/* Strategies Tab */}
              <TabsContent value="strategies">
                <div className="space-y-8">
                  {tradingStrategies.map((strategy, index) => (
                    <Card
                      key={index}
                      className="bg-futuristic-gray border-futuristic-cyan/20"
                    >
                      <CardHeader>
                        <div className="flex items-center justify-between">
                          <div>
                            <CardTitle className="text-futuristic-text text-xl">
                              {strategy.strategy}
                            </CardTitle>
                            <CardDescription className="text-futuristic-text-muted">
                              {strategy.description}
                            </CardDescription>
                          </div>
                          <div className="flex space-x-2">
                            <Badge variant="outline">
                              {strategy.timeframe}
                            </Badge>
                            <Badge
                              className={`${
                                strategy.riskLevel === "Medium"
                                  ? "bg-yellow-500/20 text-yellow-400"
                                  : "bg-red-500/20 text-red-400"
                              }`}
                            >
                              {strategy.riskLevel}
                            </Badge>
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-6">
                          <div>
                            <h4 className="text-futuristic-text font-semibold mb-2">
                              🛠️ Required Tools:
                            </h4>
                            <div className="flex flex-wrap gap-2">
                              {strategy.tools.map((tool, i) => (
                                <Badge
                                  key={i}
                                  variant="outline"
                                  className="text-xs"
                                >
                                  {tool}
                                </Badge>
                              ))}
                            </div>
                          </div>

                          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                              <h4 className="text-futuristic-text font-semibold mb-3 text-green-400">
                                📈 Entry Rules:
                              </h4>
                              <ul className="space-y-2">
                                {strategy.entry.map((rule, i) => (
                                  <li
                                    key={i}
                                    className="flex items-start space-x-2"
                                  >
                                    <CheckCircle className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                                    <span className="text-futuristic-text-muted text-sm">
                                      {rule}
                                    </span>
                                  </li>
                                ))}
                              </ul>
                            </div>

                            <div>
                              <h4 className="text-futuristic-text font-semibold mb-3 text-red-400">
                                ��� Exit Rules:
                              </h4>
                              <ul className="space-y-2">
                                {strategy.exit.map((rule, i) => (
                                  <li
                                    key={i}
                                    className="flex items-start space-x-2"
                                  >
                                    <Target className="w-4 h-4 text-red-400 mt-0.5 flex-shrink-0" />
                                    <span className="text-futuristic-text-muted text-sm">
                                      {rule}
                                    </span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </div>

                          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                              <h4 className="text-futuristic-text font-semibold mb-3 text-green-400">
                                ✅ Advantages:
                              </h4>
                              <ul className="space-y-1">
                                {strategy.pros.map((pro, i) => (
                                  <li
                                    key={i}
                                    className="text-futuristic-text-muted text-sm"
                                  >
                                    • {pro}
                                  </li>
                                ))}
                              </ul>
                            </div>

                            <div>
                              <h4 className="text-futuristic-text font-semibold mb-3 text-red-400">
                                ❌ Disadvantages:
                              </h4>
                              <ul className="space-y-1">
                                {strategy.cons.map((con, i) => (
                                  <li
                                    key={i}
                                    className="text-futuristic-text-muted text-sm"
                                  >
                                    • {con}
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              {/* Timeframes Tab */}
              <TabsContent value="timeframes">
                <div className="space-y-6">
                  {timeframes.map((tf, index) => (
                    <Card
                      key={index}
                      className="bg-futuristic-gray border-futuristic-cyan/20"
                    >
                      <CardHeader>
                        <div className="flex items-center justify-between">
                          <div>
                            <CardTitle className="text-futuristic-text text-xl">
                              {tf.timeframe}
                            </CardTitle>
                            <CardDescription className="text-futuristic-text-muted">
                              {tf.type} - {tf.description}
                            </CardDescription>
                          </div>
                          <Badge className="bg-futuristic-cyan/20 text-futuristic-cyan">
                            {tf.type}
                          </Badge>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-6">
                          <div>
                            <h4 className="text-futuristic-text font-semibold mb-2">
                              👤 Suitable For:
                            </h4>
                            <p className="text-futuristic-text-muted text-sm">
                              {tf.suitableFor}
                            </p>
                          </div>

                          <div>
                            <h4 className="text-futuristic-text font-semibold mb-2">
                              📊 Key Indicators:
                            </h4>
                            <div className="flex flex-wrap gap-2">
                              {tf.indicators.map((indicator, i) => (
                                <Badge
                                  key={i}
                                  variant="outline"
                                  className="text-xs"
                                >
                                  {indicator}
                                </Badge>
                              ))}
                            </div>
                          </div>

                          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                              <h4 className="text-futuristic-text font-semibold mb-3 text-green-400">
                                ✅ Advantages:
                              </h4>
                              <ul className="space-y-1">
                                {tf.pros.map((pro, i) => (
                                  <li
                                    key={i}
                                    className="text-futuristic-text-muted text-sm"
                                  >
                                    • {pro}
                                  </li>
                                ))}
                              </ul>
                            </div>

                            <div>
                              <h4 className="text-futuristic-text font-semibold mb-3 text-red-400">
                                ❌ Disadvantages:
                              </h4>
                              <ul className="space-y-1">
                                {tf.cons.map((con, i) => (
                                  <li
                                    key={i}
                                    className="text-futuristic-text-muted text-sm"
                                  >
                                    • {con}
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              {/* Risk Management Tab */}
              <TabsContent value="risk">
                <div className="space-y-6">
                  {riskManagement.map((principle, index) => (
                    <Card
                      key={index}
                      className="bg-futuristic-gray border-futuristic-cyan/20"
                    >
                      <CardHeader>
                        <CardTitle className="text-futuristic-text text-xl">
                          {principle.principle}
                        </CardTitle>
                        <CardDescription className="text-futuristic-text-muted">
                          {principle.description}
                        </CardDescription>
                      </CardHeader>
                      <CardContent>
                        <ul className="space-y-3">
                          {principle.implementation.map((item, i) => (
                            <li key={i} className="flex items-start space-x-3">
                              <CheckCircle className="w-5 h-5 text-futuristic-cyan mt-0.5 flex-shrink-0" />
                              <span className="text-futuristic-text-muted">
                                {item}
                              </span>
                            </li>
                          ))}
                        </ul>
                      </CardContent>
                    </Card>
                  ))}

                  {/* Risk Calculator */}
                  <Card className="bg-futuristic-gray border-futuristic-cyan/20">
                    <CardHeader>
                      <CardTitle className="text-futuristic-text text-xl">
                        Trading Psychology
                      </CardTitle>
                      <CardDescription className="text-futuristic-text-muted">
                        Mental aspects of successful trading
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <h4 className="text-futuristic-text font-semibold mb-3">
                            🧠 Mental Rules:
                          </h4>
                          <ul className="space-y-2">
                            <li className="text-futuristic-text-muted text-sm">
                              • Trade with a plan, not emotions
                            </li>
                            <li className="text-futuristic-text-muted text-sm">
                              • Accept that losses are part of trading
                            </li>
                            <li className="text-futuristic-text-muted text-sm">
                              • Don't revenge trade after losses
                            </li>
                            <li className="text-futuristic-text-muted text-sm">
                              • Keep a trading journal
                            </li>
                            <li className="text-futuristic-text-muted text-sm">
                              • Take breaks to avoid burnout
                            </li>
                          </ul>
                        </div>
                        <div>
                          <h4 className="text-futuristic-text font-semibold mb-3">
                            📈 Success Metrics:
                          </h4>
                          <ul className="space-y-2">
                            <li className="text-futuristic-text-muted text-sm">
                              • Win rate (aim for 50%+)
                            </li>
                            <li className="text-futuristic-text-muted text-sm">
                              • Risk-reward ratio (aim for 1:2+)
                            </li>
                            <li className="text-futuristic-text-muted text-sm">
                              • Maximum drawdown (keep under 20%)
                            </li>
                            <li className="text-futuristic-text-muted text-sm">
                              • Consistency over time
                            </li>
                            <li className="text-futuristic-text-muted text-sm">
                              • Following your trading plan
                            </li>
                          </ul>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>
            </Tabs>

            {/* Next Steps */}
            <Card className="bg-futuristic-gray border-futuristic-cyan/20">
              <CardHeader>
                <CardTitle className="text-futuristic-text text-2xl">
                  Continue Your Journey
                </CardTitle>
                <CardDescription className="text-futuristic-text-muted">
                  Take the next steps in your crypto education
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <Link to="/learn/understanding-risks">
                    <div className="border border-futuristic-cyan/20 rounded-lg p-4 hover:border-futuristic-cyan/40 transition-colors cursor-pointer">
                      <AlertTriangle className="w-8 h-8 text-futuristic-cyan mb-3" />
                      <h3 className="text-futuristic-text font-semibold mb-2">
                        Understanding Risks
                      </h3>
                      <p className="text-futuristic-text-muted text-sm">
                        Master risk management
                      </p>
                      <div className="flex items-center mt-3 text-futuristic-cyan">
                        <span className="text-sm">Read Guide</span>
                        <ArrowRight className="w-4 h-4 ml-1" />
                      </div>
                    </div>
                  </Link>

                  <Link to="/signup">
                    <div className="border border-futuristic-cyan/20 rounded-lg p-4 hover:border-futuristic-cyan/40 transition-colors cursor-pointer">
                      <TrendingUp className="w-8 h-8 text-futuristic-cyan mb-3" />
                      <h3 className="text-futuristic-text font-semibold mb-2">
                        Start Practice Trading
                      </h3>
                      <p className="text-futuristic-text-muted text-sm">
                        Apply your knowledge
                      </p>
                      <div className="flex items-center mt-3 text-futuristic-cyan">
                        <span className="text-sm">Get Started</span>
                        <ArrowRight className="w-4 h-4 ml-1" />
                      </div>
                    </div>
                  </Link>

                  <Link to="/">
                    <div className="border border-futuristic-cyan/20 rounded-lg p-4 hover:border-futuristic-cyan/40 transition-colors cursor-pointer">
                      <BookOpen className="w-8 h-8 text-futuristic-cyan mb-3" />
                      <h3 className="text-futuristic-text font-semibold mb-2">
                        Follow Trading Pros
                      </h3>
                      <p className="text-futuristic-text-muted text-sm">
                        Learn from experts
                      </p>
                      <div className="flex items-center mt-3 text-futuristic-cyan">
                        <span className="text-sm">Explore Pros</span>
                        <ArrowRight className="w-4 h-4 ml-1" />
                      </div>
                    </div>
                  </Link>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>
      </div>
    </Layout>
  );
};

export default TechnicalAnalysis;
