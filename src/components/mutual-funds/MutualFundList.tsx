import React, { useState } from 'react';
import { useMoneyManager } from '../../context/MoneyManagerContext';
import type { MutualFund } from '../../types';
import { Pencil, Trash2, HandCoins } from 'lucide-react';
import { Modal } from '../ui/Modal';
import { MutualFundForm } from './MutualFundForm';

export const MutualFundList: React.FC = () => {
    const { state, deleteInvestment } = useMoneyManager();
    const [selected, setSelected] = useState<MutualFund | null>(null);
    const [isModalOpen, setIsModalOpen] = useState(false);

    const formatCurrency = (amount: number) => {
        return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'BDT' }).format(amount);
    };

    if (state.mutualFunds.length === 0) {
        return (
            <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-blue-100 text-blue-600 mb-4">
                    <HandCoins size={32} />
                </div>
                <h3 className="text-lg font-medium text-gray-900">No Mutual Funds</h3>
                <p className="text-gray-500 mt-1 mb-6">Track your mutual fund investments here.</p>
                <button
                    onClick={() => setIsModalOpen(true)}
                    className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
                >
                    Add Mutual Fund
                </button>
                <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Add Mutual Fund">
                    <MutualFundForm onClose={() => setIsModalOpen(false)} />
                </Modal>
            </div>
        );
    }

    return (
        <>
            <div className="space-y-4">
                <div className="flex justify-between items-center">
                    <h3 className="text-xl font-bold text-gray-800">Your Funds</h3>
                    <button
                        onClick={() => setIsModalOpen(true)}
                        className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium"
                    >
                        + Add Fund
                    </button>
                </div>
                <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Fund Name</th>
                                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Units</th>
                                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">NAV</th>
                                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Total Value</th>
                                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-200">
                                {state.mutualFunds.map((fund) => (
                                    <tr key={fund.id} className="hover:bg-gray-50">
                                        <td className="px-6 py-4 font-medium text-gray-900">{fund.fundName}</td>
                                        <td className="px-6 py-4 text-right text-gray-500">{fund.units}</td>
                                        <td className="px-6 py-4 text-right text-gray-500">{formatCurrency(fund.nav)}</td>
                                        <td className="px-6 py-4 text-right font-bold text-gray-900">
                                            {formatCurrency(fund.units * fund.nav)}
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <div className="flex justify-end gap-2">
                                                <button onClick={() => { setSelected(fund); setIsModalOpen(true); }} className="text-blue-600 hover:bg-blue-50 p-1 rounded">
                                                    <Pencil size={16} />
                                                </button>
                                                <button onClick={() => { if (confirm('Delete?')) deleteInvestment(fund.id, 'MutualFund'); }} className="text-red-600 hover:bg-red-50 p-1 rounded">
                                                    <Trash2 size={16} />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
            <Modal isOpen={isModalOpen} onClose={() => { setIsModalOpen(false); setSelected(null); }} title={selected ? "Edit Fund" : "Add Fund"}>
                <MutualFundForm initialData={selected || undefined} onClose={() => { setIsModalOpen(false); setSelected(null); }} />
            </Modal>
        </>
    );
};
