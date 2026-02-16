import React from 'react';
import {
    Briefcase,
    FileText,
    CheckCircle2,
    TrendingUp,
    Clock,
    ArrowUpRight,
    Zap,
    Target,
    Sparkles
} from 'lucide-react';
import { clsx } from 'clsx';

const StatCard = ({ title, value, subtext, icon: Icon, trend, colorClass }) => (
    <div className="glass-card p-6 relative overflow-hidden group">
        <div className={clsx("absolute top-0 right-0 w-24 h-24 -mr-8 -mt-8 opacity-5 transition-transform group-hover:scale-110 group-hover:rotate-12", colorClass)}>
            <Icon className="w-full h-full" />
        </div>
        <div className="flex items-start justify-between">
            <div>
                <p className="text-[10px] uppercase font-bold tracking-widest text-surface-400 mb-1">{title}</p>
                <h4 className="text-3xl font-serif font-bold text-surface-900 italic">{value}</h4>
                <div className="flex items-center gap-2 mt-2">
                    {trend && <span className="text-emerald-600 text-[10px] font-bold flex items-center bg-emerald-50 px-1.5 py-0.5 rounded-md">+{trend}%</span>}
                    <span className="text-xs text-surface-500 font-medium">{subtext}</span>
                </div>
            </div>
            <div className={clsx("p-3 rounded-xl", colorClass + " bg-opacity-10")}>
                <Icon className={clsx("w-6 h-6", colorClass)} />
            </div>
        </div>
    </div>
);

const UniversalDashboard = () => {
    // Mock data representing the integrated system stats
    const stats = [
        { title: 'Market Reach', value: '42', subtext: 'Jobs Tracked', icon: Briefcase, trend: '12', colorClass: 'text-brand-500' },
        { title: 'Signal Strength', value: '84%', subtext: 'Resume Score', icon: FileText, trend: '5', colorClass: 'text-brand-600' },
        { title: 'Combat Ready', value: '72%', subtext: 'Avg Readiness', icon: CheckCircle2, trend: '8', colorClass: 'text-brand-700' },
        { title: 'Action Pulse', value: '15', subtext: 'Apps Transmitted', icon: Zap, trend: '2', colorClass: 'text-brand-800' },
    ];

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <div className="flex items-end justify-between">
                <div>
                    <h1 className="text-4xl font-serif font-bold text-surface-900 italic tracking-tight">System Overview</h1>
                    <p className="text-surface-500 font-medium mt-1">Unified perspective of your placement campaign.</p>
                </div>
                <div className="hidden md:flex items-center gap-2 bg-white px-4 py-2 rounded-xl border border-surface-200 shadow-sm">
                    <Clock className="w-4 h-4 text-surface-400" />
                    <span className="text-xs font-bold text-surface-500 uppercase tracking-widest">Active session: 04:22:15</span>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
                {stats.map((stat) => (
                    <StatCard key={stat.title} {...stat} />
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-8">
                    <div className="glass-card p-8 bg-surface-900 border-surface-800 relative overflow-hidden">
                        <div className="absolute top-0 right-0 p-8 opacity-10">
                            <Sparkles className="text-white w-32 h-32" />
                        </div>
                        <div className="relative z-10">
                            <h2 className="text-2xl font-serif font-bold text-white italic mb-2">Continue your ascent.</h2>
                            <p className="text-surface-400 text-sm max-w-md mb-8">Your profile signal is strong, but there are 3 critical gaps in your Resume relative to the latest market trends.</p>
                            <div className="flex flex-wrap gap-4">
                                <button className="px-6 py-3 bg-white text-surface-900 rounded-xl font-bold text-xs uppercase tracking-widest hover:bg-brand-50 transition-colors">Apply Optimizations</button>
                                <button className="px-6 py-3 bg-surface-800 text-white rounded-xl font-bold text-xs uppercase tracking-widest hover:bg-surface-700 transition-colors">View Deep Insights</button>
                            </div>
                        </div>
                    </div>

                    <div className="glass-card p-8">
                        <div className="flex items-center justify-between mb-8">
                            <h3 className="text-xl font-serif font-bold text-surface-900 italic flex items-center gap-3">
                                <TrendingUp className="text-brand-600" /> Recent Activity
                            </h3>
                            <button className="text-[10px] font-bold uppercase tracking-widest text-surface-400 hover:text-brand-600 transition-colors">Clear Logs</button>
                        </div>

                        <div className="space-y-6">
                            {[
                                { type: 'Application', msg: 'Transmitted to Atlassian (SDE-1)', time: '2h ago', status: 'In Play' },
                                { type: 'Optimization', msg: 'Resume signal improved to 84%', time: '5h ago', status: 'Success' },
                                { type: 'Analysis', msg: 'JD Scan complete for Google L3', time: 'Yesterday', status: 'Ready' },
                                { type: 'Intelligence', msg: 'New match matching 95% of profile', time: 'Yesterday', status: 'New' },
                            ].map((act, i) => (
                                <div key={i} className="flex items-center gap-4 group">
                                    <div className="w-2 h-2 rounded-full bg-brand-500 shrink-0 group-hover:scale-150 transition-transform"></div>
                                    <div className="flex-1 min-w-0">
                                        <p className="text-sm font-bold text-surface-900 truncate">{act.msg}</p>
                                        <p className="text-xs text-surface-400 flex items-center gap-2 mt-0.5">
                                            <span className="uppercase font-bold tracking-tighter text-[10px]">{act.type}</span>
                                            <span>•</span>
                                            <span>{act.time}</span>
                                        </p>
                                    </div>
                                    <div className="px-3 py-1 bg-surface-50 border border-surface-100 rounded-lg text-[9px] font-bold uppercase tracking-widest text-surface-500 group-hover:border-brand-100 group-hover:text-brand-600 transition-all">
                                        {act.status}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="space-y-8">
                    <div className="glass-card p-6">
                        <h3 className="text-sm font-bold text-surface-400 uppercase tracking-widest mb-6 flex items-center gap-2">
                            <Target className="text-brand-600" /> Goal Alignment
                        </h3>
                        <div className="space-y-6">
                            {[
                                { label: 'DSA Mastery', progress: 85, color: 'bg-brand-500' },
                                { label: 'System Design', progress: 40, color: 'bg-brand-600' },
                                { label: 'Project Portfolio', progress: 95, color: 'bg-brand-700' },
                                { label: 'HR Readiness', progress: 65, color: 'bg-brand-800' },
                            ].map((goal) => (
                                <div key={goal.label} className="space-y-2">
                                    <div className="flex justify-between text-[10px] font-bold uppercase tracking-tighter">
                                        <span className="text-surface-600">{goal.label}</span>
                                        <span className="text-surface-900">{goal.progress}%</span>
                                    </div>
                                    <div className="h-1.5 w-full bg-surface-100 rounded-full overflow-hidden">
                                        <div className={clsx("h-full transition-all duration-1000", goal.color)} style={{ width: `${goal.progress}%` }} />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="glass-card p-6 bg-brand-600 text-white group cursor-pointer overflow-hidden relative">
                        <div className="absolute bottom-0 right-0 -mr-4 -mb-4 opacity-10 transition-transform group-hover:scale-125">
                            <ArrowUpRight className="w-24 h-24" />
                        </div>
                        <h4 className="text-xs font-bold uppercase tracking-widest opacity-80 mb-2">Professional Upgrade</h4>
                        <p className="text-lg font-serif font-bold italic leading-tight mb-4">Unlock advanced AI analysis and priority support.</p>
                        <button className="text-[10px] font-bold uppercase tracking-widest px-4 py-2 bg-white/20 hover:bg-white text-white hover:text-brand-600 rounded-lg transition-all">
                            Go Pro Now
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default UniversalDashboard;
