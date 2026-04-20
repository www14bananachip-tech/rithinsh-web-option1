import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import axios from 'axios';
import { db } from '../lib/firebase';
import { doc, onSnapshot } from 'firebase/firestore';

interface GoldRates {
  gold22k: number;
  gold24k: number;
  gold18k: number;
  purity916: number;
  lastUpdated: string;
}

interface GoldRateContextType {
  rates: GoldRates | null;
  loading: boolean;
  error: string | null;
}

const GoldRateContext = createContext<GoldRateContextType>({
  rates: null,
  loading: true,
  error: null,
});

export function GoldRateProvider({ children }: { children: ReactNode }) {
  const [rates, setRates] = useState<GoldRates | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchRates = async () => {
    try {
      const response = await axios.get('/api/gold-rates');
      setRates(response.data);
      setError(null);
    } catch (err) {
      console.error('Failed to fetch gold rates:', err);
      setError('Failed to fetch live rates');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // 1. Initial fetch from API (also triggers the server to sync to Firestore)
    fetchRates();

    // 2. Real-time listener from Firestore
    const unsubscribe = onSnapshot(doc(db, 'rates', 'coimbatore'), (doc) => {
      if (doc.exists()) {
        setRates(doc.data() as GoldRates);
        setLoading(false);
      }
    });

    return () => unsubscribe();
  }, []);

  return (
    <GoldRateContext.Provider value={{ rates, loading, error }}>
      {children}
    </GoldRateContext.Provider>
  );
}

export const useGoldRates = () => useContext(GoldRateContext);
