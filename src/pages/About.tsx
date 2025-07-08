import Layout from "@/components/Layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TrendingUp, Users, Target, Award } from "lucide-react";

const About = () => {
  return (
    <Layout>
      <div className="min-h-screen bg-futuristic-dark">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-futuristic-black via-futuristic-dark to-futuristic-gray py-8 sm:py-12 lg:py-20">
          <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-6 xl:px-8 text-center">
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-6xl font-bold text-futuristic-text mb-4 sm:mb-6">
              <span className="text-futuristic-cyan">About</span> MY CRYPTO
            </h1>
            <p className="text-base sm:text-lg lg:text-xl text-futuristic-text-muted max-w-3xl mx-auto px-2">
              Learn more about our mission, values, and commitment to
              revolutionizing cryptocurrency trading.
            </p>
          </div>
        </section>

        {/* Content Placeholder */}
        <section className="py-8 sm:py-12 lg:py-16">
          <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-6 xl:px-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
              <Card className="bg-futuristic-gray border-border hover:shadow-lg hover:shadow-futuristic-cyan/20 transition-all duration-300">
                <CardHeader className="text-center p-4 sm:p-6">
                  <div className="mx-auto w-12 h-12 sm:w-16 sm:h-16 bg-futuristic-cyan/10 rounded-full flex items-center justify-center mb-3 sm:mb-4">
                    <TrendingUp className="h-6 w-6 sm:h-8 sm:w-8 text-futuristic-cyan" />
                  </div>
                  <CardTitle className="text-futuristic-text text-lg sm:text-xl">
                    Our Mission
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-center p-4 sm:p-6 pt-0">
                  <p className="text-futuristic-text-muted text-sm sm:text-base">
                    To make cryptocurrency accessible and secure for everyone
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-futuristic-gray border-border hover:shadow-lg hover:shadow-futuristic-cyan/20 transition-all duration-300">
                <CardHeader className="text-center p-4 sm:p-6">
                  <div className="mx-auto w-12 h-12 sm:w-16 sm:h-16 bg-futuristic-cyan/10 rounded-full flex items-center justify-center mb-3 sm:mb-4">
                    <Users className="h-6 w-6 sm:h-8 sm:w-8 text-futuristic-cyan" />
                  </div>
                  <CardTitle className="text-futuristic-text text-lg sm:text-xl">
                    Our Team
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-center p-4 sm:p-6 pt-0">
                  <p className="text-futuristic-text-muted text-sm sm:text-base">
                    Experienced professionals from blockchain and finance
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-futuristic-gray border-border hover:shadow-lg hover:shadow-futuristic-cyan/20 transition-all duration-300">
                <CardHeader className="text-center p-4 sm:p-6">
                  <div className="mx-auto w-12 h-12 sm:w-16 sm:h-16 bg-futuristic-cyan/10 rounded-full flex items-center justify-center mb-3 sm:mb-4">
                    <Target className="h-6 w-6 sm:h-8 sm:w-8 text-futuristic-cyan" />
                  </div>
                  <CardTitle className="text-futuristic-text text-lg sm:text-xl">
                    Our Vision
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-center p-4 sm:p-6 pt-0">
                  <p className="text-futuristic-text-muted text-sm sm:text-base">
                    A world where digital assets are part of everyday finance
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-futuristic-gray border-border hover:shadow-lg hover:shadow-futuristic-cyan/20 transition-all duration-300">
                <CardHeader className="text-center p-4 sm:p-6">
                  <div className="mx-auto w-12 h-12 sm:w-16 sm:h-16 bg-futuristic-cyan/10 rounded-full flex items-center justify-center mb-3 sm:mb-4">
                    <Award className="h-6 w-6 sm:h-8 sm:w-8 text-futuristic-cyan" />
                  </div>
                  <CardTitle className="text-futuristic-text text-lg sm:text-xl">
                    Our Values
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-center p-4 sm:p-6 pt-0">
                  <p className="text-futuristic-text-muted text-sm sm:text-base">
                    Security, transparency, and innovation in everything we do
                  </p>
                </CardContent>
              </Card>
            </div>

            {/* Additional Content Placeholder */}
            <div className="mt-8 sm:mt-12 lg:mt-16 text-center">
              <div className="max-w-3xl mx-auto px-2">
                <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-futuristic-text mb-4 sm:mb-6">
                  Building the Future of Finance
                </h2>
                <p className="text-futuristic-text-muted leading-relaxed text-sm sm:text-base">
                  Detailed company information, team profiles, milestones, and
                  our journey in the cryptocurrency space will be available here
                  soon. Stay tuned for updates as we continue to build and grow
                  our platform.
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
};

export default About;
