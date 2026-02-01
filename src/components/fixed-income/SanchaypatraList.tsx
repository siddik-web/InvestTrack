import React, { useState } from 'react';
import { useMoneyManager } from '../../context/MoneyManagerContext';
import type { Sanchaypatra } from '../../types';
import { Pencil, Trash2, ShieldCheck } from 'lucide-react';
import { Modal } from '../ui/Modal';
import { SanchaypatraForm } from './SanchaypatraForm';

export const SanchaypatraList: React.FC = () => {
    const { state, deleteInvestment } = useMoneyManager();
    const [selected, setSelected] = useState<Sanchaypatra | null>(null);
    const [isModalOpen, setIsModalOpen] = useState(false);

    const formatCurrency = (amount: number) => {
        return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'BDT' }).format(amount);
    };

    if (state.sanchaypatras.length === 0) {
        return (
            <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 mb-4">
                    <ShieldCheck size={32} />
                </div>
                <h3 className="text-lg font-medium text-gray-900">No Certificates</h3>
                <p className="text-gray-500 mt-1 mb-6">Track your Sanchaypatra investments here.</p>
                <button
                    onClick={() => setIsModalOpen(true)}
                    className="bg-emerald-600 text-white px-4 py-2 rounded-md hover:bg-emerald-700"
                >
                    Add Certificate
                </button>
                <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Add Sanchaypatra">
                    <SanchaypatraForm onClose={() => setIsModalOpen(false)} />
                </Modal>
            </div>
        );
    }

    return (
        <>
            <div className="flex justify-end mb-4">
                <button
                    onClick={() => setIsModalOpen(true)}
                    className="px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors text-sm font-medium"
                >
                    + Add Certificate
                </button>
            </div>
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
                                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Amount</th>
                                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Profit Rate</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Issue Date</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Maturity Date</th>
                                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200">
                            {state.sanchaypatras.map((item) => (
                                <tr key={item.id} className="hover:bg-gray-50">
                                    <td className="px-6 py-4 font-medium text-gray-900">{item.name}</td>
                                    <td className="px-6 py-4 text-right font-bold text-gray-900">{formatCurrency(item.amount)}</td>
                                    <td className="px-6 py-4 text-right text-gray-500">{item.profitRate}%</td>
                                    <td className="px-6 py-4 text-gray-500">{item.issueDate}</td>
                                    <td className="px-6 py-4 text-gray-500">{item.maturityDate}</td>
                                    <td className="px-6 py-4 text-right">
                                        <div className="flex justify-end gap-2">
                                            <button onClick={() => { setSelected(item); setIsModalOpen(true); }} className="text-blue-600 hover:bg-blue-50 p-1 rounded">
                                                <Pencil size={16} />
                                            </button>
                                            <button onClick={() => { if (confirm('Delete?')) deleteInvestment(item.id, 'Sanchaypatra'); }} className="text-red-600 hover:bg-red-50 p-1 rounded">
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
            <Modal isOpen={isModalOpen} onClose={() => { setIsModalOpen(false); setSelected(null); }} title={selected ? "Edit Certificate" : "Add Certificate"}>
                <SanchaypatraForm initialData={selected || undefined} onClose={() => { setIsModalOpen(false); setSelected(null); }} />
            </Modal>
        </>
    );
};
