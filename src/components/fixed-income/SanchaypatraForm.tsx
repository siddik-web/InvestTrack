import React, { useState, useEffect } from 'react';
import { useMoneyManager } from '../../context/MoneyManagerContext';
import type { Sanchaypatra } from '../../types';
import { v4 as uuidv4 } from 'uuid';

interface SanchaypatraFormProps {
    initialData?: Sanchaypatra;
    onClose: () => void;
}

export const SanchaypatraForm: React.FC<SanchaypatraFormProps> = ({ initialData, onClose }) => {
    const { addInvestment, updateInvestment } = useMoneyManager();
    const [formData, setFormData] = useState<Partial<Sanchaypatra>>({
        name: '',
        amount: 0,
        issueDate: '',
        maturityDate: '',
        profitRate: 0,
    });

    useEffect(() => {
        if (initialData) {
            setFormData(initialData);
        }
    }, [initialData]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!formData.name || !formData.amount) return;

        const data: Sanchaypatra = {
            id: initialData ? initialData.id : uuidv4(),
            type: 'Sanchaypatra',
            name: formData.name,
            amount: Number(formData.amount),
            issueDate: formData.issueDate || '',
            maturityDate: formData.maturityDate || '',
            profitRate: Number(formData.profitRate),
        };

        if (initialData) {
            updateInvestment(data);
        } else {
            addInvestment(data);
        }
        onClose();
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <div>
                <label className="block text-sm font-medium text-gray-700">Certificate Name</label>
                <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm border bg-gray-50 p-2"
                    placeholder="e.g. Paribar Sanchaypatra"
                    required
                />
            </div>
            <div>
                <label className="block text-sm font-medium text-gray-700">Invested Amount</label>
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
            <div className="grid grid-cols-2 gap-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700">Issue Date</label>
                    <input
                        type="date"
                        name="issueDate"
                        value={formData.issueDate}
                        onChange={handleChange}
                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm border bg-gray-50 p-2"
                    />
                </div>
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
            </div>
            <div>
                <label className="block text-sm font-medium text-gray-700">Profit Rate (%)</label>
                <input
                    type="number"
                    name="profitRate"
                    value={formData.profitRate}
                    onChange={handleChange}
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm border bg-gray-50 p-2"
                    step="0.01"
                />
            </div>
            <div className="flex justify-end gap-3 mt-6">
                <button type="button" onClick={onClose} className="px-4 py-2 border rounded-md hover:bg-gray-50">Cancel</button>
                <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700">Save</button>
            </div>
        </form>
    );
};
