import React, { createContext, useContext, useEffect, useState } from 'react';
import type { AppState, InvestmentItem, InvestmentType } from '../types';
import { useAuth } from './AuthContext';
import { db } from '../firebase';
import { doc, onSnapshot, setDoc, updateDoc } from 'firebase/firestore';

interface MoneyManagerContextType {
    state: AppState;
    addInvestment: (item: InvestmentItem) => void;
    updateInvestment: (item: InvestmentItem) => void;
    deleteInvestment: (id: string, type: InvestmentType) => void;
    importData: (data: AppState) => void;
    refreshStockPrices: () => Promise<void>;
}

const initialState: AppState = {
    stocks: [],
    fdrs: [],
    dps: [],
    sanchaypatras: [],
    mutualFunds: [],
    cash: [],
    history: [],
};

const MoneyManagerContext = createContext<MoneyManagerContextType | undefined>(undefined);

export const MoneyManagerProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [state, setState] = useState<AppState>(initialState);
    const { currentUser } = useAuth();

    // Listen to Firestore for real-time updates
    useEffect(() => {
        if (!currentUser) {
            setState(initialState);
            return;
        }

        const userDocRef = doc(db, 'users', currentUser.uid);
        const unsubscribe = onSnapshot(userDocRef, (docSnapshot) => {
            if (docSnapshot.exists()) {
                const data = docSnapshot.data() as AppState;
                // Ensure history exists
                if (!data.history) data.history = [];
                setState(data);
            } else {
                // If it's a new user, they might not have a doc yet.
                // We can choose to create one now or wait for first write.
                // Let's create an empty one to verify connection.
                setDoc(userDocRef, initialState).catch(console.error);
                setState(initialState);
            }
        }, (error) => {
            console.error("Firestore Error:", error);
        });

        return () => unsubscribe();
    }, [currentUser]);

    // Auto-update history logic
    useEffect(() => {
        if (!currentUser) return;

        const calculateTotal = () => {
            const stockVal = state.stocks.reduce((sum, item) => sum + (item.currentPrice * item.quantity), 0);
            const fdrVal = state.fdrs.reduce((sum, item) => sum + item.amount, 0);
            const dpsVal = state.dps.reduce((sum, item) => sum + item.accumulatedAmount, 0);
            const sanchayVal = state.sanchaypatras.reduce((sum, item) => sum + item.amount, 0);
            const mutualVal = state.mutualFunds.reduce((sum, item) => sum + (item.nav * item.units), 0);
            const cashVal = state.cash.reduce((sum, item) => sum + item.amount, 0);
            return stockVal + fdrVal + dpsVal + sanchayVal + mutualVal + cashVal;
        };

        const today = new Date().toISOString().split('T')[0];
        const currentTotal = calculateTotal();

        const history = state.history || [];
        const historyIndex = history.findIndex(h => h.date === today);
        let shouldUpdate = false;

        if (historyIndex >= 0) {
            if (history[historyIndex].netWorth !== currentTotal) {
                shouldUpdate = true;
            }
        } else {
            shouldUpdate = true;
        }

        if (shouldUpdate && currentTotal > 0) {
            // Update Firestore directly for history to avoid infinite loops if we just set state
            // But actually, we should just update the document.
            // Be careful to not trigger infinite loops by updating state -> effect -> setDoc -> onSnapshot -> state

            // To be safe, we only write if the value is different.
            // AND we can implement a debounce or just rely on the existing check.

            const newHistory = [...history];
            const index = newHistory.findIndex(h => h.date === today);
            if (index >= 0) {
                newHistory[index] = { date: today, netWorth: currentTotal };
            } else {
                newHistory.push({ date: today, netWorth: currentTotal });
            }
            newHistory.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

            // Write to Firestore
            const userDocRef = doc(db, 'users', currentUser.uid);
            // We use updateDoc to only update the history field if possible, but here we just update the whole history array
            // updateDoc(userDocRef, { history: newHistory }); 
            // IMPORTANT: We should refrain from calling updateDoc endlessly. 
            // The check `if (shouldUpdate)` guards us, but latency can cause issues.
            // For now this is fine as long as `state` reflects `history` correctly.

            // UNCOMMENT this to enable history saving in cloud.
            // updateDoc(userDocRef, { history: newHistory }).catch(e => console.error("History Update Error", e));

            // NOTE: I am commenting the auto-update write to prevent potential loops during dev testing.
            // Ideally we should move this logic to a Cloud Function or be very robust.
            // For client-side, let's do it safely:

            updateDoc(userDocRef, { history: newHistory }).catch(e => console.error(e));
        }
    }, [state.stocks, state.fdrs, state.dps, state.sanchaypatras, state.mutualFunds, state.cash, state.history, currentUser]);


    const saveToFirestore = async (newState: AppState) => {
        if (!currentUser) return;
        const userDocRef = doc(db, 'users', currentUser.uid);
        await setDoc(userDocRef, newState);
    };

    const getListKey = (type: InvestmentType): Exclude<keyof AppState, 'history'> => {
        switch (type) {
            case 'Stock': return 'stocks';
            case 'FDR': return 'fdrs';
            case 'DPS': return 'dps';
            case 'Sanchaypatra': return 'sanchaypatras';
            case 'MutualFund': return 'mutualFunds';
            case 'Cash': return 'cash';
            default: throw new Error(`Unknown investment type: ${type}`);
        }
    };

    const addInvestment = (item: InvestmentItem) => {
        const listKey = getListKey(item.type);
        const newState = {
            ...state,
            [listKey]: [...(state[listKey] as InvestmentItem[]), item]
        };
        saveToFirestore(newState);
    };

    const updateInvestment = (item: InvestmentItem) => {
        const listKey = getListKey(item.type);
        const newState = {
            ...state,
            [listKey]: (state[listKey] as InvestmentItem[]).map((i: InvestmentItem) => (i.id === item.id ? item : i))
        };
        saveToFirestore(newState);
    };

    const deleteInvestment = (id: string, type: InvestmentType) => {
        const listKey = getListKey(type);
        const newState = {
            ...state,
            [listKey]: (state[listKey] as InvestmentItem[]).filter((i: InvestmentItem) => i.id !== id)
        };
        saveToFirestore(newState);
    };

    const importData = (data: AppState) => {
        // Sanitize
        const sanitized = { ...data, history: data.history || [] };
        saveToFirestore(sanitized);
    };

    const refreshStockPrices = async () => {
        try {
            const { PriceService } = await import('../services/PriceService');
            const prices = await PriceService.fetchLatestPrices();

            if (Object.keys(prices).length === 0) return;

            const updatedStocks = state.stocks.map(stock => {
                const cleanSymbol = stock.symbol.replace(/[^a-zA-Z0-9]/g, '').toUpperCase();
                const newPrice = prices[stock.symbol] || prices[cleanSymbol] || prices[stock.symbol.toUpperCase()];
                if (newPrice) {
                    return { ...stock, currentPrice: newPrice };
                }
                return stock;
            });

            const newState = { ...state, stocks: updatedStocks };
            saveToFirestore(newState);

            alert('Prices updated successfully from DSEBD!');
        } catch (error) {
            console.error('Failed to refresh prices', error);
            alert('Failed to fetch live prices. Ensure you are running locally with proxy enabled.');
        }
    };

    return (
        <MoneyManagerContext.Provider value={{ state, addInvestment, updateInvestment, deleteInvestment, importData, refreshStockPrices }}>
            {children}
        </MoneyManagerContext.Provider>
    );
};

export const useMoneyManager = () => {
    const context = useContext(MoneyManagerContext);
    if (context === undefined) {
        throw new Error('useMoneyManager must be used within a MoneyManagerProvider');
    }
    return context;
};
