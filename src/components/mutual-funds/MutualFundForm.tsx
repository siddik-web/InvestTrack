import React, { useState, useEffect } from 'react';
import { useMoneyManager } from '../../context/MoneyManagerContext';
import type { MutualFund } from '../../types';
import { v4 as uuidv4 } from 'uuid';

interface MutualFundFormProps {
    initialData?: MutualFund;
    onClose: () => void;
}

export const MutualFundForm: React.FC<MutualFundFormProps> = ({ initialData, onClose }) => {
    const { addInvestment, updateInvestment } = useMoneyManager();
    const [formData, setFormData] = useState<Partial<MutualFund>>({
        fundName: '',
        units: 0,
        nav: 0,
        purchaseDate: new Date().toISOString().split('T')[0],
    });

    useEffect(() => {
        if (initialData) {
            setFormData(initialData);
        }
    }, [initialData]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!formData.fundName || !formData.units || !formData.nav) return;

        const data: MutualFund = {
            id: initialData ? initialData.id : uuidv4(),
            type: 'MutualFund',
            fundName: formData.fundName,
            units: Number(formData.units),
            nav: Number(formData.nav),
            purchaseDate: formData.purchaseDate || new Date().toISOString().split('T')[0],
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
                <label className="block text-sm font-medium text-gray-700">Fund Name</label>
                <input
                    type="text"
                    name="fundName"
                    value={formData.fundName}
                    onChange={handleChange}
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 bg-gray-50 p-2 sm:text-sm border"
                    required
                />
            </div>
            <div className="grid grid-cols-2 gap-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700">Units Held</label>
                    <input
                        type="number"
                        name="units"
                        value={formData.units}
                        onChange={handleChange}
                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 bg-gray-50 p-2 sm:text-sm border"
                        required
                        min="0"
                        step="0.01"
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700">NAV (Current)</label>
                    <input
                        type="number"
                        name="nav"
                        value={formData.nav}
                        onChange={handleChange}
                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 bg-gray-50 p-2 sm:text-sm border"
                        required
                        min="0"
                        step="0.01"
                    />
                </div>
            </div>
            <div>
                <label className="block text-sm font-medium text-gray-700">Purchase Date</label>
                <input
                    type="date"
                    name="purchaseDate"
                    value={formData.purchaseDate}
                    onChange={handleChange}
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 bg-gray-50 p-2 sm:text-sm border"
                />
            </div>
            <div className="flex justify-end gap-3 mt-6">
                <button type="button" onClick={onClose} className="px-4 py-2 border rounded-md hover:bg-gray-50">Cancel</button>
                <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700">Save</button>
            </div>
        </form>
    );
};
