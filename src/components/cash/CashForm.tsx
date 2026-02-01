import React, { useState, useEffect } from 'react';
import { useMoneyManager } from '../../context/MoneyManagerContext';
import type { Cash } from '../../types';
import { v4 as uuidv4 } from 'uuid';

interface CashFormProps {
    initialData?: Cash;
    onClose: () => void;
}

export const CashForm: React.FC<CashFormProps> = ({ initialData, onClose }) => {
    const { addInvestment, updateInvestment } = useMoneyManager();
    const [formData, setFormData] = useState<Partial<Cash>>({
        currency: 'BDT',
        amount: 0,
        location: '',
    });

    useEffect(() => {
        if (initialData) {
            setFormData(initialData);
        }
    }, [initialData]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!formData.amount || !formData.location) return;

        const data: Cash = {
            id: initialData ? initialData.id : uuidv4(),
            type: 'Cash',
            currency: formData.currency || 'BDT',
            amount: Number(formData.amount),
            location: formData.location,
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
                <label className="block text-sm font-medium text-gray-700">Location / Source</label>
                <input
                    type="text"
                    name="location"
                    value={formData.location}
                    onChange={handleChange}
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm border bg-gray-50 p-2"
                    placeholder="e.g. Wallet, Rocket, bKash"
                    required
                />
            </div>
            <div>
                <label className="block text-sm font-medium text-gray-700">Amount</label>
                <input
                    type="number"
                    name="amount"
                    value={formData.amount}
                    onChange={handleChange}
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm border bg-gray-50 p-2"
                    required
                    min="0"
                    step="0.01"
                />
            </div>
            <div>
                <label className="block text-sm font-medium text-gray-700">Currency</label>
                <select
                    name="currency"
                    value={formData.currency}
                    onChange={handleChange}
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm border bg-gray-50 p-2"
                >
                    <option value="BDT">BDT</option>
                    <option value="USD">USD</option>
                    <option value="EUR">EUR</option>
                </select>
            </div>
            <div className="flex justify-end gap-3 mt-6">
                <button type="button" onClick={onClose} className="px-4 py-2 border rounded-md hover:bg-gray-50">Cancel</button>
                <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700">Save</button>
            </div>
        </form>
    );
};
