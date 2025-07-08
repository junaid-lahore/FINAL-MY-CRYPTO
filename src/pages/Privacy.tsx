import Layout from "@/components/Layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Shield, Lock, Eye, Database, UserCheck } from "lucide-react";

const Privacy = () => {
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
                <Shield className="h-8 w-8 text-futuristic-cyan" />
              </div>
              <h1 className="text-4xl font-bold text-futuristic-text mb-4">
                Privacy Policy
              </h1>
              <p className="text-lg text-futuristic-text-muted max-w-2xl mx-auto">
                Your privacy is important to us. This policy explains how we
                collect, use, and protect your information.
              </p>
              <p className="text-sm text-futuristic-text-muted mt-2">
                Last updated: January 15, 2025
              </p>
            </div>

            {/* Privacy Content */}
            <div className="space-y-8">
              <Card className="bg-futuristic-gray border-futuristic-cyan/20">
                <CardHeader>
                  <CardTitle className="text-futuristic-text flex items-center">
                    <Database className="w-5 h-5 mr-2 text-futuristic-cyan" />
                    1. Information We Collect
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-futuristic-text-muted space-y-4">
                    <p>
                      We collect information you provide directly to us, such as
                      when you create an account, make transactions, or contact
                      us for support.
                    </p>
                    <h4 className="font-semibold text-futuristic-text">
                      Personal Information:
                    </h4>
                    <ul className="list-disc list-inside space-y-2 ml-4">
                      <li>Name, email address, and contact information</li>
                      <li>Government-issued identification for verification</li>
                      <li>Financial information for trading purposes</li>
                      <li>Transaction history and trading preferences</li>
                    </ul>
                    <h4 className="font-semibold text-futuristic-text">
                      Automatically Collected Information:
                    </h4>
                    <ul className="list-disc list-inside space-y-2 ml-4">
                      <li>IP address and device information</li>
                      <li>Browser type and operating system</li>
                      <li>Usage patterns and platform interactions</li>
                      <li>Cookies and similar tracking technologies</li>
                    </ul>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-futuristic-gray border-futuristic-cyan/20">
                <CardHeader>
                  <CardTitle className="text-futuristic-text flex items-center">
                    <Eye className="w-5 h-5 mr-2 text-futuristic-cyan" />
                    2. How We Use Your Information
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-futuristic-text-muted space-y-4">
                    <p>We use the information we collect to:</p>
                    <ul className="list-disc list-inside space-y-2 ml-4">
                      <li>Provide, maintain, and improve our services</li>
                      <li>
                        Process transactions and maintain account security
                      </li>
                      <li>
                        Verify your identity and comply with legal requirements
                      </li>
                      <li>Send important notifications about your account</li>
                      <li>Provide customer support and respond to inquiries</li>
                      <li>
                        Detect and prevent fraud or unauthorized activities
                      </li>
                      <li>Analyze usage patterns to enhance user experience</li>
                    </ul>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-futuristic-gray border-futuristic-cyan/20">
                <CardHeader>
                  <CardTitle className="text-futuristic-text flex items-center">
                    <UserCheck className="w-5 h-5 mr-2 text-futuristic-cyan" />
                    3. Information Sharing
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-futuristic-text-muted space-y-4">
                    <p>
                      We do not sell, trade, or rent your personal information
                      to third parties. We may share your information only in
                      the following circumstances:
                    </p>
                    <ul className="list-disc list-inside space-y-2 ml-4">
                      <li>
                        <strong>Legal Compliance:</strong> When required by law,
                        regulation, or legal process
                      </li>
                      <li>
                        <strong>Service Providers:</strong> With trusted
                        third-party services that help us operate our platform
                      </li>
                      <li>
                        <strong>Security:</strong> To protect the rights,
                        property, or safety of our users and platform
                      </li>
                      <li>
                        <strong>Business Transfers:</strong> In connection with
                        a merger, acquisition, or sale of assets
                      </li>
                      <li>
                        <strong>With Your Consent:</strong> When you explicitly
                        agree to share information
                      </li>
                    </ul>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-futuristic-gray border-futuristic-cyan/20">
                <CardHeader>
                  <CardTitle className="text-futuristic-text flex items-center">
                    <Lock className="w-5 h-5 mr-2 text-futuristic-cyan" />
                    4. Data Security
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-futuristic-text-muted space-y-4">
                    <p>
                      We implement robust security measures to protect your
                      information:
                    </p>
                    <ul className="list-disc list-inside space-y-2 ml-4">
                      <li>
                        <strong>Encryption:</strong> All sensitive data is
                        encrypted in transit and at rest
                      </li>
                      <li>
                        <strong>Access Controls:</strong> Strict access controls
                        limit who can view your information
                      </li>
                      <li>
                        <strong>Regular Audits:</strong> We conduct regular
                        security audits and penetration testing
                      </li>
                      <li>
                        <strong>Secure Infrastructure:</strong> Our systems are
                        hosted on secure, monitored servers
                      </li>
                      <li>
                        <strong>Employee Training:</strong> All staff receive
                        privacy and security training
                      </li>
                    </ul>
                    <p className="mt-4 p-4 bg-futuristic-cyan/10 rounded-lg border border-futuristic-cyan/20">
                      <strong className="text-futuristic-cyan">
                        Security Note:
                      </strong>{" "}
                      While we implement industry-standard security measures, no
                      system is 100% secure. Please use strong passwords and
                      enable two-factor authentication.
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-futuristic-gray border-futuristic-cyan/20">
                <CardHeader>
                  <CardTitle className="text-futuristic-text">
                    5. Your Rights and Choices
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-futuristic-text-muted space-y-4">
                    <p>
                      You have the following rights regarding your personal
                      information:
                    </p>
                    <ul className="list-disc list-inside space-y-2 ml-4">
                      <li>
                        <strong>Access:</strong> Request a copy of the personal
                        information we hold about you
                      </li>
                      <li>
                        <strong>Correction:</strong> Request correction of
                        inaccurate or incomplete information
                      </li>
                      <li>
                        <strong>Deletion:</strong> Request deletion of your
                        personal information (subject to legal obligations)
                      </li>
                      <li>
                        <strong>Portability:</strong> Request transfer of your
                        data to another service provider
                      </li>
                      <li>
                        <strong>Opt-out:</strong> Unsubscribe from marketing
                        communications at any time
                      </li>
                    </ul>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-futuristic-gray border-futuristic-cyan/20">
                <CardHeader>
                  <CardTitle className="text-futuristic-text">
                    6. Cookies and Tracking
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-futuristic-text-muted space-y-4">
                    <p>We use cookies and similar technologies to:</p>
                    <ul className="list-disc list-inside space-y-2 ml-4">
                      <li>Remember your preferences and settings</li>
                      <li>Analyze platform usage and performance</li>
                      <li>Provide personalized content and features</li>
                      <li>Enhance security and prevent fraud</li>
                    </ul>
                    <p>
                      You can control cookie settings through your browser, but
                      some features may not work properly if cookies are
                      disabled.
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-futuristic-gray border-futuristic-cyan/20">
                <CardHeader>
                  <CardTitle className="text-futuristic-text">
                    7. International Data Transfers
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-futuristic-text-muted space-y-4">
                    <p>
                      Your information may be transferred to and processed in
                      countries other than your own. We ensure that such
                      transfers comply with applicable data protection laws and
                      implement appropriate safeguards to protect your
                      information.
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-futuristic-gray border-futuristic-cyan/20">
                <CardHeader>
                  <CardTitle className="text-futuristic-text">
                    8. Changes to This Policy
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-futuristic-text-muted space-y-4">
                    <p>
                      We may update this Privacy Policy from time to time. We
                      will notify you of any material changes by posting the new
                      policy on our platform and updating the "Last updated"
                      date. Your continued use of our services after such
                      updates constitutes acceptance of the revised policy.
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-futuristic-gray border-futuristic-cyan/20">
                <CardHeader>
                  <CardTitle className="text-futuristic-text">
                    9. Contact Us
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-futuristic-text-muted space-y-4">
                    <p>
                      If you have any questions about this Privacy Policy or our
                      data practices, please contact us:
                    </p>
                    <ul className="list-none space-y-2">
                      <li>Email: privacy@mycrypto.com</li>
                      <li>Data Protection Officer: dpo@mycrypto.com</li>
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

export default Privacy;
