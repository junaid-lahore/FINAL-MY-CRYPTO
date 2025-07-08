import Layout from "@/components/Layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { BookOpen, GraduationCap, Lightbulb } from "lucide-react";

const Learn = () => {
  return (
    <Layout>
      <div className="min-h-screen bg-futuristic-dark">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-futuristic-black via-futuristic-dark to-futuristic-gray py-8 sm:py-12 lg:py-20">
          <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-6 xl:px-8 text-center">
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-6xl font-bold text-futuristic-text mb-4 sm:mb-6">
              <span className="text-futuristic-cyan">Learn</span> Crypto
            </h1>
            <p className="text-base sm:text-lg lg:text-xl text-futuristic-text-muted max-w-3xl mx-auto px-2">
              Comprehensive education resources to help you understand and
              master cryptocurrency trading.
            </p>
          </div>
        </section>

        {/* Content Placeholder */}
        <section className="py-8 sm:py-12 lg:py-16">
          <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-6 xl:px-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
              <Card className="bg-futuristic-gray border-border hover:shadow-lg hover:shadow-futuristic-cyan/20 transition-all duration-300">
                <CardHeader className="text-center p-4 sm:p-6">
                  <div className="mx-auto w-12 h-12 sm:w-16 sm:h-16 bg-futuristic-cyan/10 rounded-full flex items-center justify-center mb-3 sm:mb-4">
                    <BookOpen className="h-6 w-6 sm:h-8 sm:w-8 text-futuristic-cyan" />
                  </div>
                  <CardTitle className="text-futuristic-text text-lg sm:text-xl">
                    Beginner Guides
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-center p-4 sm:p-6 pt-0">
                  <p className="text-futuristic-text-muted mb-4 text-sm sm:text-base">
                    Step-by-step tutorials for cryptocurrency beginners
                  </p>
                  <Button
                    variant="outline"
                    className="border-futuristic-cyan/30 text-futuristic-cyan hover:bg-futuristic-cyan/10 w-full sm:w-auto h-10 sm:h-11 text-sm"
                  >
                    Coming Soon
                  </Button>
                </CardContent>
              </Card>

              <Card className="bg-futuristic-gray border-border hover:shadow-lg hover:shadow-futuristic-cyan/20 transition-all duration-300">
                <CardHeader className="text-center p-4 sm:p-6">
                  <div className="mx-auto w-12 h-12 sm:w-16 sm:h-16 bg-futuristic-cyan/10 rounded-full flex items-center justify-center mb-3 sm:mb-4">
                    <GraduationCap className="h-6 w-6 sm:h-8 sm:w-8 text-futuristic-cyan" />
                  </div>
                  <CardTitle className="text-futuristic-text text-lg sm:text-xl">
                    Trading Academy
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-center p-4 sm:p-6 pt-0">
                  <p className="text-futuristic-text-muted mb-4 text-sm sm:text-base">
                    Advanced trading strategies and technical analysis
                  </p>
                  <Button
                    variant="outline"
                    className="border-futuristic-cyan/30 text-futuristic-cyan hover:bg-futuristic-cyan/10 w-full sm:w-auto h-10 sm:h-11 text-sm"
                  >
                    Coming Soon
                  </Button>
                </CardContent>
              </Card>

              <Card className="bg-futuristic-gray border-border hover:shadow-lg hover:shadow-futuristic-cyan/20 transition-all duration-300 sm:col-span-2 lg:col-span-1">
                <CardHeader className="text-center p-4 sm:p-6">
                  <div className="mx-auto w-12 h-12 sm:w-16 sm:h-16 bg-futuristic-cyan/10 rounded-full flex items-center justify-center mb-3 sm:mb-4">
                    <Lightbulb className="h-6 w-6 sm:h-8 sm:w-8 text-futuristic-cyan" />
                  </div>
                  <CardTitle className="text-futuristic-text text-lg sm:text-xl">
                    Market Insights
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-center p-4 sm:p-6 pt-0">
                  <p className="text-futuristic-text-muted mb-4 text-sm sm:text-base">
                    Expert analysis and market trends to guide your decisions
                  </p>
                  <Button
                    variant="outline"
                    className="border-futuristic-cyan/30 text-futuristic-cyan hover:bg-futuristic-cyan/10 w-full sm:w-auto h-10 sm:h-11 text-sm"
                  >
                    Coming Soon
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
};

export default Learn;
