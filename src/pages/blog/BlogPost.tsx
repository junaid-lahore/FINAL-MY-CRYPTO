import { useParams, Link } from "react-router-dom";
import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Calendar,
  Clock,
  User,
  ArrowLeft,
  Share2,
  BookOpen,
  TrendingUp,
  ArrowRight,
} from "lucide-react";

const BlogPost = () => {
  const { id } = useParams();

  // Mock blog posts data
  const blogPosts = {
    "1": {
      id: 1,
      title: "Bitcoin Reaches New All-Time High",
      excerpt:
        "Cryptocurrency markets surge as institutional adoption continues to grow worldwide.",
      content: `
        <h2>Bitcoin Hits Record Highs Amid Institutional Interest</h2>
        <p>Bitcoin has reached unprecedented levels today, breaking through the $45,000 resistance level that has been holding for several weeks. This surge comes amid growing institutional adoption and increased mainstream acceptance of cryptocurrency as a legitimate asset class.</p>
        
        <h3>Key Factors Driving the Rally</h3>
        <p>Several factors have contributed to this remarkable price movement:</p>
        <ul>
          <li><strong>Institutional Adoption:</strong> Major corporations continue to add Bitcoin to their treasury reserves</li>
          <li><strong>ETF Approvals:</strong> Recent Bitcoin ETF approvals have opened new channels for institutional investment</li>
          <li><strong>Global Economic Uncertainty:</strong> Investors are seeking alternative stores of value amid inflation concerns</li>
          <li><strong>Technical Momentum:</strong> Strong technical indicators suggest continued bullish sentiment</li>
        </ul>
        
        <h3>Market Analysis</h3>
        <p>Technical analysis shows that Bitcoin has successfully broken through several key resistance levels. The trading volume accompanying this move suggests strong conviction from buyers, indicating this may not be a temporary spike but rather the beginning of a sustained upward trend.</p>
        
        <p>Market analysts are optimistic about Bitcoin's short-term prospects, with many setting price targets between $50,000 and $55,000 for the next quarter. However, investors are advised to remain cautious and implement proper risk management strategies.</p>
        
        <h3>What This Means for Crypto Markets</h3>
        <p>Bitcoin's rally has had a positive impact on the broader cryptocurrency market. Ethereum, Solana, and other major altcoins have also seen significant gains, suggesting renewed interest in the entire crypto ecosystem.</p>
        
        <p>This development reinforces the growing narrative that cryptocurrencies are becoming an established part of the global financial system, moving beyond their early speculative phase into mainstream adoption.</p>
      `,
      author: {
        name: "Alex Thompson",
        title: "Senior Crypto Analyst",
        avatar:
          "https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg",
      },
      publishDate: "2025-01-15",
      readTime: "5 min read",
      category: "Market Analysis",
      tags: ["Bitcoin", "Market Analysis", "Institutional Adoption"],
      image: "https://news.az/photos/2025/01/1737358377.jpg",
    },
    "2": {
      id: 2,
      title: "Ethereum 2.0 Staking Guide",
      excerpt:
        "Everything you need to know about participating in Ethereum's proof-of-stake consensus.",
      content: `
        <h2>The Complete Guide to Ethereum 2.0 Staking</h2>
        <p>Ethereum's transition to proof-of-stake has opened new opportunities for token holders to earn rewards through staking. This comprehensive guide covers everything you need to know about participating in Ethereum 2.0 staking.</p>
        
        <h3>What is Ethereum Staking?</h3>
        <p>Ethereum staking involves depositing ETH to activate validator software that helps secure the network. In return for this service, stakers earn rewards in the form of additional ETH tokens.</p>
        
        <h3>Staking Requirements</h3>
        <p>To become a validator on Ethereum, you need:</p>
        <ul>
          <li>32 ETH minimum deposit</li>
          <li>Validator software running 24/7</li>
          <li>Stable internet connection</li>
          <li>Basic technical knowledge</li>
        </ul>
        
        <h3>Staking Options</h3>
        <p>There are several ways to participate in Ethereum staking:</p>
        <ul>
          <li><strong>Solo Staking:</strong> Run your own validator with 32 ETH</li>
          <li><strong>Staking Pools:</strong> Pool funds with others to reach the 32 ETH minimum</li>
          <li><strong>Liquid Staking:</strong> Stake through platforms that provide liquid staking tokens</li>
          <li><strong>Exchange Staking:</strong> Stake through centralized exchanges</li>
        </ul>
        
        <h3>Rewards and Risks</h3>
        <p>Current staking yields range from 4-6% annually, but staking comes with risks including slashing penalties for validator misbehavior and the opportunity cost of locking up funds.</p>
      `,
      author: {
        name: "Sarah Martinez",
        title: "Ethereum Developer",
        avatar:
          "https://images.pexels.com/photos/7172986/pexels-photo-7172986.jpeg",
      },
      publishDate: "2025-01-14",
      readTime: "8 min read",
      category: "Education",
      tags: ["Ethereum", "Staking", "DeFi"],
      image:
        "https://images.ctfassets.net/bfjfs7jy18xi/7ikehGBoCf93zdzPUfgsut/12ee2c7afdc2eeef20fa1dfd511b640f/Moeda_de_Ethereum_sobre_graficos_de_investimento.jpg",
    },
    "3": {
      id: 3,
      title: "DeFi Security Best Practices",
      excerpt:
        "Protect your investments with these essential security measures for DeFi protocols.",
      content: `
        <h2>Essential DeFi Security Practices</h2>
        <p>Decentralized Finance (DeFi) offers unprecedented opportunities but also comes with unique security challenges. This guide covers essential security practices to protect your investments in the DeFi ecosystem.</p>
        
        <h3>Understanding DeFi Risks</h3>
        <p>DeFi protocols face various security risks:</p>
        <ul>
          <li>Smart contract vulnerabilities</li>
          <li>Flash loan attacks</li>
          <li>Rug pulls and exit scams</li>
          <li>Bridge exploits</li>
          <li>Governance attacks</li>
        </ul>
        
        <h3>Security Best Practices</h3>
        <p>Follow these practices to minimize risks:</p>
        <ul>
          <li><strong>Research Protocols:</strong> Thoroughly research any DeFi protocol before investing</li>
          <li><strong>Check Audits:</strong> Only use protocols that have been audited by reputable firms</li>
          <li><strong>Start Small:</strong> Begin with small amounts to test protocols</li>
          <li><strong>Use Hardware Wallets:</strong> Store large amounts in hardware wallets</li>
          <li><strong>Monitor Positions:</strong> Regularly check your DeFi positions</li>
        </ul>
        
        <h3>Red Flags to Watch For</h3>
        <p>Be wary of protocols that exhibit these warning signs:</p>
        <ul>
          <li>Anonymous teams with no track record</li>
          <li>Unrealistic yield promises</li>
          <li>No code audits or documentation</li>
          <li>Concentrated token ownership</li>
          <li>Recent launch without proven security</li>
        </ul>
        
        <h3>Emergency Procedures</h3>
        <p>If you suspect a protocol compromise:</p>
        <ul>
          <li>Immediately withdraw funds if possible</li>
          <li>Revoke smart contract approvals</li>
          <li>Monitor official protocol communications</li>
          <li>Report suspicious activity to the community</li>
        </ul>
      `,
      author: {
        name: "Michael Chen",
        title: "DeFi Security Expert",
        avatar:
          "https://images.pexels.com/photos/12437056/pexels-photo-12437056.jpeg",
      },
      publishDate: "2025-01-12",
      readTime: "6 min read",
      category: "Security",
      tags: ["DeFi", "Security", "Risk Management"],
      image: "https://miro.medium.com/v2/resize:fit:1400/0*IBIvJeUq4bxHD5k8",
    },
  };

  const post = blogPosts[id as keyof typeof blogPosts];

  if (!post) {
    return (
      <Layout>
        <div className="min-h-screen bg-futuristic-dark flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-futuristic-text mb-4">
              Post Not Found
            </h1>
            <Link to="/">
              <Button className="bg-futuristic-cyan text-futuristic-black">
                Return to Homepage
              </Button>
            </Link>
          </div>
        </div>
      </Layout>
    );
  }

  const relatedPosts = Object.values(blogPosts)
    .filter((p) => p.id !== post.id)
    .slice(0, 2);

  return (
    <Layout>
      <div className="min-h-screen bg-futuristic-dark">
        <div className="absolute inset-0 grid-pattern opacity-5"></div>

        <section className="py-12 relative z-10">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Back Button */}
            <div className="mb-8">
              <Link
                to="/"
                className="inline-flex items-center text-futuristic-cyan hover:text-futuristic-cyan-dark transition-colors"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Homepage
              </Link>
            </div>

            {/* Article Header */}
            <article className="mb-12">
              <header className="mb-8">
                <div className="mb-4">
                  <Badge className="bg-futuristic-cyan/10 text-futuristic-cyan border-futuristic-cyan/30">
                    {post.category}
                  </Badge>
                </div>

                <h1 className="text-4xl md:text-5xl font-bold text-futuristic-text mb-6">
                  {post.title}
                </h1>

                <div className="flex flex-wrap items-center gap-6 text-futuristic-text-muted">
                  <div className="flex items-center space-x-2">
                    <Calendar className="w-4 h-4" />
                    <span>
                      {new Date(post.publishDate).toLocaleDateString()}
                    </span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Clock className="w-4 h-4" />
                    <span>{post.readTime}</span>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-futuristic-cyan hover:bg-futuristic-cyan/10"
                  >
                    <Share2 className="w-4 h-4 mr-2" />
                    Share
                  </Button>
                </div>
              </header>

              {/* Featured Image */}
              <div className="mb-8">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-64 md:h-96 object-cover rounded-lg border border-futuristic-cyan/20"
                />
              </div>

              {/* Author Info */}
              <Card className="bg-futuristic-gray border-futuristic-cyan/20 mb-8">
                <CardContent className="p-6">
                  <div className="flex items-center space-x-4">
                    <Avatar className="w-16 h-16">
                      <AvatarImage
                        src={post.author.avatar}
                        alt={post.author.name}
                      />
                      <AvatarFallback>
                        {post.author.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="text-futuristic-text font-semibold text-lg">
                        {post.author.name}
                      </div>
                      <div className="text-futuristic-cyan">
                        {post.author.title}
                      </div>
                      <div className="text-futuristic-text-muted text-sm mt-1">
                        Published on{" "}
                        {new Date(post.publishDate).toLocaleDateString()}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Article Content */}
              <div
                className="prose prose-invert max-w-none mb-8"
                style={{
                  color: "hsl(var(--futuristic-text-muted))",
                }}
                dangerouslySetInnerHTML={{ __html: post.content }}
              />

              {/* Tags */}
              <div className="mb-8">
                <h3 className="text-futuristic-text font-semibold mb-4">
                  Tags
                </h3>
                <div className="flex flex-wrap gap-2">
                  {post.tags.map((tag, index) => (
                    <Badge
                      key={index}
                      variant="outline"
                      className="border-futuristic-cyan/30 text-futuristic-cyan"
                    >
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>
            </article>

            {/* Related Posts */}
            <div className="border-t border-futuristic-cyan/20 pt-12">
              <h2 className="text-2xl font-bold text-futuristic-text mb-8">
                Related Articles
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {relatedPosts.map((relatedPost) => (
                  <Card
                    key={relatedPost.id}
                    className="bg-futuristic-gray border-futuristic-cyan/20 hover:border-futuristic-cyan/60 transition-all duration-300 group"
                  >
                    <div className="aspect-video overflow-hidden rounded-t-lg">
                      <img
                        src={relatedPost.image}
                        alt={relatedPost.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between text-xs text-futuristic-text-muted mb-2">
                        <span>
                          {new Date(
                            relatedPost.publishDate,
                          ).toLocaleDateString()}
                        </span>
                        <span>{relatedPost.readTime}</span>
                      </div>
                      <h3 className="text-futuristic-text font-semibold text-lg mb-3 line-clamp-2">
                        {relatedPost.title}
                      </h3>
                      <p className="text-futuristic-text-muted text-sm mb-4 line-clamp-2">
                        {relatedPost.excerpt}
                      </p>
                      <Link
                        to={`/blog/${relatedPost.id}`}
                        className="text-futuristic-cyan hover:text-futuristic-cyan-dark font-medium flex items-center"
                      >
                        Read More
                        <ArrowRight className="ml-1 h-4 w-4" />
                      </Link>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* CTA Section */}
            <div className="text-center bg-gradient-to-r from-futuristic-cyan/10 to-futuristic-purple/10 rounded-2xl p-12 mt-16">
              <h2 className="text-3xl font-bold text-futuristic-text mb-4">
                Ready to Start Trading?
              </h2>
              <p className="text-futuristic-text-muted mb-8 max-w-2xl mx-auto">
                Join thousands of traders who are already using MY CRYPTO to
                grow their portfolios.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link to="/signup">
                  <Button
                    size="lg"
                    className="bg-futuristic-cyan text-futuristic-black hover:bg-futuristic-cyan-dark font-semibold px-8 py-3"
                  >
                    Start Trading Now
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
                <Link to="/learn">
                  <Button
                    size="lg"
                    variant="outline"
                    className="border-futuristic-cyan/40 text-futuristic-cyan hover:bg-futuristic-cyan/10 px-8 py-3"
                  >
                    <BookOpen className="mr-2 h-4 w-4" />
                    Learn More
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

export default BlogPost;
