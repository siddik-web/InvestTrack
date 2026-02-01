import React from 'react';
import { useMoneyManager } from '../../context/MoneyManagerContext';
import { DollarSign, TrendingUp, Wallet, Landmark } from 'lucide-react';

export const SummaryCards: React.FC = () => {
    const { state } = useMoneyManager();

    const totalStock = state.stocks.reduce((sum, item) => sum + (item.currentPrice * item.quantity), 0);
    const totalFDR = state.fdrs.reduce((sum, item) => sum + item.amount, 0);
    const totalDPS = state.dps.reduce((sum, item) => sum + item.accumulatedAmount, 0);
    const totalSanchay = state.sanchaypatras.reduce((sum, item) => sum + item.amount, 0);
    const totalMutual = state.mutualFunds.reduce((sum, item) => sum + (item.nav * item.units), 0);
    const totalCash = state.cash.reduce((sum, item) => sum + item.amount, 0);

    const netWorth = totalStock + totalFDR + totalDPS + totalSanchay + totalMutual + totalCash;

    const cards = [
        { title: 'Net Worth', amount: netWorth, icon: DollarSign, color: 'bg-emerald-500' },
        { title: 'Stocks', amount: totalStock, icon: TrendingUp, color: 'bg-blue-500' },
        { title: 'Fixed Income', amount: totalFDR + totalDPS + totalSanchay, icon: Landmark, color: 'bg-indigo-500' },
        { title: 'Cash', amount: totalCash, icon: Wallet, color: 'bg-amber-500' },
    ];

    const formatCurrency = (amount: number) => {
        return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'BDT' }).format(amount);
    };

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {cards.map((card) => (
                <div key={card.title} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                    <div className="flex items-center justify-between mb-4">
                        <div className={`p-3 rounded-full ${card.color} bg-opacity-10`}>
                            <card.icon className={`h-6 w-6 ${card.color.replace('bg-', 'text-')}`} />
                        </div>
                        <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Total</span>
                    </div>
                    <h3 className="text-gray-500 text-sm font-medium">{card.title}</h3>
                    <p className="text-2xl font-bold text-gray-900 mt-1">{formatCurrency(card.amount)}</p>
                </div>
            ))}
        </div>
    );
};
