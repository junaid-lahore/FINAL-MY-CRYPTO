import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Eye,
  EyeOff,
  Mail,
  Lock,
  ArrowRight,
  Shield,
  TrendingUp,
} from "lucide-react";

const SignIn = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Basic validation
    if (!formData.email || !formData.password) {
      alert("Please fill in all fields");
      return;
    }

    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      alert("Please enter a valid email address");
      return;
    }

    console.log("Sign in attempt:", formData);

    // Simulate successful login
    // In a real app, you would make an API call here to verify credentials
    setTimeout(() => {
      // Show success message and redirect to dashboard
      alert("Welcome back! Redirecting to your dashboard...");
      navigate("/dashboard");
    }, 1000);
  };

  return (
    <Layout>
      <div className="min-h-screen bg-futuristic-dark relative overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0 grid-pattern opacity-10"></div>
        <div className="absolute top-20 left-10 w-32 h-32 bg-futuristic-cyan/10 rounded-full blur-xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-40 h-40 bg-futuristic-purple/10 rounded-full blur-xl animate-pulse delay-1000"></div>

        <section className="py-20 relative z-10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              {/* Left Side - Branding */}
              <div className="text-center lg:text-left">
                <div className="mb-6">
                  <Badge className="bg-futuristic-cyan/10 text-futuristic-cyan border-futuristic-cyan/30 px-4 py-2">
                    <Shield className="w-4 h-4 mr-2" />
                    SECURE LOGIN
                  </Badge>
                </div>

                <h1 className="text-4xl md:text-5xl font-bold text-futuristic-text mb-6">
                  Welcome{" "}
                  <span className="text-futuristic-cyan neon-text">Back</span>
                </h1>

                <p className="text-lg text-futuristic-text-muted mb-8 max-w-lg">
                  Access your account and continue your cryptocurrency trading
                  journey with advanced tools and real-time market data.
                </p>

                {/* Features */}
                <div className="space-y-4 max-w-md">
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-futuristic-cyan rounded-full"></div>
                    <span className="text-futuristic-text-muted">
                      Real-time portfolio tracking
                    </span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-futuristic-cyan rounded-full"></div>
                    <span className="text-futuristic-text-muted">
                      Advanced trading tools
                    </span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-futuristic-cyan rounded-full"></div>
                    <span className="text-futuristic-text-muted">
                      Copy trading from pros
                    </span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-futuristic-cyan rounded-full"></div>
                    <span className="text-futuristic-text-muted">
                      24/7 customer support
                    </span>
                  </div>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-3 gap-6 mt-12 max-w-md">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-futuristic-cyan">
                      500K+
                    </div>
                    <div className="text-sm text-futuristic-text-muted">
                      Active Users
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-futuristic-cyan">
                      $2.4B+
                    </div>
                    <div className="text-sm text-futuristic-text-muted">
                      Volume
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-futuristic-cyan">
                      99.9%
                    </div>
                    <div className="text-sm text-futuristic-text-muted">
                      Uptime
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Side - Sign In Form */}
              <div className="relative">
                <Card className="bg-futuristic-gray border-futuristic-cyan/20 shadow-2xl shadow-futuristic-cyan/10 relative overflow-hidden">
                  {/* Glow effect */}
                  <div className="absolute -inset-1 bg-gradient-to-r from-futuristic-cyan/20 to-futuristic-purple/20 rounded-lg blur-sm opacity-50"></div>

                  <div className="relative bg-futuristic-gray rounded-lg">
                    <CardHeader className="text-center pb-2">
                      <div className="mx-auto w-16 h-16 bg-futuristic-cyan/10 rounded-full flex items-center justify-center mb-4">
                        <TrendingUp className="h-8 w-8 text-futuristic-cyan" />
                      </div>
                      <CardTitle className="text-2xl text-futuristic-text">
                        Sign In to MY CRYPTO
                      </CardTitle>
                      <CardDescription className="text-futuristic-text-muted">
                        Enter your credentials to access your account
                      </CardDescription>
                    </CardHeader>

                    <CardContent className="space-y-6">
                      <form onSubmit={handleSubmit} className="space-y-6">
                        {/* Email Field */}
                        <div className="space-y-2">
                          <Label
                            htmlFor="email"
                            className="text-futuristic-text flex items-center"
                          >
                            <Mail className="w-4 h-4 mr-2 text-futuristic-cyan" />
                            Email Address
                          </Label>
                          <Input
                            id="email"
                            name="email"
                            type="email"
                            required
                            value={formData.email}
                            onChange={handleInputChange}
                            className="bg-futuristic-black border-futuristic-cyan/20 text-futuristic-text placeholder:text-futuristic-text-muted focus:border-futuristic-cyan focus:shadow-md focus:shadow-futuristic-cyan/20 transition-all duration-300"
                            placeholder="your.email@example.com"
                          />
                        </div>

                        {/* Password Field */}
                        <div className="space-y-2">
                          <Label
                            htmlFor="password"
                            className="text-futuristic-text flex items-center"
                          >
                            <Lock className="w-4 h-4 mr-2 text-futuristic-cyan" />
                            Password
                          </Label>
                          <div className="relative">
                            <Input
                              id="password"
                              name="password"
                              type={showPassword ? "text" : "password"}
                              required
                              value={formData.password}
                              onChange={handleInputChange}
                              className="bg-futuristic-black border-futuristic-cyan/20 text-futuristic-text placeholder:text-futuristic-text-muted focus:border-futuristic-cyan focus:shadow-md focus:shadow-futuristic-cyan/20 transition-all duration-300 pr-12"
                              placeholder="Enter your password"
                            />
                            <button
                              type="button"
                              onClick={() => setShowPassword(!showPassword)}
                              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-futuristic-text-muted hover:text-futuristic-cyan transition-colors duration-200"
                            >
                              {showPassword ? (
                                <EyeOff className="h-5 w-5" />
                              ) : (
                                <Eye className="h-5 w-5" />
                              )}
                            </button>
                          </div>
                        </div>

                        {/* Forgot Password Link */}
                        <div className="text-right">
                          <Link
                            to="/forgot-password"
                            className="text-sm text-futuristic-cyan hover:text-futuristic-cyan-dark transition-colors duration-200"
                          >
                            Forgot your password?
                          </Link>
                        </div>

                        {/* Sign In Button */}
                        <Button
                          type="submit"
                          className="w-full bg-futuristic-cyan text-futuristic-black hover:bg-futuristic-cyan-dark font-semibold py-3 futuristic-button transition-all duration-300"
                          size="lg"
                        >
                          Sign In
                          <ArrowRight className="ml-2 h-5 w-5" />
                        </Button>

                        {/* Divider */}
                        <div className="relative">
                          <div className="absolute inset-0 flex items-center">
                            <span className="w-full border-t border-futuristic-cyan/20" />
                          </div>
                          <div className="relative flex justify-center text-xs uppercase">
                            <span className="bg-futuristic-gray px-2 text-futuristic-text-muted">
                              Or continue with
                            </span>
                          </div>
                        </div>

                        {/* Social Login Buttons */}
                        <div className="grid grid-cols-2 gap-3">
                          <Button
                            variant="outline"
                            className="border-futuristic-cyan/20 text-futuristic-text hover:bg-futuristic-cyan/10 hover:border-futuristic-cyan transition-all duration-300"
                          >
                            Google
                          </Button>
                          <Button
                            variant="outline"
                            className="border-futuristic-cyan/20 text-futuristic-text hover:bg-futuristic-cyan/10 hover:border-futuristic-cyan transition-all duration-300"
                          >
                            GitHub
                          </Button>
                        </div>

                        {/* Sign Up Link */}
                        <div className="text-center pt-4 border-t border-futuristic-cyan/20">
                          <p className="text-futuristic-text-muted">
                            Don't have an account?{" "}
                            <Link
                              to="/signup"
                              className="text-futuristic-cyan hover:text-futuristic-cyan-dark font-medium transition-colors duration-200"
                            >
                              Sign up here
                            </Link>
                          </p>
                        </div>
                      </form>
                    </CardContent>
                  </div>
                </Card>
              </div>
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
};

export default SignIn;
