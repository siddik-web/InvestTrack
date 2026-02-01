import React, { useState } from 'react';
import { useMoneyManager } from '../../context/MoneyManagerContext';
import type { FDR } from '../../types';
import { Pencil, Trash2, Landmark } from 'lucide-react';
import { Modal } from '../ui/Modal';
import { FDRForm } from './FDRForm';

export const FDRList: React.FC = () => {
    const { state, deleteInvestment } = useMoneyManager();
    const [selected, setSelected] = useState<FDR | null>(null);
    const [isModalOpen, setIsModalOpen] = useState(false);

    const formatCurrency = (amount: number) => {
        return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'BDT' }).format(amount);
    };

    if (state.fdrs.length === 0) {
        return (
            <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-indigo-100 text-indigo-600 mb-4">
                    <Landmark size={32} />
                </div>
                <h3 className="text-lg font-medium text-gray-900">No FDRs</h3>
                <p className="text-gray-500 mt-1 mb-6">Track your Fixed Deposit Receipts here.</p>
                <button
                    onClick={() => setIsModalOpen(true)}
                    className="bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700"
                >
                    Add FDR
                </button>
                <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Add FDR">
                    <FDRForm onClose={() => setIsModalOpen(false)} />
                </Modal>
            </div>
        );
    }

    return (
        <>
            <div className="flex justify-end mb-4">
                <button
                    onClick={() => setIsModalOpen(true)}
                    className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors text-sm font-medium"
                >
                    + Add FDR
                </button>
            </div>
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Bank</th>
                                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Principal</th>
                                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Rate</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Maturity Date</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200">
                            {state.fdrs.map((item) => (
                                <tr key={item.id} className="hover:bg-gray-50">
                                    <td className="px-6 py-4 font-medium text-gray-900">{item.bankName}</td>
                                    <td className="px-6 py-4 text-right font-medium text-gray-900">{formatCurrency(item.amount)}</td>
                                    <td className="px-6 py-4 text-right text-gray-500">{item.rate}%</td>
                                    <td className="px-6 py-4 text-gray-500">{item.maturityDate}</td>
                                    <td className="px-6 py-4">
                                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${item.status === 'Active' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}`}>
                                            {item.status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <div className="flex justify-end gap-2">
                                            <button onClick={() => { setSelected(item); setIsModalOpen(true); }} className="text-blue-600 hover:bg-blue-50 p-1 rounded">
                                                <Pencil size={16} />
                                            </button>
                                            <button onClick={() => { if (confirm('Delete?')) deleteInvestment(item.id, 'FDR'); }} className="text-red-600 hover:bg-red-50 p-1 rounded">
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
            <Modal isOpen={isModalOpen} onClose={() => { setIsModalOpen(false); setSelected(null); }} title={selected ? "Edit FDR" : "Add FDR"}>
                <FDRForm initialData={selected || undefined} onClose={() => { setIsModalOpen(false); setSelected(null); }} />
            </Modal>
        </>
    );
};
