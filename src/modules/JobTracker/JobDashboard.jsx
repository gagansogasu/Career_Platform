import React, { useState, useEffect, useMemo } from 'react';
import {
    Search as SearchIcon,
    MapPin,
    Briefcase as BriefcaseIcon,
    DollarSign,
    Star,
    ExternalLink,
    Filter,
    CheckCircle,
    XCircle,
    Clock,
    ChevronRight
} from 'lucide-react';
import { clsx } from 'clsx';

const JobDashboard = () => {
    const [jobs, setJobs] = useState([]);
    const [preferences, setPreferences] = useState(() => {
        const saved = localStorage.getItem('jobTrackerPreferences');
        return saved ? JSON.parse(saved) : null;
    });
    const [savedJobIds, setSavedJobIds] = useState(() => {
        const saved = localStorage.getItem('savedJobs');
        return saved ? JSON.parse(saved) : [];
    });
    const [jobStatuses, setJobStatuses] = useState(() => {
        const saved = localStorage.getItem('jobTrackerStatus');
        return saved ? JSON.parse(saved) : {};
    });

    const [search, setSearch] = useState('');
    const [filterLoc, setFilterLoc] = useState('');
    const [filterMode, setFilterMode] = useState('');
    const [filterStatus, setFilterStatus] = useState('');
    const [sortBy, setSortBy] = useState('latest');
    const [showOnlyMatches, setShowOnlyMatches] = useState(false);

    useEffect(() => {
        fetch('/jobs.json')
            .then(res => res.json())
            .then(data => setJobs(data))
            .catch(err => console.error("Failed to fetch jobs", err));
    }, []);

    const calculateMatchScore = (job) => {
        if (!preferences) return 0;
        let score = 0;
        const keywords = (preferences.roleKeywords || "").toLowerCase().split(',').map(k => k.trim()).filter(k => k);
        const title = job.title.toLowerCase();
        const desc = (job.description || "").toLowerCase();

        if (keywords.some(k => title.includes(k))) score += 25;
        else if (keywords.some(k => desc.includes(k))) score += 15;

        if ((preferences.preferredLocations || []).includes(job.location)) score += 15;
        if ((preferences.preferredMode || []).includes(job.mode)) score += 10;
        if (job.experience === preferences.experienceLevel) score += 10;

        const userSkills = (preferences.skills || "").toLowerCase().split(',').map(k => k.trim()).filter(k => k);
        const jobSkills = (job.skills || []).map(s => s.toLowerCase());
        if (userSkills.some(s => jobSkills.includes(s))) score += 15;

        if (job.postedDaysAgo <= 2) score += 5;
        if (job.source === 'LinkedIn') score += 5;

        return Math.min(100, score);
    };

    const filteredJobs = useMemo(() => {
        return jobs
            .map(j => ({
                ...j,
                matchScore: calculateMatchScore(j),
                status: jobStatuses[j.id] || 'Not Applied'
            }))
            .filter(job => {
                const matchesSearch = job.title.toLowerCase().includes(search.toLowerCase()) ||
                    job.company.toLowerCase().includes(search.toLowerCase());
                const matchesLoc = !filterLoc || job.location === filterLoc;
                const matchesMode = !filterMode || job.mode === filterMode;
                const matchesStatus = !filterStatus || job.status === filterStatus;
                const matchesThreshold = !showOnlyMatches || !preferences || job.matchScore >= (preferences.minMatchScore || 0);
                return matchesSearch && matchesLoc && matchesMode && matchesStatus && matchesThreshold;
            })
            .sort((a, b) => {
                if (sortBy === 'score') return b.matchScore - a.matchScore;
                if (sortBy === 'salary') {
                    const getVal = (s) => parseInt(s.match(/(\d+)/)?.[1] || 0);
                    return getVal(b.salaryRange) - getVal(a.salaryRange);
                }
                return a.postedDaysAgo - b.postedDaysAgo;
            });
    }, [jobs, search, filterLoc, filterMode, filterStatus, sortBy, showOnlyMatches, preferences, jobStatuses]);

    const toggleSave = (id) => {
        const newSaved = savedJobIds.includes(id)
            ? savedJobIds.filter(sid => sid !== id)
            : [...savedJobIds, id];
        setSavedJobIds(newSaved);
        localStorage.setItem('savedJobs', JSON.stringify(newSaved));
    };

    const updateStatus = (id, status) => {
        const newStatuses = { ...jobStatuses, [id]: status };
        setJobStatuses(newStatuses);
        localStorage.setItem('jobTrackerStatus', JSON.stringify(newStatuses));
    };

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-serif font-bold text-surface-900 italic">Personalized Discovery</h1>
                    <p className="text-surface-600 mt-1">High-intent job opportunities from across the web.</p>
                </div>
                <div className="flex items-center gap-2">
                    {!preferences && (
                        <div className="bg-amber-50 border border-amber-200 text-amber-800 px-4 py-2 rounded-lg text-sm flex items-center gap-2 animate-pulse">
                            <Star className="w-4 h-4" />
                            <span>Set preferences to see match scores</span>
                        </div>
                    )}
                </div>
            </div>

            {/* Filters */}
            <div className="glass-card p-4 space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-6 gap-3">
                    <div className="relative">
                        <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-surface-400" />
                        <input
                            type="text"
                            placeholder="Title, company..."
                            className="w-full pl-9 pr-3 py-2 bg-surface-50 border border-surface-200 rounded-lg text-sm focus:ring-2 focus:ring-brand-500/20"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </div>
                    <select
                        className="bg-surface-50 border border-surface-200 rounded-lg py-2 px-3 text-sm"
                        value={filterLoc}
                        onChange={(e) => setFilterLoc(e.target.value)}
                    >
                        <option value="">All Locations</option>
                        <option value="Bangalore">Bangalore</option>
                        <option value="Remote">Remote</option>
                        <option value="Mumbai">Mumbai</option>
                        <option value="Chennai">Chennai</option>
                    </select>
                    <select
                        className="bg-surface-50 border border-surface-200 rounded-lg py-2 px-3 text-sm"
                        value={filterMode}
                        onChange={(e) => setFilterMode(e.target.value)}
                    >
                        <option value="">Any Mode</option>
                        <option value="Remote">Remote</option>
                        <option value="Hybrid">Hybrid</option>
                        <option value="Onsite">Onsite</option>
                    </select>
                    <select
                        className="bg-surface-50 border border-surface-200 rounded-lg py-2 px-3 text-sm"
                        value={filterStatus}
                        onChange={(e) => setFilterStatus(e.target.value)}
                    >
                        <option value="">All Statuses</option>
                        <option value="Not Applied">Not Applied</option>
                        <option value="Applied">Applied</option>
                        <option value="Rejected">Rejected</option>
                        <option value="Selected">Selected</option>
                    </select>
                    <select
                        className="bg-surface-50 border border-surface-200 rounded-lg py-2 px-3 text-sm"
                        value={sortBy}
                        onChange={(e) => setSortBy(e.target.value)}
                    >
                        <option value="latest">Latest</option>
                        <option value="score">Match Score</option>
                        <option value="salary">Salary</option>
                    </select>
                    <label className="flex items-center gap-2 cursor-pointer select-none border border-surface-200 rounded-lg px-3 py-2 bg-surface-50">
                        <input
                            type="checkbox"
                            checked={showOnlyMatches}
                            onChange={(e) => setShowOnlyMatches(e.target.checked)}
                            className="accent-brand-600"
                        />
                        <span className="text-sm font-medium">Matches only</span>
                    </label>
                </div>
            </div>

            {/* Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredJobs.map((job) => (
                    <div key={job.id} className="glass-card group hover:shadow-lg transition-all duration-300 overflow-hidden flex flex-col">
                        <div className="p-5 flex-1">
                            <div className="flex items-start justify-between mb-4">
                                <div className="flex-1 min-w-0">
                                    <h3 className="text-lg font-serif font-bold text-surface-900 truncate leading-tight group-hover:text-brand-600 transition-colors">
                                        {job.title}
                                    </h3>
                                    <p className="text-surface-500 font-medium text-sm mt-0.5">{job.company}</p>
                                </div>
                                {preferences && (
                                    <div className={clsx(
                                        "text-xs font-bold px-2 py-1 rounded-full border shrink-0",
                                        job.matchScore >= 80 ? "bg-emerald-50 border-emerald-200 text-emerald-700" :
                                            job.matchScore >= 60 ? "bg-blue-50 border-blue-200 text-blue-700" :
                                                "bg-surface-50 border-surface-200 text-surface-600"
                                    )}>
                                        {job.matchScore}% Match
                                    </div>
                                )}
                            </div>

                            <div className="flex flex-wrap gap-2 mb-4">
                                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-surface-100/80 text-surface-600 text-xs font-medium">
                                    <MapPin className="w-3 h-3" /> {job.location}
                                </span>
                                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-surface-100/80 text-surface-600 text-xs font-medium">
                                    <BriefcaseIcon className="w-3 h-3" /> {job.mode}
                                </span>
                                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-surface-100/80 text-surface-600 text-xs font-medium">
                                    <DollarSign className="w-3 h-3 text-emerald-600" /> {job.salaryRange}
                                </span>
                                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-brand-50 text-brand-700 text-xs font-medium">
                                    {job.source}
                                </span>
                            </div>

                            <div className="flex flex-wrap gap-1 mb-4 opacity-70 group-hover:opacity-100 transition-opacity">
                                {job.skills.slice(0, 3).map(skill => (
                                    <span key={skill} className="px-2 py-0.5 rounded bg-surface-100 text-[10px] text-surface-500 uppercase tracking-wider font-bold">
                                        {skill}
                                    </span>
                                ))}
                                {job.skills.length > 3 && <span className="text-[10px] text-surface-400 font-bold">+{job.skills.length - 3}</span>}
                            </div>
                        </div>

                        <div className="px-5 py-4 bg-surface-50/80 border-t border-surface-100 flex items-center justify-between gap-3">
                            <select
                                className={clsx(
                                    "text-xs font-bold px-3 py-1.5 rounded-lg border focus:ring-2 focus:ring-brand-500/20",
                                    job.status === 'Applied' && "bg-blue-50 border-blue-200 text-blue-700",
                                    job.status === 'Rejected' && "bg-rose-50 border-rose-200 text-rose-700",
                                    job.status === 'Selected' && "bg-emerald-50 border-emerald-200 text-emerald-700",
                                    job.status === 'Not Applied' && "bg-white border-surface-200 text-surface-600"
                                )}
                                value={job.status}
                                onChange={(e) => updateStatus(job.id, e.target.value)}
                            >
                                <option value="Not Applied">Not Applied</option>
                                <option value="Applied">Applied</option>
                                <option value="Rejected">Rejected</option>
                                <option value="Selected">Selected</option>
                            </select>
                            <div className="flex items-center gap-2">
                                <button
                                    onClick={() => toggleSave(job.id)}
                                    className={clsx(
                                        "p-2 rounded-lg border transition-all",
                                        savedJobIds.includes(job.id) ? "border-brand-200 bg-brand-50 text-brand-600" : "border-surface-200 bg-white text-surface-400 hover:text-surface-600 hover:border-surface-300"
                                    )}
                                >
                                    <Star className={clsx("w-4 h-4", savedJobIds.includes(job.id) && "fill-current")} />
                                </button>
                                <a
                                    href={job.applyUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="btn-primary text-xs py-2 h-9 flex items-center"
                                >
                                    Apply <ExternalLink className="w-3 h-3 ml-2" />
                                </a>
                            </div>
                        </div>
                    </div>
                ))}
                {filteredJobs.length === 0 && (
                    <div className="col-span-full py-20 text-center glass-card">
                        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-surface-100 text-surface-400 mb-4">
                            <BriefcaseIcon className="w-8 h-8" />
                        </div>
                        <h3 className="text-xl font-bold text-surface-900">No matching jobs found</h3>
                        <p className="text-surface-500 mt-2">Try adjusting your filters or preference profile.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default JobDashboard;
