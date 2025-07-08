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
import { Checkbox } from "@/components/ui/checkbox";
import {
  Eye,
  EyeOff,
  Mail,
  Lock,
  User,
  ArrowRight,
  Shield,
  TrendingUp,
  Gift,
} from "lucide-react";

const SignUp = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [agreeToTerms, setAgreeToTerms] = useState(false);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: "",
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
    if (formData.password !== formData.confirmPassword) {
      alert("Passwords don't match!");
      return;
    }
    if (!agreeToTerms) {
      alert("Please agree to the terms and conditions");
      return;
    }
    console.log("Sign up attempt:", formData);

    // Simulate account creation success
    // In a real app, you would make an API call here
    setTimeout(() => {
      // Redirect to dashboard after successful signup
      navigate("/dashboard");
    }, 1000);
  };

  return (
    <Layout>
      <div className="min-h-screen bg-futuristic-dark relative overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0 grid-pattern opacity-10"></div>
        <div className="absolute top-20 right-10 w-32 h-32 bg-futuristic-cyan/10 rounded-full blur-xl animate-pulse"></div>
        <div className="absolute bottom-20 left-10 w-40 h-40 bg-futuristic-purple/10 rounded-full blur-xl animate-pulse delay-1000"></div>

        <section className="py-20 relative z-10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              {/* Left Side - Sign Up Form */}
              <div className="relative order-2 lg:order-1">
                <Card className="bg-futuristic-gray border-futuristic-cyan/20 shadow-2xl shadow-futuristic-cyan/10 relative overflow-hidden">
                  {/* Glow effect */}
                  <div className="absolute -inset-1 bg-gradient-to-r from-futuristic-cyan/20 to-futuristic-purple/20 rounded-lg blur-sm opacity-50"></div>

                  <div className="relative bg-futuristic-gray rounded-lg">
                    <CardHeader className="text-center pb-2">
                      <div className="mx-auto w-16 h-16 bg-futuristic-cyan/10 rounded-full flex items-center justify-center mb-4">
                        <Gift className="h-8 w-8 text-futuristic-cyan" />
                      </div>
                      <CardTitle className="text-2xl text-futuristic-text">
                        Join MY CRYPTO
                      </CardTitle>
                      <CardDescription className="text-futuristic-text-muted">
                        Create your account and start trading like a pro
                      </CardDescription>
                    </CardHeader>

                    <CardContent className="space-y-6">
                      <form onSubmit={handleSubmit} className="space-y-6">
                        {/* Name Fields */}
                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label
                              htmlFor="firstName"
                              className="text-futuristic-text flex items-center"
                            >
                              <User className="w-4 h-4 mr-2 text-futuristic-cyan" />
                              First Name
                            </Label>
                            <Input
                              id="firstName"
                              name="firstName"
                              type="text"
                              required
                              value={formData.firstName}
                              onChange={handleInputChange}
                              className="bg-futuristic-black border-futuristic-cyan/20 text-futuristic-text placeholder:text-futuristic-text-muted focus:border-futuristic-cyan focus:shadow-md focus:shadow-futuristic-cyan/20 transition-all duration-300"
                              placeholder="John"
                            />
                          </div>
                          <div className="space-y-2">
                            <Label
                              htmlFor="lastName"
                              className="text-futuristic-text"
                            >
                              Last Name
                            </Label>
                            <Input
                              id="lastName"
                              name="lastName"
                              type="text"
                              required
                              value={formData.lastName}
                              onChange={handleInputChange}
                              className="bg-futuristic-black border-futuristic-cyan/20 text-futuristic-text placeholder:text-futuristic-text-muted focus:border-futuristic-cyan focus:shadow-md focus:shadow-futuristic-cyan/20 transition-all duration-300"
                              placeholder="Doe"
                            />
                          </div>
                        </div>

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

                        {/* Password Fields */}
                        <div className="space-y-4">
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
                                placeholder="Create a strong password"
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

                          <div className="space-y-2">
                            <Label
                              htmlFor="confirmPassword"
                              className="text-futuristic-text"
                            >
                              Confirm Password
                            </Label>
                            <div className="relative">
                              <Input
                                id="confirmPassword"
                                name="confirmPassword"
                                type={showConfirmPassword ? "text" : "password"}
                                required
                                value={formData.confirmPassword}
                                onChange={handleInputChange}
                                className="bg-futuristic-black border-futuristic-cyan/20 text-futuristic-text placeholder:text-futuristic-text-muted focus:border-futuristic-cyan focus:shadow-md focus:shadow-futuristic-cyan/20 transition-all duration-300 pr-12"
                                placeholder="Confirm your password"
                              />
                              <button
                                type="button"
                                onClick={() =>
                                  setShowConfirmPassword(!showConfirmPassword)
                                }
                                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-futuristic-text-muted hover:text-futuristic-cyan transition-colors duration-200"
                              >
                                {showConfirmPassword ? (
                                  <EyeOff className="h-5 w-5" />
                                ) : (
                                  <Eye className="h-5 w-5" />
                                )}
                              </button>
                            </div>
                          </div>
                        </div>

                        {/* Terms and Conditions */}
                        <div className="flex items-start space-x-2">
                          <Checkbox
                            id="terms"
                            checked={agreeToTerms}
                            onCheckedChange={setAgreeToTerms}
                            className="border-futuristic-cyan/30 data-[state=checked]:bg-futuristic-cyan data-[state=checked]:border-futuristic-cyan"
                          />
                          <Label
                            htmlFor="terms"
                            className="text-sm text-futuristic-text-muted leading-relaxed"
                          >
                            I agree to the{" "}
                            <Link
                              to="/terms"
                              className="text-futuristic-cyan hover:text-futuristic-cyan-dark"
                            >
                              Terms of Service
                            </Link>{" "}
                            and{" "}
                            <Link
                              to="/privacy"
                              className="text-futuristic-cyan hover:text-futuristic-cyan-dark"
                            >
                              Privacy Policy
                            </Link>
                          </Label>
                        </div>

                        {/* Sign Up Button */}
                        <Button
                          type="submit"
                          className="w-full bg-futuristic-cyan text-futuristic-black hover:bg-futuristic-cyan-dark font-semibold py-3 futuristic-button transition-all duration-300"
                          size="lg"
                        >
                          Create Account
                          <ArrowRight className="ml-2 h-5 w-5" />
                        </Button>

                        {/* Divider */}
                        <div className="relative">
                          <div className="absolute inset-0 flex items-center">
                            <span className="w-full border-t border-futuristic-cyan/20" />
                          </div>
                          <div className="relative flex justify-center text-xs uppercase">
                            <span className="bg-futuristic-gray px-2 text-futuristic-text-muted">
                              Or sign up with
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

                        {/* Sign In Link */}
                        <div className="text-center pt-4 border-t border-futuristic-cyan/20">
                          <p className="text-futuristic-text-muted">
                            Already have an account?{" "}
                            <Link
                              to="/signin"
                              className="text-futuristic-cyan hover:text-futuristic-cyan-dark font-medium transition-colors duration-200"
                            >
                              Sign in here
                            </Link>
                          </p>
                        </div>
                      </form>
                    </CardContent>
                  </div>
                </Card>
              </div>

              {/* Right Side - Branding */}
              <div className="text-center lg:text-left order-1 lg:order-2">
                <div className="mb-6">
                  <Badge className="bg-futuristic-cyan/10 text-futuristic-cyan border-futuristic-cyan/30 px-4 py-2">
                    <Shield className="w-4 h-4 mr-2" />
                    JOIN THE REVOLUTION
                  </Badge>
                </div>

                <h1 className="text-4xl md:text-5xl font-bold text-futuristic-text mb-6">
                  Start Your{" "}
                  <span className="text-futuristic-cyan neon-text">Crypto</span>{" "}
                  Journey
                </h1>

                <p className="text-lg text-futuristic-text-muted mb-8 max-w-lg">
                  Join thousands of traders who are already profiting from
                  cryptocurrency markets with our advanced platform and expert
                  guidance.
                </p>

                {/* Benefits */}
                <div className="space-y-4 max-w-md">
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-futuristic-cyan rounded-full"></div>
                    <span className="text-futuristic-text-muted">
                      $50 welcome bonus for new traders
                    </span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-futuristic-cyan rounded-full"></div>
                    <span className="text-futuristic-text-muted">
                      Access to copy trading pros
                    </span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-futuristic-cyan rounded-full"></div>
                    <span className="text-futuristic-text-muted">
                      Free educational resources
                    </span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-futuristic-cyan rounded-full"></div>
                    <span className="text-futuristic-text-muted">
                      Zero fees for first month
                    </span>
                  </div>
                </div>

                {/* Trust Indicators */}
                <div className="grid grid-cols-3 gap-6 mt-12 max-w-md">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-futuristic-cyan">
                      A+
                    </div>
                    <div className="text-sm text-futuristic-text-muted">
                      Security Rating
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-futuristic-cyan">
                      500K+
                    </div>
                    <div className="text-sm text-futuristic-text-muted">
                      Happy Users
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-futuristic-cyan">
                      4.9★
                    </div>
                    <div className="text-sm text-futuristic-text-muted">
                      User Rating
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
};

export default SignUp;
