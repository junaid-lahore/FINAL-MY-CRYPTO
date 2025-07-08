import { useState } from "react";
import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { MapPin, Phone, Mail, Clock, Loader2 } from "lucide-react";

const Contact = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubjectChange = (value: string) => {
    setFormData((prev) => ({
      ...prev,
      subject: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 2000));

    console.log("Form submitted:", formData);
    setIsSubmitting(false);

    // Reset form
    setFormData({
      name: "",
      email: "",
      subject: "",
      message: "",
    });

    // Show success message (in a real app, you'd show a toast or redirect)
    alert("Thank you! Your message has been sent successfully.");
  };

  const contactInfo = [
    {
      icon: Mail,
      title: "Email",
      info: "support@mycrypto.com",
      description: "Send us an email anytime",
    },
    {
      icon: Phone,
      title: "Phone",
      info: "+1 (555) 123-4567",
      description: "Mon-Fri from 8am to 5pm",
    },
    {
      icon: MapPin,
      title: "Office",
      info: "123 Crypto Street, Digital City, DC 12345",
      description: "Visit our headquarters",
    },
    {
      icon: Clock,
      title: "Support Hours",
      info: "24/7 Live Chat",
      description: "We're here to help anytime",
    },
  ];

  const subjectOptions = [
    "General Inquiry",
    "Technical Support",
    "Account Issues",
    "Trading Questions",
    "Security Concerns",
    "Partnership",
    "Press & Media",
    "Other",
  ];

  return (
    <Layout>
      <div className="min-h-screen bg-crypto-dark">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-crypto-black via-crypto-dark to-crypto-gray py-8 sm:py-12 lg:py-20">
          <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-6 xl:px-8 text-center">
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-6xl font-bold text-crypto-text mb-4 sm:mb-6">
              Contact <span className="text-crypto-gold">Us</span>
            </h1>
            <p className="text-base sm:text-lg lg:text-xl text-crypto-text-muted max-w-3xl mx-auto px-2">
              Have questions or need support? We're here to help you with all
              your cryptocurrency trading needs.
            </p>
          </div>
        </section>

        {/* Contact Form and Info */}
        <section className="py-8 sm:py-12 lg:py-16">
          <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-6 xl:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8 lg:gap-12">
              {/* Contact Form */}
              <div className="lg:col-span-2">
                <Card className="bg-crypto-gray border-border">
                  <CardHeader>
                    <CardTitle className="text-crypto-text text-2xl">
                      Send us a Message
                    </CardTitle>
                    <CardDescription className="text-crypto-text-muted">
                      Fill out the form below and we'll get back to you as soon
                      as possible.
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <Label htmlFor="name" className="text-crypto-text">
                            Name *
                          </Label>
                          <Input
                            id="name"
                            name="name"
                            type="text"
                            required
                            value={formData.name}
                            onChange={handleInputChange}
                            className="bg-crypto-black border-border text-crypto-text placeholder:text-crypto-text-muted focus:border-crypto-gold"
                            placeholder="Your full name"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="email" className="text-crypto-text">
                            Email *
                          </Label>
                          <Input
                            id="email"
                            name="email"
                            type="email"
                            required
                            value={formData.email}
                            onChange={handleInputChange}
                            className="bg-crypto-black border-border text-crypto-text placeholder:text-crypto-text-muted focus:border-crypto-gold"
                            placeholder="your.email@example.com"
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="subject" className="text-crypto-text">
                          Subject *
                        </Label>
                        <Select
                          value={formData.subject}
                          onValueChange={handleSubjectChange}
                          required
                        >
                          <SelectTrigger className="bg-crypto-black border-border text-crypto-text focus:border-crypto-gold">
                            <SelectValue placeholder="Select a subject" />
                          </SelectTrigger>
                          <SelectContent className="bg-crypto-black border-border">
                            {subjectOptions.map((option) => (
                              <SelectItem
                                key={option}
                                value={option}
                                className="text-crypto-text hover:bg-crypto-gray focus:bg-crypto-gold focus:text-crypto-black"
                              >
                                {option}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="message" className="text-crypto-text">
                          Message *
                        </Label>
                        <Textarea
                          id="message"
                          name="message"
                          required
                          value={formData.message}
                          onChange={handleInputChange}
                          rows={6}
                          className="bg-crypto-black border-border text-crypto-text placeholder:text-crypto-text-muted focus:border-crypto-gold resize-none"
                          placeholder="Please describe your inquiry in detail..."
                        />
                      </div>

                      <Button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full bg-crypto-gold text-crypto-black hover:bg-crypto-gold-dark font-semibold py-3"
                      >
                        {isSubmitting ? (
                          <>
                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                            Sending...
                          </>
                        ) : (
                          "Send Message"
                        )}
                      </Button>
                    </form>
                  </CardContent>
                </Card>
              </div>

              {/* Contact Information */}
              <div className="space-y-6">
                <div>
                  <h2 className="text-2xl font-bold text-crypto-text mb-6">
                    Get in Touch
                  </h2>
                  <div className="space-y-4">
                    {contactInfo.map((info, index) => (
                      <Card
                        key={index}
                        className="bg-crypto-gray border-border hover:border-crypto-gold/30 transition-colors duration-300"
                      >
                        <CardContent className="p-4">
                          <div className="flex items-start space-x-3">
                            <div className="w-10 h-10 bg-crypto-gold/10 rounded-lg flex items-center justify-center flex-shrink-0">
                              <info.icon className="h-5 w-5 text-crypto-gold" />
                            </div>
                            <div>
                              <h3 className="font-semibold text-crypto-text">
                                {info.title}
                              </h3>
                              <p className="text-crypto-text-muted text-sm">
                                {info.description}
                              </p>
                              <p className="text-crypto-text font-medium mt-1">
                                {info.info}
                              </p>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>

                {/* Map Placeholder */}
                <Card className="bg-crypto-gray border-border">
                  <CardHeader>
                    <CardTitle className="text-crypto-text">
                      Our Location
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="aspect-video bg-crypto-black rounded-lg flex items-center justify-center">
                      <div className="text-center">
                        <MapPin className="h-12 w-12 text-crypto-gold mx-auto mb-2" />
                        <p className="text-crypto-text-muted text-sm">
                          Interactive map coming soon
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-16 bg-crypto-black">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-crypto-text mb-4">
                Frequently Asked Questions
              </h2>
              <p className="text-crypto-text-muted max-w-2xl mx-auto">
                Find quick answers to common questions before contacting our
                support team.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {[
                {
                  question: "How do I create an account?",
                  answer:
                    "Click the 'Sign Up' button in the top navigation and follow the verification process. You'll need a valid email and phone number.",
                },
                {
                  question: "What security measures do you have?",
                  answer:
                    "We use institutional-grade security including cold storage, 2FA, encryption, and regular security audits to protect your funds.",
                },
                {
                  question: "How long do withdrawals take?",
                  answer:
                    "Cryptocurrency withdrawals typically process within 30 minutes. Fiat withdrawals may take 1-3 business days depending on your bank.",
                },
                {
                  question: "What are your trading fees?",
                  answer:
                    "Our trading fees start at 0.1% and decrease based on your trading volume. Check our fee schedule for detailed information.",
                },
              ].map((faq, index) => (
                <Card
                  key={index}
                  className="bg-crypto-gray border-border hover:border-crypto-gold/30 transition-colors duration-300"
                >
                  <CardHeader>
                    <CardTitle className="text-crypto-text text-lg">
                      {faq.question}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-crypto-text-muted">
                      {faq.answer}
                    </CardDescription>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
};

export default Contact;
