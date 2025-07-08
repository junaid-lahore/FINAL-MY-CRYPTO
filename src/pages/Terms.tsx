import Layout from "@/components/Layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Shield, FileText, Scale } from "lucide-react";

const Terms = () => {
  return (
    <Layout>
      <div className="min-h-screen bg-futuristic-dark">
        {/* Background Effects */}
        <div className="absolute inset-0 grid-pattern opacity-5"></div>

        <section className="py-20 relative z-10">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Header */}
            <div className="text-center mb-12">
              <div className="w-16 h-16 bg-futuristic-cyan/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <Scale className="h-8 w-8 text-futuristic-cyan" />
              </div>
              <h1 className="text-4xl font-bold text-futuristic-text mb-4">
                Terms of Service
              </h1>
              <p className="text-lg text-futuristic-text-muted max-w-2xl mx-auto">
                Please read these terms carefully before using MY CRYPTO
                platform
              </p>
              <p className="text-sm text-futuristic-text-muted mt-2">
                Last updated: January 15, 2025
              </p>
            </div>

            {/* Terms Content */}
            <div className="space-y-8">
              <Card className="bg-futuristic-gray border-futuristic-cyan/20">
                <CardHeader>
                  <CardTitle className="text-futuristic-text flex items-center">
                    <FileText className="w-5 h-5 mr-2 text-futuristic-cyan" />
                    1. Acceptance of Terms
                  </CardTitle>
                </CardHeader>
                <CardContent className="prose prose-invert max-w-none">
                  <p className="text-futuristic-text-muted">
                    By accessing and using MY CRYPTO platform, you accept and
                    agree to be bound by the terms and provision of this
                    agreement. If you do not agree to abide by the above, please
                    do not use this service.
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-futuristic-gray border-futuristic-cyan/20">
                <CardHeader>
                  <CardTitle className="text-futuristic-text flex items-center">
                    <Shield className="w-5 h-5 mr-2 text-futuristic-cyan" />
                    2. Platform Services
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-futuristic-text-muted space-y-4">
                    <p>
                      MY CRYPTO provides cryptocurrency trading, portfolio
                      management, and educational services. Our platform
                      includes:
                    </p>
                    <ul className="list-disc list-inside space-y-2 ml-4">
                      <li>Cryptocurrency trading and exchange services</li>
                      <li>Portfolio tracking and analytics</li>
                      <li>Copy trading features</li>
                      <li>Educational resources and market analysis</li>
                      <li>Real-time market data and charts</li>
                    </ul>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-futuristic-gray border-futuristic-cyan/20">
                <CardHeader>
                  <CardTitle className="text-futuristic-text">
                    3. User Responsibilities
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-futuristic-text-muted space-y-4">
                    <p>As a user of MY CRYPTO, you agree to:</p>
                    <ul className="list-disc list-inside space-y-2 ml-4">
                      <li>
                        Provide accurate and truthful information during
                        registration
                      </li>
                      <li>Maintain the security of your account credentials</li>
                      <li>Comply with all applicable laws and regulations</li>
                      <li>
                        Not engage in fraudulent or manipulative activities
                      </li>
                      <li>
                        Report any suspicious activities or security breaches
                      </li>
                    </ul>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-futuristic-gray border-futuristic-cyan/20">
                <CardHeader>
                  <CardTitle className="text-futuristic-text">
                    4. Risk Disclosure
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-futuristic-text-muted space-y-4">
                    <p className="font-semibold text-yellow-400">
                      IMPORTANT RISK WARNING:
                    </p>
                    <p>
                      Cryptocurrency trading involves substantial risk of loss
                      and is not suitable for all investors. You should
                      carefully consider whether such trading is suitable for
                      you in light of your circumstances, knowledge, and
                      financial resources.
                    </p>
                    <ul className="list-disc list-inside space-y-2 ml-4">
                      <li>Cryptocurrency prices are highly volatile</li>
                      <li>
                        Past performance does not guarantee future results
                      </li>
                      <li>You may lose some or all of your invested capital</li>
                      <li>Market conditions can change rapidly</li>
                    </ul>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-futuristic-gray border-futuristic-cyan/20">
                <CardHeader>
                  <CardTitle className="text-futuristic-text">
                    5. Fees and Charges
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-futuristic-text-muted space-y-4">
                    <p>
                      MY CRYPTO may charge fees for certain services, including
                      but not limited to:
                    </p>
                    <ul className="list-disc list-inside space-y-2 ml-4">
                      <li>Trading fees on buy/sell transactions</li>
                      <li>Withdrawal and deposit fees</li>
                      <li>Premium subscription services</li>
                      <li>Copy trading performance fees</li>
                    </ul>
                    <p>
                      All applicable fees will be clearly disclosed before you
                      complete any transaction.
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-futuristic-gray border-futuristic-cyan/20">
                <CardHeader>
                  <CardTitle className="text-futuristic-text">
                    6. Limitation of Liability
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-futuristic-text-muted space-y-4">
                    <p>
                      MY CRYPTO shall not be liable for any direct, indirect,
                      incidental, special, or consequential damages arising from
                      your use of the platform, including but not limited to
                      loss of profits, data, or other intangible losses.
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-futuristic-gray border-futuristic-cyan/20">
                <CardHeader>
                  <CardTitle className="text-futuristic-text">
                    7. Account Termination
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-futuristic-text-muted space-y-4">
                    <p>
                      We reserve the right to suspend or terminate your account
                      at any time for violations of these terms, suspicious
                      activities, or as required by law. Upon termination, you
                      will lose access to your account and any associated
                      services.
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-futuristic-gray border-futuristic-cyan/20">
                <CardHeader>
                  <CardTitle className="text-futuristic-text">
                    8. Contact Information
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-futuristic-text-muted space-y-4">
                    <p>
                      If you have any questions about these Terms of Service,
                      please contact us at:
                    </p>
                    <ul className="list-none space-y-2">
                      <li>Email: legal@mycrypto.com</li>
                      <li>
                        Address: 123 Crypto Street, Digital City, DC 12345
                      </li>
                      <li>Phone: +1 (555) 123-4567</li>
                    </ul>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
};

export default Terms;
