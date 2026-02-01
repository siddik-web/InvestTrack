import React from 'react';
import { CashList } from '../components/cash/CashList';

export const CashPage: React.FC = () => {
    return (
        <div className="space-y-6">
            <div>
                <h2 className="text-3xl font-bold text-gray-800">Cash & Equivalents</h2>
                <p className="text-gray-500 mt-1">Track liquid assets like cash in hand, bKash, etc.</p>
            </div>
            <CashList />
        </div>
    );
};
