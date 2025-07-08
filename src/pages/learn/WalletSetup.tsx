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
  Wallet,
  Shield,
  Key,
  Smartphone,
  HardDrive,
  Globe,
  AlertTriangle,
  CheckCircle,
  ArrowRight,
  BookOpen,
  Lock,
  Copy,
  Eye,
  EyeOff,
  Download,
} from "lucide-react";

const WalletSetup = () => {
  const [activeTab, setActiveTab] = useState("overview");
  const [showSeedPhrase, setShowSeedPhrase] = useState(false);

  const walletTypes = [
    {
      type: "Hot Wallets",
      icon: Smartphone,
      description: "Connected to the internet, convenient for trading",
      pros: [
        "Easy to use",
        "Quick transactions",
        "Good for beginners",
        "Free to use",
      ],
      cons: ["Less secure", "Vulnerable to hacks", "Requires internet"],
      examples: [
        "MetaMask",
        "Trust Wallet",
        "Coinbase Wallet",
        "MY CRYPTO Wallet",
      ],
      bestFor: "Daily trading and small amounts",
      security: "Medium",
    },
    {
      type: "Cold Wallets",
      icon: HardDrive,
      description: "Offline storage, maximum security for large amounts",
      pros: [
        "Maximum security",
        "Offline storage",
        "Immune to online hacks",
        "Long-term storage",
      ],
      cons: [
        "More expensive",
        "Less convenient",
        "Can be lost/damaged",
        "Learning curve",
      ],
      examples: ["Ledger Nano", "Trezor", "Paper Wallets", "Hardware devices"],
      bestFor: "Long-term storage and large amounts",
      security: "High",
    },
    {
      type: "Exchange Wallets",
      icon: Globe,
      description: "Wallets provided by cryptocurrency exchanges",
      pros: [
        "Convenient trading",
        "No setup required",
        "Easy to use",
        "Customer support",
      ],
      cons: [
        "Not your keys",
        "Exchange risk",
        "Limited control",
        "Security depends on exchange",
      ],
      examples: ["MY CRYPTO Wallet", "Binance", "Coinbase", "Kraken"],
      bestFor: "Active trading and beginners",
      security: "Medium",
    },
  ];

  const securitySteps = [
    {
      title: "Create Strong Passwords",
      description:
        "Use complex, unique passwords for all crypto-related accounts",
      icon: Lock,
      tips: [
        "Use at least 12 characters with mixed case, numbers, and symbols",
        "Never reuse passwords across different platforms",
        "Consider using a password manager",
        "Update passwords regularly",
      ],
    },
    {
      title: "Enable Two-Factor Authentication",
      description: "Add an extra layer of security to your accounts",
      icon: Shield,
      tips: [
        "Use authenticator apps like Google Authenticator or Authy",
        "Avoid SMS 2FA when possible (SIM swapping risk)",
        "Backup your 2FA codes securely",
        "Enable 2FA on all crypto-related accounts",
      ],
    },
    {
      title: "Backup Your Seed Phrase",
      description: "Your seed phrase is the key to recovering your wallet",
      icon: Key,
      tips: [
        "Write down your seed phrase on paper (never digital)",
        "Store multiple copies in different secure locations",
        "Never share your seed phrase with anyone",
        "Consider using metal backup plates for durability",
      ],
    },
    {
      title: "Regular Security Audits",
      description: "Regularly review and update your security practices",
      icon: CheckCircle,
      tips: [
        "Check for suspicious account activity regularly",
        "Update software and firmware regularly",
        "Review connected apps and revoke unnecessary permissions",
        "Stay informed about new security threats",
      ],
    },
  ];

  const seedPhraseExample = [
    "abandon",
    "ability",
    "able",
    "about",
    "above",
    "absent",
    "absorb",
    "abstract",
    "absurd",
    "abuse",
    "access",
    "accident",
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
              <span className="text-futuristic-text">Setting Up a Wallet</span>
            </div>

            {/* Header */}
            <div className="text-center mb-12">
              <Badge className="bg-futuristic-cyan/10 text-futuristic-cyan border-futuristic-cyan/30 px-4 py-2 mb-4">
                <Wallet className="w-4 h-4 mr-2" />
                SECURITY GUIDE
              </Badge>
              <h1 className="text-4xl md:text-5xl font-bold text-futuristic-text mb-6">
                Setting Up a{" "}
                <span className="text-futuristic-cyan neon-text">
                  Crypto Wallet
                </span>
              </h1>
              <p className="text-xl text-futuristic-text-muted max-w-3xl mx-auto leading-relaxed">
                Learn how to securely store your cryptocurrency with proper
                wallet setup and security best practices.
              </p>
            </div>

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
                  Wallet Types
                </TabsTrigger>
                <TabsTrigger
                  value="setup"
                  className="data-[state=active]:bg-futuristic-cyan data-[state=active]:text-futuristic-black"
                >
                  Setup Guide
                </TabsTrigger>
                <TabsTrigger
                  value="security"
                  className="data-[state=active]:bg-futuristic-cyan data-[state=active]:text-futuristic-black"
                >
                  Security
                </TabsTrigger>
                <TabsTrigger
                  value="backup"
                  className="data-[state=active]:bg-futuristic-cyan data-[state=active]:text-futuristic-black"
                >
                  Backup
                </TabsTrigger>
              </TabsList>

              {/* Wallet Types Tab */}
              <TabsContent value="overview">
                <div className="space-y-8">
                  {walletTypes.map((wallet, index) => (
                    <Card
                      key={index}
                      className="bg-futuristic-gray border-futuristic-cyan/20"
                    >
                      <CardHeader>
                        <div className="flex items-center space-x-3">
                          <wallet.icon className="w-8 h-8 text-futuristic-cyan" />
                          <div>
                            <CardTitle className="text-futuristic-text text-xl">
                              {wallet.type}
                            </CardTitle>
                            <CardDescription className="text-futuristic-text-muted">
                              {wallet.description}
                            </CardDescription>
                          </div>
                          <Badge
                            className={`ml-auto ${
                              wallet.security === "High"
                                ? "bg-green-500/20 text-green-400"
                                : "bg-yellow-500/20 text-yellow-400"
                            }`}
                          >
                            {wallet.security} Security
                          </Badge>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div>
                            <h4 className="text-futuristic-text font-semibold mb-3 text-green-400">
                              ✓ Pros
                            </h4>
                            <ul className="space-y-2">
                              {wallet.pros.map((pro, i) => (
                                <li
                                  key={i}
                                  className="flex items-center space-x-2"
                                >
                                  <CheckCircle className="w-4 h-4 text-green-400 flex-shrink-0" />
                                  <span className="text-futuristic-text-muted text-sm">
                                    {pro}
                                  </span>
                                </li>
                              ))}
                            </ul>
                          </div>
                          <div>
                            <h4 className="text-futuristic-text font-semibold mb-3 text-red-400">
                              ✗ Cons
                            </h4>
                            <ul className="space-y-2">
                              {wallet.cons.map((con, i) => (
                                <li
                                  key={i}
                                  className="flex items-center space-x-2"
                                >
                                  <AlertTriangle className="w-4 h-4 text-red-400 flex-shrink-0" />
                                  <span className="text-futuristic-text-muted text-sm">
                                    {con}
                                  </span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>

                        <div className="mt-6 pt-6 border-t border-futuristic-cyan/20">
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                              <h5 className="text-futuristic-text font-medium mb-2">
                                Popular Examples:
                              </h5>
                              <div className="flex flex-wrap gap-2">
                                {wallet.examples.map((example, i) => (
                                  <Badge
                                    key={i}
                                    variant="outline"
                                    className="text-xs"
                                  >
                                    {example}
                                  </Badge>
                                ))}
                              </div>
                            </div>
                            <div>
                              <h5 className="text-futuristic-text font-medium mb-2">
                                Best For:
                              </h5>
                              <p className="text-futuristic-text-muted text-sm">
                                {wallet.bestFor}
                              </p>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              {/* Setup Guide Tab */}
              <TabsContent value="setup">
                <Card className="bg-futuristic-gray border-futuristic-cyan/20">
                  <CardHeader>
                    <CardTitle className="text-futuristic-text text-2xl">
                      Step-by-Step Wallet Setup
                    </CardTitle>
                    <CardDescription className="text-futuristic-text-muted">
                      Complete guide to setting up your first cryptocurrency
                      wallet
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-8">
                      {/* Step 1 */}
                      <div className="border border-futuristic-cyan/20 rounded-lg p-6">
                        <div className="flex items-center space-x-3 mb-4">
                          <div className="w-8 h-8 bg-futuristic-cyan text-futuristic-black rounded-full flex items-center justify-center font-semibold">
                            1
                          </div>
                          <h3 className="text-futuristic-text text-lg font-semibold">
                            Choose Your Wallet Type
                          </h3>
                        </div>
                        <p className="text-futuristic-text-muted mb-4">
                          Decide between hot wallet (convenient) or cold wallet
                          (secure) based on your needs.
                        </p>
                        <div className="bg-futuristic-black/30 rounded p-4">
                          <p className="text-futuristic-text text-sm">
                            💡 <strong>Recommendation:</strong> Start with a hot
                            wallet for learning and small amounts, then move to
                            cold storage for larger investments.
                          </p>
                        </div>
                      </div>

                      {/* Step 2 */}
                      <div className="border border-futuristic-cyan/20 rounded-lg p-6">
                        <div className="flex items-center space-x-3 mb-4">
                          <div className="w-8 h-8 bg-futuristic-cyan text-futuristic-black rounded-full flex items-center justify-center font-semibold">
                            2
                          </div>
                          <h3 className="text-futuristic-text text-lg font-semibold">
                            Download & Install
                          </h3>
                        </div>
                        <p className="text-futuristic-text-muted mb-4">
                          Download the wallet software from official sources
                          only.
                        </p>
                        <div className="space-y-3">
                          <div className="flex items-center space-x-2">
                            <CheckCircle className="w-4 h-4 text-green-400" />
                            <span className="text-futuristic-text-muted text-sm">
                              Verify the official website URL
                            </span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <CheckCircle className="w-4 h-4 text-green-400" />
                            <span className="text-futuristic-text-muted text-sm">
                              Check digital signatures if available
                            </span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <CheckCircle className="w-4 h-4 text-green-400" />
                            <span className="text-futuristic-text-muted text-sm">
                              Read reviews and check reputation
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Step 3 */}
                      <div className="border border-futuristic-cyan/20 rounded-lg p-6">
                        <div className="flex items-center space-x-3 mb-4">
                          <div className="w-8 h-8 bg-futuristic-cyan text-futuristic-black rounded-full flex items-center justify-center font-semibold">
                            3
                          </div>
                          <h3 className="text-futuristic-text text-lg font-semibold">
                            Create Your Wallet
                          </h3>
                        </div>
                        <p className="text-futuristic-text-muted mb-4">
                          Generate a new wallet and securely store your seed
                          phrase.
                        </p>
                        <div className="bg-red-500/10 border border-red-500/20 rounded p-4">
                          <div className="flex items-start space-x-2">
                            <AlertTriangle className="w-5 h-5 text-red-400 mt-0.5 flex-shrink-0" />
                            <div>
                              <p className="text-red-400 font-semibold text-sm">
                                Critical Warning:
                              </p>
                              <p className="text-red-400 text-sm">
                                Your seed phrase is the master key to your
                                wallet. Anyone with access to it can steal your
                                funds.
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Step 4 */}
                      <div className="border border-futuristic-cyan/20 rounded-lg p-6">
                        <div className="flex items-center space-x-3 mb-4">
                          <div className="w-8 h-8 bg-futuristic-cyan text-futuristic-black rounded-full flex items-center justify-center font-semibold">
                            4
                          </div>
                          <h3 className="text-futuristic-text text-lg font-semibold">
                            Test Your Wallet
                          </h3>
                        </div>
                        <p className="text-futuristic-text-muted mb-4">
                          Send a small test transaction before using your wallet
                          for larger amounts.
                        </p>
                        <div className="space-y-3">
                          <div className="flex items-center space-x-2">
                            <CheckCircle className="w-4 h-4 text-green-400" />
                            <span className="text-futuristic-text-muted text-sm">
                              Start with a very small amount ($5-10)
                            </span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <CheckCircle className="w-4 h-4 text-green-400" />
                            <span className="text-futuristic-text-muted text-sm">
                              Practice sending and receiving
                            </span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <CheckCircle className="w-4 h-4 text-green-400" />
                            <span className="text-futuristic-text-muted text-sm">
                              Test wallet recovery with seed phrase
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Security Tab */}
              <TabsContent value="security">
                <div className="space-y-6">
                  {securitySteps.map((step, index) => (
                    <Card
                      key={index}
                      className="bg-futuristic-gray border-futuristic-cyan/20"
                    >
                      <CardHeader>
                        <div className="flex items-center space-x-3">
                          <step.icon className="w-8 h-8 text-futuristic-cyan" />
                          <div>
                            <CardTitle className="text-futuristic-text text-xl">
                              {step.title}
                            </CardTitle>
                            <CardDescription className="text-futuristic-text-muted">
                              {step.description}
                            </CardDescription>
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <ul className="space-y-3">
                          {step.tips.map((tip, i) => (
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
                </div>
              </TabsContent>

              {/* Backup Tab */}
              <TabsContent value="backup">
                <Card className="bg-futuristic-gray border-futuristic-cyan/20">
                  <CardHeader>
                    <CardTitle className="text-futuristic-text text-2xl">
                      Backing Up Your Seed Phrase
                    </CardTitle>
                    <CardDescription className="text-futuristic-text-muted">
                      Your seed phrase is the most important part of wallet
                      security
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-8">
                      {/* What is a seed phrase */}
                      <div>
                        <h3 className="text-futuristic-text text-lg font-semibold mb-4">
                          What is a Seed Phrase?
                        </h3>
                        <p className="text-futuristic-text-muted mb-4">
                          A seed phrase (also called recovery phrase or
                          mnemonic) is a series of 12-24 words that can restore
                          your entire wallet. It's generated when you create a
                          new wallet.
                        </p>

                        {/* Example seed phrase */}
                        <div className="bg-futuristic-black/30 border border-futuristic-cyan/20 rounded-lg p-4">
                          <div className="flex items-center justify-between mb-3">
                            <h4 className="text-futuristic-text font-medium">
                              Example Seed Phrase:
                            </h4>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => setShowSeedPhrase(!showSeedPhrase)}
                              className="border-futuristic-cyan/30 text-futuristic-cyan hover:bg-futuristic-cyan/10"
                            >
                              {showSeedPhrase ? (
                                <EyeOff className="w-4 h-4" />
                              ) : (
                                <Eye className="w-4 h-4" />
                              )}
                            </Button>
                          </div>

                          {showSeedPhrase ? (
                            <div className="grid grid-cols-3 gap-2">
                              {seedPhraseExample.map((word, index) => (
                                <div
                                  key={index}
                                  className="bg-futuristic-gray border border-futuristic-cyan/20 rounded p-2 text-center"
                                >
                                  <span className="text-futuristic-text-muted text-xs">
                                    {index + 1}.
                                  </span>
                                  <div className="text-futuristic-text font-mono">
                                    {word}
                                  </div>
                                </div>
                              ))}
                            </div>
                          ) : (
                            <div className="text-center py-8 text-futuristic-text-muted">
                              Click the eye icon to reveal the example seed
                              phrase
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Backup methods */}
                      <div>
                        <h3 className="text-futuristic-text text-lg font-semibold mb-4">
                          Backup Methods
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          {/* Paper backup */}
                          <div className="border border-futuristic-cyan/20 rounded-lg p-4">
                            <div className="flex items-center space-x-2 mb-3">
                              <BookOpen className="w-5 h-5 text-futuristic-cyan" />
                              <h4 className="text-futuristic-text font-semibold">
                                Paper Backup
                              </h4>
                              <Badge className="bg-green-500/20 text-green-400">
                                Recommended
                              </Badge>
                            </div>
                            <ul className="space-y-2">
                              <li className="flex items-start space-x-2">
                                <CheckCircle className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                                <span className="text-futuristic-text-muted text-sm">
                                  Write words on high-quality paper
                                </span>
                              </li>
                              <li className="flex items-start space-x-2">
                                <CheckCircle className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                                <span className="text-futuristic-text-muted text-sm">
                                  Use waterproof ink
                                </span>
                              </li>
                              <li className="flex items-start space-x-2">
                                <CheckCircle className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                                <span className="text-futuristic-text-muted text-sm">
                                  Store in multiple secure locations
                                </span>
                              </li>
                              <li className="flex items-start space-x-2">
                                <CheckCircle className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                                <span className="text-futuristic-text-muted text-sm">
                                  Consider lamination for protection
                                </span>
                              </li>
                            </ul>
                          </div>

                          {/* Metal backup */}
                          <div className="border border-futuristic-cyan/20 rounded-lg p-4">
                            <div className="flex items-center space-x-2 mb-3">
                              <HardDrive className="w-5 h-5 text-futuristic-cyan" />
                              <h4 className="text-futuristic-text font-semibold">
                                Metal Backup
                              </h4>
                              <Badge className="bg-blue-500/20 text-blue-400">
                                High Security
                              </Badge>
                            </div>
                            <ul className="space-y-2">
                              <li className="flex items-start space-x-2">
                                <CheckCircle className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                                <span className="text-futuristic-text-muted text-sm">
                                  Fire and water resistant
                                </span>
                              </li>
                              <li className="flex items-start space-x-2">
                                <CheckCircle className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                                <span className="text-futuristic-text-muted text-sm">
                                  Use stamping or engraving
                                </span>
                              </li>
                              <li className="flex items-start space-x-2">
                                <CheckCircle className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                                <span className="text-futuristic-text-muted text-sm">
                                  Higher cost but maximum durability
                                </span>
                              </li>
                              <li className="flex items-start space-x-2">
                                <CheckCircle className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                                <span className="text-futuristic-text-muted text-sm">
                                  Products: Cryptosteel, Billfodl
                                </span>
                              </li>
                            </ul>
                          </div>
                        </div>
                      </div>

                      {/* Critical warnings */}
                      <div className="bg-red-500/10 border border-red-500/20 rounded-lg p-6">
                        <h3 className="text-red-400 font-semibold text-lg mb-4 flex items-center">
                          <AlertTriangle className="w-5 h-5 mr-2" />
                          Critical Security Warnings
                        </h3>
                        <div className="space-y-3">
                          <div className="flex items-start space-x-2">
                            <AlertTriangle className="w-4 h-4 text-red-400 mt-0.5 flex-shrink-0" />
                            <span className="text-red-400 text-sm">
                              <strong>Never</strong> store your seed phrase
                              digitally (photos, cloud, email, etc.)
                            </span>
                          </div>
                          <div className="flex items-start space-x-2">
                            <AlertTriangle className="w-4 h-4 text-red-400 mt-0.5 flex-shrink-0" />
                            <span className="text-red-400 text-sm">
                              <strong>Never</strong> share your seed phrase with
                              anyone, including support teams
                            </span>
                          </div>
                          <div className="flex items-start space-x-2">
                            <AlertTriangle className="w-4 h-4 text-red-400 mt-0.5 flex-shrink-0" />
                            <span className="text-red-400 text-sm">
                              <strong>Never</strong> enter your seed phrase on
                              any website or application
                            </span>
                          </div>
                          <div className="flex items-start space-x-2">
                            <AlertTriangle className="w-4 h-4 text-red-400 mt-0.5 flex-shrink-0" />
                            <span className="text-red-400 text-sm">
                              If you lose your seed phrase and device, your
                              crypto is permanently lost
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>

            {/* Next Steps */}
            <Card className="bg-futuristic-gray border-futuristic-cyan/20">
              <CardHeader>
                <CardTitle className="text-futuristic-text text-2xl">
                  Continue Learning
                </CardTitle>
                <CardDescription className="text-futuristic-text-muted">
                  Expand your cryptocurrency knowledge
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
                        Learn the complete buying process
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

                  <Link to="/learn/technical-analysis">
                    <div className="border border-futuristic-cyan/20 rounded-lg p-4 hover:border-futuristic-cyan/40 transition-colors cursor-pointer">
                      <Download className="w-8 h-8 text-futuristic-cyan mb-3" />
                      <h3 className="text-futuristic-text font-semibold mb-2">
                        Technical Analysis
                      </h3>
                      <p className="text-futuristic-text-muted text-sm">
                        Learn to read charts and trends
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

export default WalletSetup;
