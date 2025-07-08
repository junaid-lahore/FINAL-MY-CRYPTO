import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { TraderProvider } from "@/context/TraderContext";
import Index from "./pages/Index";
import Market from "./pages/Market";
import Trade from "./pages/Trade";
import Learn from "./pages/Learn";
import About from "./pages/About";
import Contact from "./pages/Contact";
import SignIn from "./pages/SignIn";
import SignUp from "./pages/SignUp";
import TraderProfile from "./pages/TraderProfile";
import HowToBuy from "./pages/learn/HowToBuy";
import WalletSetup from "./pages/learn/WalletSetup";
import UnderstandingRisks from "./pages/learn/UnderstandingRisks";
import TechnicalAnalysis from "./pages/learn/TechnicalAnalysis";
import Dashboard from "./pages/Dashboard";
import MarketData from "./pages/MarketData";
import CopyTrading from "./pages/features/CopyTrading";
import Security from "./pages/features/Security";
import FastTrading from "./pages/features/FastTrading";
import GlobalAccess from "./pages/features/GlobalAccess";
import BlogPost from "./pages/blog/BlogPost";
import Terms from "./pages/Terms";
import Privacy from "./pages/Privacy";
import Assets from "./pages/Assets";
import Deposit from "./pages/Deposit";
import Withdraw from "./pages/Withdraw";
import Spot from "./pages/Spot";
import Margin from "./pages/Margin";
import Overview from "./pages/Overview";
import Settings from "./pages/Settings";
import P2P from "./pages/P2P";
import TradingBots from "./pages/TradingBots";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <TraderProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/market" element={<Market />} />
            <Route path="/trade" element={<Trade />} />
            <Route path="/learn" element={<Learn />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/signin" element={<SignIn />} />
            <Route path="/signup" element={<SignUp />} />
            <Route path="/trader-profile/:id" element={<TraderProfile />} />
            <Route path="/learn/how-to-buy" element={<HowToBuy />} />
            <Route path="/learn/wallet-setup" element={<WalletSetup />} />
            <Route
              path="/learn/understanding-risks"
              element={<UnderstandingRisks />}
            />
            <Route
              path="/learn/technical-analysis"
              element={<TechnicalAnalysis />}
            />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/market-data" element={<MarketData />} />
            <Route path="/features/copy-trading" element={<CopyTrading />} />
            <Route path="/features/security" element={<Security />} />
            <Route path="/features/fast-trading" element={<FastTrading />} />
            <Route path="/features/global-access" element={<GlobalAccess />} />
            <Route path="/blog/:id" element={<BlogPost />} />
            <Route path="/terms" element={<Terms />} />
            <Route path="/privacy" element={<Privacy />} />
            <Route path="/assets" element={<Assets />} />
            <Route path="/deposit" element={<Deposit />} />
            <Route path="/withdraw" element={<Withdraw />} />
            <Route path="/spot" element={<Spot />} />
            <Route path="/margin" element={<Margin />} />
            <Route path="/overview" element={<Overview />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="/p2p" element={<P2P />} />
            <Route path="/trading-bots" element={<TradingBots />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TraderProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
