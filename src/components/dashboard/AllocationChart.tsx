import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { useMoneyManager } from '../../context/MoneyManagerContext';

export const AllocationChart: React.FC = () => {
    const { state } = useMoneyManager();

    const totalStock = state.stocks.reduce((sum, item) => sum + (item.currentPrice * item.quantity), 0);
    const totalFDR = state.fdrs.reduce((sum, item) => sum + item.amount, 0);
    const totalDPS = state.dps.reduce((sum, item) => sum + item.accumulatedAmount, 0);
    const totalSanchay = state.sanchaypatras.reduce((sum, item) => sum + item.amount, 0);
    const totalMutual = state.mutualFunds.reduce((sum, item) => sum + (item.nav * item.units), 0);
    const totalCash = state.cash.reduce((sum, item) => sum + item.amount, 0);

    const data = [
        { name: 'Stocks', value: totalStock, color: '#3B82F6' },
        { name: 'Mutual Funds', value: totalMutual, color: '#8B5CF6' },
        { name: 'FDR', value: totalFDR, color: '#6366F1' },
        { name: 'DPS', value: totalDPS, color: '#EC4899' },
        { name: 'Sanchaypatra', value: totalSanchay, color: '#10B981' },
        { name: 'Cash', value: totalCash, color: '#F59E0B' },
    ].filter(item => item.value > 0);

    if (data.length === 0) {
        return (
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center justify-center h-96">
                <p className="text-gray-400">No data available to display allocation.</p>
            </div>
        );
    }

    return (
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 h-96 flex flex-col">
            <h3 className="text-lg font-bold text-gray-800 mb-4">Asset Allocation</h3>
            <div className="flex-1 w-full min-h-0">
                <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                        <Pie
                            data={data}
                            cx="50%"
                            cy="50%"
                            innerRadius={60}
                            outerRadius={100}
                            paddingAngle={5}
                            dataKey="value"
                        >
                            {data.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={entry.color} stroke="none" />
                            ))}
                        </Pie>
                        <Tooltip
                            formatter={(value: number | undefined) => [new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'BDT' }).format(value || 0), 'Value']}
                            contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                        />
                        <Legend verticalAlign="middle" align="right" layout="vertical" iconType="circle" />
                    </PieChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
};
