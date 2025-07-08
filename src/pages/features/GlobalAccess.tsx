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
  Globe,
  Clock,
  CreditCard,
  Users,
  Shield,
  Languages,
  ArrowRight,
  CheckCircle,
  MapPin,
  Banknote,
  Smartphone,
  Award,
  Earth,
  Building,
} from "lucide-react";

const GlobalAccess = () => {
  const globalStats = [
    {
      metric: "Countries Served",
      value: "180+",
      description: "Worldwide availability",
      icon: Globe,
      detail: "Available in most countries",
    },
    {
      metric: "Languages Supported",
      value: "25+",
      description: "Multi-language platform",
      icon: Languages,
      detail: "Native language support",
    },
    {
      metric: "Currencies Accepted",
      value: "50+",
      description: "Fiat and crypto support",
      icon: Banknote,
      detail: "Local currency trading",
    },
    {
      metric: "24/7 Operation",
      value: "Always On",
      description: "Round-the-clock trading",
      icon: Clock,
      detail: "Never miss an opportunity",
    },
  ];

  const globalFeatures = [
    {
      icon: Earth,
      title: "Worldwide Accessibility",
      description: "Trade from anywhere in the world with full platform access",
      details: [
        "Available in 180+ countries and territories",
        "Compliance with local regulations",
        "Regional payment method support",
        "Local customer support teams",
      ],
      badge: "Global",
    },
    {
      icon: Languages,
      title: "Multi-Language Support",
      description: "Platform available in 25+ languages",
      details: [
        "Native language interfaces",
        "Localized customer support",
        "Regional educational content",
        "Cultural adaptation for each market",
      ],
      badge: "Localization",
    },
    {
      icon: CreditCard,
      title: "Local Payment Methods",
      description: "Support for regional payment systems",
      details: [
        "Bank transfers in local currencies",
        "Credit/debit card processing",
        "Mobile payment solutions",
        "Regional e-wallet integration",
      ],
      badge: "Payments",
    },
    {
      icon: Building,
      title: "Regulatory Compliance",
      description: "Fully compliant with international standards",
      details: [
        "Licensed in multiple jurisdictions",
        "KYC/AML compliance worldwide",
        "GDPR and data protection compliance",
        "Regular regulatory audits",
      ],
      badge: "Compliance",
    },
  ];

  const paymentMethods = [
    {
      region: "North America",
      methods: [
        "ACH Transfer",
        "Wire Transfer",
        "Credit/Debit Cards",
        "PayPal",
      ],
      currencies: ["USD", "CAD"],
      icon: MapPin,
    },
    {
      region: "Europe",
      methods: ["SEPA Transfer", "Credit/Debit Cards", "Skrill", "Neteller"],
      currencies: ["EUR", "GBP", "CHF", "SEK"],
      icon: MapPin,
    },
    {
      region: "Asia Pacific",
      methods: ["Bank Transfer", "Alipay", "WeChat Pay", "UPI"],
      currencies: ["JPY", "KRW", "AUD", "SGD"],
      icon: MapPin,
    },
    {
      region: "Latin America",
      methods: ["PIX", "Bank Transfer", "Credit Cards", "Mercado Pago"],
      currencies: ["BRL", "ARS", "MXN", "CLP"],
      icon: MapPin,
    },
  ];

  const supportFeatures = [
    {
      name: "24/7 Customer Support",
      description: "Round-the-clock assistance in multiple languages",
      icon: Users,
      features: [
        "Live chat support",
        "Phone support",
        "Email tickets",
        "Video calls",
      ],
    },
    {
      name: "Mobile Trading",
      description: "Full-featured mobile apps for iOS and Android",
      icon: Smartphone,
      features: [
        "Native mobile apps",
        "Responsive web interface",
        "Offline access",
        "Push notifications",
      ],
    },
    {
      name: "Educational Resources",
      description: "Localized learning materials for each region",
      icon: Award,
      features: [
        "Regional market insights",
        "Local trading guides",
        "Webinars in native languages",
        "Cultural trading tips",
      ],
    },
    {
      name: "Security Standards",
      description: "Global security standards with local compliance",
      icon: Shield,
      features: [
        "International security certifications",
        "Local data storage",
        "Regional privacy laws",
        "Cross-border encryption",
      ],
    },
  ];

  return (
    <Layout>
      <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-blue-900">
        {/* Hero Section */}
        <section className="relative py-20 px-4 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-cyan-500/10" />
          <div className="absolute inset-0">
            <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500/20 rounded-full blur-3xl animate-pulse" />
            <div className="absolute bottom-20 right-10 w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl animate-pulse delay-1000" />
          </div>

          <div className="relative max-w-7xl mx-auto text-center">
            <div className="flex justify-center mb-6">
              <div className="p-4 bg-gradient-to-r from-blue-500/20 to-cyan-500/20 rounded-full border border-blue-500/30">
                <Globe className="w-12 h-12 text-blue-400" />
              </div>
            </div>

            <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              Global Access
            </h1>

            <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto">
              Trade cryptocurrencies from anywhere in the world. Our platform
              offers seamless access across 180+ countries with full
              localization.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                className="bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white px-8 py-3 text-lg"
                asChild
              >
                <Link to="/signup">
                  Start Trading Globally
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-blue-500 text-blue-400 hover:bg-blue-500/10 px-8 py-3 text-lg"
                asChild
              >
                <Link to="/about">Learn More</Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Global Statistics */}
        <section className="py-16 px-4">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-white mb-4">
                Truly Global Platform
              </h2>
              <p className="text-gray-400 text-lg max-w-2xl mx-auto">
                Our reach spans the globe with comprehensive support for every
                region
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {globalStats.map((stat, index) => (
                <Card
                  key={index}
                  className="bg-gray-800/50 border-gray-700 hover:border-blue-500/50 transition-all duration-300 group"
                >
                  <CardHeader className="text-center">
                    <div className="mx-auto p-3 bg-gradient-to-r from-blue-500/20 to-cyan-500/20 rounded-full w-fit group-hover:scale-110 transition-transform">
                      <stat.icon className="w-8 h-8 text-blue-400" />
                    </div>
                    <CardTitle className="text-white text-2xl">
                      {stat.value}
                    </CardTitle>
                    <CardDescription className="text-blue-400 font-semibold">
                      {stat.metric}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="text-center">
                    <p className="text-gray-300 mb-2">{stat.description}</p>
                    <Badge
                      variant="secondary"
                      className="bg-blue-500/20 text-blue-400 border-blue-500/30"
                    >
                      {stat.detail}
                    </Badge>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Global Features */}
        <section className="py-16 px-4 bg-gray-900/50">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-white mb-4">
                Global Features
              </h2>
              <p className="text-gray-400 text-lg max-w-2xl mx-auto">
                Comprehensive features designed for international users
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {globalFeatures.map((feature, index) => (
                <Card
                  key={index}
                  className="bg-gray-800/50 border-gray-700 hover:border-blue-500/50 transition-all duration-300 group"
                >
                  <CardHeader>
                    <div className="flex items-center justify-between mb-4">
                      <div className="p-3 bg-gradient-to-r from-blue-500/20 to-cyan-500/20 rounded-lg group-hover:scale-110 transition-transform">
                        <feature.icon className="w-6 h-6 text-blue-400" />
                      </div>
                      <Badge
                        variant="secondary"
                        className="bg-blue-500/20 text-blue-400 border-blue-500/30"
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
                          <CheckCircle className="w-4 h-4 text-blue-400 mr-3 flex-shrink-0" />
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

        {/* Payment Methods by Region */}
        <section className="py-16 px-4">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-white mb-4">
                Regional Payment Support
              </h2>
              <p className="text-gray-400 text-lg max-w-2xl mx-auto">
                Local payment methods and currencies for every region
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {paymentMethods.map((region, index) => (
                <Card
                  key={index}
                  className="bg-gray-800/50 border-gray-700 hover:border-blue-500/50 transition-all duration-300 group"
                >
                  <CardHeader className="text-center">
                    <div className="mx-auto p-3 bg-gradient-to-r from-blue-500/20 to-cyan-500/20 rounded-full w-fit group-hover:scale-110 transition-transform">
                      <region.icon className="w-6 h-6 text-blue-400" />
                    </div>
                    <CardTitle className="text-white text-lg">
                      {region.region}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div>
                        <h4 className="text-sm font-semibold text-blue-400 mb-2">
                          Payment Methods
                        </h4>
                        <ul className="space-y-1">
                          {region.methods.map((method, methodIndex) => (
                            <li
                              key={methodIndex}
                              className="text-sm text-gray-300 flex items-center"
                            >
                              <div className="w-1.5 h-1.5 bg-blue-400 rounded-full mr-2" />
                              {method}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h4 className="text-sm font-semibold text-blue-400 mb-2">
                          Currencies
                        </h4>
                        <div className="flex flex-wrap gap-1">
                          {region.currencies.map((currency, currencyIndex) => (
                            <Badge
                              key={currencyIndex}
                              variant="secondary"
                              className="bg-blue-500/20 text-blue-400 border-blue-500/30 text-xs"
                            >
                              {currency}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Support Features */}
        <section className="py-16 px-4 bg-gray-900/50">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-white mb-4">
                Global Support System
              </h2>
              <p className="text-gray-400 text-lg max-w-2xl mx-auto">
                Comprehensive support infrastructure for users worldwide
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {supportFeatures.map((feature, index) => (
                <Card
                  key={index}
                  className="bg-gray-800/50 border-gray-700 hover:border-blue-500/50 transition-all duration-300 group"
                >
                  <CardHeader className="text-center">
                    <div className="mx-auto p-3 bg-gradient-to-r from-blue-500/20 to-cyan-500/20 rounded-full w-fit group-hover:scale-110 transition-transform">
                      <feature.icon className="w-6 h-6 text-blue-400" />
                    </div>
                    <CardTitle className="text-white text-lg">
                      {feature.name}
                    </CardTitle>
                    <CardDescription className="text-gray-400">
                      {feature.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-1">
                      {feature.features.map((item, itemIndex) => (
                        <li
                          key={itemIndex}
                          className="text-sm text-gray-300 flex items-center"
                        >
                          <div className="w-1.5 h-1.5 bg-blue-400 rounded-full mr-2" />
                          {item}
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
        <section className="py-16 px-4 bg-gradient-to-r from-blue-500/10 to-cyan-500/10">
          <div className="max-w-4xl mx-auto text-center">
            <div className="flex justify-center mb-6">
              <div className="p-4 bg-gradient-to-r from-blue-500/20 to-cyan-500/20 rounded-full border border-blue-500/30">
                <Earth className="w-8 h-8 text-blue-400" />
              </div>
            </div>

            <h2 className="text-4xl font-bold text-white mb-4">
              Ready to Trade Globally?
            </h2>

            <p className="text-gray-300 text-lg mb-8 max-w-2xl mx-auto">
              Join millions of users worldwide who trust our platform for
              secure, fast, and accessible cryptocurrency trading.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                className="bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white px-8 py-3 text-lg"
                asChild
              >
                <Link to="/signup">
                  Start Trading Today
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-blue-500 text-blue-400 hover:bg-blue-500/10 px-8 py-3 text-lg"
                asChild
              >
                <Link to="/contact">Contact Support</Link>
              </Button>
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
};

export default GlobalAccess;
