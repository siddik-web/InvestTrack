import React, { useState, useEffect } from 'react';
import { useMoneyManager } from '../../context/MoneyManagerContext';
import type { DPS } from '../../types';
import { v4 as uuidv4 } from 'uuid';

interface DPSFormProps {
    initialData?: DPS;
    onClose: () => void;
}

export const DPSForm: React.FC<DPSFormProps> = ({ initialData, onClose }) => {
    const { addInvestment, updateInvestment } = useMoneyManager();
    const [formData, setFormData] = useState<Partial<DPS>>({
        bankName: '',
        monthlyAmount: 0,
        accumulatedAmount: 0,
        rate: 0,
        maturityDate: '',
    });

    useEffect(() => {
        if (initialData) {
            setFormData(initialData);
        }
    }, [initialData]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!formData.bankName || !formData.monthlyAmount) return;

        const data: DPS = {
            id: initialData ? initialData.id : uuidv4(),
            type: 'DPS',
            bankName: formData.bankName,
            monthlyAmount: Number(formData.monthlyAmount),
            accumulatedAmount: Number(formData.accumulatedAmount),
            rate: Number(formData.rate),
            maturityDate: formData.maturityDate || '',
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
                    <label className="block text-sm font-medium text-gray-700">Monthly Deposit</label>
                    <input
                        type="number"
                        name="monthlyAmount"
                        value={formData.monthlyAmount}
                        onChange={handleChange}
                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm border bg-gray-50 p-2"
                        required
                        min="0"
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700">Accumulated Amount</label>
                    <input
                        type="number"
                        name="accumulatedAmount"
                        value={formData.accumulatedAmount}
                        onChange={handleChange}
                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm border bg-gray-50 p-2"
                        required
                        min="0"
                    />
                </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700">Interest Rate (%)</label>
                    <input
                        type="number"
                        name="rate"
                        value={formData.rate}
                        onChange={handleChange}
                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm border bg-gray-50 p-2"
                        step="0.01"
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
            <div className="flex justify-end gap-3 mt-6">
                <button type="button" onClick={onClose} className="px-4 py-2 border rounded-md hover:bg-gray-50">Cancel</button>
                <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700">Save</button>
            </div>
        </form>
    );
};
