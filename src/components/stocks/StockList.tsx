import React, { useState } from 'react';
import { useMoneyManager } from '../../context/MoneyManagerContext';
import type { Stock } from '../../types';
import { Pencil, Trash2, TrendingUp, TrendingDown, RefreshCcw } from 'lucide-react';
import { Modal } from '../ui/Modal';
import { StockForm } from './StockForm';
import clsx from 'clsx';

export const StockList: React.FC = () => {
    const { state, deleteInvestment, refreshStockPrices } = useMoneyManager();
    const [selectedStock, setSelectedStock] = useState<Stock | null>(null);
    const [isModalOpen, setIsModalOpen] = useState(false);

    const handleEdit = (stock: Stock) => {
        setSelectedStock(stock);
        setIsModalOpen(true);
    };

    const handleDelete = (id: string) => {
        if (confirm('Are you sure you want to delete this stock?')) {
            deleteInvestment(id, 'Stock');
        }
    };

    const handleClose = () => {
        setIsModalOpen(false);
        setSelectedStock(null);
    };

    const formatCurrency = (amount: number) => {
        return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'BDT' }).format(amount);
    };

    if (state.stocks.length === 0) {
        return (
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-blue-100 text-blue-600 mb-4">
                    <TrendingUp size={32} />
                </div>
                <h3 className="text-lg font-medium text-gray-900">No stocks in your portfolio</h3>
                <p className="text-gray-500 mt-1 mb-6">Start tracking your share market investments.</p>
                <button
                    onClick={() => setIsModalOpen(true)}
                    className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                >
                    Add First Stock
                </button>
                <Modal isOpen={isModalOpen} onClose={handleClose} title="Add Stock">
                    <StockForm onClose={handleClose} />
                </Modal>
            </div>
        );
    }

    return (
        <>
            <div className="space-y-4">
                <div className="flex justify-between items-center">
                    <h3 className="text-xl font-bold text-gray-800">Your Holdings</h3>
                    <div className="flex gap-2">
                        <button
                            onClick={() => refreshStockPrices()}
                            className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors text-sm font-medium"
                            title="Sync with DSEBD (Dev Only)"
                        >
                            <RefreshCcw size={18} />
                            Sync Prices
                        </button>
                        <button
                            onClick={() => setIsModalOpen(true)}
                            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium"
                        >
                            + Add Stock
                        </button>
                    </div>
                </div>

                <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Symbol</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Quantity</th>
                                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Avg Price</th>
                                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Mkt Price</th>
                                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Total Value</th>
                                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Gain/Loss</th>
                                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200">
                                {state.stocks.map((stock) => {
                                    const currentValue = stock.quantity * stock.currentPrice;
                                    const investmentCost = stock.quantity * stock.avgPrice;
                                    const gainLoss = currentValue - investmentCost;
                                    const gainLossPercent = investmentCost > 0 ? (gainLoss / investmentCost) * 100 : 0;
                                    const isPositive = gainLoss >= 0;

                                    return (
                                        <tr key={stock.id} className="hover:bg-gray-50 transition-colors">
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <div className="flex items-center">
                                                    <div className="flex-shrink-0 h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 font-bold text-xs">
                                                        {stock.symbol.substring(0, 2)}
                                                    </div>
                                                    <div className="ml-4">
                                                        <div className="text-sm font-medium text-gray-900">{stock.symbol}</div>
                                                        {stock.sector && <div className="text-xs text-gray-500">{stock.sector}</div>}
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                                {stock.quantity}
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-right text-gray-500">
                                                {formatCurrency(stock.avgPrice)}
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-right text-gray-900 font-medium">
                                                {formatCurrency(stock.currentPrice)}
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-right text-gray-900 font-bold">
                                                {formatCurrency(currentValue)}
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-right">
                                                <div className={clsx("text-sm font-medium flex items-center justify-end gap-1", isPositive ? "text-green-600" : "text-red-600")}>
                                                    {isPositive ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
                                                    {formatCurrency(gainLoss)}
                                                    <span className="text-xs ml-1">({gainLossPercent.toFixed(2)}%)</span>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                                <div className="flex justify-end gap-2">
                                                    <button onClick={() => handleEdit(stock)} className="text-indigo-600 hover:text-indigo-900 p-1 rounded-md hover:bg-indigo-50">
                                                        <Pencil size={16} />
                                                    </button>
                                                    <button onClick={() => handleDelete(stock.id)} className="text-red-600 hover:text-red-900 p-1 rounded-md hover:bg-red-50">
                                                        <Trash2 size={16} />
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            <Modal
                isOpen={isModalOpen}
                onClose={handleClose}
                title={selectedStock ? "Edit Stock" : "Add Stock"}
            >
                <StockForm
                    initialData={selectedStock || undefined}
                    onClose={handleClose}
                />
            </Modal>
        </>
    );
};
