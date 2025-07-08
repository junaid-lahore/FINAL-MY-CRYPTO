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
import { Progress } from "@/components/ui/progress";
import {
  CheckCircle,
  Clock,
  DollarSign,
  Shield,
  ArrowRight,
  AlertTriangle,
  CreditCard,
  Wallet,
  TrendingUp,
  Users,
  BookOpen,
  Target,
} from "lucide-react";

const HowToBuy = () => {
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);

  const toggleStep = (stepIndex: number) => {
    setCompletedSteps((prev) =>
      prev.includes(stepIndex)
        ? prev.filter((i) => i !== stepIndex)
        : [...prev, stepIndex],
    );
  };

  const steps = [
    {
      title: "Create Your Account",
      description: "Sign up on MY CRYPTO platform with email verification",
      details: [
        "Visit MY CRYPTO website and click 'Sign Up'",
        "Enter your email address and create a strong password",
        "Verify your email through the confirmation link",
        "Complete basic profile information",
      ],
      timeEstimate: "5 minutes",
      difficulty: "Easy",
    },
    {
      title: "Complete Identity Verification",
      description: "Verify your identity for security and compliance",
      details: [
        "Upload a government-issued ID (passport, driver's license)",
        "Take a selfie for facial verification",
        "Provide proof of address (utility bill, bank statement)",
        "Wait for verification approval (usually 24-48 hours)",
      ],
      timeEstimate: "24-48 hours",
      difficulty: "Easy",
    },
    {
      title: "Add Payment Method",
      description: "Link your bank account or credit/debit card",
      details: [
        "Navigate to 'Payment Methods' in your account",
        "Choose between bank transfer or card payment",
        "Enter your payment details securely",
        "Verify small test deposits if using bank transfer",
      ],
      timeEstimate: "10 minutes",
      difficulty: "Easy",
    },
    {
      title: "Fund Your Account",
      description: "Deposit money to start buying cryptocurrency",
      details: [
        "Go to 'Deposit' section in your account",
        "Select your preferred payment method",
        "Enter the amount you want to deposit",
        "Confirm the transaction and wait for processing",
      ],
      timeEstimate: "5-30 minutes",
      difficulty: "Easy",
    },
    {
      title: "Choose Your Cryptocurrency",
      description: "Research and select which crypto to buy",
      details: [
        "Browse available cryptocurrencies on the platform",
        "Research price history and market trends",
        "Consider starting with major coins like Bitcoin or Ethereum",
        "Read about the technology and use cases",
      ],
      timeEstimate: "30 minutes",
      difficulty: "Medium",
    },
    {
      title: "Place Your Order",
      description: "Execute your first cryptocurrency purchase",
      details: [
        "Navigate to the 'Buy' section",
        "Select the cryptocurrency you want to purchase",
        "Choose between market order (instant) or limit order",
        "Enter the amount and review transaction details",
      ],
      timeEstimate: "5 minutes",
      difficulty: "Easy",
    },
    {
      title: "Secure Your Investment",
      description: "Learn about wallet security and storage options",
      details: [
        "Understand the difference between hot and cold wallets",
        "Consider transferring large amounts to a hardware wallet",
        "Enable two-factor authentication (2FA)",
        "Keep your private keys and recovery phrases safe",
      ],
      timeEstimate: "20 minutes",
      difficulty: "Medium",
    },
  ];

  const paymentMethods = [
    {
      name: "Bank Transfer",
      description: "Low fees, 1-3 business days",
      fees: "0.1% - 0.5%",
      time: "1-3 days",
      icon: CreditCard,
    },
    {
      name: "Debit Card",
      description: "Instant purchase, higher fees",
      fees: "1.5% - 3.99%",
      time: "Instant",
      icon: CreditCard,
    },
    {
      name: "Credit Card",
      description: "Instant but expensive",
      fees: "3.99% - 5%",
      time: "Instant",
      icon: CreditCard,
    },
    {
      name: "Wire Transfer",
      description: "Large amounts, business days",
      fees: "$15 - $50",
      time: "1-5 days",
      icon: CreditCard,
    },
  ];

  const cryptoOptions = [
    {
      name: "Bitcoin (BTC)",
      description: "The original and most established cryptocurrency",
      marketCap: "$850B",
      beginner: "Excellent",
      volatility: "Medium",
    },
    {
      name: "Ethereum (ETH)",
      description: "Smart contract platform with widespread adoption",
      marketCap: "$330B",
      beginner: "Very Good",
      volatility: "Medium-High",
    },
    {
      name: "Tether (USDT)",
      description: "Stablecoin pegged to US Dollar",
      marketCap: "$75B",
      beginner: "Excellent",
      volatility: "Very Low",
    },
    {
      name: "BNB",
      description: "Binance exchange token with utility features",
      marketCap: "$45B",
      beginner: "Good",
      volatility: "High",
    },
  ];

  const progressPercentage = (completedSteps.length / steps.length) * 100;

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
              <span className="text-futuristic-text">How to Buy Crypto</span>
            </div>

            {/* Header */}
            <div className="text-center mb-12">
              <Badge className="bg-futuristic-cyan/10 text-futuristic-cyan border-futuristic-cyan/30 px-4 py-2 mb-4">
                <BookOpen className="w-4 h-4 mr-2" />
                BEGINNER GUIDE
              </Badge>
              <h1 className="text-4xl md:text-5xl font-bold text-futuristic-text mb-6">
                How to{" "}
                <span className="text-futuristic-cyan neon-text">
                  Buy Crypto
                </span>
              </h1>
              <p className="text-xl text-futuristic-text-muted max-w-3xl mx-auto leading-relaxed">
                Complete step-by-step guide to purchasing your first
                cryptocurrency safely and securely on MY CRYPTO platform.
              </p>

              {/* Progress */}
              <div className="mt-8 max-w-md mx-auto">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-futuristic-text-muted">
                    Progress
                  </span>
                  <span className="text-sm text-futuristic-cyan">
                    {Math.round(progressPercentage)}% Complete
                  </span>
                </div>
                <Progress
                  value={progressPercentage}
                  className="h-2 bg-futuristic-black"
                >
                  <div
                    className="h-full bg-gradient-to-r from-futuristic-cyan to-green-400 rounded-full"
                    style={{ width: `${progressPercentage}%` }}
                  />
                </Progress>
              </div>
            </div>

            {/* Overview Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
              <Card className="bg-futuristic-gray border-futuristic-cyan/20">
                <CardContent className="p-6 text-center">
                  <Clock className="h-8 w-8 text-futuristic-cyan mx-auto mb-3" />
                  <div className="text-futuristic-text font-semibold mb-1">
                    Time Required
                  </div>
                  <div className="text-futuristic-text-muted">
                    2-5 days total
                  </div>
                </CardContent>
              </Card>
              <Card className="bg-futuristic-gray border-futuristic-cyan/20">
                <CardContent className="p-6 text-center">
                  <Target className="h-8 w-8 text-futuristic-cyan mx-auto mb-3" />
                  <div className="text-futuristic-text font-semibold mb-1">
                    Difficulty
                  </div>
                  <div className="text-futuristic-text-muted">
                    Beginner Friendly
                  </div>
                </CardContent>
              </Card>
              <Card className="bg-futuristic-gray border-futuristic-cyan/20">
                <CardContent className="p-6 text-center">
                  <DollarSign className="h-8 w-8 text-futuristic-cyan mx-auto mb-3" />
                  <div className="text-futuristic-text font-semibold mb-1">
                    Minimum
                  </div>
                  <div className="text-futuristic-text-muted">$10 to start</div>
                </CardContent>
              </Card>
            </div>

            {/* Step by Step Guide */}
            <Card className="bg-futuristic-gray border-futuristic-cyan/20 mb-12">
              <CardHeader>
                <CardTitle className="text-futuristic-text text-2xl">
                  Step-by-Step Process
                </CardTitle>
                <CardDescription className="text-futuristic-text-muted">
                  Follow these steps in order to complete your first crypto
                  purchase
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {steps.map((step, index) => (
                    <div
                      key={index}
                      className={`border rounded-lg p-6 transition-all duration-300 ${
                        completedSteps.includes(index)
                          ? "border-green-500/50 bg-green-500/5"
                          : "border-futuristic-cyan/20 hover:border-futuristic-cyan/40"
                      }`}
                    >
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-center space-x-4">
                          <div
                            className={`w-8 h-8 rounded-full flex items-center justify-center ${
                              completedSteps.includes(index)
                                ? "bg-green-500 text-white"
                                : "bg-futuristic-cyan/20 text-futuristic-cyan"
                            }`}
                          >
                            {completedSteps.includes(index) ? (
                              <CheckCircle className="w-5 h-5" />
                            ) : (
                              <span className="font-semibold">{index + 1}</span>
                            )}
                          </div>
                          <div>
                            <h3 className="text-futuristic-text text-lg font-semibold">
                              {step.title}
                            </h3>
                            <p className="text-futuristic-text-muted">
                              {step.description}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-4">
                          <div className="text-right">
                            <div className="text-sm text-futuristic-text-muted">
                              Time: {step.timeEstimate}
                            </div>
                            <Badge variant="outline" className="text-xs">
                              {step.difficulty}
                            </Badge>
                          </div>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => toggleStep(index)}
                            className="border-futuristic-cyan/30 text-futuristic-cyan hover:bg-futuristic-cyan/10"
                          >
                            {completedSteps.includes(index)
                              ? "Completed"
                              : "Mark Done"}
                          </Button>
                        </div>
                      </div>

                      <div className="ml-12">
                        <ul className="space-y-2">
                          {step.details.map((detail, detailIndex) => (
                            <li
                              key={detailIndex}
                              className="flex items-start space-x-2"
                            >
                              <div className="w-1.5 h-1.5 bg-futuristic-cyan rounded-full mt-2 flex-shrink-0"></div>
                              <span className="text-futuristic-text-muted text-sm">
                                {detail}
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Payment Methods */}
            <Card className="bg-futuristic-gray border-futuristic-cyan/20 mb-12">
              <CardHeader>
                <CardTitle className="text-futuristic-text text-2xl">
                  Payment Methods
                </CardTitle>
                <CardDescription className="text-futuristic-text-muted">
                  Choose the best payment method for your needs
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {paymentMethods.map((method, index) => (
                    <div
                      key={index}
                      className="border border-futuristic-cyan/20 rounded-lg p-4 hover:border-futuristic-cyan/40 transition-colors"
                    >
                      <div className="flex items-center space-x-3 mb-3">
                        <method.icon className="w-6 h-6 text-futuristic-cyan" />
                        <h3 className="text-futuristic-text font-semibold">
                          {method.name}
                        </h3>
                      </div>
                      <p className="text-futuristic-text-muted text-sm mb-3">
                        {method.description}
                      </p>
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <span className="text-futuristic-text-muted">
                            Fees:{" "}
                          </span>
                          <span className="text-futuristic-text">
                            {method.fees}
                          </span>
                        </div>
                        <div>
                          <span className="text-futuristic-text-muted">
                            Time:{" "}
                          </span>
                          <span className="text-futuristic-text">
                            {method.time}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Cryptocurrency Options */}
            <Card className="bg-futuristic-gray border-futuristic-cyan/20 mb-12">
              <CardHeader>
                <CardTitle className="text-futuristic-text text-2xl">
                  Best Cryptocurrencies for Beginners
                </CardTitle>
                <CardDescription className="text-futuristic-text-muted">
                  Recommended cryptocurrencies to start your investment journey
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {cryptoOptions.map((crypto, index) => (
                    <div
                      key={index}
                      className="border border-futuristic-cyan/20 rounded-lg p-4 hover:border-futuristic-cyan/40 transition-colors"
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <h3 className="text-futuristic-text font-semibold text-lg mb-2">
                            {crypto.name}
                          </h3>
                          <p className="text-futuristic-text-muted text-sm mb-3">
                            {crypto.description}
                          </p>
                        </div>
                        <div className="text-right ml-4">
                          <div className="text-futuristic-cyan font-semibold">
                            {crypto.marketCap}
                          </div>
                          <div className="text-futuristic-text-muted text-sm">
                            Market Cap
                          </div>
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <span className="text-futuristic-text-muted">
                            Beginner Rating:{" "}
                          </span>
                          <Badge
                            className={`${
                              crypto.beginner === "Excellent"
                                ? "bg-green-500/20 text-green-400"
                                : crypto.beginner === "Very Good"
                                  ? "bg-blue-500/20 text-blue-400"
                                  : "bg-yellow-500/20 text-yellow-400"
                            }`}
                          >
                            {crypto.beginner}
                          </Badge>
                        </div>
                        <div>
                          <span className="text-futuristic-text-muted">
                            Volatility:{" "}
                          </span>
                          <Badge
                            className={`${
                              crypto.volatility === "Very Low"
                                ? "bg-green-500/20 text-green-400"
                                : crypto.volatility === "Medium"
                                  ? "bg-yellow-500/20 text-yellow-400"
                                  : "bg-red-500/20 text-red-400"
                            }`}
                          >
                            {crypto.volatility}
                          </Badge>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Important Tips */}
            <Card className="bg-futuristic-gray border-yellow-500/20 mb-12">
              <CardHeader>
                <CardTitle className="text-futuristic-text text-2xl flex items-center">
                  <AlertTriangle className="w-6 h-6 text-yellow-400 mr-2" />
                  Important Tips for Beginners
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <Shield className="w-5 h-5 text-futuristic-cyan mt-1 flex-shrink-0" />
                    <div>
                      <h4 className="text-futuristic-text font-semibold">
                        Start Small
                      </h4>
                      <p className="text-futuristic-text-muted text-sm">
                        Only invest what you can afford to lose. Cryptocurrency
                        is volatile.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <Shield className="w-5 h-5 text-futuristic-cyan mt-1 flex-shrink-0" />
                    <div>
                      <h4 className="text-futuristic-text font-semibold">
                        Do Your Research
                      </h4>
                      <p className="text-futuristic-text-muted text-sm">
                        Understand what you're buying. Read about the technology
                        and use cases.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <Shield className="w-5 h-5 text-futuristic-cyan mt-1 flex-shrink-0" />
                    <div>
                      <h4 className="text-futuristic-text font-semibold">
                        Use Dollar-Cost Averaging
                      </h4>
                      <p className="text-futuristic-text-muted text-sm">
                        Buy small amounts regularly instead of one large
                        purchase to reduce risk.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <Shield className="w-5 h-5 text-futuristic-cyan mt-1 flex-shrink-0" />
                    <div>
                      <h4 className="text-futuristic-text font-semibold">
                        Enable Security Features
                      </h4>
                      <p className="text-futuristic-text-muted text-sm">
                        Always use 2FA and keep your account information secure.
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Next Steps */}
            <Card className="bg-futuristic-gray border-futuristic-cyan/20">
              <CardHeader>
                <CardTitle className="text-futuristic-text text-2xl">
                  Next Steps
                </CardTitle>
                <CardDescription className="text-futuristic-text-muted">
                  Continue your crypto education journey
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <Link to="/learn/wallet-setup">
                    <div className="border border-futuristic-cyan/20 rounded-lg p-4 hover:border-futuristic-cyan/40 transition-colors cursor-pointer">
                      <Wallet className="w-8 h-8 text-futuristic-cyan mb-3" />
                      <h3 className="text-futuristic-text font-semibold mb-2">
                        Setting Up a Wallet
                      </h3>
                      <p className="text-futuristic-text-muted text-sm">
                        Learn about crypto wallets and security
                      </p>
                      <div className="flex items-center mt-3 text-futuristic-cyan">
                        <span className="text-sm">Read Guide</span>
                        <ArrowRight className="w-4 h-4 ml-1" />
                      </div>
                    </div>
                  </Link>

                  <Link to="/learn/understanding-risks">
                    <div className="border border-futuristic-cyan/20 rounded-lg p-4 hover:border-futuristic-cyan/40 transition-colors cursor-pointer">
                      <AlertTriangle className="w-8 h-8 text-futuristic-cyan mb-3" />
                      <h3 className="text-futuristic-text font-semibold mb-2">
                        Understanding Risks
                      </h3>
                      <p className="text-futuristic-text-muted text-sm">
                        Important risk management strategies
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
                        Start Trading
                      </h3>
                      <p className="text-futuristic-text-muted text-sm">
                        Ready to begin? Create your account
                      </p>
                      <div className="flex items-center mt-3 text-futuristic-cyan">
                        <span className="text-sm">Get Started</span>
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

export default HowToBuy;
