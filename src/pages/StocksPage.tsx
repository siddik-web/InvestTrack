import React from 'react';
import { StockList } from '../components/stocks/StockList';

export const StocksPage: React.FC = () => {
    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h2 className="text-3xl font-bold text-gray-800">Stocks</h2>
                    <p className="text-gray-500 mt-1">Manage your share market portfolio</p>
                </div>
            </div>

            <StockList />
        </div>
    );
};
