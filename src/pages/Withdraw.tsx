import { useState } from "react";
import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Send,
  ArrowLeft,
  Shield,
  AlertTriangle,
  Clock,
  Wallet,
  CreditCard,
  Banknote,
  CheckCircle,
  Copy,
  ExternalLink,
} from "lucide-react";

const Withdraw = () => {
  const [selectedCrypto, setSelectedCrypto] = useState("BTC");
  const [selectedNetwork, setSelectedNetwork] = useState("Bitcoin");
  const [withdrawAddress, setWithdrawAddress] = useState("");
  const [withdrawAmount, setWithdrawAmount] = useState("");
  const [selectedFiatMethod, setSelectedFiatMethod] = useState("bank");

  // Mock user balances
  const balances = [
    { symbol: "BTC", name: "Bitcoin", available: 2.45, locked: 0.15 },
    { symbol: "ETH", name: "Ethereum", available: 5.8, locked: 0.2 },
    { symbol: "USDT", name: "Tether", available: 3200, locked: 0 },
    { symbol: "SOL", name: "Solana", available: 8.5, locked: 0 },
  ];

  // Mock crypto options with withdrawal info
  const cryptoOptions = [
    {
      symbol: "BTC",
      name: "Bitcoin",
      networks: ["Bitcoin", "Lightning Network"],
      minWithdraw: 0.001,
      maxWithdraw: 10,
      fee: 0.0005,
      estimatedTime: "10-30 min",
    },
    {
      symbol: "ETH",
      name: "Ethereum",
      networks: ["Ethereum", "Arbitrum", "Polygon"],
      minWithdraw: 0.01,
      maxWithdraw: 50,
      fee: 0.005,
      estimatedTime: "5-15 min",
    },
    {
      symbol: "USDT",
      name: "Tether",
      networks: ["Ethereum", "TRON", "BSC", "Polygon"],
      minWithdraw: 10,
      maxWithdraw: 10000,
      fee: 1,
      estimatedTime: "5-15 min",
    },
    {
      symbol: "SOL",
      name: "Solana",
      networks: ["Solana"],
      minWithdraw: 0.1,
      maxWithdraw: 100,
      fee: 0.01,
      estimatedTime: "1-3 min",
    },
  ];

  const selectedCryptoData = cryptoOptions.find(
    (c) => c.symbol === selectedCrypto,
  );
  const selectedBalance = balances.find((b) => b.symbol === selectedCrypto);

  const formatNumber = (num: number, decimals = 8) => {
    return new Intl.NumberFormat("en-US", {
      minimumFractionDigits: Math.min(decimals, 2),
      maximumFractionDigits: decimals,
    }).format(num);
  };

  const calculateReceiveAmount = () => {
    const amount = parseFloat(withdrawAmount) || 0;
    const fee = selectedCryptoData?.fee || 0;
    return Math.max(0, amount - fee);
  };

  const handleMaxAmount = () => {
    if (selectedBalance && selectedCryptoData) {
      const maxAmount = Math.max(
        0,
        selectedBalance.available - selectedCryptoData.fee,
      );
      setWithdrawAmount(maxAmount.toString());
    }
  };

  return (
    <Layout>
      <div className="min-h-screen bg-gradient-to-br from-futuristic-black to-slate-900 text-slate-100">
        <div className="container mx-auto p-6 max-w-4xl">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center space-x-4">
              <Link to="/assets">
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-slate-400 hover:text-slate-100"
                >
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back to Assets
                </Button>
              </Link>
              <div>
                <h1 className="text-3xl font-bold text-futuristic-text">
                  <Send className="inline mr-3 h-8 w-8 text-cyan-500" />
                  Withdraw Funds
                </h1>
                <p className="text-futuristic-text-muted">
                  Send crypto or withdraw fiat from your account
                </p>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <Tabs defaultValue="crypto" className="w-full">
            <TabsList className="bg-slate-900/50 border border-slate-700/50 mb-6">
              <TabsTrigger
                value="crypto"
                className="data-[state=active]:bg-cyan-600 data-[state=active]:text-white"
              >
                <Send className="w-4 h-4 mr-2" />
                Crypto Withdrawal
              </TabsTrigger>
              <TabsTrigger
                value="fiat"
                className="data-[state=active]:bg-cyan-600 data-[state=active]:text-white"
              >
                <CreditCard className="w-4 h-4 mr-2" />
                Fiat Withdrawal
              </TabsTrigger>
            </TabsList>

            {/* Crypto Withdrawal */}
            <TabsContent value="crypto">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Left Column - Form */}
                <div className="space-y-6">
                  {/* Asset Selection */}
                  <Card className="bg-slate-900/50 border-slate-700/50 backdrop-blur-sm">
                    <CardHeader>
                      <CardTitle className="text-slate-100">
                        Select Asset
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div>
                        <Label className="text-slate-300 text-sm">
                          Cryptocurrency
                        </Label>
                        <Select
                          value={selectedCrypto}
                          onValueChange={setSelectedCrypto}
                        >
                          <SelectTrigger className="bg-slate-800 border-slate-700">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent className="bg-slate-800 border-slate-700">
                            {cryptoOptions.map((crypto) => (
                              <SelectItem
                                key={crypto.symbol}
                                value={crypto.symbol}
                              >
                                <div className="flex items-center justify-between w-full">
                                  <div className="flex items-center space-x-3">
                                    <div className="w-6 h-6 bg-cyan-500/10 rounded-full flex items-center justify-center">
                                      <span className="text-cyan-400 font-semibold text-xs">
                                        {crypto.symbol}
                                      </span>
                                    </div>
                                    <span className="font-medium">
                                      {crypto.symbol}
                                    </span>
                                  </div>
                                  <span className="text-slate-400 text-sm">
                                    {formatNumber(
                                      balances.find(
                                        (b) => b.symbol === crypto.symbol,
                                      )?.available || 0,
                                      6,
                                    )}
                                  </span>
                                </div>
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>

                      {selectedCryptoData && (
                        <div>
                          <Label className="text-slate-300 text-sm">
                            Network
                          </Label>
                          <Select
                            value={selectedNetwork}
                            onValueChange={setSelectedNetwork}
                          >
                            <SelectTrigger className="bg-slate-800 border-slate-700">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent className="bg-slate-800 border-slate-700">
                              {selectedCryptoData.networks.map((network) => (
                                <SelectItem key={network} value={network}>
                                  {network}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                      )}
                    </CardContent>
                  </Card>

                  {/* Withdrawal Address */}
                  <Card className="bg-slate-900/50 border-slate-700/50 backdrop-blur-sm">
                    <CardHeader>
                      <CardTitle className="text-slate-100">
                        Withdrawal Address
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div>
                        <Label className="text-slate-300 text-sm">
                          {selectedCrypto} Address ({selectedNetwork})
                        </Label>
                        <Input
                          placeholder="Enter destination address"
                          value={withdrawAddress}
                          onChange={(e) => setWithdrawAddress(e.target.value)}
                          className="bg-slate-800 border-slate-700 text-slate-100 font-mono text-sm mt-2"
                        />
                        <div className="text-xs text-slate-500 mt-1">
                          Double-check the address. Crypto transactions are
                          irreversible.
                        </div>
                      </div>

                      <div className="flex items-center space-x-2">
                        <Button
                          variant="outline"
                          size="sm"
                          className="border-slate-700 text-slate-400"
                        >
                          <Copy className="w-4 h-4 mr-2" />
                          Paste
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          className="border-slate-700 text-slate-400"
                        >
                          Address Book
                        </Button>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Amount */}
                  <Card className="bg-slate-900/50 border-slate-700/50 backdrop-blur-sm">
                    <CardHeader>
                      <CardTitle className="text-slate-100">Amount</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <Label className="text-slate-300 text-sm">
                            Withdrawal Amount
                          </Label>
                          <div className="text-sm text-slate-400">
                            Available:{" "}
                            {formatNumber(selectedBalance?.available || 0, 6)}{" "}
                            {selectedCrypto}
                          </div>
                        </div>
                        <div className="relative">
                          <Input
                            type="number"
                            placeholder="0.00"
                            value={withdrawAmount}
                            onChange={(e) => setWithdrawAmount(e.target.value)}
                            className="bg-slate-800 border-slate-700 text-slate-100 pr-20"
                          />
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={handleMaxAmount}
                            className="absolute right-2 top-1/2 transform -translate-y-1/2 text-cyan-400 hover:text-cyan-300"
                          >
                            MAX
                          </Button>
                        </div>
                      </div>

                      {selectedCryptoData && withdrawAmount && (
                        <div className="bg-slate-800/50 rounded-lg p-4 space-y-2">
                          <div className="flex justify-between text-sm">
                            <span className="text-slate-400">
                              Withdrawal Amount
                            </span>
                            <span className="text-slate-100">
                              {formatNumber(parseFloat(withdrawAmount), 8)}{" "}
                              {selectedCrypto}
                            </span>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span className="text-slate-400">Network Fee</span>
                            <span className="text-red-400">
                              -{formatNumber(selectedCryptoData.fee, 8)}{" "}
                              {selectedCrypto}
                            </span>
                          </div>
                          <div className="border-t border-slate-700 pt-2">
                            <div className="flex justify-between text-sm">
                              <span className="text-slate-300 font-semibold">
                                You'll Receive
                              </span>
                              <span className="text-green-400 font-semibold">
                                {formatNumber(calculateReceiveAmount(), 8)}{" "}
                                {selectedCrypto}
                              </span>
                            </div>
                          </div>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                </div>

                {/* Right Column - Info & Security */}
                <div className="space-y-6">
                  {/* Withdrawal Limits */}
                  {selectedCryptoData && (
                    <Card className="bg-slate-900/50 border-slate-700/50 backdrop-blur-sm">
                      <CardHeader>
                        <CardTitle className="text-slate-100">
                          Withdrawal Information
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                          <div className="bg-slate-800/50 rounded-lg p-3">
                            <div className="text-xs text-slate-400 mb-1">
                              Min Withdrawal
                            </div>
                            <div className="text-sm font-semibold text-slate-100">
                              {formatNumber(selectedCryptoData.minWithdraw, 8)}{" "}
                              {selectedCrypto}
                            </div>
                          </div>
                          <div className="bg-slate-800/50 rounded-lg p-3">
                            <div className="text-xs text-slate-400 mb-1">
                              Max Per Day
                            </div>
                            <div className="text-sm font-semibold text-slate-100">
                              {formatNumber(selectedCryptoData.maxWithdraw, 8)}{" "}
                              {selectedCrypto}
                            </div>
                          </div>
                        </div>

                        <div className="bg-slate-800/50 rounded-lg p-3">
                          <div className="text-xs text-slate-400 mb-1">
                            Processing Time
                          </div>
                          <div className="text-sm font-semibold text-slate-100 flex items-center">
                            <Clock className="w-4 h-4 mr-2 text-cyan-500" />
                            {selectedCryptoData.estimatedTime}
                          </div>
                        </div>

                        <div className="bg-slate-800/50 rounded-lg p-3">
                          <div className="text-xs text-slate-400 mb-1">
                            Network Fee
                          </div>
                          <div className="text-sm font-semibold text-red-400">
                            {formatNumber(selectedCryptoData.fee, 8)}{" "}
                            {selectedCrypto}
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  )}

                  {/* Security Verification */}
                  <Card className="bg-slate-900/50 border-slate-700/50 backdrop-blur-sm">
                    <CardHeader>
                      <CardTitle className="text-slate-100 flex items-center">
                        <Shield className="w-5 h-5 mr-2 text-green-500" />
                        Security Verification
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-slate-300 text-sm">
                            2FA Authentication
                          </span>
                          <CheckCircle className="w-5 h-5 text-green-500" />
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-slate-300 text-sm">
                            Email Verification
                          </span>
                          <CheckCircle className="w-5 h-5 text-green-500" />
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-slate-300 text-sm">
                            SMS Verification
                          </span>
                          <CheckCircle className="w-5 h-5 text-green-500" />
                        </div>
                      </div>

                      <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-4">
                        <div className="flex items-start space-x-3">
                          <Shield className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                          <div className="text-sm">
                            <div className="font-semibold text-green-400 mb-1">
                              Account Verified
                            </div>
                            <div className="text-green-300">
                              Your account has full withdrawal privileges with
                              enhanced security protection.
                            </div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Important Notice */}
                  <Card className="bg-slate-900/50 border-slate-700/50 backdrop-blur-sm">
                    <CardContent className="p-4">
                      <div className="bg-orange-500/10 border border-orange-500/30 rounded-lg p-4">
                        <div className="flex items-start space-x-3">
                          <AlertTriangle className="w-5 h-5 text-orange-500 mt-0.5 flex-shrink-0" />
                          <div className="text-sm">
                            <div className="font-semibold text-orange-400 mb-1">
                              Important Notice
                            </div>
                            <ul className="text-orange-300 space-y-1 text-xs">
                              <li>
                                • Withdrawals are processed within{" "}
                                {selectedCryptoData?.estimatedTime || "minutes"}
                              </li>
                              <li>
                                • Double-check the address and network before
                                confirming
                              </li>
                              <li>
                                • Transactions are irreversible once confirmed
                              </li>
                              <li>• Contact support if you need assistance</li>
                            </ul>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Submit Button */}
                  <Button
                    className="w-full bg-cyan-600 hover:bg-cyan-700 text-white py-3"
                    disabled={
                      !withdrawAddress ||
                      !withdrawAmount ||
                      parseFloat(withdrawAmount) <= 0
                    }
                  >
                    <Send className="w-4 h-4 mr-2" />
                    Confirm Withdrawal
                  </Button>
                </div>
              </div>
            </TabsContent>

            {/* Fiat Withdrawal */}
            <TabsContent value="fiat">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Left Column - Method Selection */}
                <div className="space-y-6">
                  <Card className="bg-slate-900/50 border-slate-700/50 backdrop-blur-sm">
                    <CardHeader>
                      <CardTitle className="text-slate-100">
                        Withdrawal Method
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      {/* Bank Transfer */}
                      <div
                        className={`border-2 rounded-lg p-4 cursor-pointer transition-colors ${
                          selectedFiatMethod === "bank"
                            ? "border-cyan-500 bg-cyan-500/10"
                            : "border-slate-700 hover:border-slate-600"
                        }`}
                        onClick={() => setSelectedFiatMethod("bank")}
                      >
                        <div className="flex items-center space-x-3">
                          <Banknote className="w-6 h-6 text-green-500" />
                          <div>
                            <div className="font-semibold text-slate-100">
                              Bank Transfer
                            </div>
                            <div className="text-sm text-slate-400">
                              1-3 days • $0 fee
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Wire Transfer */}
                      <div
                        className={`border-2 rounded-lg p-4 cursor-pointer transition-colors ${
                          selectedFiatMethod === "wire"
                            ? "border-cyan-500 bg-cyan-500/10"
                            : "border-slate-700 hover:border-slate-600"
                        }`}
                        onClick={() => setSelectedFiatMethod("wire")}
                      >
                        <div className="flex items-center space-x-3">
                          <ExternalLink className="w-6 h-6 text-blue-500" />
                          <div>
                            <div className="font-semibold text-slate-100">
                              Wire Transfer
                            </div>
                            <div className="text-sm text-slate-400">
                              Same day • $25 fee
                            </div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Amount Input */}
                  <Card className="bg-slate-900/50 border-slate-700/50 backdrop-blur-sm">
                    <CardHeader>
                      <CardTitle className="text-slate-100">
                        Withdrawal Amount
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <Label className="text-slate-300 text-sm">
                            Amount (USD)
                          </Label>
                          <div className="text-sm text-slate-400">
                            Available: $8,420.15
                          </div>
                        </div>
                        <Input
                          type="number"
                          placeholder="100.00"
                          className="bg-slate-800 border-slate-700 text-slate-100 text-lg"
                        />
                      </div>

                      <div className="grid grid-cols-3 gap-2">
                        {["$100", "$500", "$1000"].map((amount) => (
                          <Button
                            key={amount}
                            variant="outline"
                            size="sm"
                            className="border-slate-700 text-slate-300 hover:bg-slate-700"
                          >
                            {amount}
                          </Button>
                        ))}
                      </div>

                      <div className="bg-slate-800/50 rounded-lg p-3">
                        <div className="flex justify-between text-sm">
                          <span className="text-slate-400">Processing Fee</span>
                          <span className="text-slate-100">
                            {selectedFiatMethod === "wire" ? "$25" : "$0"}
                          </span>
                        </div>
                        <div className="flex justify-between text-sm border-t border-slate-700 pt-2 mt-2">
                          <span className="text-slate-300 font-semibold">
                            You'll Receive
                          </span>
                          <span className="text-green-400 font-semibold">
                            $975.00
                          </span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Right Column - Bank Information */}
                <div className="space-y-6">
                  <Card className="bg-slate-900/50 border-slate-700/50 backdrop-blur-sm">
                    <CardHeader>
                      <CardTitle className="text-slate-100">
                        Bank Account Information
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="bg-slate-800/50 rounded-lg p-4 space-y-3">
                        <div>
                          <div className="text-xs text-slate-400">
                            Account Holder
                          </div>
                          <div className="text-sm font-semibold text-slate-100">
                            John Doe
                          </div>
                        </div>
                        <div>
                          <div className="text-xs text-slate-400">
                            Bank Name
                          </div>
                          <div className="text-sm font-semibold text-slate-100">
                            Chase Bank
                          </div>
                        </div>
                        <div>
                          <div className="text-xs text-slate-400">
                            Account Number
                          </div>
                          <div className="text-sm font-semibold text-slate-100">
                            ****1234
                          </div>
                        </div>
                        <div>
                          <div className="text-xs text-slate-400">
                            Routing Number
                          </div>
                          <div className="text-sm font-semibold text-slate-100">
                            021000021
                          </div>
                        </div>
                      </div>

                      <Button
                        variant="outline"
                        className="w-full border-slate-700 text-slate-300"
                      >
                        Add New Bank Account
                      </Button>
                    </CardContent>
                  </Card>

                  {/* Processing Info */}
                  <Card className="bg-slate-900/50 border-slate-700/50 backdrop-blur-sm">
                    <CardHeader>
                      <CardTitle className="text-slate-100">
                        Processing Information
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-4">
                        <div className="flex items-start space-x-3">
                          <Clock className="w-5 h-5 text-blue-500 mt-0.5 flex-shrink-0" />
                          <div className="text-sm">
                            <div className="font-semibold text-blue-400 mb-1">
                              Processing Time
                            </div>
                            <div className="text-blue-300">
                              {selectedFiatMethod === "wire"
                                ? "Wire transfers are processed the same business day"
                                : "Bank transfers typically take 1-3 business days"}
                            </div>
                          </div>
                        </div>
                      </div>

                      <Button className="w-full bg-green-600 hover:bg-green-700 text-white">
                        Confirm Withdrawal
                      </Button>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </Layout>
  );
};

export default Withdraw;
