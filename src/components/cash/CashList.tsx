import React, { useState } from 'react';
import { useMoneyManager } from '../../context/MoneyManagerContext';
import type { Cash } from '../../types';
import { Pencil, Trash2, Wallet } from 'lucide-react';
import { Modal } from '../ui/Modal';
import { CashForm } from './CashForm';

export const CashList: React.FC = () => {
    const { state, deleteInvestment } = useMoneyManager();
    const [selected, setSelected] = useState<Cash | null>(null);
    const [isModalOpen, setIsModalOpen] = useState(false);

    const formatCurrency = (amount: number, currency: string) => {
        return new Intl.NumberFormat('en-IN', { style: 'currency', currency: currency }).format(amount);
    };

    if (state.cash.length === 0) {
        return (
            <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-amber-100 text-amber-600 mb-4">
                    <Wallet size={32} />
                </div>
                <h3 className="text-lg font-medium text-gray-900">No Cash Balances</h3>
                <p className="text-gray-500 mt-1 mb-6">Track your wallet or digital wallet balances.</p>
                <button
                    onClick={() => setIsModalOpen(true)}
                    className="bg-amber-600 text-white px-4 py-2 rounded-md hover:bg-amber-700"
                >
                    Add Cash
                </button>
                <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Add Cash">
                    <CashForm onClose={() => setIsModalOpen(false)} />
                </Modal>
            </div>
        );
    }

    return (
        <>
            <div className="flex justify-end mb-4">
                <button
                    onClick={() => setIsModalOpen(true)}
                    className="px-4 py-2 bg-amber-600 text-white rounded-lg hover:bg-amber-700 transition-colors text-sm font-medium"
                >
                    + Add Cash
                </button>
            </div>
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Location</th>
                                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Amount</th>
                                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200">
                            {state.cash.map((item) => (
                                <tr key={item.id} className="hover:bg-gray-50">
                                    <td className="px-6 py-4 font-medium text-gray-900">
                                        <div className="flex items-center gap-2">
                                            <Wallet size={16} className="text-gray-400" />
                                            {item.location}
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-right font-bold text-gray-900">{formatCurrency(item.amount, item.currency)}</td>
                                    <td className="px-6 py-4 text-right">
                                        <div className="flex justify-end gap-2">
                                            <button onClick={() => { setSelected(item); setIsModalOpen(true); }} className="text-blue-600 hover:bg-blue-50 p-1 rounded">
                                                <Pencil size={16} />
                                            </button>
                                            <button onClick={() => { if (confirm('Delete?')) deleteInvestment(item.id, 'Cash'); }} className="text-red-600 hover:bg-red-50 p-1 rounded">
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
            <Modal isOpen={isModalOpen} onClose={() => { setIsModalOpen(false); setSelected(null); }} title={selected ? "Edit Cash" : "Add Cash"}>
                <CashForm initialData={selected || undefined} onClose={() => { setIsModalOpen(false); setSelected(null); }} />
            </Modal>
        </>
    );
};
