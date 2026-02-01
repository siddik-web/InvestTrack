import React from 'react';
import { Outlet } from 'react-router-dom';
import { Sidebar } from './Sidebar';

export const Layout: React.FC = () => {
    return (
        <div className="flex h-screen bg-gray-50 text-gray-900 font-sans overflow-hidden">
            <Sidebar />
            <div className="flex-1 flex flex-col h-screen overflow-hidden">
                {/* TopBar can go here if needed, for now just a spacer or title if per-page */}
                <main className="flex-1 overflow-y-auto bg-[#f8fafc] p-8">
                    <Outlet />
                </main>
            </div>
        </div>
    );
};
