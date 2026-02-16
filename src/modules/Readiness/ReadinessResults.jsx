import React, { useEffect, useState, useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getAnalysisById, CATEGORY_LABELS } from '../../utils/analyzer';
import {
    CheckCircle,
    Clock,
    ListChecks,
    HelpCircle,
    ChevronLeft,
    Download,
    Copy,
    Check,
    Building2,
    Map as MapIcon,
    Info,
    Factory,
    ArrowLeft
} from 'lucide-react';
import { cn } from '../../utils/utils';

const Card = ({ children, className }) => (
    <div className={cn("glass-card overflow-hidden", className)}>{children}</div>
);

const ReadinessResults = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [data, setData] = useState(null);
    const [copiedSection, setCopiedSection] = useState(null);

    useEffect(() => {
        if (id) {
            const currentData = getAnalysisById(id);
            if (currentData) setData(currentData);
        }
    }, [id]);

    const weakSkills = useMemo(() => {
        if (!data) return [];
        const all = Object.values(data.extractedSkills).flat();
        return all.slice(0, 3); // Simplified for this demo
    }, [data]);

    const handleCopy = (text, section) => {
        navigator.clipboard.writeText(text);
        setCopiedSection(section);
        setTimeout(() => setCopiedSection(null), 2000);
    };

    if (!data) return <div className="p-20 text-center">Loading Analysis...</div>;

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-20">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                    <button onClick={() => navigate('/readiness')} className="p-2 bg-white border border-surface-200 rounded-xl hover:bg-surface-50 transition-colors">
                        <ArrowLeft className="w-5 h-5 text-surface-600" />
                    </button>
                    <div>
                        <h1 className="text-3xl font-serif font-bold text-surface-900 italic tracking-tight">{data.company}</h1>
                        <p className="text-surface-500 font-medium">{data.role} • Readiness Confidence: <span className="text-brand-600 font-bold">{data.finalScore}%</span></p>
                    </div>
                </div>
                <div className="flex gap-2">
                    <button className="btn-secondary flex items-center gap-2 text-xs">
                        <Download className="w-4 h-4" /> Export Report
                    </button>
                    <button className="btn-primary flex items-center gap-2 text-xs">
                        <Copy className="w-4 h-4" /> Share Access
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Intel Card */}
                <Card className="p-6 border-l-4 border-brand-500">
                    <div className="flex items-center gap-2 text-lg font-serif font-bold text-surface-900 mb-6 italic">
                        <Building2 className="text-brand-600 w-5 h-5" /> Company Intelligence
                    </div>
                    <div className="space-y-4">
                        <div className="flex items-start gap-3">
                            <Factory size={16} className="mt-1 text-surface-400" />
                            <div>
                                <p className="text-[10px] uppercase font-bold text-surface-400 tracking-widest">Industry Segment</p>
                                <p className="text-sm font-bold text-surface-700">{data.companyIntel?.industry || 'Technology'}</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-3">
                            <Building2 size={16} className="mt-1 text-surface-400" />
                            <div>
                                <p className="text-[10px] uppercase font-bold text-surface-400 tracking-widest">Operation Scale</p>
                                <p className="text-sm font-bold text-surface-700">{data.companyIntel?.size || 'Enterprise'}</p>
                            </div>
                        </div>
                        <div className="pt-4 border-t border-surface-100 flex items-start gap-3">
                            <div className="w-1 h-full bg-brand-200" />
                            <div>
                                <p className="text-[10px] uppercase font-bold text-brand-600 mb-1 tracking-widest">Foundational Focus</p>
                                <p className="text-xs text-surface-500 font-medium leading-relaxed italic">"{data.companyIntel?.focus}"</p>
                            </div>
                        </div>
                    </div>
                </Card>

                {/* Round Mapping */}
                <Card className="lg:col-span-2 p-8">
                    <div className="flex items-center gap-2 text-lg font-serif font-bold text-surface-900 mb-8 italic">
                        <MapIcon className="text-brand-600 w-5 h-5" /> Recommended Prep Sequence
                    </div>
                    <div className="relative space-y-8 before:absolute before:inset-0 before:ml-5 before:-translate-x-px before:h-full before:w-0.5 before:bg-brand-100">
                        {data.roundMapping?.map((round, idx) => (
                            <div key={idx} className="relative flex items-start gap-6 group">
                                <div className="absolute left-0 w-10 h-10 flex items-center justify-center bg-white border-2 border-brand-200 rounded-full z-10 font-serif font-bold text-brand-600 group-hover:border-brand-600 group-hover:bg-brand-50 transition-all">
                                    {idx + 1}
                                </div>
                                <div className="ml-12">
                                    <div className="flex flex-col sm:flex-row sm:items-center gap-3 mb-1">
                                        <h4 className="text-sm font-bold text-surface-900">{round.roundTitle}</h4>
                                        <div className="flex gap-1">
                                            {round.focusAreas?.map(f => (
                                                <span key={f} className="text-[9px] uppercase font-bold text-brand-700 bg-brand-50 px-2 py-0.5 rounded-md border border-brand-100">{f}</span>
                                            ))}
                                        </div>
                                    </div>
                                    <p className="text-xs text-surface-500 italic leading-relaxed">{round.whyItMatters}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </Card>

                {/* Strategy Plan */}
                <Card className="lg:col-span-1 p-6 border-t-4 border-brand-600">
                    <div className="flex items-center gap-2 text-lg font-serif font-bold text-surface-900 mb-6 italic">
                        <Clock className="text-brand-600 w-5 h-5" /> 7-Day Sprint Plan
                    </div>
                    <div className="space-y-6 pt-2">
                        {data.plan7Days?.map((item, i) => (
                            <div key={i} className="space-y-3 relative pl-6">
                                <div className="absolute left-0 top-1 w-2 h-2 rounded-full border-2 border-brand-400 bg-white" />
                                <div className="text-[10px] font-bold text-brand-600 uppercase tracking-widest">{item.day} • {item.focus}</div>
                                <ul className="space-y-2">
                                    {item.tasks.map((task, j) => (
                                        <li key={j} className="text-[11px] font-medium text-surface-500 flex items-start gap-2">
                                            <div className="w-1 h-1 rounded-full bg-surface-300 mt-1.5" /> {task}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                </Card>

                {/* Interview Prep Bank */}
                <Card className="lg:col-span-2">
                    <div className="flex items-center justify-between p-6 border-b border-surface-100">
                        <div className="flex items-center gap-2 text-lg font-serif font-bold text-surface-900 italic">
                            <HelpCircle className="text-brand-600 w-5 h-5" /> Intelligence Bank
                        </div>
                        <button
                            onClick={() => handleCopy(data.questions.join('\n'), 'q')}
                            className="p-2 text-surface-400 hover:text-brand-600 transition-colors"
                        >
                            {copiedSection === 'q' ? <Check className="w-5 h-5 text-emerald-600" /> : <Copy className="w-5 h-5" />}
                        </button>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2">
                        {data.questions.map((q, i) => (
                            <div key={i} className="p-5 border-b md:even:border-l border-surface-100 flex gap-4 hover:bg-surface-50/50 transition-colors group">
                                <span className="font-serif font-bold text-brand-600 opacity-20 text-2xl leading-none group-hover:opacity-40">{i < 9 ? `0${i + 1}` : i + 1}</span>
                                <p className="text-[13px] font-medium text-surface-600 leading-relaxed">{q}</p>
                            </div>
                        ))}
                    </div>
                </Card>
            </div>
        </div>
    );
};

export default ReadinessResults;
