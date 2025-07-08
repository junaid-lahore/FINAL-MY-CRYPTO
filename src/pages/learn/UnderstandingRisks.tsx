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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  AlertTriangle,
  TrendingDown,
  Shield,
  Target,
  Clock,
  DollarSign,
  BookOpen,
  ArrowRight,
  CheckCircle,
  XCircle,
  BarChart3,
  PieChart,
  Users,
  Zap,
} from "lucide-react";

const UnderstandingRisks = () => {
  const [activeTab, setActiveTab] = useState("overview");

  const riskTypes = [
    {
      title: "Market Risk",
      icon: TrendingDown,
      severity: "High",
      description: "Price volatility and market fluctuations",
      details: [
        "Cryptocurrency prices can change dramatically in short periods",
        "Market sentiment can shift rapidly based on news and events",
        "Bull and bear markets can last for extended periods",
        "24/7 trading means prices move constantly",
      ],
      mitigation: [
        "Use dollar-cost averaging to reduce timing risk",
        "Diversify across different cryptocurrencies",
        "Set stop-loss orders to limit downside",
        "Only invest what you can afford to lose",
      ],
      examples: [
        "Bitcoin dropped 85% from its 2017 peak to 2018 low",
        "Terra LUNA collapsed from $80 to nearly $0 in days",
        "Market crashed 50%+ during COVID-19 pandemic",
      ],
    },
    {
      title: "Technology Risk",
      icon: Zap,
      severity: "Medium",
      description: "Technical vulnerabilities and protocol failures",
      details: [
        "Smart contract bugs can lead to permanent fund loss",
        "Blockchain network attacks or failures",
        "Wallet software vulnerabilities",
        "Exchange platform technical issues",
      ],
      mitigation: [
        "Use established, audited platforms and protocols",
        "Keep software updated to latest versions",
        "Use hardware wallets for large amounts",
        "Test with small amounts first",
      ],
      examples: [
        "The DAO hack resulted in $60M loss in 2016",
        "Various DeFi protocol exploits losing millions",
        "Exchange hacks like Mt. Gox and FTX collapses",
      ],
    },
    {
      title: "Regulatory Risk",
      icon: Shield,
      severity: "Medium",
      description: "Government regulations and legal changes",
      details: [
        "Governments may ban or restrict cryptocurrency use",
        "Tax law changes can affect profitability",
        "Exchange regulations may limit access",
        "Cross-border transaction restrictions",
      ],
      mitigation: [
        "Stay informed about local regulations",
        "Keep detailed records for tax purposes",
        "Use compliant, regulated exchanges",
        "Consider regulatory-friendly cryptocurrencies",
      ],
      examples: [
        "China banned cryptocurrency trading and mining",
        "India considered a complete cryptocurrency ban",
        "SEC lawsuits against various crypto projects",
      ],
    },
    {
      title: "Liquidity Risk",
      icon: BarChart3,
      severity: "Medium",
      description: "Difficulty selling assets when needed",
      details: [
        "Some cryptocurrencies have low trading volume",
        "During market stress, buyers may disappear",
        "Large sales can significantly impact price",
        "Some assets may become completely illiquid",
      ],
      mitigation: [
        "Focus on highly liquid cryptocurrencies",
        "Avoid putting all funds in illiquid assets",
        "Maintain some cash reserves",
        "Use limit orders instead of market orders",
      ],
      examples: [
        "Small altcoins with daily volume under $100K",
        "DeFi tokens during market crashes",
        "NFTs becoming impossible to sell",
      ],
    },
    {
      title: "Operational Risk",
      icon: Target,
      severity: "High",
      description: "User errors and security mistakes",
      details: [
        "Sending funds to wrong addresses (permanent loss)",
        "Losing private keys or seed phrases",
        "Falling victim to phishing attacks",
        "Exchange account compromises",
      ],
      mitigation: [
        "Double-check all transaction details",
        "Securely backup seed phrases",
        "Use 2FA on all accounts",
        "Verify URLs and avoid phishing sites",
      ],
      examples: [
        "Sending Bitcoin to an Ethereum address",
        "Lost hard drives with Bitcoin worth millions",
        "Phishing attacks stealing login credentials",
      ],
    },
  ];

  const riskManagementStrategies = [
    {
      strategy: "Position Sizing",
      description: "Never invest more than you can afford to lose",
      icon: DollarSign,
      tips: [
        "Start with 1-5% of your total investment portfolio",
        "Gradually increase exposure as you gain experience",
        "Consider the 'sleep test' - if crypto volatility keeps you awake, reduce position size",
        "Separate speculation money from emergency funds",
      ],
    },
    {
      strategy: "Diversification",
      description: "Spread risk across different assets and strategies",
      icon: PieChart,
      tips: [
        "Don't put all funds in a single cryptocurrency",
        "Mix large-cap and small-cap cryptocurrencies",
        "Consider stablecoins for lower volatility",
        "Diversify across different blockchain ecosystems",
      ],
    },
    {
      strategy: "Dollar-Cost Averaging",
      description: "Invest fixed amounts regularly to reduce timing risk",
      icon: Clock,
      tips: [
        "Set up automatic recurring purchases",
        "Stick to the schedule regardless of price",
        "Helps smooth out volatility over time",
        "Reduces emotional decision-making",
      ],
    },
    {
      strategy: "Risk Assessment",
      description: "Regularly evaluate and monitor your risk exposure",
      icon: BarChart3,
      tips: [
        "Review portfolio allocation monthly",
        "Set stop-loss levels for major positions",
        "Monitor correlation between different assets",
        "Reassess risk tolerance as circumstances change",
      ],
    },
  ];

  const commonMistakes = [
    {
      mistake: "FOMO (Fear of Missing Out)",
      description: "Buying into hype without research",
      warning: "Can lead to buying at peaks and selling at lows",
      solution: "Stick to your investment plan and do thorough research",
    },
    {
      mistake: "Emotional Trading",
      description: "Making decisions based on fear or greed",
      warning: "Often results in buying high and selling low",
      solution: "Set clear rules and stick to them, use stop-losses",
    },
    {
      mistake: "Not Using Stop-Losses",
      description: "Failing to limit downside risk",
      warning: "Can result in much larger losses than expected",
      solution: "Always set stop-loss orders for significant positions",
    },
    {
      mistake: "Keeping Funds on Exchanges",
      description: "Leaving cryptocurrency on trading platforms",
      warning: "Exchange hacks can result in total loss",
      solution: "Use 'not your keys, not your crypto' - use personal wallets",
    },
    {
      mistake: "Ignoring Security",
      description: "Poor password and account security practices",
      warning: "Can lead to account compromise and fund theft",
      solution: "Use strong passwords, 2FA, and security best practices",
    },
  ];

  const emergencyProtocols = [
    {
      scenario: "Market Crash",
      actions: [
        "Don't panic sell - stick to your plan",
        "Consider it a buying opportunity if fundamentals remain strong",
        "Review stop-loss levels and adjust if needed",
        "Maintain liquidity for potential opportunities",
      ],
    },
    {
      scenario: "Exchange Issues",
      actions: [
        "Don't keep large amounts on exchanges",
        "Have accounts on multiple exchanges",
        "Keep withdrawal options ready",
        "Monitor exchange news and stability",
      ],
    },
    {
      scenario: "Security Breach",
      actions: [
        "Immediately change all passwords",
        "Review all account activity",
        "Move funds to secure wallets",
        "Report to relevant authorities",
      ],
    },
    {
      scenario: "Lost Access",
      actions: [
        "Use backup seed phrases to recover wallets",
        "Contact exchange support for account issues",
        "Check if assets are recoverable",
        "Review backup and recovery procedures",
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
              <span className="text-futuristic-text">Understanding Risks</span>
            </div>

            {/* Header */}
            <div className="text-center mb-12">
              <Badge className="bg-red-500/10 text-red-400 border-red-500/30 px-4 py-2 mb-4">
                <AlertTriangle className="w-4 h-4 mr-2" />
                RISK EDUCATION
              </Badge>
              <h1 className="text-4xl md:text-5xl font-bold text-futuristic-text mb-6">
                Understanding <span className="text-red-400">Crypto Risks</span>
              </h1>
              <p className="text-xl text-futuristic-text-muted max-w-3xl mx-auto leading-relaxed">
                Learn about cryptocurrency risks and how to manage them
                effectively to protect your investments.
              </p>
            </div>

            {/* Risk Overview */}
            <Card className="bg-red-500/5 border-red-500/20 mb-12">
              <CardHeader>
                <CardTitle className="text-futuristic-text text-xl flex items-center">
                  <AlertTriangle className="w-6 h-6 text-red-400 mr-2" />
                  Critical Risk Warning
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <p className="text-futuristic-text-muted">
                    <strong className="text-red-400">
                      Cryptocurrency investments are highly risky and volatile.
                    </strong>{" "}
                    You should be prepared to lose your entire investment. This
                    guide will help you understand and manage these risks.
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="bg-futuristic-black/30 rounded p-3">
                      <div className="text-red-400 font-semibold">
                        High Risk
                      </div>
                      <div className="text-futuristic-text-muted text-sm">
                        Prices can drop 90%+
                      </div>
                    </div>
                    <div className="bg-futuristic-black/30 rounded p-3">
                      <div className="text-red-400 font-semibold">
                        Unregulated
                      </div>
                      <div className="text-futuristic-text-muted text-sm">
                        Limited legal protection
                      </div>
                    </div>
                    <div className="bg-futuristic-black/30 rounded p-3">
                      <div className="text-red-400 font-semibold">
                        Permanent Loss
                      </div>
                      <div className="text-futuristic-text-muted text-sm">
                        Mistakes can't be undone
                      </div>
                    </div>
                  </div>
                </div>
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
                  value="overview"
                  className="data-[state=active]:bg-futuristic-cyan data-[state=active]:text-futuristic-black"
                >
                  Risk Types
                </TabsTrigger>
                <TabsTrigger
                  value="management"
                  className="data-[state=active]:bg-futuristic-cyan data-[state=active]:text-futuristic-black"
                >
                  Risk Management
                </TabsTrigger>
                <TabsTrigger
                  value="mistakes"
                  className="data-[state=active]:bg-futuristic-cyan data-[state=active]:text-futuristic-black"
                >
                  Common Mistakes
                </TabsTrigger>
                <TabsTrigger
                  value="emergency"
                  className="data-[state=active]:bg-futuristic-cyan data-[state=active]:text-futuristic-black"
                >
                  Emergency Plans
                </TabsTrigger>
              </TabsList>

              {/* Risk Types Tab */}
              <TabsContent value="overview">
                <div className="space-y-8">
                  {riskTypes.map((risk, index) => (
                    <Card
                      key={index}
                      className="bg-futuristic-gray border-futuristic-cyan/20"
                    >
                      <CardHeader>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-3">
                            <risk.icon className="w-8 h-8 text-futuristic-cyan" />
                            <div>
                              <CardTitle className="text-futuristic-text text-xl">
                                {risk.title}
                              </CardTitle>
                              <CardDescription className="text-futuristic-text-muted">
                                {risk.description}
                              </CardDescription>
                            </div>
                          </div>
                          <Badge
                            className={`${
                              risk.severity === "High"
                                ? "bg-red-500/20 text-red-400"
                                : "bg-yellow-500/20 text-yellow-400"
                            }`}
                          >
                            {risk.severity} Risk
                          </Badge>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                          <div>
                            <h4 className="text-futuristic-text font-semibold mb-3">
                              Risk Details:
                            </h4>
                            <ul className="space-y-2">
                              {risk.details.map((detail, i) => (
                                <li
                                  key={i}
                                  className="flex items-start space-x-2"
                                >
                                  <AlertTriangle className="w-4 h-4 text-red-400 mt-0.5 flex-shrink-0" />
                                  <span className="text-futuristic-text-muted text-sm">
                                    {detail}
                                  </span>
                                </li>
                              ))}
                            </ul>
                          </div>
                          <div>
                            <h4 className="text-futuristic-text font-semibold mb-3">
                              Risk Mitigation:
                            </h4>
                            <ul className="space-y-2">
                              {risk.mitigation.map((strategy, i) => (
                                <li
                                  key={i}
                                  className="flex items-start space-x-2"
                                >
                                  <CheckCircle className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                                  <span className="text-futuristic-text-muted text-sm">
                                    {strategy}
                                  </span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>

                        <div className="mt-6 pt-6 border-t border-futuristic-cyan/20">
                          <h4 className="text-futuristic-text font-semibold mb-3">
                            Real Examples:
                          </h4>
                          <div className="space-y-2">
                            {risk.examples.map((example, i) => (
                              <div
                                key={i}
                                className="bg-red-500/5 border border-red-500/20 rounded p-3"
                              >
                                <span className="text-red-400 text-sm">
                                  📉 {example}
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              {/* Risk Management Tab */}
              <TabsContent value="management">
                <div className="space-y-8">
                  {riskManagementStrategies.map((strategy, index) => (
                    <Card
                      key={index}
                      className="bg-futuristic-gray border-futuristic-cyan/20"
                    >
                      <CardHeader>
                        <div className="flex items-center space-x-3">
                          <strategy.icon className="w-8 h-8 text-futuristic-cyan" />
                          <div>
                            <CardTitle className="text-futuristic-text text-xl">
                              {strategy.strategy}
                            </CardTitle>
                            <CardDescription className="text-futuristic-text-muted">
                              {strategy.description}
                            </CardDescription>
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <ul className="space-y-3">
                          {strategy.tips.map((tip, i) => (
                            <li key={i} className="flex items-start space-x-3">
                              <CheckCircle className="w-5 h-5 text-futuristic-cyan mt-0.5 flex-shrink-0" />
                              <span className="text-futuristic-text-muted">
                                {tip}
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
                        Risk Assessment Checklist
                      </CardTitle>
                      <CardDescription className="text-futuristic-text-muted">
                        Use this checklist to evaluate your risk level
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {[
                          "I have an emergency fund covering 3-6 months of expenses",
                          "I'm only investing money I can afford to lose completely",
                          "I understand that crypto prices can drop 90% or more",
                          "I have secure backup of all private keys and passwords",
                          "I'm not using leverage or borrowed money to invest",
                          "I have a diversified investment portfolio beyond crypto",
                          "I've set stop-loss levels for major positions",
                          "I understand the tax implications of crypto trading",
                        ].map((item, index) => (
                          <div
                            key={index}
                            className="flex items-start space-x-3 p-3 border border-futuristic-cyan/20 rounded"
                          >
                            <CheckCircle className="w-5 h-5 text-futuristic-cyan mt-0.5 flex-shrink-0" />
                            <span className="text-futuristic-text-muted">
                              {item}
                            </span>
                          </div>
                        ))}
                      </div>
                      <div className="mt-6 p-4 bg-futuristic-cyan/5 border border-futuristic-cyan/20 rounded">
                        <p className="text-futuristic-text text-sm">
                          <strong>✅ If you checked all boxes:</strong> You have
                          a good foundation for crypto investing
                        </p>
                        <p className="text-red-400 text-sm mt-2">
                          <strong>❌ If you missed any:</strong> Consider
                          addressing those areas before investing
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>

              {/* Common Mistakes Tab */}
              <TabsContent value="mistakes">
                <div className="space-y-6">
                  {commonMistakes.map((mistake, index) => (
                    <Card
                      key={index}
                      className="bg-futuristic-gray border-red-500/20"
                    >
                      <CardHeader>
                        <CardTitle className="text-futuristic-text text-lg flex items-center">
                          <XCircle className="w-6 h-6 text-red-400 mr-2" />
                          {mistake.mistake}
                        </CardTitle>
                        <CardDescription className="text-futuristic-text-muted">
                          {mistake.description}
                        </CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-4">
                          <div className="bg-red-500/5 border border-red-500/20 rounded p-3">
                            <div className="text-red-400 font-medium text-sm mb-1">
                              ⚠️ Warning:
                            </div>
                            <div className="text-red-400 text-sm">
                              {mistake.warning}
                            </div>
                          </div>
                          <div className="bg-green-500/5 border border-green-500/20 rounded p-3">
                            <div className="text-green-400 font-medium text-sm mb-1">
                              ✅ Solution:
                            </div>
                            <div className="text-green-400 text-sm">
                              {mistake.solution}
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              {/* Emergency Plans Tab */}
              <TabsContent value="emergency">
                <div className="space-y-6">
                  {emergencyProtocols.map((protocol, index) => (
                    <Card
                      key={index}
                      className="bg-futuristic-gray border-futuristic-cyan/20"
                    >
                      <CardHeader>
                        <CardTitle className="text-futuristic-text text-lg">
                          {protocol.scenario}
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <ul className="space-y-2">
                          {protocol.actions.map((action, i) => (
                            <li key={i} className="flex items-start space-x-2">
                              <Target className="w-4 h-4 text-futuristic-cyan mt-0.5 flex-shrink-0" />
                              <span className="text-futuristic-text-muted text-sm">
                                {action}
                              </span>
                            </li>
                          ))}
                        </ul>
                      </CardContent>
                    </Card>
                  ))}

                  {/* Emergency Contacts */}
                  <Card className="bg-futuristic-gray border-futuristic-cyan/20">
                    <CardHeader>
                      <CardTitle className="text-futuristic-text text-lg">
                        Emergency Resources
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <h4 className="text-futuristic-text font-semibold mb-3">
                            Important Contacts:
                          </h4>
                          <ul className="space-y-2">
                            <li className="text-futuristic-text-muted text-sm">
                              • MY CRYPTO Support: support@mycrypto.com
                            </li>
                            <li className="text-futuristic-text-muted text-sm">
                              • FBI IC3 (for cybercrime): ic3.gov
                            </li>
                            <li className="text-futuristic-text-muted text-sm">
                              • Local law enforcement
                            </li>
                            <li className="text-futuristic-text-muted text-sm">
                              • Tax advisor for reporting requirements
                            </li>
                          </ul>
                        </div>
                        <div>
                          <h4 className="text-futuristic-text font-semibold mb-3">
                            Keep Records Of:
                          </h4>
                          <ul className="space-y-2">
                            <li className="text-futuristic-text-muted text-sm">
                              • All transaction IDs and addresses
                            </li>
                            <li className="text-futuristic-text-muted text-sm">
                              • Screenshots of account balances
                            </li>
                            <li className="text-futuristic-text-muted text-sm">
                              • Exchange account information
                            </li>
                            <li className="text-futuristic-text-muted text-sm">
                              • Wallet addresses and public keys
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
                  Continue Learning
                </CardTitle>
                <CardDescription className="text-futuristic-text-muted">
                  Build your crypto knowledge foundation
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <Link to="/learn/how-to-buy">
                    <div className="border border-futuristic-cyan/20 rounded-lg p-4 hover:border-futuristic-cyan/40 transition-colors cursor-pointer">
                      <BookOpen className="w-8 h-8 text-futuristic-cyan mb-3" />
                      <h3 className="text-futuristic-text font-semibold mb-2">
                        How to Buy Crypto
                      </h3>
                      <p className="text-futuristic-text-muted text-sm">
                        Learn the safe buying process
                      </p>
                      <div className="flex items-center mt-3 text-futuristic-cyan">
                        <span className="text-sm">Read Guide</span>
                        <ArrowRight className="w-4 h-4 ml-1" />
                      </div>
                    </div>
                  </Link>

                  <Link to="/learn/wallet-setup">
                    <div className="border border-futuristic-cyan/20 rounded-lg p-4 hover:border-futuristic-cyan/40 transition-colors cursor-pointer">
                      <Shield className="w-8 h-8 text-futuristic-cyan mb-3" />
                      <h3 className="text-futuristic-text font-semibold mb-2">
                        Setting Up a Wallet
                      </h3>
                      <p className="text-futuristic-text-muted text-sm">
                        Secure storage best practices
                      </p>
                      <div className="flex items-center mt-3 text-futuristic-cyan">
                        <span className="text-sm">Read Guide</span>
                        <ArrowRight className="w-4 h-4 ml-1" />
                      </div>
                    </div>
                  </Link>

                  <Link to="/learn/technical-analysis">
                    <div className="border border-futuristic-cyan/20 rounded-lg p-4 hover:border-futuristic-cyan/40 transition-colors cursor-pointer">
                      <BarChart3 className="w-8 h-8 text-futuristic-cyan mb-3" />
                      <h3 className="text-futuristic-text font-semibold mb-2">
                        Technical Analysis
                      </h3>
                      <p className="text-futuristic-text-muted text-sm">
                        Learn to read market trends
                      </p>
                      <div className="flex items-center mt-3 text-futuristic-cyan">
                        <span className="text-sm">Read Guide</span>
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

export default UnderstandingRisks;
