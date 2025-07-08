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
import {
  Users,
  Shield,
  Clock,
  Star,
  MessageCircle,
  TrendingUp,
  ArrowRight,
  Search,
  Filter,
  Globe,
  DollarSign,
  CreditCard,
  Banknote,
  CheckCircle,
  AlertTriangle,
  Lock,
  Eye,
  ThumbsUp,
  ThumbsDown,
  Calendar,
  Zap,
  Award,
} from "lucide-react";

const P2P = () => {
  const [activeTab, setActiveTab] = useState("buy");
  const [selectedCrypto, setSelectedCrypto] = useState("BTC");
  const [selectedFiat, setSelectedFiat] = useState("USD");
  const [selectedPayment, setSelectedPayment] = useState("all");
  const [tradeAmount, setTradeAmount] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [showAdvancedFilters, setShowAdvancedFilters] = useState(false);

  // Mock P2P offers
  const p2pOffers = [
    {
      id: 1,
      merchant: {
        name: "CryptoMaster88",
        avatar:
          "https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg",
        rating: 4.9,
        completedTrades: 1250,
        completionRate: 98.5,
        avgResponseTime: "2 min",
        verified: true,
        online: true,
      },
      type: "sell",
      crypto: "BTC",
      fiat: "USD",
      price: 43580.0,
      marketPrice: 43250.25,
      available: 2.5,
      minLimit: 100,
      maxLimit: 10000,
      paymentMethods: ["Bank Transfer", "PayPal", "Wise"],
      terms: "Fast and secure trades. Please have your payment ready.",
      premium: 0.76,
    },
    {
      id: 2,
      merchant: {
        name: "TraderPro2024",
        avatar:
          "https://images.pexels.com/photos/7172986/pexels-photo-7172986.jpeg",
        rating: 4.8,
        completedTrades: 890,
        completionRate: 97.2,
        avgResponseTime: "3 min",
        verified: true,
        online: true,
      },
      type: "sell",
      crypto: "BTC",
      fiat: "USD",
      price: 43420.0,
      marketPrice: 43250.25,
      available: 1.8,
      minLimit: 50,
      maxLimit: 5000,
      paymentMethods: ["Cash App", "Zelle", "Bank Transfer"],
      terms: "Quick release after payment confirmation. 24/7 available.",
      premium: 0.39,
    },
    {
      id: 3,
      merchant: {
        name: "SafeTrader",
        avatar:
          "https://images.pexels.com/photos/12437056/pexels-photo-12437056.jpeg",
        rating: 4.95,
        completedTrades: 2100,
        completionRate: 99.1,
        avgResponseTime: "1 min",
        verified: true,
        online: false,
      },
      type: "sell",
      crypto: "BTC",
      fiat: "USD",
      price: 43350.0,
      marketPrice: 43250.25,
      available: 3.2,
      minLimit: 200,
      maxLimit: 15000,
      paymentMethods: ["Wire Transfer", "Bank Transfer"],
      terms: "Large amounts welcome. Instant release for verified users.",
      premium: 0.23,
    },
    {
      id: 4,
      merchant: {
        name: "BTCFastTrade",
        avatar:
          "https://images.pexels.com/photos/5792641/pexels-photo-5792641.jpeg",
        rating: 4.7,
        completedTrades: 650,
        completionRate: 96.8,
        avgResponseTime: "4 min",
        verified: true,
        online: true,
      },
      type: "buy",
      crypto: "BTC",
      fiat: "USD",
      price: 43100.0,
      marketPrice: 43250.25,
      available: 5000,
      minLimit: 100,
      maxLimit: 8000,
      paymentMethods: ["PayPal", "Venmo", "Cash App"],
      terms: "Looking for quick sellers. Payment within 30 minutes.",
      premium: -0.35,
    },
  ];

  const cryptoOptions = [
    { symbol: "BTC", name: "Bitcoin", icon: "₿" },
    { symbol: "ETH", name: "Ethereum", icon: "Ξ" },
    { symbol: "USDT", name: "Tether", icon: "₮" },
    { symbol: "BNB", name: "BNB", icon: "B" },
    { symbol: "USDC", name: "USD Coin", icon: "$" },
  ];

  const fiatOptions = [
    { code: "USD", name: "US Dollar", symbol: "$" },
    { code: "EUR", name: "Euro", symbol: "€" },
    { code: "GBP", name: "British Pound", symbol: "£" },
    { code: "JPY", name: "Japanese Yen", symbol: "¥" },
    { code: "CNY", name: "Chinese Yuan", symbol: "¥" },
  ];

  const paymentMethods = [
    { id: "all", name: "All Payment Methods", icon: DollarSign },
    { id: "bank", name: "Bank Transfer", icon: Banknote },
    { id: "paypal", name: "PayPal", icon: CreditCard },
    { id: "wise", name: "Wise", icon: Globe },
    { id: "cashapp", name: "Cash App", icon: DollarSign },
    { id: "zelle", name: "Zelle", icon: DollarSign },
  ];

  const p2pStats = {
    totalTrades: 15420000,
    activeMerchants: 45200,
    supportedCountries: 180,
    averageResponseTime: "2.5 min",
    tradingVolume24h: 289500000,
    completionRate: 98.7,
  };

  const filteredOffers = p2pOffers.filter((offer) => {
    const matchesTab = offer.type === activeTab;
    const matchesCrypto = offer.crypto === selectedCrypto;
    const matchesFiat = offer.fiat === selectedFiat;
    const matchesPayment =
      selectedPayment === "all" ||
      offer.paymentMethods.some((method) =>
        method.toLowerCase().includes(selectedPayment.toLowerCase()),
      );
    const matchesSearch =
      searchQuery === "" ||
      offer.merchant.name.toLowerCase().includes(searchQuery.toLowerCase());

    return (
      matchesTab &&
      matchesCrypto &&
      matchesFiat &&
      matchesPayment &&
      matchesSearch
    );
  });

  return (
    <Layout>
      <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-blue-900">
        {/* Hero Section */}
        <section className="relative py-16 px-4 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-cyan-500/10" />
          <div className="absolute inset-0">
            <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500/20 rounded-full blur-3xl animate-pulse" />
            <div className="absolute bottom-20 right-10 w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl animate-pulse delay-1000" />
          </div>

          <div className="relative max-w-7xl mx-auto text-center">
            <div className="flex justify-center mb-6">
              <div className="p-4 bg-gradient-to-r from-blue-500/20 to-cyan-500/20 rounded-full border border-blue-500/30">
                <Users className="w-12 h-12 text-blue-400" />
              </div>
            </div>

            <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              P2P Trading
            </h1>

            <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto">
              Trade cryptocurrencies directly with verified users worldwide.
              Fast, secure, and with over 180 payment methods supported.
            </p>

            {/* P2P Statistics */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 max-w-4xl mx-auto">
              <Card className="bg-gray-800/50 border-gray-700">
                <CardContent className="p-4 text-center">
                  <div className="text-lg font-bold text-blue-400">
                    {(p2pStats.totalTrades / 1000000).toFixed(1)}M
                  </div>
                  <div className="text-xs text-gray-400">Total Trades</div>
                </CardContent>
              </Card>
              <Card className="bg-gray-800/50 border-gray-700">
                <CardContent className="p-4 text-center">
                  <div className="text-lg font-bold text-blue-400">
                    {(p2pStats.activeMerchants / 1000).toFixed(1)}K
                  </div>
                  <div className="text-xs text-gray-400">Active Merchants</div>
                </CardContent>
              </Card>
              <Card className="bg-gray-800/50 border-gray-700">
                <CardContent className="p-4 text-center">
                  <div className="text-lg font-bold text-blue-400">
                    {p2pStats.supportedCountries}+
                  </div>
                  <div className="text-xs text-gray-400">Countries</div>
                </CardContent>
              </Card>
              <Card className="bg-gray-800/50 border-gray-700">
                <CardContent className="p-4 text-center">
                  <div className="text-lg font-bold text-blue-400">
                    {p2pStats.averageResponseTime}
                  </div>
                  <div className="text-xs text-gray-400">Avg Response</div>
                </CardContent>
              </Card>
              <Card className="bg-gray-800/50 border-gray-700">
                <CardContent className="p-4 text-center">
                  <div className="text-lg font-bold text-blue-400">
                    ${(p2pStats.tradingVolume24h / 1000000).toFixed(0)}M
                  </div>
                  <div className="text-xs text-gray-400">24h Volume</div>
                </CardContent>
              </Card>
              <Card className="bg-gray-800/50 border-gray-700">
                <CardContent className="p-4 text-center">
                  <div className="text-lg font-bold text-green-400">
                    {p2pStats.completionRate}%
                  </div>
                  <div className="text-xs text-gray-400">Success Rate</div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Main Trading Interface */}
        <section className="py-8 px-4">
          <div className="max-w-7xl mx-auto">
            <Card className="bg-gray-800/50 border-gray-700 shadow-lg shadow-blue-500/10">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-white text-2xl">
                    P2P Marketplace
                  </CardTitle>
                  <div className="flex items-center space-x-2">
                    <Badge className="bg-green-500/20 text-green-400 border-green-500/30">
                      <div className="w-2 h-2 bg-green-400 rounded-full mr-2 animate-pulse"></div>
                      Live Market
                    </Badge>
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button
                          variant="outline"
                          className="border-blue-500/40 text-blue-400"
                        >
                          <Award className="w-4 h-4 mr-2" />
                          Become Merchant
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="bg-gray-800 border-gray-700">
                        <DialogHeader>
                          <DialogTitle className="text-white">
                            Become a P2P Merchant
                          </DialogTitle>
                          <DialogDescription className="text-gray-400">
                            Start earning by providing P2P trading services to
                            other users.
                          </DialogDescription>
                        </DialogHeader>
                        <div className="space-y-4">
                          <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                              <Label className="text-gray-300">
                                Minimum Balance
                              </Label>
                              <div className="text-blue-400">$1,000</div>
                            </div>
                            <div className="space-y-2">
                              <Label className="text-gray-300">
                                KYC Required
                              </Label>
                              <div className="text-green-400">✓ Verified</div>
                            </div>
                          </div>
                          <Button className="w-full bg-blue-600 hover:bg-blue-700">
                            Apply to Become Merchant
                          </Button>
                        </div>
                      </DialogContent>
                    </Dialog>
                  </div>
                </div>
              </CardHeader>

              <CardContent>
                {/* Trading Controls */}
                <div className="space-y-6">
                  {/* Buy/Sell Tabs */}
                  <Tabs value={activeTab} onValueChange={setActiveTab}>
                    <TabsList className="bg-gray-900 border border-gray-700">
                      <TabsTrigger
                        value="buy"
                        className="data-[state=active]:bg-green-600 data-[state=active]:text-white"
                      >
                        <TrendingUp className="w-4 h-4 mr-2" />
                        Buy Crypto
                      </TabsTrigger>
                      <TabsTrigger
                        value="sell"
                        className="data-[state=active]:bg-red-600 data-[state=active]:text-white"
                      >
                        <TrendingUp className="w-4 h-4 mr-2 rotate-180" />
                        Sell Crypto
                      </TabsTrigger>
                    </TabsList>
                  </Tabs>

                  {/* Filters */}
                  <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                    <div className="space-y-2">
                      <Label className="text-gray-300">Cryptocurrency</Label>
                      <Select
                        value={selectedCrypto}
                        onValueChange={setSelectedCrypto}
                      >
                        <SelectTrigger className="bg-gray-700 border-gray-600">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent className="bg-gray-800 border-gray-700">
                          {cryptoOptions.map((crypto) => (
                            <SelectItem
                              key={crypto.symbol}
                              value={crypto.symbol}
                            >
                              <div className="flex items-center space-x-2">
                                <span className="text-blue-400">
                                  {crypto.icon}
                                </span>
                                <span>{crypto.symbol}</span>
                                <span className="text-gray-400 text-sm">
                                  {crypto.name}
                                </span>
                              </div>
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label className="text-gray-300">Fiat Currency</Label>
                      <Select
                        value={selectedFiat}
                        onValueChange={setSelectedFiat}
                      >
                        <SelectTrigger className="bg-gray-700 border-gray-600">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent className="bg-gray-800 border-gray-700">
                          {fiatOptions.map((fiat) => (
                            <SelectItem key={fiat.code} value={fiat.code}>
                              <div className="flex items-center space-x-2">
                                <span>{fiat.symbol}</span>
                                <span>{fiat.code}</span>
                                <span className="text-gray-400 text-sm">
                                  {fiat.name}
                                </span>
                              </div>
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label className="text-gray-300">Payment Method</Label>
                      <Select
                        value={selectedPayment}
                        onValueChange={setSelectedPayment}
                      >
                        <SelectTrigger className="bg-gray-700 border-gray-600">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent className="bg-gray-800 border-gray-700">
                          {paymentMethods.map((method) => (
                            <SelectItem key={method.id} value={method.id}>
                              <div className="flex items-center space-x-2">
                                <method.icon className="w-4 h-4" />
                                <span>{method.name}</span>
                              </div>
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label className="text-gray-300">
                        Amount ({selectedFiat})
                      </Label>
                      <Input
                        type="number"
                        placeholder="Enter amount"
                        value={tradeAmount}
                        onChange={(e) => setTradeAmount(e.target.value)}
                        className="bg-gray-700 border-gray-600 text-white"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label className="text-gray-300">Search Merchant</Label>
                      <div className="relative">
                        <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                        <Input
                          placeholder="Merchant name..."
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                          className="bg-gray-700 border-gray-600 text-white pl-10"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Offers List */}
                <div className="mt-8">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-white text-lg font-semibold">
                      Available Offers ({filteredOffers.length})
                    </h3>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() =>
                        setShowAdvancedFilters(!showAdvancedFilters)
                      }
                      className="border-blue-500/40 text-blue-400"
                    >
                      <Filter className="w-4 h-4 mr-2" />
                      Advanced Filters
                    </Button>
                  </div>

                  {/* Offers Table Header */}
                  <div className="bg-gray-900/50 rounded-t-lg border border-gray-700 p-4">
                    <div className="grid grid-cols-6 gap-4 text-sm text-gray-400 font-medium">
                      <div>Merchant</div>
                      <div>Price / Premium</div>
                      <div>Available / Limits</div>
                      <div>Payment Methods</div>
                      <div>Terms</div>
                      <div>Action</div>
                    </div>
                  </div>

                  {/* Offers List */}
                  <div className="bg-gray-800/50 border-x border-b border-gray-700 rounded-b-lg">
                    {filteredOffers.length > 0 ? (
                      filteredOffers.map((offer) => (
                        <div
                          key={offer.id}
                          className="border-b border-gray-700/50 last:border-b-0 p-4 hover:bg-gray-700/30 transition-colors"
                        >
                          <div className="grid grid-cols-6 gap-4 items-center">
                            {/* Merchant Info */}
                            <div className="space-y-2">
                              <div className="flex items-center space-x-2">
                                <Avatar className="w-8 h-8">
                                  <AvatarImage src={offer.merchant.avatar} />
                                  <AvatarFallback className="bg-blue-600 text-white text-sm">
                                    {offer.merchant.name.slice(0, 2)}
                                  </AvatarFallback>
                                </Avatar>
                                <div>
                                  <div className="flex items-center space-x-1">
                                    <span className="text-white font-medium text-sm">
                                      {offer.merchant.name}
                                    </span>
                                    {offer.merchant.verified && (
                                      <CheckCircle className="w-4 h-4 text-green-400" />
                                    )}
                                    {offer.merchant.online && (
                                      <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                                    )}
                                  </div>
                                  <div className="flex items-center space-x-2 text-xs text-gray-400">
                                    <div className="flex items-center">
                                      <Star className="w-3 h-3 text-yellow-400 mr-1" />
                                      {offer.merchant.rating}
                                    </div>
                                    <div>
                                      {offer.merchant.completedTrades} trades
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>

                            {/* Price & Premium */}
                            <div>
                              <div className="text-white font-semibold">
                                ${offer.price.toLocaleString()}
                              </div>
                              <div
                                className={`text-xs ${offer.premium >= 0 ? "text-red-400" : "text-green-400"}`}
                              >
                                {offer.premium >= 0 ? "+" : ""}
                                {offer.premium.toFixed(2)}%
                              </div>
                            </div>

                            {/* Available & Limits */}
                            <div>
                              <div className="text-white text-sm">
                                {offer.available} {offer.crypto}
                              </div>
                              <div className="text-xs text-gray-400">
                                ${offer.minLimit} - $
                                {offer.maxLimit.toLocaleString()}
                              </div>
                            </div>

                            {/* Payment Methods */}
                            <div>
                              <div className="flex flex-wrap gap-1">
                                {offer.paymentMethods
                                  .slice(0, 2)
                                  .map((method, index) => (
                                    <Badge
                                      key={index}
                                      variant="secondary"
                                      className="bg-blue-500/20 text-blue-400 text-xs"
                                    >
                                      {method}
                                    </Badge>
                                  ))}
                                {offer.paymentMethods.length > 2 && (
                                  <Badge
                                    variant="secondary"
                                    className="bg-gray-600 text-gray-300 text-xs"
                                  >
                                    +{offer.paymentMethods.length - 2}
                                  </Badge>
                                )}
                              </div>
                            </div>

                            {/* Terms */}
                            <div>
                              <div className="text-xs text-gray-400 line-clamp-2">
                                {offer.terms}
                              </div>
                            </div>

                            {/* Action */}
                            <div>
                              <Dialog>
                                <DialogTrigger asChild>
                                  <Button
                                    size="sm"
                                    className={`w-full ${
                                      activeTab === "buy"
                                        ? "bg-green-600 hover:bg-green-700"
                                        : "bg-red-600 hover:bg-red-700"
                                    }`}
                                  >
                                    {activeTab === "buy" ? "Buy" : "Sell"}
                                  </Button>
                                </DialogTrigger>
                                <DialogContent className="bg-gray-800 border-gray-700 max-w-md">
                                  <DialogHeader>
                                    <DialogTitle className="text-white">
                                      {activeTab === "buy" ? "Buy" : "Sell"}{" "}
                                      {offer.crypto}
                                    </DialogTitle>
                                    <DialogDescription className="text-gray-400">
                                      Trading with {offer.merchant.name}
                                    </DialogDescription>
                                  </DialogHeader>
                                  <div className="space-y-4">
                                    <div className="bg-gray-700/50 rounded-lg p-4 space-y-2">
                                      <div className="flex justify-between">
                                        <span className="text-gray-400">
                                          Price:
                                        </span>
                                        <span className="text-white">
                                          ${offer.price.toLocaleString()}
                                        </span>
                                      </div>
                                      <div className="flex justify-between">
                                        <span className="text-gray-400">
                                          Available:
                                        </span>
                                        <span className="text-white">
                                          {offer.available} {offer.crypto}
                                        </span>
                                      </div>
                                      <div className="flex justify-between">
                                        <span className="text-gray-400">
                                          Limits:
                                        </span>
                                        <span className="text-white">
                                          ${offer.minLimit} - $
                                          {offer.maxLimit.toLocaleString()}
                                        </span>
                                      </div>
                                    </div>

                                    <div className="space-y-2">
                                      <Label className="text-gray-300">
                                        Amount ({offer.fiat})
                                      </Label>
                                      <Input
                                        type="number"
                                        placeholder={`Min: ${offer.minLimit}`}
                                        className="bg-gray-700 border-gray-600 text-white"
                                      />
                                    </div>

                                    <div className="space-y-2">
                                      <Label className="text-gray-300">
                                        Payment Method
                                      </Label>
                                      <Select>
                                        <SelectTrigger className="bg-gray-700 border-gray-600">
                                          <SelectValue placeholder="Choose payment method" />
                                        </SelectTrigger>
                                        <SelectContent className="bg-gray-800 border-gray-700">
                                          {offer.paymentMethods.map(
                                            (method, index) => (
                                              <SelectItem
                                                key={index}
                                                value={method.toLowerCase()}
                                              >
                                                {method}
                                              </SelectItem>
                                            ),
                                          )}
                                        </SelectContent>
                                      </Select>
                                    </div>

                                    <Button className="w-full bg-blue-600 hover:bg-blue-700">
                                      Start Trade
                                    </Button>
                                  </div>
                                </DialogContent>
                              </Dialog>
                            </div>
                          </div>
                        </div>
                      ))
                    ) : (
                      <div className="p-8 text-center">
                        <div className="text-gray-400 mb-4">
                          No offers found matching your criteria
                        </div>
                        <Button
                          variant="outline"
                          className="border-blue-500/40 text-blue-400"
                          onClick={() => {
                            setSelectedPayment("all");
                            setSearchQuery("");
                            setTradeAmount("");
                          }}
                        >
                          Clear Filters
                        </Button>
                      </div>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="py-16 px-4 bg-gray-900/50">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-white mb-4">
                Why Choose P2P Trading?
              </h2>
              <p className="text-gray-400 text-lg max-w-2xl mx-auto">
                Experience the benefits of peer-to-peer cryptocurrency trading
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card className="bg-gray-800/50 border-gray-700 hover:border-blue-500/50 transition-all duration-300">
                <CardContent className="p-6 text-center">
                  <Shield className="w-12 h-12 text-blue-400 mx-auto mb-4" />
                  <h3 className="text-white font-bold mb-2">Secure Escrow</h3>
                  <p className="text-gray-400 text-sm">
                    Your funds are protected with our advanced escrow system
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-gray-800/50 border-gray-700 hover:border-blue-500/50 transition-all duration-300">
                <CardContent className="p-6 text-center">
                  <Globe className="w-12 h-12 text-blue-400 mx-auto mb-4" />
                  <h3 className="text-white font-bold mb-2">Global Access</h3>
                  <p className="text-gray-400 text-sm">
                    Trade with users from 180+ countries worldwide
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-gray-800/50 border-gray-700 hover:border-blue-500/50 transition-all duration-300">
                <CardContent className="p-6 text-center">
                  <CreditCard className="w-12 h-12 text-blue-400 mx-auto mb-4" />
                  <h3 className="text-white font-bold mb-2">
                    Multiple Payments
                  </h3>
                  <p className="text-gray-400 text-sm">
                    Over 180 payment methods supported globally
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-gray-800/50 border-gray-700 hover:border-blue-500/50 transition-all duration-300">
                <CardContent className="p-6 text-center">
                  <Clock className="w-12 h-12 text-blue-400 mx-auto mb-4" />
                  <h3 className="text-white font-bold mb-2">24/7 Trading</h3>
                  <p className="text-gray-400 text-sm">
                    Trade anytime with our round-the-clock marketplace
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 px-4 bg-gradient-to-r from-blue-500/10 to-cyan-500/10">
          <div className="max-w-4xl mx-auto text-center">
            <div className="flex justify-center mb-6">
              <div className="p-4 bg-gradient-to-r from-blue-500/20 to-cyan-500/20 rounded-full border border-blue-500/30">
                <Zap className="w-8 h-8 text-blue-400" />
              </div>
            </div>

            <h2 className="text-4xl font-bold text-white mb-4">
              Start P2P Trading Today
            </h2>

            <p className="text-gray-300 text-lg mb-8 max-w-2xl mx-auto">
              Join millions of users trading cryptocurrencies directly with each
              other. Safe, fast, and with competitive rates.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                className="bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white px-8 py-3 text-lg"
                asChild
              >
                <Link to="/signup">
                  Start Trading P2P
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-blue-500 text-blue-400 hover:bg-blue-500/10 px-8 py-3 text-lg"
                asChild
              >
                <Link to="/learn">Learn P2P Basics</Link>
              </Button>
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
};

export default P2P;
