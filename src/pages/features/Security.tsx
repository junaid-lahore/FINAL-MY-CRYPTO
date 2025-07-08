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
  Shield,
  Lock,
  Key,
  Eye,
  Server,
  AlertTriangle,
  CheckCircle,
  Zap,
  Globe,
  ArrowRight,
  Award,
  Database,
  Fingerprint,
} from "lucide-react";

const Security = () => {
  const securityFeatures = [
    {
      icon: Shield,
      title: "Multi-Layer Security",
      description:
        "Advanced security architecture with multiple protection layers",
      details: [
        "End-to-end encryption for all data transmission",
        "Advanced firewall protection and DDoS mitigation",
        "Real-time threat monitoring and detection",
        "24/7 security operation center (SOC)",
      ],
      status: "Active",
    },
    {
      icon: Key,
      title: "Cold Storage",
      description: "95% of funds stored offline in secure cold wallets",
      details: [
        "Geographically distributed cold storage facilities",
        "Multi-signature wallet technology",
        "Bank-grade physical security",
        "Air-gapped systems with no internet connection",
      ],
      status: "Active",
    },
    {
      icon: Fingerprint,
      title: "Biometric Authentication",
      description: "Advanced biometric security for account access",
      details: [
        "Fingerprint and facial recognition support",
        "Voice authentication capabilities",
        "Behavioral analysis and device fingerprinting",
        "Risk-based authentication system",
      ],
      status: "Active",
    },
    {
      icon: Database,
      title: "Encrypted Databases",
      description: "All sensitive data encrypted using AES-256 standard",
      details: [
        "Database-level encryption with rotating keys",
        "Secure backup and disaster recovery",
        "Access logging and audit trails",
        "GDPR and compliance-ready data handling",
      ],
      status: "Active",
    },
  ];

  const securityCertifications = [
    {
      name: "SOC 2 Type II",
      description: "Audited security controls and processes",
      icon: Award,
    },
    {
      name: "ISO 27001",
      description: "Information security management certification",
      icon: Shield,
    },
    {
      name: "PCI DSS Level 1",
      description: "Payment card industry data security standard",
      icon: Lock,
    },
    {
      name: "GDPR Compliant",
      description: "European data protection regulation compliance",
      icon: Eye,
    },
  ];

  const securityStats = [
    { label: "Funds Secured", value: "$2.4B+", icon: Shield },
    { label: "Security Uptime", value: "99.99%", icon: Server },
    { label: "Threat Detection", value: "< 1ms", icon: Zap },
    { label: "Global Coverage", value: "24/7", icon: Globe },
  ];

  return (
    <Layout>
      <div className="min-h-screen bg-futuristic-dark">
        <div className="absolute inset-0 grid-pattern opacity-5"></div>

        <section className="py-12 relative z-10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Breadcrumb */}
            <div className="flex items-center space-x-2 text-futuristic-text-muted mb-8">
              <Link
                to="/"
                className="hover:text-futuristic-cyan transition-colors"
              >
                Home
              </Link>
              <span>/</span>
              <span className="text-futuristic-text">Security</span>
            </div>

            {/* Header */}
            <div className="text-center mb-16">
              <Badge className="bg-green-500/10 text-green-400 border-green-500/30 px-4 py-2 mb-6">
                <Shield className="w-4 h-4 mr-2" />
                INSTITUTIONAL-GRADE SECURITY
              </Badge>
              <h1 className="text-5xl md:text-6xl font-bold text-futuristic-text mb-6">
                Your Security is Our{" "}
                <span className="text-green-400">Priority</span>
              </h1>
              <p className="text-xl text-futuristic-text-muted max-w-3xl mx-auto leading-relaxed">
                Advanced security measures protect your funds and personal
                information with bank-level encryption and institutional-grade
                infrastructure.
              </p>
            </div>

            {/* Security Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-16">
              {securityStats.map((stat, index) => (
                <Card
                  key={index}
                  className="bg-futuristic-gray border-green-500/20 text-center"
                >
                  <CardContent className="p-6">
                    <stat.icon className="w-8 h-8 text-green-400 mx-auto mb-3" />
                    <div className="text-2xl font-bold text-green-400 mb-2">
                      {stat.value}
                    </div>
                    <div className="text-futuristic-text-muted text-sm">
                      {stat.label}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Security Features */}
            <div className="mb-16">
              <h2 className="text-3xl font-bold text-futuristic-text text-center mb-12">
                Comprehensive Security Features
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {securityFeatures.map((feature, index) => (
                  <Card
                    key={index}
                    className="bg-futuristic-gray border-futuristic-cyan/20 hover:border-green-500/40 transition-all duration-300"
                  >
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <div className="w-12 h-12 bg-green-500/10 rounded-lg flex items-center justify-center">
                            <feature.icon className="h-6 w-6 text-green-400" />
                          </div>
                          <div>
                            <CardTitle className="text-futuristic-text">
                              {feature.title}
                            </CardTitle>
                            <CardDescription className="text-futuristic-text-muted">
                              {feature.description}
                            </CardDescription>
                          </div>
                        </div>
                        <Badge className="bg-green-500/20 text-green-400 border-green-500/50">
                          {feature.status}
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-3">
                        {feature.details.map((detail, i) => (
                          <li key={i} className="flex items-start space-x-3">
                            <CheckCircle className="w-5 h-5 text-green-400 mt-0.5 flex-shrink-0" />
                            <span className="text-futuristic-text-muted text-sm">
                              {detail}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* Security Certifications */}
            <div className="mb-16">
              <h2 className="text-3xl font-bold text-futuristic-text text-center mb-12">
                Security Certifications & Compliance
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                {securityCertifications.map((cert, index) => (
                  <Card
                    key={index}
                    className="bg-futuristic-gray border-futuristic-cyan/20 text-center hover:border-green-500/40 transition-colors"
                  >
                    <CardContent className="p-6">
                      <cert.icon className="w-12 h-12 text-green-400 mx-auto mb-4" />
                      <h3 className="text-futuristic-text font-semibold mb-2">
                        {cert.name}
                      </h3>
                      <p className="text-futuristic-text-muted text-sm">
                        {cert.description}
                      </p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* Security Process */}
            <Card className="bg-futuristic-gray border-futuristic-cyan/20 mb-16">
              <CardHeader>
                <CardTitle className="text-futuristic-text text-2xl text-center">
                  Our Security Process
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  <div className="text-center">
                    <div className="w-16 h-16 bg-green-500/10 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Eye className="w-8 h-8 text-green-400" />
                    </div>
                    <h3 className="text-futuristic-text font-semibold mb-2">
                      Continuous Monitoring
                    </h3>
                    <p className="text-futuristic-text-muted text-sm">
                      24/7 real-time monitoring of all systems and transactions
                      for suspicious activity
                    </p>
                  </div>
                  <div className="text-center">
                    <div className="w-16 h-16 bg-green-500/10 rounded-full flex items-center justify-center mx-auto mb-4">
                      <AlertTriangle className="w-8 h-8 text-green-400" />
                    </div>
                    <h3 className="text-futuristic-text font-semibold mb-2">
                      Threat Detection
                    </h3>
                    <p className="text-futuristic-text-muted text-sm">
                      Advanced AI-powered threat detection and automated
                      response systems
                    </p>
                  </div>
                  <div className="text-center">
                    <div className="w-16 h-16 bg-green-500/10 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Shield className="w-8 h-8 text-green-400" />
                    </div>
                    <h3 className="text-futuristic-text font-semibold mb-2">
                      Incident Response
                    </h3>
                    <p className="text-futuristic-text-muted text-sm">
                      Rapid incident response team ready to address any security
                      concerns immediately
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* User Security Tips */}
            <Card className="bg-gradient-to-r from-green-500/5 to-futuristic-cyan/5 border-green-500/20 mb-16">
              <CardHeader>
                <CardTitle className="text-futuristic-text text-2xl text-center">
                  Protect Your Account
                </CardTitle>
                <CardDescription className="text-center text-futuristic-text-muted">
                  Best practices to keep your account secure
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div className="flex items-start space-x-3">
                      <CheckCircle className="w-5 h-5 text-green-400 mt-1 flex-shrink-0" />
                      <div>
                        <div className="text-futuristic-text font-medium">
                          Enable Two-Factor Authentication
                        </div>
                        <div className="text-futuristic-text-muted text-sm">
                          Add an extra layer of security to your account
                        </div>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <CheckCircle className="w-5 h-5 text-green-400 mt-1 flex-shrink-0" />
                      <div>
                        <div className="text-futuristic-text font-medium">
                          Use Strong Passwords
                        </div>
                        <div className="text-futuristic-text-muted text-sm">
                          Create unique, complex passwords for your account
                        </div>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <CheckCircle className="w-5 h-5 text-green-400 mt-1 flex-shrink-0" />
                      <div>
                        <div className="text-futuristic-text font-medium">
                          Verify URLs
                        </div>
                        <div className="text-futuristic-text-muted text-sm">
                          Always check you're on the official MY CRYPTO website
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div className="flex items-start space-x-3">
                      <CheckCircle className="w-5 h-5 text-green-400 mt-1 flex-shrink-0" />
                      <div>
                        <div className="text-futuristic-text font-medium">
                          Keep Software Updated
                        </div>
                        <div className="text-futuristic-text-muted text-sm">
                          Update your devices and browsers regularly
                        </div>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <CheckCircle className="w-5 h-5 text-green-400 mt-1 flex-shrink-0" />
                      <div>
                        <div className="text-futuristic-text font-medium">
                          Monitor Your Account
                        </div>
                        <div className="text-futuristic-text-muted text-sm">
                          Regularly check your account for unauthorized activity
                        </div>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <CheckCircle className="w-5 h-5 text-green-400 mt-1 flex-shrink-0" />
                      <div>
                        <div className="text-futuristic-text font-medium">
                          Secure Your Email
                        </div>
                        <div className="text-futuristic-text-muted text-sm">
                          Protect the email address associated with your account
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* CTA Section */}
            <div className="text-center bg-gradient-to-r from-green-500/10 to-futuristic-cyan/10 rounded-2xl p-12">
              <h2 className="text-3xl font-bold text-futuristic-text mb-4">
                Ready to Trade Securely?
              </h2>
              <p className="text-futuristic-text-muted mb-8 max-w-2xl mx-auto">
                Join millions who trust MY CRYPTO's industry-leading security to
                protect their digital assets.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link to="/signup">
                  <Button
                    size="lg"
                    className="bg-green-500 text-white hover:bg-green-600 font-semibold px-8 py-3"
                  >
                    Start Trading Securely
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
                <Link to="/learn/wallet-setup">
                  <Button
                    size="lg"
                    variant="outline"
                    className="border-futuristic-cyan/40 text-futuristic-cyan hover:bg-futuristic-cyan/10 px-8 py-3"
                  >
                    Learn About Security
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
};

export default Security;
