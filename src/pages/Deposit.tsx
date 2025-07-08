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
  Plus,
  Copy,
  QrCode,
  CreditCard,
  Banknote,
  Shield,
  Clock,
  CheckCircle,
  AlertTriangle,
  ArrowLeft,
  ExternalLink,
  Wallet,
  Bitcoin,
} from "lucide-react";

const Deposit = () => {
  const [selectedCrypto, setSelectedCrypto] = useState("BTC");
  const [selectedNetwork, setSelectedNetwork] = useState("Bitcoin");
  const [depositAmount, setDepositAmount] = useState("");
  const [selectedFiatMethod, setSelectedFiatMethod] = useState("card");

  // Mock crypto options
  const cryptoOptions = [
    {
      symbol: "BTC",
      name: "Bitcoin",
      networks: ["Bitcoin", "Lightning Network"],
      minDeposit: 0.0001,
      confirmations: 3,
      estimatedTime: "10-30 min",
    },
    {
      symbol: "ETH",
      name: "Ethereum",
      networks: ["Ethereum", "Arbitrum", "Polygon"],
      minDeposit: 0.001,
      confirmations: 12,
      estimatedTime: "5-15 min",
    },
    {
      symbol: "USDT",
      name: "Tether",
      networks: ["Ethereum", "TRON", "BSC", "Polygon"],
      minDeposit: 1,
      confirmations: 12,
      estimatedTime: "5-15 min",
    },
    {
      symbol: "SOL",
      name: "Solana",
      networks: ["Solana"],
      minDeposit: 0.01,
      confirmations: 32,
      estimatedTime: "1-3 min",
    },
  ];

  // Mock deposit address
  const depositAddress = "bc1qxy2kgdygjrsqtzq2n0yrf2493p83kkfjhx0wlh";
  const qrCodeData = `bitcoin:${depositAddress}?amount=${depositAmount}`;

  const selectedCryptoData = cryptoOptions.find(
    (c) => c.symbol === selectedCrypto,
  );

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    alert("Address copied to clipboard!");
  };

  const formatNumber = (num: number, decimals = 8) => {
    return new Intl.NumberFormat("en-US", {
      minimumFractionDigits: Math.min(decimals, 2),
      maximumFractionDigits: decimals,
    }).format(num);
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
                  <Plus className="inline mr-3 h-8 w-8 text-cyan-500" />
                  Deposit Funds
                </h1>
                <p className="text-futuristic-text-muted">
                  Add crypto or fiat to your account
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
                <Bitcoin className="w-4 h-4 mr-2" />
                Crypto Deposit
              </TabsTrigger>
              <TabsTrigger
                value="fiat"
                className="data-[state=active]:bg-cyan-600 data-[state=active]:text-white"
              >
                <CreditCard className="w-4 h-4 mr-2" />
                Fiat Deposit
              </TabsTrigger>
            </TabsList>

            {/* Crypto Deposit */}
            <TabsContent value="crypto">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Left Column - Selection */}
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
                                <div className="flex items-center space-x-3">
                                  <div className="w-6 h-6 bg-cyan-500/10 rounded-full flex items-center justify-center">
                                    <span className="text-cyan-400 font-semibold text-xs">
                                      {crypto.symbol}
                                    </span>
                                  </div>
                                  <div>
                                    <span className="font-medium">
                                      {crypto.symbol}
                                    </span>
                                    <span className="text-slate-400 ml-2">
                                      {crypto.name}
                                    </span>
                                  </div>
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

                  {/* Deposit Information */}
                  {selectedCryptoData && (
                    <Card className="bg-slate-900/50 border-slate-700/50 backdrop-blur-sm">
                      <CardHeader>
                        <CardTitle className="text-slate-100">
                          Deposit Information
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                          <div className="bg-slate-800/50 rounded-lg p-3">
                            <div className="text-xs text-slate-400 mb-1">
                              Min Deposit
                            </div>
                            <div className="text-sm font-semibold text-slate-100">
                              {formatNumber(selectedCryptoData.minDeposit, 8)}{" "}
                              {selectedCrypto}
                            </div>
                          </div>
                          <div className="bg-slate-800/50 rounded-lg p-3">
                            <div className="text-xs text-slate-400 mb-1">
                              Confirmations
                            </div>
                            <div className="text-sm font-semibold text-slate-100">
                              {selectedCryptoData.confirmations} blocks
                            </div>
                          </div>
                        </div>

                        <div className="bg-slate-800/50 rounded-lg p-3">
                          <div className="text-xs text-slate-400 mb-1">
                            Estimated Time
                          </div>
                          <div className="text-sm font-semibold text-slate-100 flex items-center">
                            <Clock className="w-4 h-4 mr-2 text-cyan-500" />
                            {selectedCryptoData.estimatedTime}
                          </div>
                        </div>

                        {/* Warnings */}
                        <div className="bg-orange-500/10 border border-orange-500/30 rounded-lg p-4">
                          <div className="flex items-start space-x-3">
                            <AlertTriangle className="w-5 h-5 text-orange-500 mt-0.5 flex-shrink-0" />
                            <div className="text-sm">
                              <div className="font-semibold text-orange-400 mb-1">
                                Important
                              </div>
                              <ul className="text-orange-300 space-y-1 text-xs">
                                <li>
                                  • Only send {selectedCrypto} to this address
                                </li>
                                <li>• Ensure you select the correct network</li>
                                <li>
                                  • Minimum deposit:{" "}
                                  {formatNumber(
                                    selectedCryptoData.minDeposit,
                                    8,
                                  )}{" "}
                                  {selectedCrypto}
                                </li>
                                <li>
                                  • Funds will be credited after{" "}
                                  {selectedCryptoData.confirmations}{" "}
                                  confirmations
                                </li>
                              </ul>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  )}
                </div>

                {/* Right Column - Address & QR */}
                <div className="space-y-6">
                  {/* Deposit Address */}
                  <Card className="bg-slate-900/50 border-slate-700/50 backdrop-blur-sm">
                    <CardHeader>
                      <CardTitle className="text-slate-100 flex items-center">
                        <Wallet className="w-5 h-5 mr-2 text-cyan-500" />
                        Deposit Address
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      {/* QR Code */}
                      <div className="flex justify-center">
                        <div className="bg-white p-4 rounded-lg">
                          <div className="w-48 h-48 bg-gray-100 border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center">
                            <QrCode className="w-16 h-16 text-gray-400" />
                          </div>
                        </div>
                      </div>

                      {/* Address */}
                      <div>
                        <Label className="text-slate-300 text-sm">
                          {selectedCrypto} Address ({selectedNetwork})
                        </Label>
                        <div className="flex items-center space-x-2 mt-2">
                          <Input
                            value={depositAddress}
                            readOnly
                            className="bg-slate-800 border-slate-700 text-slate-100 font-mono text-sm"
                          />
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => copyToClipboard(depositAddress)}
                            className="border-cyan-500/30 text-cyan-400 hover:bg-cyan-500/10"
                          >
                            <Copy className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>

                      {/* Amount Input */}
                      <div>
                        <Label className="text-slate-300 text-sm">
                          Amount (Optional)
                        </Label>
                        <Input
                          type="number"
                          placeholder="0.00"
                          value={depositAmount}
                          onChange={(e) => setDepositAmount(e.target.value)}
                          className="bg-slate-800 border-slate-700 text-slate-100 mt-2"
                        />
                        <div className="text-xs text-slate-500 mt-1">
                          This will be included in the QR code for convenience
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Instructions */}
                  <Card className="bg-slate-900/50 border-slate-700/50 backdrop-blur-sm">
                    <CardHeader>
                      <CardTitle className="text-slate-100">
                        How to Deposit
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        <div className="flex items-start space-x-3">
                          <div className="bg-cyan-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold">
                            1
                          </div>
                          <div className="text-sm text-slate-300">
                            Copy the deposit address or scan the QR code
                          </div>
                        </div>
                        <div className="flex items-start space-x-3">
                          <div className="bg-cyan-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold">
                            2
                          </div>
                          <div className="text-sm text-slate-300">
                            Send {selectedCrypto} from your external wallet
                          </div>
                        </div>
                        <div className="flex items-start space-x-3">
                          <div className="bg-cyan-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold">
                            3
                          </div>
                          <div className="text-sm text-slate-300">
                            Wait for network confirmations
                          </div>
                        </div>
                        <div className="flex items-start space-x-3">
                          <div className="bg-cyan-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold">
                            4
                          </div>
                          <div className="text-sm text-slate-300">
                            Funds will appear in your account
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </TabsContent>

            {/* Fiat Deposit */}
            <TabsContent value="fiat">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Left Column - Method Selection */}
                <div className="space-y-6">
                  <Card className="bg-slate-900/50 border-slate-700/50 backdrop-blur-sm">
                    <CardHeader>
                      <CardTitle className="text-slate-100">
                        Payment Method
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      {/* Credit/Debit Card */}
                      <div
                        className={`border-2 rounded-lg p-4 cursor-pointer transition-colors ${
                          selectedFiatMethod === "card"
                            ? "border-cyan-500 bg-cyan-500/10"
                            : "border-slate-700 hover:border-slate-600"
                        }`}
                        onClick={() => setSelectedFiatMethod("card")}
                      >
                        <div className="flex items-center space-x-3">
                          <CreditCard className="w-6 h-6 text-cyan-500" />
                          <div>
                            <div className="font-semibold text-slate-100">
                              Credit/Debit Card
                            </div>
                            <div className="text-sm text-slate-400">
                              Instant • 2.99% fee
                            </div>
                          </div>
                        </div>
                      </div>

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
                              1-3 days • 0.99% fee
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
                              1-5 days • $25 fee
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
                        Deposit Amount
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div>
                        <Label className="text-slate-300 text-sm">
                          Amount (USD)
                        </Label>
                        <Input
                          type="number"
                          placeholder="100.00"
                          className="bg-slate-800 border-slate-700 text-slate-100 text-lg mt-2"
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
                          <span className="text-slate-100">$2.99</span>
                        </div>
                        <div className="flex justify-between text-sm border-t border-slate-700 pt-2 mt-2">
                          <span className="text-slate-300 font-semibold">
                            Total
                          </span>
                          <span className="text-slate-100 font-semibold">
                            $102.99
                          </span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Right Column - Payment Form */}
                <div className="space-y-6">
                  {selectedFiatMethod === "card" && (
                    <Card className="bg-slate-900/50 border-slate-700/50 backdrop-blur-sm">
                      <CardHeader>
                        <CardTitle className="text-slate-100">
                          Card Information
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div>
                          <Label className="text-slate-300 text-sm">
                            Card Number
                          </Label>
                          <Input
                            placeholder="1234 5678 9012 3456"
                            className="bg-slate-800 border-slate-700 text-slate-100 mt-2"
                          />
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <Label className="text-slate-300 text-sm">
                              Expiry Date
                            </Label>
                            <Input
                              placeholder="MM/YY"
                              className="bg-slate-800 border-slate-700 text-slate-100 mt-2"
                            />
                          </div>
                          <div>
                            <Label className="text-slate-300 text-sm">
                              CVV
                            </Label>
                            <Input
                              placeholder="123"
                              className="bg-slate-800 border-slate-700 text-slate-100 mt-2"
                            />
                          </div>
                        </div>

                        <div>
                          <Label className="text-slate-300 text-sm">
                            Cardholder Name
                          </Label>
                          <Input
                            placeholder="John Doe"
                            className="bg-slate-800 border-slate-700 text-slate-100 mt-2"
                          />
                        </div>

                        <Button className="w-full bg-cyan-600 hover:bg-cyan-700 text-white">
                          <Shield className="w-4 h-4 mr-2" />
                          Complete Deposit
                        </Button>
                      </CardContent>
                    </Card>
                  )}

                  {selectedFiatMethod === "bank" && (
                    <Card className="bg-slate-900/50 border-slate-700/50 backdrop-blur-sm">
                      <CardHeader>
                        <CardTitle className="text-slate-100">
                          Bank Transfer Instructions
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="bg-slate-800/50 rounded-lg p-4 space-y-3">
                          <div>
                            <div className="text-xs text-slate-400">
                              Bank Name
                            </div>
                            <div className="text-sm font-semibold text-slate-100">
                              MY CRYPTO Bank
                            </div>
                          </div>
                          <div>
                            <div className="text-xs text-slate-400">
                              Account Number
                            </div>
                            <div className="text-sm font-semibold text-slate-100">
                              1234567890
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
                          <div>
                            <div className="text-xs text-slate-400">
                              Reference
                            </div>
                            <div className="text-sm font-semibold text-slate-100">
                              MC123456789
                            </div>
                          </div>
                        </div>

                        <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-4">
                          <div className="flex items-start space-x-3">
                            <CheckCircle className="w-5 h-5 text-blue-500 mt-0.5 flex-shrink-0" />
                            <div className="text-sm text-blue-300">
                              <div className="font-semibold mb-1">
                                Important
                              </div>
                              <div>
                                Make sure to include the reference number in
                                your transfer to ensure proper crediting.
                              </div>
                            </div>
                          </div>
                        </div>

                        <Button className="w-full bg-green-600 hover:bg-green-700 text-white">
                          I've Sent the Transfer
                        </Button>
                      </CardContent>
                    </Card>
                  )}

                  {/* Security Notice */}
                  <Card className="bg-slate-900/50 border-slate-700/50 backdrop-blur-sm">
                    <CardContent className="p-4">
                      <div className="flex items-start space-x-3">
                        <Shield className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                        <div className="text-sm">
                          <div className="font-semibold text-green-400 mb-1">
                            Secure & Protected
                          </div>
                          <div className="text-slate-300">
                            Your payment information is encrypted and secure. We
                            use industry-standard security measures to protect
                            your data.
                          </div>
                        </div>
                      </div>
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

export default Deposit;
