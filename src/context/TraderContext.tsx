import {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";
import {
  TRADERS_DATA,
  getAllTraders,
  getTraderById,
  updateTraderData,
} from "../data/traders.js";

interface TraderContextType {
  traders: any[];
  selectedTrader: any | null;
  loading: boolean;
  error: string | null;
  getTrader: (id: string | number) => any | null;
  updateTrader: (id: string | number, updates: any) => void;
  refreshData: () => void;
  lastUpdated: number;
}

const TraderContext = createContext<TraderContextType | undefined>(undefined);

interface TraderProviderProps {
  children: ReactNode;
}

export const TraderProvider = ({ children }: TraderProviderProps) => {
  const [traders, setTraders] = useState(getAllTraders());
  const [selectedTrader, setSelectedTrader] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [lastUpdated, setLastUpdated] = useState(Date.now());

  // Simulate data fetching (replace with real API calls)
  const fetchTraders = async () => {
    setLoading(true);
    setError(null);

    try {
      // Simulate API delay
      await new Promise((resolve) => setTimeout(resolve, 500));

      const tradersData = getAllTraders();
      setTraders(tradersData);
      setLastUpdated(Date.now());
    } catch (err) {
      setError("Failed to fetch trader data");
      console.error("Error fetching traders:", err);
    } finally {
      setLoading(false);
    }
  };

  // Get specific trader by ID
  const getTrader = (id: string | number) => {
    const trader = getTraderById(id);
    setSelectedTrader(trader);
    return trader;
  };

  // Update trader data
  const updateTrader = (id: string | number, updates: any) => {
    const updatedTrader = updateTraderData(id, updates);
    if (updatedTrader) {
      setTraders(getAllTraders());
      if (selectedTrader?.id === parseInt(id.toString())) {
        setSelectedTrader(updatedTrader);
      }
      setLastUpdated(Date.now());
    }
  };

  // Refresh all data
  const refreshData = () => {
    fetchTraders();
  };

  // Auto-refresh data every 60 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      refreshData();
    }, 60000);

    return () => clearInterval(interval);
  }, []);

  // Initial data load
  useEffect(() => {
    fetchTraders();
  }, []);

  const value: TraderContextType = {
    traders,
    selectedTrader,
    loading,
    error,
    getTrader,
    updateTrader,
    refreshData,
    lastUpdated,
  };

  return (
    <TraderContext.Provider value={value}>{children}</TraderContext.Provider>
  );
};

// Custom hook for using trader context
export const useTraders = () => {
  const context = useContext(TraderContext);
  if (context === undefined) {
    throw new Error("useTraders must be used within a TraderProvider");
  }
  return context;
};

// Hook for specific trader
export const useTrader = (id: string | number) => {
  const { getTrader, selectedTrader, loading, error } = useTraders();

  useEffect(() => {
    if (id) {
      getTrader(id);
    }
  }, [id, getTrader]);

  return {
    trader: selectedTrader,
    loading,
    error,
  };
};
