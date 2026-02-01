import React from 'react';
import { DataManagement } from '../components/settings/DataManagement';

export const SettingsPage: React.FC = () => {
    return (
        <div className="space-y-6">
            <div>
                <h2 className="text-3xl font-bold text-gray-800">Settings</h2>
                <p className="text-gray-500 mt-1">Manage application preferences and data</p>
            </div>

            <DataManagement />
        </div>
    );
};
