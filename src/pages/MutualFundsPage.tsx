import React from 'react';
import { MutualFundList } from '../components/mutual-funds/MutualFundList';

export const MutualFundsPage: React.FC = () => {
    return (
        <div className="space-y-6">
            <div>
                <h2 className="text-3xl font-bold text-gray-800">Mutual Funds</h2>
                <p className="text-gray-500 mt-1">Track your SIPs and mutual fund units</p>
            </div>
            <MutualFundList />
        </div>
    );
};
