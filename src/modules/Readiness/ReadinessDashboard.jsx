import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
    Radar, RadarChart, PolarGrid,
    PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer
} from 'recharts';
import {
    Calendar,
    ChevronRight,
    Clock,
    Search,
    Cpu,
    AlertTriangle,
    History,
    TrendingUp,
    Target
} from 'lucide-react';
import { analyzeJD, saveAnalysis, getHistory } from '../../utils/analyzer';

const skillData = [
    { subject: 'DSA', A: 75, fullMark: 100 },
    { subject: 'System Design', A: 60, fullMark: 100 },
    { subject: 'Communication', A: 80, fullMark: 100 },
    { subject: 'Resume', A: 85, fullMark: 100 },
    { subject: 'Aptitude', A: 70, fullMark: 100 },
];

const ReadinessDashboard = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        company: '',
        role: '',
        jd: ''
    });
    const [analyzing, setAnalyzing] = useState(false);

    const history = getHistory();

    const handleAnalyze = (e) => {
        e.preventDefault();
        if (!formData.jd || formData.jd.length < 10) return;

        setAnalyzing(true);
        setTimeout(() => {
            const results = analyzeJD(formData.company, formData.role, formData.jd);
            saveAnalysis(results);
            setAnalyzing(false);
            navigate(`/readiness/results/${results.id}`);
        }, 1500);
    };

    return (
        <div className="space-y-8 animate-in fade-in duration-700">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-serif font-bold text-surface-900 italic">Readiness Intelligence</h1>
                    <p className="text-surface-500 font-medium">Decode job descriptions and generate 7-day tactical roadmaps.</p>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Main Action Area */}
                <div className="lg:col-span-2 space-y-6">
                    <div className="glass-card p-8">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="w-10 h-10 rounded-xl bg-brand-50 flex items-center justify-center text-brand-600 border border-brand-100 italic font-bold">JD</div>
                            <div>
                                <h3 className="text-lg font-serif font-bold text-surface-900 leading-none">New Requirement Scan</h3>
                                <p className="text-xs text-surface-400 mt-1 uppercase font-bold tracking-widest">Input technical parameters</p>
                            </div>
                        </div>

                        <form onSubmit={handleAnalyze} className="space-y-6">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-left">
                                <div className="space-y-1.5">
                                    <label className="text-[10px] font-bold uppercase tracking-widest text-surface-400 ml-1">Company</label>
                                    <input
                                        type="text"
                                        placeholder="e.g. Google, Atlassian"
                                        className="w-full px-4 py-3 bg-surface-50 border border-surface-100 rounded-xl text-sm focus:bg-white focus:border-brand-500/30 transition-all font-medium text-surface-700"
                                        value={formData.company}
                                        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                                    />
                                </div>
                                <div className="space-y-1.5">
                                    <label className="text-[10px] font-bold uppercase tracking-widest text-surface-400 ml-1">Target Role</label>
                                    <input
                                        type="text"
                                        placeholder="e.g. SDE-1"
                                        className="w-full px-4 py-3 bg-surface-50 border border-surface-100 rounded-xl text-sm focus:bg-white focus:border-brand-500/30 transition-all font-medium text-surface-700"
                                        value={formData.role}
                                        onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                                    />
                                </div>
                            </div>
                            <div className="space-y-1.5 text-left">
                                <label className="text-[10px] font-bold uppercase tracking-widest text-surface-400 ml-1">Raw Job Description</label>
                                <textarea
                                    rows="8"
                                    placeholder="Paste the full job posting content here for deep analysis..."
                                    className="w-full p-4 bg-surface-50 border border-surface-100 rounded-2xl text-sm outline-none transition-all resize-none focus:bg-white focus:border-brand-500/30 font-medium text-surface-600"
                                    value={formData.jd}
                                    required
                                    onChange={(e) => setFormData({ ...formData, jd: e.target.value })}
                                ></textarea>
                            </div>
                            <button
                                type="submit"
                                disabled={analyzing || formData.jd.length < 5}
                                className="w-full btn-primary h-14 text-sm tracking-widest flex items-center justify-center gap-3"
                            >
                                {analyzing ? (
                                    <>
                                        <Cpu className="w-5 h-5 animate-spin" /> EXECUTING ANALYSIS PIPELINE...
                                    </>
                                ) : (
                                    <>GENERATE PERSHOALIZED ROADMAP</>
                                )}
                            </button>
                        </form>
                    </div>

                    <div className="glass-card p-6">
                        <div className="flex items-center justify-between mb-6">
                            <h3 className="text-lg font-serif font-bold text-surface-900 italic">Historical Analysis</h3>
                            <button className="text-xs font-bold text-brand-600 uppercase tracking-widest flex items-center gap-1">
                                Full History <History size={14} />
                            </button>
                        </div>
                        <div className="space-y-3">
                            {history.length > 0 ? history.slice(0, 3).map((h) => (
                                <div key={h.id} onClick={() => navigate(`/readiness/results/${h.id}`)} className="flex items-center justify-between p-4 bg-surface-50 rounded-xl border border-surface-100 hover:border-brand-200 hover:bg-white transition-all cursor-pointer group">
                                    <div className="flex items-center gap-4">
                                        <div className="w-10 h-10 rounded-lg bg-white border border-surface-200 flex items-center justify-center text-surface-400 font-bold italic group-hover:text-brand-600 group-hover:border-brand-100 transition-colors">
                                            {h.company.charAt(0)}
                                        </div>
                                        <div>
                                            <p className="font-bold text-surface-900 group-hover:text-brand-600 transition-colors">{h.company}</p>
                                            <p className="text-xs text-surface-500">{h.role} • Readiness: {h.finalScore}%</p>
                                        </div>
                                    </div>
                                    <ChevronRight className="w-5 h-5 text-surface-300 group-hover:text-brand-600 group-hover:translate-x-1 transition-all" />
                                </div>
                            )) : (
                                <p className="text-center py-10 text-surface-400 text-sm italic">No previous scans found.</p>
                            )}
                        </div>
                    </div>
                </div>

                {/* Side Stats */}
                <div className="space-y-6">
                    <div className="glass-card p-8 flex flex-col items-center">
                        <div className="relative w-40 h-40 mb-6 flex items-center justify-center">
                            <svg className="w-full h-full transform -rotate-90">
                                <circle cx="80" cy="80" r="72" stroke="#f1f5f9" strokeWidth="12" fill="transparent" />
                                <circle
                                    cx="80"
                                    cy="80"
                                    r="72"
                                    stroke="currentColor"
                                    className="text-brand-600"
                                    strokeWidth="12"
                                    fill="transparent"
                                    strokeDasharray={2 * Math.PI * 72}
                                    strokeDashoffset={2 * Math.PI * 72 * (1 - 72 / 100)}
                                    strokeLinecap="round"
                                />
                            </svg>
                            <div className="absolute inset-0 flex flex-col items-center justify-center">
                                <span className="text-5xl font-serif font-bold text-surface-900">72</span>
                                <span className="text-[10px] font-bold text-surface-400 uppercase tracking-widest mt-1">Agg Readiness</span>
                            </div>
                        </div>
                        <h4 className="text-lg font-serif font-bold text-surface-900 italic">Competitive Edge</h4>
                        <p className="text-center text-xs text-surface-500 mt-2 px-4">Your current profile status relative to elite tech benchmarks.</p>
                    </div>

                    <div className="glass-card p-6 aspect-square">
                        <h4 className="text-sm font-bold text-surface-400 uppercase tracking-widest mb-4 flex items-center gap-2">
                            <Target size={16} /> Radar View
                        </h4>
                        <div className="h-[calc(100%-2rem)]">
                            <ResponsiveContainer width="100%" height="100%">
                                <RadarChart cx="50%" cy="50%" outerRadius="70%" data={skillData}>
                                    <PolarGrid stroke="#e2e8f0" />
                                    <PolarAngleAxis dataKey="subject" tick={{ fill: '#64748b', fontSize: 10, fontWeight: 600 }} />
                                    <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                                    <Radar
                                        name="Level"
                                        dataKey="A"
                                        stroke="#0ea5e9"
                                        fill="#0ea5e9"
                                        fillOpacity={0.4}
                                    />
                                </RadarChart>
                            </ResponsiveContainer>
                        </div>
                    </div>

                    <div className="glass-card p-6">
                        <div className="flex items-center gap-3 mb-4">
                            <div className="p-2 bg-brand-50 text-brand-600 rounded-lg">
                                <TrendingUp size={18} />
                            </div>
                            <h4 className="text-sm font-bold text-surface-900 uppercase tracking-widest">Growth Weekly</h4>
                        </div>
                        <div className="flex gap-2 justify-between">
                            {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((day, i) => (
                                <div key={i} className={clsx(
                                    "w-9 h-9 flex items-center justify-center text-[10px] font-bold rounded-lg border transition-all",
                                    i < 4 ? "bg-brand-600 text-white border-brand-600 shadow-sm scale-105" : "text-surface-300 border-surface-100 bg-white"
                                )}>
                                    {day}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ReadinessDashboard;
