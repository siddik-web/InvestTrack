import React, { useState, useEffect } from 'react';
import { useMoneyManager } from '../../context/MoneyManagerContext';
import type { FDR } from '../../types';
import { v4 as uuidv4 } from 'uuid';

interface FDRFormProps {
    initialData?: FDR;
    onClose: () => void;
}

export const FDRForm: React.FC<FDRFormProps> = ({ initialData, onClose }) => {
    const { addInvestment, updateInvestment } = useMoneyManager();
    const [formData, setFormData] = useState<Partial<FDR>>({
        bankName: '',
        amount: 0,
        rate: 0,
        maturityDate: '',
        status: 'Active',
    });

    useEffect(() => {
        if (initialData) {
            setFormData(initialData);
        }
    }, [initialData]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!formData.bankName || !formData.amount || !formData.rate) return;

        const data: FDR = {
            id: initialData ? initialData.id : uuidv4(),
            type: 'FDR',
            bankName: formData.bankName,
            amount: Number(formData.amount),
            rate: Number(formData.rate),
            maturityDate: formData.maturityDate || '',
            status: formData.status as 'Active' | 'Matured',
        };

        if (initialData) {
            updateInvestment(data);
        } else {
            addInvestment(data);
        }
        onClose();
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <div>
                <label className="block text-sm font-medium text-gray-700">Bank Name</label>
                <input
                    type="text"
                    name="bankName"
                    value={formData.bankName}
                    onChange={handleChange}
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm border bg-gray-50 p-2"
                    required
                />
            </div>
            <div className="grid grid-cols-2 gap-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700">Principal Amount</label>
                    <input
                        type="number"
                        name="amount"
                        value={formData.amount}
                        onChange={handleChange}
                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm border bg-gray-50 p-2"
                        required
                        min="0"
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700">Interest Rate (%)</label>
                    <input
                        type="number"
                        name="rate"
                        value={formData.rate}
                        onChange={handleChange}
                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm border bg-gray-50 p-2"
                        required
                        min="0"
                        step="0.01"
                    />
                </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700">Maturity Date</label>
                    <input
                        type="date"
                        name="maturityDate"
                        value={formData.maturityDate}
                        onChange={handleChange}
                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm border bg-gray-50 p-2"
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700">Status</label>
                    <select
                        name="status"
                        value={formData.status}
                        onChange={handleChange}
                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm border bg-gray-50 p-2"
                    >
                        <option value="Active">Active</option>
                        <option value="Matured">Matured</option>
                    </select>
                </div>
            </div>
            <div className="flex justify-end gap-3 mt-6">
                <button type="button" onClick={onClose} className="px-4 py-2 border rounded-md hover:bg-gray-50">Cancel</button>
                <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700">Save</button>
            </div>
        </form>
    );
};
