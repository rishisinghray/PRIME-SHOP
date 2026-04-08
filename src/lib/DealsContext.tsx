import React, { createContext, useContext, useState, useEffect } from 'react';
import { Deal, Category } from '../types';
import { GoogleGenAI, Type } from "@google/genai";
import { useAuth } from './AuthContext';
import { 
  collection, 
  onSnapshot, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  doc, 
  query, 
  orderBy, 
  increment,
  setDoc
} from 'firebase/firestore';
import { db } from './firebase';

interface Order {
  id: string;
  product: string;
  customer: string;
  price: number;
  status: 'Delivered' | 'Shipped' | 'Pending';
  image: string;
}

interface DealsContextType {
  deals: Deal[];
  categories: Category[];
  orders: Order[];
  loading: boolean;
  addDeal: (deal: Omit<Deal, 'id'>) => Promise<void>;
  updateDeal: (id: string, deal: Partial<Deal>) => Promise<void>;
  deleteDeal: (id: string) => Promise<void>;
  addCategory: (category: Omit<Category, 'id'>) => Promise<void>;
  deleteCategory: (id: string) => Promise<void>;
  autoExtractDealDetails: (prompt: string) => Promise<Partial<Deal>>;
  isAdmin: boolean;
  refreshDeals: () => void;
  trackClick: (id: string) => Promise<void>;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  searchResults: Deal[];
  users: any[];
  updateUserRole: (uid: string, role: 'user' | 'admin') => Promise<void>;
  blockUser: (uid: string, blocked: boolean) => Promise<void>;
  appSettings: any;
  updateAppSettings: (settings: any) => Promise<void>;
  coupons: any[];
  addCoupon: (coupon: any) => Promise<void>;
  deleteCoupon: (id: string) => Promise<void>;
  leaderboard: any[];
  trackSavings: (amount: number) => Promise<void>;
  stores: any[];
  addStore: (store: any) => Promise<void>;
  deleteStore: (id: string) => Promise<void>;
}

const DealsContext = createContext<DealsContextType | undefined>(undefined);

export const DealsProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [deals, setDeals] = useState<Deal[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [users, setUsers] = useState<any[]>([]);
  const [coupons, setCoupons] = useState<any[]>([]);
  const [leaderboard, setLeaderboard] = useState<any[]>([]);
  const [stores, setStores] = useState<any[]>([]);
  const [appSettings, setAppSettings] = useState<any>({
    telegramBotToken: '',
    telegramChatId: '',
    maintenanceMode: false,
    adminOnlyMode: true,
    adsenseClientId: '',
    appAnimation: 'default'
  });
  const [loading, setLoading] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);
  const { user } = useAuth();

  // Real-time search state
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<Deal[]>([]);

  useEffect(() => {
    const unsubscribe = onSnapshot(doc(db, 'settings', 'global'), (snapshot) => {
      if (snapshot.exists()) {
        setAppSettings(snapshot.data());
      }
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    const q = query(collection(db, 'deals'), orderBy('timestamp', 'desc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const dealsData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as Deal[];
      
      const now = new Date();
      const activeDeals = dealsData.filter(deal => {
        if (!deal.expiresAt) return true;
        const expiryDate = new Date(deal.expiresAt);
        return expiryDate > now;
      });
      
      setDeals(activeDeals);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  useEffect(() => {
    const q = query(collection(db, 'orders'), orderBy('timestamp', 'desc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const ordersData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as Order[];
      setOrders(ordersData);
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    if (!searchQuery.trim()) {
      setSearchResults([]);
      return;
    }

    const term = searchQuery.toLowerCase();
    const results = deals.filter(deal => 
      deal.title.toLowerCase().includes(term) || 
      deal.store.toLowerCase().includes(term) ||
      deal.category.toLowerCase().includes(term)
    );
    setSearchResults(results);
  }, [searchQuery, deals]);

  useEffect(() => {
    const q = query(collection(db, 'categories'), orderBy('name', 'asc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const categoriesData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as Category[];
      
      if (categoriesData.length === 0) {
        // Seed default categories if none exist
        const defaultCategories = [
          { name: 'Mobiles', emoji: '📱' },
          { name: 'Electronics', emoji: '💻' },
          { name: 'Fashion', emoji: '👕' },
          { name: 'Home', emoji: '🏠' },
          { name: 'Beauty', emoji: '💄' },
          { name: 'Appliances', emoji: '🔌' },
          { name: 'Laptops', emoji: '💻' },
        ];
        defaultCategories.forEach(cat => {
          addDoc(collection(db, 'categories'), cat);
        });
      } else {
        setCategories(categoriesData);
      }
    });

    return () => unsubscribe();
  }, []);

  useEffect(() => {
    const q = query(collection(db, 'coupons'), orderBy('code', 'asc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const couponsData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setCoupons(couponsData);
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    const q = query(collection(db, 'stores'), orderBy('name', 'asc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const storesData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setStores(storesData);
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    const q = query(collection(db, 'leaderboard'), orderBy('totalSavings', 'desc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const leaderboardData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setLeaderboard(leaderboardData);
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    if (!isAdmin) {
      setUsers([]);
      return;
    }

    const unsubscribe = onSnapshot(collection(db, 'users'), (snapshot) => {
      const usersData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setUsers(usersData);
    });

    return () => unsubscribe();
  }, [isAdmin]);

  useEffect(() => {
    if (user) {
      const adminEmails = ['yygblack@gmail.com', 'officialrishistudios@gmail.com'];
      if (adminEmails.includes(user.email || '')) {
        setIsAdmin(true);
      } else {
        setIsAdmin(false);
      }
    } else {
      setIsAdmin(false);
    }
  }, [user]);

  const refreshDeals = () => {
    // onSnapshot handles this automatically
  };

  const addDeal = async (deal: Omit<Deal, 'id'>) => {
    await addDoc(collection(db, 'deals'), {
      ...deal,
      timestamp: new Date().toISOString(),
      clicks: 0
    });
  };
  
  const updateDeal = async (id: string, deal: Partial<Deal>) => {
    await updateDoc(doc(db, 'deals', id), deal);
  };

  const deleteDeal = async (id: string) => {
    await deleteDoc(doc(db, 'deals', id));
  };

  const addCategory = async (category: Omit<Category, 'id'>) => {
    await addDoc(collection(db, 'categories'), category);
  };

  const deleteCategory = async (id: string) => {
    await deleteDoc(doc(db, 'categories', id));
  };

  const autoExtractDealDetails = async (userInput: string): Promise<Partial<Deal>> => {
    const engine = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
    
    const response = await engine.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Extract deal information from this text or URL: "${userInput}". 
      Return a JSON object with: title, description, currentPrice (number), originalPrice (number), discount (number), store (e.g. Amazon, Flipkart), category, isHot (boolean), affiliateUrl.
      If it's a URL, guess the details based on common knowledge of that store/product if you can't access it.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            description: { type: Type.STRING },
            currentPrice: { type: Type.NUMBER },
            originalPrice: { type: Type.NUMBER },
            discount: { type: Type.NUMBER },
            store: { type: Type.STRING },
            category: { type: Type.STRING },
            isHot: { type: Type.BOOLEAN },
            affiliateUrl: { type: Type.STRING }
          },
          required: ["title", "currentPrice", "store"]
        }
      }
    });

    const result = JSON.parse(response.text || '{}');
    return {
      ...result,
      image: `https://picsum.photos/seed/${encodeURIComponent(result.title || 'deal')}/400/400`,
      timestamp: 'Just now'
    };
  };

  const trackClick = async (id: string) => {
    try {
      await updateDoc(doc(db, 'deals', id), {
        clicks: increment(1)
      });
    } catch (error) {
      console.error('Failed to track click:', error);
    }
  };

  const updateUserRole = async (uid: string, role: 'user' | 'admin') => {
    try {
      await updateDoc(doc(db, 'users', uid), { role });
    } catch (error) {
      console.error('Failed to update user role:', error);
      throw error;
    }
  };

  const updateAppSettings = async (settings: any) => {
    try {
      await setDoc(doc(db, 'settings', 'global'), settings, { merge: true });
    } catch (error) {
      console.error('Failed to update app settings:', error);
      throw error;
    }
  };

  const blockUser = async (uid: string, blocked: boolean) => {
    try {
      await updateDoc(doc(db, 'users', uid), { blocked });
    } catch (error) {
      console.error('Failed to block user:', error);
      throw error;
    }
  };

  const addCoupon = async (coupon: any) => {
    await addDoc(collection(db, 'coupons'), coupon);
  };

  const deleteCoupon = async (id: string) => {
    await deleteDoc(doc(db, 'coupons', id));
  };

  const trackSavings = async (amount: number) => {
    if (!user) return;
    try {
      const leaderboardRef = doc(db, 'leaderboard', user.uid);
      await setDoc(leaderboardRef, {
        displayName: user.displayName || 'Anonymous',
        photoURL: user.photoURL || '',
        totalSavings: increment(amount),
        dealsClicked: increment(1)
      }, { merge: true });
    } catch (error) {
      console.error('Failed to track savings:', error);
    }
  };

  const addStore = async (store: { name: string, url: string, logo?: string }) => {
    await addDoc(collection(db, 'stores'), {
      ...store,
      timestamp: new Date().toISOString()
    });
  };

  const deleteStore = async (id: string) => {
    await deleteDoc(doc(db, 'stores', id));
  };

  return (
    <DealsContext.Provider value={{ 
      deals, 
      categories, 
      orders, 
      loading, 
      addDeal, 
      updateDeal, 
      deleteDeal, 
      addCategory, 
      deleteCategory, 
      autoExtractDealDetails, 
      isAdmin, 
      refreshDeals, 
      trackClick,
      searchQuery,
      setSearchQuery,
      searchResults,
      users,
      updateUserRole,
      blockUser,
      appSettings,
      updateAppSettings,
      coupons,
      addCoupon,
      deleteCoupon,
      leaderboard,
      trackSavings,
      stores,
      addStore,
      deleteStore
    }}>
      {children}
    </DealsContext.Provider>
  );
};

export const useDeals = () => {
  const context = useContext(DealsContext);
  if (context === undefined) {
    throw new Error('useDeals must be used within a DealsProvider');
  }
  return context;
};
