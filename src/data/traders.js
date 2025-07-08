// Central data source for all trader information
// This ensures data consistency across all components

export const TRADERS_DATA = {
  1: {
    id: 1,
    name: "Marcus Chen",
    title: "Senior Crypto Strategist",
    image: "https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg",
    rating: 4.9,
    successRate: 94,
    totalGains: "+2,400%",
    experience: "8 years",
    specialty: "Bitcoin & DeFi",
    bio: "Marcus is a seasoned cryptocurrency strategist with over 8 years of experience in traditional finance and digital assets. Having started his career at Goldman Sachs as a quantitative analyst, he transitioned to cryptocurrency trading in 2016 when he recognized the immense potential of blockchain technology.",
    location: "Singapore",
    joinedDate: "January 2016",
    followers: 45200,
    copiers: 12800,
    verified: true,
    story:
      "Started with $5,000 in 2016, now manages a $50M crypto portfolio. Known for his precise market timing and risk management strategies.",
    achievements: [
      "Predicted 2021 bull run with 95% accuracy",
      "Featured in Forbes & Bloomberg",
      "MIT alumnus with PhD in Economics",
      "Former Goldman Sachs senior analyst",
      "Managed $500M+ in crypto assets",
      "Published 50+ research papers",
    ],
    stats: {
      totalTrades: 2847,
      winRate: 94.2,
      avgReturn: 12.5,
      maxDrawdown: 8.3,
      sharpeRatio: 2.14,
      riskScore: 6.2,
    },
    portfolio: [
      { name: "Bitcoin", symbol: "BTC", percentage: 35, amount: "$17.5M" },
      { name: "Ethereum", symbol: "ETH", percentage: 25, amount: "$12.5M" },
      { name: "Solana", symbol: "SOL", percentage: 15, amount: "$7.5M" },
      { name: "Chainlink", symbol: "LINK", percentage: 10, amount: "$5M" },
      { name: "Polygon", symbol: "MATIC", percentage: 8, amount: "$4M" },
      { name: "Others", symbol: "OTHERS", percentage: 7, amount: "$3.5M" },
    ],
    recentTrades: [
      {
        date: "2025-01-15",
        asset: "BTC",
        action: "BUY",
        amount: "$250K",
        price: "$43,250",
        profit: "+$12.5K",
        status: "closed",
      },
      {
        date: "2025-01-14",
        asset: "ETH",
        action: "SELL",
        amount: "$180K",
        price: "$2,745",
        profit: "+$8.2K",
        status: "closed",
      },
      {
        date: "2025-01-13",
        asset: "SOL",
        action: "BUY",
        amount: "$120K",
        price: "$98.65",
        profit: "+$5.8K",
        status: "open",
      },
    ],
    reviews: [
      {
        user: "CryptoInvestor22",
        rating: 5,
        comment:
          "Marcus's strategies are incredible. Following him for 6 months and up 180%!",
        date: "2 days ago",
      },
      {
        user: "DiamondHands",
        rating: 5,
        comment:
          "Best trader on the platform. His risk management is unmatched.",
        date: "1 week ago",
      },
    ],
    lastUpdated: Date.now(),
  },
  2: {
    id: 2,
    name: "Sarah Johnson",
    title: "Algorithmic Trading Expert",
    image: "https://images.pexels.com/photos/7172986/pexels-photo-7172986.jpeg",
    rating: 4.8,
    successRate: 91,
    totalGains: "+1,850%",
    experience: "6 years",
    specialty: "Automated Trading",
    bio: "Sarah is a former Goldman Sachs quantitative analyst who transitioned to cryptocurrency in 2018. With a PhD in Computer Science from MIT, she specializes in developing sophisticated algorithmic trading systems.",
    location: "New York, USA",
    joinedDate: "March 2018",
    followers: 38500,
    copiers: 9200,
    verified: true,
    story:
      "Former Goldman Sachs quant who transitioned to crypto in 2018. Her algorithmic strategies have consistently outperformed the market.",
    achievements: [
      "Developed proprietary trading algorithms",
      "90%+ win rate in automated strategies",
      "MIT PhD in Computer Science",
      "Published researcher in algorithmic trading",
      "Featured in TechCrunch and Wired",
      "Speaker at major fintech conferences",
    ],
    stats: {
      totalTrades: 5247,
      winRate: 91.3,
      avgReturn: 9.8,
      maxDrawdown: 6.1,
      sharpeRatio: 2.31,
      riskScore: 4.8,
    },
    portfolio: [
      { name: "Ethereum", symbol: "ETH", percentage: 40, amount: "$8M" },
      { name: "Bitcoin", symbol: "BTC", percentage: 30, amount: "$6M" },
      { name: "Cardano", symbol: "ADA", percentage: 12, amount: "$2.4M" },
      { name: "Polkadot", symbol: "DOT", percentage: 10, amount: "$2M" },
      { name: "Avalanche", symbol: "AVAX", percentage: 8, amount: "$1.6M" },
    ],
    recentTrades: [
      {
        date: "2025-01-15",
        asset: "ETH",
        action: "BUY",
        amount: "$200K",
        price: "$2,745",
        profit: "+$9.8K",
        status: "open",
      },
    ],
    reviews: [
      {
        user: "AlgoTrader99",
        rating: 5,
        comment:
          "Sarah's algorithms are phenomenal. Consistent profits with low risk.",
        date: "1 day ago",
      },
    ],
    lastUpdated: Date.now(),
  },
  3: {
    id: 3,
    name: "Alex Rodriguez",
    title: "Futures Trading Specialist",
    image:
      "https://images.pexels.com/photos/12437056/pexels-photo-12437056.jpeg",
    rating: 4.7,
    successRate: 89,
    totalGains: "+3,200%",
    experience: "10 years",
    specialty: "Futures & Derivatives",
    bio: "Alex is a veteran trader with over 10 years of experience in traditional finance and cryptocurrency markets. He specializes in futures trading and derivatives strategies.",
    location: "London, UK",
    joinedDate: "August 2015",
    followers: 52000,
    copiers: 15600,
    verified: true,
    story:
      "Veteran trader with traditional finance background. Transitioned to crypto futures and became one of the top performers in leverage trading.",
    achievements: [
      "Top 1% in futures trading performance",
      "Risk management expert and educator",
      "Mentored over 500+ traders",
      "Former JP Morgan derivatives trader",
      "CFA charterholder",
      "Author of 'Crypto Futures Mastery'",
    ],
    stats: {
      totalTrades: 3892,
      winRate: 89.1,
      avgReturn: 15.2,
      maxDrawdown: 12.8,
      sharpeRatio: 1.95,
      riskScore: 7.8,
    },
    portfolio: [
      { name: "Bitcoin", symbol: "BTC", percentage: 45, amount: "$22.5M" },
      { name: "Ethereum", symbol: "ETH", percentage: 30, amount: "$15M" },
      { name: "BNB", symbol: "BNB", percentage: 15, amount: "$7.5M" },
      { name: "Others", symbol: "OTHERS", percentage: 10, amount: "$5M" },
    ],
    recentTrades: [
      {
        date: "2025-01-15",
        asset: "BTC",
        action: "LONG",
        amount: "$500K",
        price: "$43,250",
        profit: "+$25K",
        status: "open",
      },
    ],
    reviews: [
      {
        user: "FuturesKing",
        rating: 5,
        comment:
          "Alex is the futures master. Learning so much from his strategies!",
        date: "3 hours ago",
      },
    ],
    lastUpdated: Date.now(),
  },
};

// Utility functions for data management
export const getTraderById = (id) => {
  const traderId = parseInt(id);
  return TRADERS_DATA[traderId] || null;
};

export const getAllTraders = () => {
  return Object.values(TRADERS_DATA);
};

export const updateTraderData = (id, updates) => {
  const traderId = parseInt(id);
  if (TRADERS_DATA[traderId]) {
    TRADERS_DATA[traderId] = {
      ...TRADERS_DATA[traderId],
      ...updates,
      lastUpdated: Date.now(),
    };
    return TRADERS_DATA[traderId];
  }
  return null;
};

// For image cache busting
export const getImageWithCacheBuster = (imageUrl) => {
  if (!imageUrl) return "";
  const separator = imageUrl.includes("?") ? "&" : "?";
  return `${imageUrl}${separator}v=${Date.now()}`;
};

// Simulate real-time data updates (in a real app, this would come from API/WebSocket)
export const simulateDataUpdates = () => {
  setInterval(() => {
    Object.keys(TRADERS_DATA).forEach((id) => {
      const trader = TRADERS_DATA[id];
      // Simulate small changes in stats
      trader.stats.totalTrades += Math.floor(Math.random() * 3);
      trader.followers += Math.floor(Math.random() * 10);
      trader.copiers += Math.floor(Math.random() * 5);
      trader.lastUpdated = Date.now();
    });
  }, 30000); // Update every 30 seconds
};
