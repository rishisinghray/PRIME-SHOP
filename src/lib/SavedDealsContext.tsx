import React, { createContext, useContext, useEffect, useState } from 'react';
import { useAuth } from './AuthContext';
import { Deal } from '../types';
import { 
  collection, 
  onSnapshot, 
  setDoc, 
  deleteDoc, 
  doc, 
  query, 
  orderBy 
} from 'firebase/firestore';
import { db } from './firebase';

interface SavedDealsContextType {
  savedDeals: Deal[];
  toggleSaveDeal: (deal: Deal) => Promise<void>;
  isSaving: boolean;
}

const SavedDealsContext = createContext<SavedDealsContextType | undefined>(undefined);

export const SavedDealsProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user } = useAuth();
  const [savedDeals, setSavedDeals] = useState<Deal[]>([]);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (!user) {
      setSavedDeals([]);
      return;
    }

    const q = query(
      collection(db, 'users', user.uid, 'savedDeals'), 
      orderBy('savedAt', 'desc')
    );
    
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const deals = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as Deal[];
      setSavedDeals(deals);
    });

    return () => unsubscribe();
  }, [user]);

  const toggleSaveDeal = async (deal: Deal) => {
    if (!user) return;
    
    setIsSaving(true);
    try {
      const dealRef = doc(db, 'users', user.uid, 'savedDeals', deal.id);
      const isAlreadySaved = savedDeals.some(d => d.id === deal.id);
      
      if (isAlreadySaved) {
        await deleteDoc(dealRef);
      } else {
        await setDoc(dealRef, {
          ...deal,
          savedAt: new Date().toISOString()
        });
      }
    } catch (error) {
      console.error('Error toggling save deal:', error);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <SavedDealsContext.Provider value={{ savedDeals, toggleSaveDeal, isSaving }}>
      {children}
    </SavedDealsContext.Provider>
  );
};

export const useSavedDeals = () => {
  const context = useContext(SavedDealsContext);
  if (context === undefined) {
    throw new Error('useSavedDeals must be used within a SavedDealsProvider');
  }
  return context;
};
