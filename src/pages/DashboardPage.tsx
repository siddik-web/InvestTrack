import React from 'react';
import { SummaryCards } from '../components/dashboard/SummaryCards';
import { AllocationChart } from '../components/dashboard/AllocationChart';
import { HistoryChart } from '../components/dashboard/HistoryChart';

export const DashboardPage: React.FC = () => {
    const currentDate = new Date().toLocaleDateString('en-GB', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
    });

    return (
        <div className="space-y-8">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h2 className="text-3xl font-bold text-gray-800">Dashboard</h2>
                    <p className="text-gray-500 mt-1">{currentDate}</p>
                </div>
                {/* Actions like "Add Investment" generic button could go here */}
            </div>

            <SummaryCards />

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2">
                    {/* Recent Activity or History Chart could go here */}
                    <HistoryChart />
                </div>
                <div>
                    <AllocationChart />
                </div>
            </div>
        </div>
    );
};
