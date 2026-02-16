import React, { useState } from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import {
    LayoutDashboard,
    Briefcase,
    FileText,
    CheckCircle2,
    Settings,
    Bell,
    Search,
    Menu,
    X,
    User
} from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs) {
    return twMerge(clsx(inputs));
}

const Sidebar = ({ isOpen, toggle }) => {
    const navItems = [
        { name: 'Dashboard', icon: LayoutDashboard, path: '/' },
        { name: 'Job Tracker', icon: Briefcase, path: '/jobs' },
        { name: 'Resume Builder', icon: FileText, path: '/resume' },
        { name: 'Readiness Prof.', icon: CheckCircle2, path: '/readiness' },
    ];

    return (
        <aside className={cn(
            "fixed inset-y-0 left-0 z-50 w-64 bg-surface-100 border-r border-surface-200 transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:inset-0",
            !isOpen && "-translate-x-full"
        )}>
            <div className="flex flex-col h-full p-4">
                <div className="flex items-center gap-3 px-2 mb-8 mt-2">
                    <div className="w-8 h-8 bg-brand-600 rounded-lg flex items-center justify-center text-white font-bold italic">K</div>
                    <span className="text-xl font-serif font-bold text-surface-900">KodNest Saas</span>
                </div>

                <nav className="flex-1 space-y-1">
                    {navItems.map((item) => (
                        <NavLink
                            key={item.name}
                            to={item.path}
                            className={({ isActive }) => cn(
                                "sidebar-link",
                                isActive && "active"
                            )}
                        >
                            <item.icon className="w-5 h-5" />
                            <span>{item.name}</span>
                        </NavLink>
                    ))}
                </nav>

                <div className="pt-4 border-t border-surface-200">
                    <NavLink to="/settings" className={({ isActive }) => cn("sidebar-link", isActive && "active")}>
                        <Settings className="w-5 h-5" />
                        <span>Settings</span>
                    </NavLink>
                    <div className="flex items-center gap-3 px-4 py-3 mt-2 rounded-lg bg-surface-200/50">
                        <div className="w-8 h-8 rounded-full bg-brand-200 flex items-center justify-center text-brand-700">
                            <User className="w-5 h-5" />
                        </div>
                        <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium text-surface-900 truncate">Premium User</p>
                            <p className="text-xs text-surface-500 truncate">fresher@kodnest.com</p>
                        </div>
                    </div>
                </div>
            </div>
        </aside>
    );
};

const TopBar = ({ toggleSidebar }) => {
    return (
        <header className="h-16 border-b border-surface-200 bg-white/50 backdrop-blur-md flex items-center justify-between px-4 lg:px-8">
            <div className="flex items-center gap-4">
                <button onClick={toggleSidebar} className="lg:hidden p-2 text-surface-600 hover:bg-surface-100 rounded-lg">
                    <Menu className="w-6 h-6" />
                </button>
                <div className="relative hidden md:block">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-surface-400" />
                    <input
                        type="text"
                        placeholder="Search resources..."
                        className="pl-10 pr-4 py-2 bg-surface-100 border-transparent focus:bg-white focus:border-brand-500 focus:ring-4 focus:ring-brand-500/10 rounded-xl text-sm transition-all"
                    />
                </div>
            </div>

            <div className="flex items-center gap-2">
                <button className="p-2 text-surface-600 hover:bg-surface-100 rounded-lg relative">
                    <Bell className="w-5 h-5" />
                    <span className="absolute top-2 right-2 w-2 h-2 bg-brand-600 rounded-full border-2 border-white"></span>
                </button>
                <div className="h-8 w-px bg-surface-200 mx-2"></div>
                <button className="btn-primary flex items-center gap-2 text-sm">
                    <span>Upgrade to Pro</span>
                </button>
            </div>
        </header>
    );
};

const Layout = () => {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    return (
        <div className="flex h-screen overflow-hidden bg-surface-50">
            <Sidebar isOpen={isSidebarOpen} toggle={() => setIsSidebarOpen(!isSidebarOpen)} />

            {/* Overlay */}
            {isSidebarOpen && (
                <div
                    className="fixed inset-0 z-40 bg-surface-900/20 backdrop-blur-sm lg:hidden"
                    onClick={() => setIsSidebarOpen(false)}
                />
            )}

            <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
                <TopBar toggleSidebar={() => setIsSidebarOpen(true)} />
                <main className="flex-1 overflow-y-auto p-4 lg:p-8">
                    <Outlet />
                </main>
            </div>
        </div>
    );
};

export default Layout;
