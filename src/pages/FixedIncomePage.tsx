import React, { useState } from 'react';
import { FDRList } from '../components/fixed-income/FDRList';
import { DPSList } from '../components/fixed-income/DPSList';
import { SanchaypatraList } from '../components/fixed-income/SanchaypatraList';
import clsx from 'clsx';
import { Landmark, PiggyBank, ShieldCheck } from 'lucide-react';

export const FixedIncomePage: React.FC = () => {
    const [activeTab, setActiveTab] = useState<'fdr' | 'dps' | 'sanchay'>('fdr');

    const tabs = [
        { id: 'fdr', label: 'FDR', icon: Landmark },
        { id: 'dps', label: 'DPS', icon: PiggyBank },
        { id: 'sanchay', label: 'Sanchaypatra', icon: ShieldCheck },
    ] as const;

    return (
        <div className="space-y-6">
            <div>
                <h2 className="text-3xl font-bold text-gray-800">Fixed Income</h2>
                <p className="text-gray-500 mt-1">Manage your fixed deposits and savings certificates</p>
            </div>

            <div className="border-b border-gray-200">
                <nav className="-mb-px flex space-x-8">
                    {tabs.map((tab) => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={clsx(
                                'whitespace-nowrap pb-4 px-1 border-b-2 font-medium text-sm flex items-center gap-2 transition-colors',
                                activeTab === tab.id
                                    ? 'border-blue-500 text-blue-600'
                                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                            )}
                        >
                            <tab.icon size={18} />
                            {tab.label}
                        </button>
                    ))}
                </nav>
            </div>

            <div className="mt-6">
                {activeTab === 'fdr' && <FDRList />}
                {activeTab === 'dps' && <DPSList />}
                {activeTab === 'sanchay' && <SanchaypatraList />}
            </div>
        </div>
    );
};
