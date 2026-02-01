import React from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { LayoutDashboard, TrendingUp, HandCoins, Landmark, Wallet, Settings, LogOut } from 'lucide-react';
import clsx from 'clsx';

const navItems = [
    { name: 'Dashboard', to: '/', icon: LayoutDashboard },
    { name: 'Stocks', to: '/stocks', icon: TrendingUp },
    { name: 'Mutual Funds', to: '/mutual-funds', icon: HandCoins },
    { name: 'Fixed Income', to: '/fixed-income', icon: Landmark },
    { name: 'Cash', to: '/cash', icon: Wallet },
    { name: 'Settings', to: '/settings', icon: Settings },
];

export const Sidebar: React.FC = () => {
    const { logout } = useAuth();
    return (
        <div className="h-screen w-64 bg-gray-900 text-white flex flex-col shadow-xl">
            <div className="p-6 border-b border-gray-800">
                <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-teal-400 bg-clip-text text-transparent">
                    InvestTrack
                </h1>
            </div>

            <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
                {navItems.map((item) => (
                    <NavLink
                        key={item.name}
                        to={item.to}
                        className={({ isActive }) =>
                            clsx(
                                'flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group',
                                isActive
                                    ? 'bg-blue-600/20 text-blue-400 shadow-[0_0_15px_rgba(59,130,246,0.3)]'
                                    : 'text-gray-400 hover:bg-gray-800 hover:text-white'
                            )
                        }
                    >
                        <item.icon size={20} className="transition-transform group-hover:scale-110" />
                        <span className="font-medium">{item.name}</span>
                    </NavLink>
                ))}
            </nav>
            <div className="p-4 border-t border-gray-800 space-y-4">
                <button
                    onClick={logout}
                    className="flex w-full items-center gap-3 px-4 py-2 rounded-xl text-red-400 hover:bg-gray-800/50 transition-all duration-200"
                >
                    <LogOut size={20} />
                    <span className="font-medium">Sign Out</span>
                </button>
                <p className="text-xs text-gray-500 text-center">© 2026 InvestTrack</p>
            </div>
        </div>
    );
};
