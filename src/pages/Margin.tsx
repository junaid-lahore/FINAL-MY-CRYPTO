import { useState } from "react";
import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import {
  Target,
  TrendingUp,
  TrendingDown,
  AlertTriangle,
  Shield,
  Calculator,
  Zap,
  BarChart3,
  ArrowUpRight,
  ArrowDownRight,
  Info,
} from "lucide-react";

const Margin = () => {
  const [leverage, setLeverage] = useState(2);
  const [tradeAmount, setTradeAmount] = useState("");
  const [isEnabled, setIsEnabled] = useState(false);

  const leverageOptions = [2, 3, 5, 10, 20, 50, 100];

  const calculateMarginRequirement = () => {
    const amount = parseFloat(tradeAmount) || 0;
    return amount / leverage;
  };

  const calculatePotentialProfit = () => {
    const amount = parseFloat(tradeAmount) || 0;
    return amount * leverage * 0.1; // 10% price movement example
  };

  const calculateLiquidationPrice = () => {
    const currentPrice = 43250; // Example BTC price
    return currentPrice * (1 - 1 / leverage);
  };

  return (
    <Layout>
      <div className="min-h-screen bg-gradient-to-br from-futuristic-black to-slate-900 text-slate-100">
        <div className="container mx-auto p-6">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-bold text-futuristic-text mb-2">
                <Target className="inline mr-3 h-8 w-8 text-cyan-500" />
                Margin Trading
              </h1>
              <p className="text-futuristic-text-muted">
                Trade with leverage to amplify your potential returns
              </p>
            </div>
            <div className="flex items-center space-x-3">
              <Badge
                variant="outline"
                className={`${
                  isEnabled
                    ? "bg-green-500/20 text-green-400 border-green-500/30"
                    : "bg-orange-500/20 text-orange-400 border-orange-500/30"
                }`}
              >
                Margin {isEnabled ? "Enabled" : "Disabled"}
              </Badge>
            </div>
          </div>

          {!isEnabled ? (
            /* Margin Trading Setup */
            <div className="max-w-4xl mx-auto">
              <Card className="bg-slate-900/50 border-slate-700/50 backdrop-blur-sm">
                <CardContent className="p-12 text-center">
                  <div className="w-24 h-24 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Target className="w-12 h-12 text-white" />
                  </div>

                  <h2 className="text-2xl font-bold text-slate-100 mb-4">
                    Enable Margin Trading
                  </h2>

                  <p className="text-slate-400 mb-8 max-w-2xl mx-auto">
                    Margin trading allows you to trade with borrowed funds,
                    potentially amplifying both gains and losses. Please read
                    and understand the risks before enabling.
                  </p>

                  {/* Risk Warning */}
                  <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-6 mb-8 text-left max-w-2xl mx-auto">
                    <div className="flex items-start space-x-3">
                      <AlertTriangle className="w-6 h-6 text-red-500 mt-0.5 flex-shrink-0" />
                      <div>
                        <div className="font-semibold text-red-400 mb-2">
                          High Risk Warning
                        </div>
                        <ul className="text-red-300 space-y-1 text-sm">
                          <li>
                            • Margin trading can result in losses exceeding your
                            initial investment
                          </li>
                          <li>
                            • Positions can be liquidated if margin requirements
                            are not met
                          </li>
                          <li>
                            • Higher leverage increases both potential profits
                            and losses
                          </li>
                          <li>
                            • Market volatility can lead to rapid liquidations
                          </li>
                          <li>• Interest charges apply to borrowed funds</li>
                        </ul>
                      </div>
                    </div>
                  </div>

                  {/* Features */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                    <div className="p-4 bg-slate-800/30 rounded-lg">
                      <Zap className="w-8 h-8 text-cyan-500 mx-auto mb-3" />
                      <h3 className="font-semibold text-slate-100 mb-2">
                        Up to 100x Leverage
                      </h3>
                      <p className="text-slate-400 text-sm">
                        Amplify your trading power with flexible leverage
                        options
                      </p>
                    </div>
                    <div className="p-4 bg-slate-800/30 rounded-lg">
                      <BarChart3 className="w-8 h-8 text-green-500 mx-auto mb-3" />
                      <h3 className="font-semibold text-slate-100 mb-2">
                        Advanced Tools
                      </h3>
                      <p className="text-slate-400 text-sm">
                        Professional trading tools and risk management features
                      </p>
                    </div>
                    <div className="p-4 bg-slate-800/30 rounded-lg">
                      <Shield className="w-8 h-8 text-blue-500 mx-auto mb-3" />
                      <h3 className="font-semibold text-slate-100 mb-2">
                        Risk Protection
                      </h3>
                      <p className="text-slate-400 text-sm">
                        Auto-liquidation and margin call protection systems
                      </p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-center justify-center space-x-2">
                      <input
                        type="checkbox"
                        id="risk-acknowledgment"
                        className="w-4 h-4 text-cyan-600 bg-slate-800 border-slate-600 rounded focus:ring-cyan-500"
                      />
                      <label
                        htmlFor="risk-acknowledgment"
                        className="text-slate-300 text-sm"
                      >
                        I understand and acknowledge the risks of margin trading
                      </label>
                    </div>

                    <Button
                      onClick={() => setIsEnabled(true)}
                      className="bg-cyan-600 hover:bg-cyan-700 px-8 py-3"
                    >
                      Enable Margin Trading
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          ) : (
            /* Margin Trading Interface */
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
              {/* Trading Form */}
              <div className="lg:col-span-1">
                <Card className="bg-slate-900/50 border-slate-700/50 backdrop-blur-sm">
                  <CardHeader>
                    <CardTitle className="text-slate-100">
                      Margin Order
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {/* Leverage Selection */}
                    <div>
                      <Label className="text-slate-300 text-sm">
                        Leverage: {leverage}x
                      </Label>
                      <div className="grid grid-cols-4 gap-1 mt-2">
                        {leverageOptions.map((lev) => (
                          <Button
                            key={lev}
                            variant={leverage === lev ? "default" : "outline"}
                            size="sm"
                            onClick={() => setLeverage(lev)}
                            className={`text-xs ${
                              leverage === lev
                                ? "bg-cyan-600 text-white"
                                : "border-slate-700 text-slate-300"
                            }`}
                          >
                            {lev}x
                          </Button>
                        ))}
                      </div>
                    </div>

                    {/* Amount */}
                    <div>
                      <Label className="text-slate-300 text-sm">
                        Position Size (USDT)
                      </Label>
                      <Input
                        type="number"
                        placeholder="0.00"
                        value={tradeAmount}
                        onChange={(e) => setTradeAmount(e.target.value)}
                        className="bg-slate-800 border-slate-700 text-slate-100 mt-2"
                      />
                    </div>

                    {/* Margin Required */}
                    {tradeAmount && (
                      <div className="bg-slate-800/30 rounded-lg p-3">
                        <div className="flex justify-between text-sm">
                          <span className="text-slate-400">
                            Margin Required
                          </span>
                          <span className="text-slate-100">
                            ${calculateMarginRequirement().toFixed(2)}
                          </span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-slate-400">
                            Max Profit (10%)
                          </span>
                          <span className="text-green-400">
                            +${calculatePotentialProfit().toFixed(2)}
                          </span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-slate-400">Max Loss (10%)</span>
                          <span className="text-red-400">
                            -${calculatePotentialProfit().toFixed(2)}
                          </span>
                        </div>
                      </div>
                    )}

                    {/* Order Buttons */}
                    <div className="space-y-2">
                      <Button className="w-full bg-green-600 hover:bg-green-700">
                        <TrendingUp className="w-4 h-4 mr-2" />
                        Long BTC
                      </Button>
                      <Button className="w-full bg-red-600 hover:bg-red-700">
                        <TrendingDown className="w-4 h-4 mr-2" />
                        Short BTC
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Chart and Market Data */}
              <div className="lg:col-span-2">
                <Card className="bg-slate-900/50 border-slate-700/50 backdrop-blur-sm">
                  <CardHeader>
                    <CardTitle className="text-slate-100">
                      BTC/USDT Margin
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="h-96 bg-slate-800/30 rounded-lg border border-slate-700/50 p-4 relative">
                      <div className="absolute top-4 left-4">
                        <div className="text-cyan-400 text-2xl font-bold">
                          $43,250.25
                        </div>
                        <div className="text-green-400 text-sm">
                          +7.9% (24h)
                        </div>
                      </div>

                      {/* Mock Chart */}
                      <div className="absolute bottom-4 left-4 right-4 h-64">
                        <svg viewBox="0 0 400 200" className="w-full h-full">
                          {/* Chart lines */}
                          <path
                            d="M0,160 Q50,140 100,120 Q150,100 200,80 Q250,60 300,40 Q350,30 400,20"
                            stroke="rgb(0, 200, 255)"
                            strokeWidth="2"
                            fill="none"
                          />
                          {/* Candlesticks */}
                          {Array.from({ length: 20 }, (_, i) => {
                            const x = i * 20 + 10;
                            const high = 40 + Math.random() * 80;
                            const low = high - Math.random() * 30;
                            const open = low + Math.random() * (high - low);
                            const close = low + Math.random() * (high - low);
                            const isGreen = close > open;

                            return (
                              <g key={i}>
                                <line
                                  x1={x}
                                  y1={high}
                                  x2={x}
                                  y2={low}
                                  stroke={isGreen ? "#10b981" : "#ef4444"}
                                  strokeWidth="1"
                                />
                                <rect
                                  x={x - 2}
                                  y={Math.min(open, close)}
                                  width="4"
                                  height={Math.abs(close - open)}
                                  fill={isGreen ? "#10b981" : "#ef4444"}
                                />
                              </g>
                            );
                          })}
                        </svg>
                      </div>

                      {/* Liquidation Price */}
                      {tradeAmount && (
                        <div className="absolute bottom-4 right-4 bg-red-500/20 border border-red-500/50 rounded-md px-3 py-2">
                          <div className="text-xs text-red-400">
                            Liquidation Price
                          </div>
                          <div className="text-sm font-bold text-red-300">
                            ${calculateLiquidationPrice().toFixed(2)}
                          </div>
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Account Info */}
              <div className="lg:col-span-1">
                <div className="space-y-4">
                  {/* Account Balance */}
                  <Card className="bg-slate-900/50 border-slate-700/50 backdrop-blur-sm">
                    <CardHeader>
                      <CardTitle className="text-slate-100 text-base">
                        Margin Account
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-slate-400 text-sm">
                          Total Balance
                        </span>
                        <span className="text-slate-100">$12,500.00</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-400 text-sm">
                          Available
                        </span>
                        <span className="text-green-400">$8,420.15</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-400 text-sm">
                          Used Margin
                        </span>
                        <span className="text-orange-400">$4,079.85</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-400 text-sm">
                          Margin Level
                        </span>
                        <span className="text-cyan-400">306.4%</span>
                      </div>

                      <div className="pt-2">
                        <Label className="text-slate-400 text-xs">
                          Margin Level
                        </Label>
                        <Progress value={75} className="h-2 bg-slate-800 mt-1">
                          <div
                            className="h-full bg-gradient-to-r from-green-500 to-cyan-500 rounded-full"
                            style={{ width: "75%" }}
                          />
                        </Progress>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Open Positions */}
                  <Card className="bg-slate-900/50 border-slate-700/50 backdrop-blur-sm">
                    <CardHeader>
                      <CardTitle className="text-slate-100 text-base">
                        Open Positions
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        <div className="p-3 bg-slate-800/30 rounded-lg">
                          <div className="flex items-center justify-between mb-2">
                            <div className="flex items-center space-x-2">
                              <Badge
                                variant="outline"
                                className="bg-green-500/20 text-green-400 border-green-500/30 text-xs"
                              >
                                LONG
                              </Badge>
                              <span className="text-slate-100 text-sm">
                                BTC/USDT
                              </span>
                            </div>
                            <span className="text-green-400 text-sm">
                              +$245.67
                            </span>
                          </div>
                          <div className="text-xs text-slate-400">
                            Size: 0.1 BTC • 10x Leverage
                          </div>
                          <div className="text-xs text-slate-400">
                            Entry: $42,800 • Mark: $43,250
                          </div>
                        </div>

                        <div className="p-3 bg-slate-800/30 rounded-lg">
                          <div className="flex items-center justify-between mb-2">
                            <div className="flex items-center space-x-2">
                              <Badge
                                variant="outline"
                                className="bg-red-500/20 text-red-400 border-red-500/30 text-xs"
                              >
                                SHORT
                              </Badge>
                              <span className="text-slate-100 text-sm">
                                ETH/USDT
                              </span>
                            </div>
                            <span className="text-red-400 text-sm">
                              -$89.23
                            </span>
                          </div>
                          <div className="text-xs text-slate-400">
                            Size: 2 ETH • 5x Leverage
                          </div>
                          <div className="text-xs text-slate-400">
                            Entry: $2,780 • Mark: $2,745
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Risk Calculator */}
                  <Card className="bg-slate-900/50 border-slate-700/50 backdrop-blur-sm">
                    <CardHeader>
                      <CardTitle className="text-slate-100 text-base flex items-center">
                        <Calculator className="w-4 h-4 mr-2" />
                        Risk Calculator
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-3">
                          <div className="flex items-start space-x-2">
                            <Info className="w-4 h-4 text-blue-500 mt-0.5 flex-shrink-0" />
                            <div className="text-xs">
                              <div className="font-semibold text-blue-400 mb-1">
                                Risk Management
                              </div>
                              <div className="text-blue-300">
                                Use stop-loss orders and position sizing to
                                manage risk effectively.
                              </div>
                            </div>
                          </div>
                        </div>

                        <Button
                          variant="outline"
                          size="sm"
                          className="w-full border-slate-700 text-slate-300"
                        >
                          Calculate Position
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
};

export default Margin;
