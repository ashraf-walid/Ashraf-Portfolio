"use client";

import React, { useEffect, useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    Users,
    Globe,
    Smartphone,
    Clock,
    Monitor,
    RefreshCw,
    Search,
    LayoutGrid,
    MousePointerClick,
    TrendingUp,
    ExternalLink,
    Github,
    Mail,
    Award,
    Filter,
    X,
    Compass,
    ChevronDown,
    ChevronUp,
    Edit3
} from "lucide-react";

function getVisitorDisplayName(visitorId, profiles, fallbackKey) {
    if (visitorId && profiles[visitorId]?.displayName) {
        return profiles[visitorId].displayName;
    }
    if (fallbackKey && profiles[fallbackKey]?.displayName) {
        return profiles[fallbackKey].displayName;
    }
    if (visitorId) {
        return `Visitor ${visitorId.slice(0, 8)}`;
    }
    if (fallbackKey && fallbackKey.startsWith("ip:")) {
        return `Visitor (${fallbackKey.replace("ip:", "")})`;
    }
    return "Anonymous Visitor";
}

export default function VisitorsDashboard() {
    const [visits, setVisits] = useState([]);
    const [actions, setActions] = useState([]);
    const [visitorProfiles, setVisitorProfiles] = useState({});
    const [editingVisitorKey, setEditingVisitorKey] = useState(null);
    const [nameDraft, setNameDraft] = useState("");
    const [savingName, setSavingName] = useState(false);

    const [loading, setLoading] = useState(true);
    const [isRefreshing, setIsRefreshing] = useState(false);
    const [activeTab, setActiveTab] = useState("journey"); // "journey", "visits", "actions"
    const [viewMode, setViewMode] = useState("users"); // "users" or "timeline"
    const [displayStyle, setDisplayStyle] = useState("auto"); // "auto", "table", "cards"
    const [searchQuery, setSearchQuery] = useState("");
    const [deviceFilter, setDeviceFilter] = useState("all"); // "all", "mobile", "desktop"

    const fetchData = () => {
        setIsRefreshing(true);
        
        Promise.all([
            fetch("/api/visits").then((res) => res.json()),
            fetch("/api/actions").then((res) => res.json()),
            fetch("/api/visitorProfiles").then((res) => res.json())
        ])
            .then(([visitsData, actionsData, profilesData]) => {
                const profileMap = {};
                if (Array.isArray(profilesData)) {
                    profilesData.forEach((profile) => {
                        if (profile.visitorId) {
                            profileMap[profile.visitorId] = profile;
                        }
                    });
                }

                setVisits(Array.isArray(visitsData) ? visitsData : []);
                setActions(Array.isArray(actionsData) ? actionsData : []);
                setVisitorProfiles(profileMap);
                setLoading(false);
                setIsRefreshing(false);
            })
            .catch((error) => {
                console.error("Error fetching analytics data:", error);
                setLoading(false);
                setIsRefreshing(false);
            });
    };

    useEffect(() => {
        fetchData();
    }, []);

    async function saveVisitorName(visitorKey) {
        const displayName = nameDraft.trim();
        if (!visitorKey || !displayName) return;

        setSavingName(true);
        try {
            const response = await fetch("/api/visitorProfiles", {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ visitorId: visitorKey, displayName }),
            });

            const data = await response.json();
            if (!response.ok) throw new Error(data.error || "Failed to save name");

            setVisitorProfiles((current) => ({
                ...current,
                [visitorKey]: data,
            }));
            setEditingVisitorKey(null);
            setNameDraft("");
        } catch (error) {
            console.error("Error saving visitor name:", error);
        } finally {
            setSavingName(false);
        }
    }

    // Raw arrays
    const visitsArray = useMemo(() => (Array.isArray(visits) ? visits : []), [visits]);
    const actionsArray = useMemo(() => (Array.isArray(actions) ? actions : []), [actions]);

    // Filtered Visits
    const filteredVisits = useMemo(() => {
        return visitsArray.filter((visit) => {
            if (deviceFilter === "mobile" && visit.device?.type !== "mobile") return false;
            if (deviceFilter === "desktop" && visit.device?.type === "mobile") return false;

            if (!searchQuery.trim()) return true;
            const q = searchQuery.toLowerCase();
            const country = visit.geo?.country?.toLowerCase() || "";
            const city = visit.geo?.city?.toLowerCase() || "";
            const ip = visit.ip?.toLowerCase() || "";
            const visitorId = visit.visitorId?.toLowerCase() || "";
            const displayName = getVisitorDisplayName(visit.visitorId, visitorProfiles, visit.ip ? `ip:${visit.ip}` : null).toLowerCase();
            const browser = visit.browser?.name?.toLowerCase() || "";
            const os = visit.os?.name?.toLowerCase() || "";
            const referrer = visit.referrer?.toLowerCase() || "";

            return (
                country.includes(q) ||
                city.includes(q) ||
                ip.includes(q) ||
                visitorId.includes(q) ||
                displayName.includes(q) ||
                browser.includes(q) ||
                os.includes(q) ||
                referrer.includes(q)
            );
        });
    }, [visitsArray, searchQuery, deviceFilter, visitorProfiles]);

    // Filtered Actions
    const filteredActions = useMemo(() => {
        return actionsArray.filter((action) => {
            if (deviceFilter === "mobile" && action.device?.type !== "mobile") return false;
            if (deviceFilter === "desktop" && action.device?.type === "mobile") return false;

            if (!searchQuery.trim()) return true;
            const q = searchQuery.toLowerCase();
            const country = action.geo?.country?.toLowerCase() || "";
            const city = action.geo?.city?.toLowerCase() || "";
            const ip = action.ip?.toLowerCase() || "";
            const visitorId = action.visitorId?.toLowerCase() || "";
            const displayName = getVisitorDisplayName(action.visitorId, visitorProfiles, action.ip ? `ip:${action.ip}` : null).toLowerCase();
            const actionType = action.actionType?.toLowerCase() || "";
            const buttonLabel = action.buttonLabel?.toLowerCase() || "";
            const projectName = action.projectName?.toLowerCase() || "";

            return (
                country.includes(q) ||
                city.includes(q) ||
                ip.includes(q) ||
                visitorId.includes(q) ||
                displayName.includes(q) ||
                actionType.includes(q) ||
                buttonLabel.includes(q) ||
                projectName.includes(q)
            );
        });
    }, [actionsArray, searchQuery, deviceFilter, visitorProfiles]);

    // Calculate Visits Stats with visitorId fallback
    const uniqueVisitors = new Set(
        visitsArray.map((visit) => visit.visitorId || `ip:${visit.ip || "unknown"}`)
    ).size;
    
    const uniqueCountries = new Set(visitsArray.map(v => v.geo?.country).filter(Boolean)).size;
    const mobileUsers = visitsArray.filter(v => v.device?.type === "mobile").length;
    const desktopUsers = visitsArray.filter(v => !v.device?.type || v.device?.type === "desktop").length;

    // Calculate Actions Stats with visitorId fallback
    const totalClicks = actionsArray.length;
    const uniqueClickers = new Set(
        actionsArray.map((action) => action.visitorId || `ip:${action.ip || "unknown"}`)
    ).size;

    const liveDemoClicks = actionsArray.filter(a => a.actionType === "live_demo").length;
    const githubClicks = actionsArray.filter(a => a.actionType === "github" || a.actionType === "github_profile").length;

    // Most clicked project
    const projectClicks = {};
    actionsArray.forEach(action => {
        if (action.projectName) {
            projectClicks[action.projectName] = (projectClicks[action.projectName] || 0) + 1;
        }
    });
    const mostClickedProject = Object.entries(projectClicks).sort((a, b) => b[1] - a[1])[0];

    // Group actions by user with visitorId fallback
    const userActivities = useMemo(() => {
        const activities = {};
        filteredActions.forEach(action => {
            const userId = action.visitorId || `ip:${action.ip || "unknown"}`;
            if (!activities[userId]) {
                activities[userId] = {
                    userId,
                    visitorId: action.visitorId,
                    sessionId: action.sessionId,
                    ip: action.ip,
                    geo: action.geo,
                    device: action.device,
                    browser: action.browser,
                    os: action.os,
                    actions: [],
                    firstSeen: action.timestamp,
                    lastSeen: action.timestamp
                };
            }
            activities[userId].actions.push(action);
            
            if (new Date(action.timestamp) < new Date(activities[userId].firstSeen)) {
                activities[userId].firstSeen = action.timestamp;
            }
            if (new Date(action.timestamp) > new Date(activities[userId].lastSeen)) {
                activities[userId].lastSeen = action.timestamp;
            }
        });

        return Object.values(activities).sort((a, b) => 
            b.actions.length - a.actions.length
        );
    }, [filteredActions]);

    // Group Combined Visitor Journeys (1 entry per unique visitorId)
    const visitorJourneys = useMemo(() => {
        const journeys = {};

        // Process Visits
        filteredVisits.forEach((visit) => {
            const visitorKey = visit.visitorId || `ip:${visit.ip || "unknown"}`;
            if (!journeys[visitorKey]) {
                journeys[visitorKey] = {
                    visitorKey,
                    visitorId: visit.visitorId,
                    ip: visit.ip,
                    geo: visit.geo,
                    device: visit.device,
                    browser: visit.browser,
                    os: visit.os,
                    visits: [],
                    actions: [],
                    sessionsMap: {},
                    firstSeen: visit.timestamp,
                    lastSeen: visit.timestamp
                };
            }
            journeys[visitorKey].visits.push(visit);

            const sessionKey = visit.sessionId || "default_session";
            if (!journeys[visitorKey].sessionsMap[sessionKey]) {
                journeys[visitorKey].sessionsMap[sessionKey] = {
                    sessionId: visit.sessionId,
                    visits: [],
                    actions: [],
                    firstSeen: visit.timestamp,
                    lastSeen: visit.timestamp
                };
            }
            journeys[visitorKey].sessionsMap[sessionKey].visits.push(visit);

            if (new Date(visit.timestamp) < new Date(journeys[visitorKey].firstSeen)) {
                journeys[visitorKey].firstSeen = visit.timestamp;
            }
            if (new Date(visit.timestamp) > new Date(journeys[visitorKey].lastSeen)) {
                journeys[visitorKey].lastSeen = visit.timestamp;
            }
            if (new Date(visit.timestamp) < new Date(journeys[visitorKey].sessionsMap[sessionKey].firstSeen)) {
                journeys[visitorKey].sessionsMap[sessionKey].firstSeen = visit.timestamp;
            }
            if (new Date(visit.timestamp) > new Date(journeys[visitorKey].sessionsMap[sessionKey].lastSeen)) {
                journeys[visitorKey].sessionsMap[sessionKey].lastSeen = visit.timestamp;
            }
        });

        // Process Actions
        filteredActions.forEach((action) => {
            const visitorKey = action.visitorId || `ip:${action.ip || "unknown"}`;
            if (!journeys[visitorKey]) {
                journeys[visitorKey] = {
                    visitorKey,
                    visitorId: action.visitorId,
                    ip: action.ip,
                    geo: action.geo,
                    device: action.device,
                    browser: action.browser,
                    os: action.os,
                    visits: [],
                    actions: [],
                    sessionsMap: {},
                    firstSeen: action.timestamp,
                    lastSeen: action.timestamp
                };
            }
            journeys[visitorKey].actions.push(action);

            const sessionKey = action.sessionId || "default_session";
            if (!journeys[visitorKey].sessionsMap[sessionKey]) {
                journeys[visitorKey].sessionsMap[sessionKey] = {
                    sessionId: action.sessionId,
                    visits: [],
                    actions: [],
                    firstSeen: action.timestamp,
                    lastSeen: action.timestamp
                };
            }
            journeys[visitorKey].sessionsMap[sessionKey].actions.push(action);

            if (new Date(action.timestamp) < new Date(journeys[visitorKey].firstSeen)) {
                journeys[visitorKey].firstSeen = action.timestamp;
            }
            if (new Date(action.timestamp) > new Date(journeys[visitorKey].lastSeen)) {
                journeys[visitorKey].lastSeen = action.timestamp;
            }
            if (new Date(action.timestamp) < new Date(journeys[visitorKey].sessionsMap[sessionKey].firstSeen)) {
                journeys[visitorKey].sessionsMap[sessionKey].firstSeen = action.timestamp;
            }
            if (new Date(action.timestamp) > new Date(journeys[visitorKey].sessionsMap[sessionKey].lastSeen)) {
                journeys[visitorKey].sessionsMap[sessionKey].lastSeen = action.timestamp;
            }
        });

        return Object.values(journeys).map((visitor) => ({
            ...visitor,
            sessions: Object.values(visitor.sessionsMap).sort((a, b) => new Date(b.lastSeen) - new Date(a.lastSeen))
        })).sort((a, b) => new Date(b.lastSeen) - new Date(a.lastSeen));
    }, [filteredVisits, filteredActions]);

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.08 }
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-[#121212] flex items-center justify-center p-4">
                <div className="flex flex-col items-center gap-4 bg-[#1e1e1e]/60 p-8 rounded-3xl border border-white/5 backdrop-blur-xl">
                    <RefreshCw className="w-10 h-10 text-blue-500 animate-spin" />
                    <p className="text-gray-300 font-medium text-center animate-pulse">Loading analytics data...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[#121212] text-gray-200 p-3 sm:p-6 md:p-8 font-sans antialiased selection:bg-blue-500 selection:text-white">
            <div className="w-full max-w-7xl 2xl:max-w-[1600px] mx-auto space-y-5 sm:space-y-8">

                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-[#1e1e1e]/40 border border-white/5 p-4 sm:p-6 rounded-3xl backdrop-blur-xl">
                    <div>
                        <div className="flex items-center gap-3">
                            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-purple-400 to-pink-500 tracking-tight">
                                Analytics Dashboard
                            </h1>
                            <span className="flex h-2.5 w-2.5 relative">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
                            </span>
                        </div>
                        <p className="text-xs sm:text-sm text-gray-400 mt-1">
                            Anonymous visitor and interaction analytics
                        </p>
                    </div>

                    <button
                        onClick={fetchData}
                        disabled={isRefreshing}
                        className="flex items-center justify-center gap-2 px-4 py-2.5 bg-[#252525] hover:bg-[#303030] active:scale-95 border border-white/10 rounded-2xl text-xs sm:text-sm font-medium transition-all duration-300 shadow-md group w-full sm:w-auto"
                    >
                        <RefreshCw size={16} className={`text-blue-400 ${isRefreshing ? "animate-spin" : "group-hover:rotate-180 transition-transform duration-500"}`} />
                        <span>{isRefreshing ? "Refreshing..." : "Refresh Data"}</span>
                    </button>
                </div>

                {/* Controls Bar: Navigation Tabs + Filters */}
                <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4">
                    {/* Tab Switcher */}
                    <div className="grid grid-cols-3 sm:flex gap-1.5 sm:gap-2 bg-[#1e1e1e]/70 p-1.5 rounded-2xl border border-white/10 w-full lg:w-fit shadow-inner">
                        <button
                            onClick={() => setActiveTab("journey")}
                            className={`px-3 sm:px-5 py-2.5 rounded-xl font-semibold text-xs sm:text-sm transition-all duration-300 flex items-center justify-center gap-1.5 ${
                                activeTab === "journey"
                                    ? "bg-gradient-to-r from-emerald-600 to-teal-500 text-white shadow-lg shadow-emerald-500/25"
                                    : "text-gray-400 hover:text-white hover:bg-white/5"
                            }`}
                        >
                            <Compass size={16} />
                            <span>Visitor Journey ({visitorJourneys.length})</span>
                        </button>
                        <button
                            onClick={() => setActiveTab("visits")}
                            className={`px-3 sm:px-5 py-2.5 rounded-xl font-semibold text-xs sm:text-sm transition-all duration-300 flex items-center justify-center gap-1.5 ${
                                activeTab === "visits"
                                    ? "bg-gradient-to-r from-blue-600 to-blue-500 text-white shadow-lg shadow-blue-500/25"
                                    : "text-gray-400 hover:text-white hover:bg-white/5"
                            }`}
                        >
                            <Users size={16} />
                            <span>Visits ({visitsArray.length})</span>
                        </button>
                        <button
                            onClick={() => setActiveTab("actions")}
                            className={`px-3 sm:px-5 py-2.5 rounded-xl font-semibold text-xs sm:text-sm transition-all duration-300 flex items-center justify-center gap-1.5 ${
                                activeTab === "actions"
                                    ? "bg-gradient-to-r from-purple-600 to-purple-500 text-white shadow-lg shadow-purple-500/25"
                                    : "text-gray-400 hover:text-white hover:bg-white/5"
                            }`}
                        >
                            <MousePointerClick size={16} />
                            <span>Button Clicks ({actionsArray.length})</span>
                        </button>
                    </div>

                    {/* Filter and Search Bar */}
                    <div className="flex flex-wrap sm:flex-nowrap items-center gap-2 sm:gap-3 w-full lg:w-auto">
                        <div className="relative flex-1 sm:w-64 lg:w-72">
                            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" size={15} />
                            <input
                                type="text"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                placeholder="Search Visitor Name, ID, IP, country..."
                                className="w-full bg-[#1e1e1e]/80 border border-white/10 rounded-2xl pl-10 pr-8 py-2 text-xs sm:text-sm text-gray-200 placeholder:text-gray-500 focus:outline-none focus:border-blue-500/60 focus:ring-1 focus:ring-blue-500/60 transition-all"
                            />
                            {searchQuery && (
                                <button
                                    onClick={() => setSearchQuery("")}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white"
                                >
                                    <X size={14} />
                                </button>
                            )}
                        </div>

                        <div className="flex items-center gap-1 bg-[#1e1e1e]/80 border border-white/10 rounded-2xl p-1 text-xs">
                            <button
                                onClick={() => setDeviceFilter("all")}
                                className={`px-2.5 py-1.5 rounded-xl font-medium transition-all ${
                                    deviceFilter === "all" ? "bg-white/15 text-white" : "text-gray-400 hover:text-white"
                                }`}
                            >
                                All
                            </button>
                            <button
                                onClick={() => setDeviceFilter("desktop")}
                                className={`px-2.5 py-1.5 rounded-xl font-medium transition-all flex items-center gap-1 ${
                                    deviceFilter === "desktop" ? "bg-blue-500/20 text-blue-400 border border-blue-500/30" : "text-gray-400 hover:text-white"
                                }`}
                            >
                                <Monitor size={12} />
                                <span className="hidden xs:inline">Desktop</span>
                            </button>
                            <button
                                onClick={() => setDeviceFilter("mobile")}
                                className={`px-2.5 py-1.5 rounded-xl font-medium transition-all flex items-center gap-1 ${
                                    deviceFilter === "mobile" ? "bg-purple-500/20 text-purple-400 border border-purple-500/30" : "text-gray-400 hover:text-white"
                                }`}
                            >
                                <Smartphone size={12} />
                                <span className="hidden xs:inline">Mobile</span>
                            </button>
                        </div>
                    </div>
                </div>

                {/* Stats Grid */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                    className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4"
                >
                    <StatsCard
                        icon={<Users className="text-blue-400" size={22} />}
                        label="Unique Visitors"
                        value={uniqueVisitors}
                        subValue={`${visitsArray.length} total visits`}
                        accentColor="blue"
                    />
                    <StatsCard
                        icon={<MousePointerClick className="text-purple-400" size={22} />}
                        label="Unique Clickers"
                        value={uniqueClickers}
                        subValue={`${totalClicks} total clicks`}
                        accentColor="purple"
                    />
                    <StatsCard
                        icon={<Globe className="text-emerald-400" size={22} />}
                        label="Countries"
                        value={uniqueCountries}
                        subValue="Global Reach"
                        accentColor="emerald"
                    />
                    <StatsCard
                        icon={<Smartphone className="text-orange-400" size={22} />}
                        label="Mobile Share"
                        value={`${Math.round((mobileUsers / (visitsArray.length || 1)) * 100)}%`}
                        subValue={`${mobileUsers} mobile vs ${desktopUsers} desktop`}
                        accentColor="orange"
                    />
                </motion.div>

                {/* Visitor Journey Tab */}
                {activeTab === "journey" && (
                    <motion.div
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.15 }}
                        className="bg-[#1e1e1e]/60 backdrop-blur-xl border border-white/10 rounded-3xl overflow-hidden shadow-2xl"
                    >
                        <div className="p-4 sm:p-6 border-b border-white/5 flex items-center justify-between">
                            <div className="flex items-center gap-2.5">
                                <Compass size={20} className="text-emerald-400" />
                                <h3 className="text-base sm:text-lg font-bold text-white">Combined Visitor Journeys</h3>
                            </div>
                            <span className="text-xs text-gray-400 bg-white/5 px-3 py-1 rounded-full border border-white/5">
                                Showing {visitorJourneys.length} visitor sessions
                            </span>
                        </div>

                        <div className="divide-y divide-white/5">
                            {visitorJourneys.length === 0 ? (
                                <div className="p-12 text-center text-gray-400">
                                    <Filter size={32} className="mx-auto mb-2 opacity-50 text-emerald-400" />
                                    <p className="font-medium">No visitor journeys match your filter criteria</p>
                                </div>
                            ) : (
                                visitorJourneys.map((journey, idx) => (
                                    <VisitorJourneyCard
                                        key={idx}
                                        journey={journey}
                                        displayName={getVisitorDisplayName(journey.visitorId, visitorProfiles, journey.visitorKey)}
                                        isEditing={Boolean(editingVisitorKey && editingVisitorKey === journey.visitorKey)}
                                        nameDraft={nameDraft}
                                        savingName={savingName}
                                        onStartEdit={() => {
                                            setEditingVisitorKey(journey.visitorKey);
                                            setNameDraft(visitorProfiles[journey.visitorKey]?.displayName || visitorProfiles[journey.visitorId]?.displayName || "");
                                        }}
                                        onNameDraftChange={setNameDraft}
                                        onSaveName={() => saveVisitorName(journey.visitorKey)}
                                        onCancelEdit={() => {
                                            setEditingVisitorKey(null);
                                            setNameDraft("");
                                        }}
                                    />
                                ))
                            )}
                        </div>
                    </motion.div>
                )}

                {/* Visits List / Table Tab */}
                {activeTab === "visits" && (
                    <motion.div
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.15 }}
                        className="bg-[#1e1e1e]/60 backdrop-blur-xl border border-white/10 rounded-3xl overflow-hidden shadow-2xl"
                    >
                        <div className="p-4 sm:p-6 border-b border-white/5 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
                            <div className="flex items-center gap-2.5">
                                <LayoutGrid size={20} className="text-blue-400" />
                                <h3 className="text-base sm:text-lg font-bold text-white">Recent Visits Log</h3>
                            </div>

                            <div className="flex items-center justify-between w-full sm:w-auto gap-3 text-xs text-gray-400">
                                <span className="bg-white/5 px-3 py-1 rounded-full border border-white/5">
                                    Showing {filteredVisits.length} of {visitsArray.length} records
                                </span>

                                <div className="flex items-center bg-black/40 p-1 rounded-xl border border-white/5 md:hidden">
                                    <button
                                        onClick={() => setDisplayStyle("auto")}
                                        className={`px-2 py-1 rounded-lg text-xs transition-all ${
                                            displayStyle === "auto" ? "bg-blue-500 text-white" : "text-gray-400"
                                        }`}
                                    >
                                        Cards
                                    </button>
                                    <button
                                        onClick={() => setDisplayStyle("table")}
                                        className={`px-2 py-1 rounded-lg text-xs transition-all ${
                                            displayStyle === "table" ? "bg-blue-500 text-white" : "text-gray-400"
                                        }`}
                                    >
                                        Table
                                    </button>
                                </div>
                            </div>
                        </div>

                        {filteredVisits.length === 0 ? (
                            <div className="p-12 text-center text-gray-400">
                                <Filter size={32} className="mx-auto mb-2 opacity-50 text-blue-400" />
                                <p className="font-medium">No visits found matching your criteria</p>
                            </div>
                        ) : (
                            <>
                                {/* Mobile Cards View */}
                                <div className={`p-3 space-y-3 ${displayStyle === "table" ? "hidden" : "block md:hidden"}`}>
                                    {filteredVisits.map((visit, index) => (
                                        <div key={index} className="bg-[#181818] border border-white/5 rounded-2xl p-4 space-y-3">
                                            <div className="flex items-center justify-between">
                                                <div>
                                                    <p className="text-sm font-bold text-white">
                                                        {getVisitorDisplayName(visit.visitorId, visitorProfiles, visit.visitorKey || (visit.ip ? `ip:${visit.ip}` : null))}
                                                    </p>
                                                    <p className="text-xs text-gray-500">IP: {visit.ip || "Unknown"}</p>
                                                </div>
                                                <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium border ${
                                                    visit.device?.type === 'mobile'
                                                        ? 'bg-purple-500/10 text-purple-400 border-purple-500/20'
                                                        : 'bg-blue-500/10 text-blue-400 border-blue-500/20'
                                                }`}>
                                                    {visit.device?.type === 'mobile' ? <Smartphone size={11} /> : <Monitor size={11} />}
                                                    {visit.device?.type || "Desktop"}
                                                </span>
                                            </div>

                                            <div className="grid grid-cols-2 gap-2 text-xs pt-2 border-t border-white/5 text-gray-400">
                                                <div>
                                                    <span className="text-gray-500 block">Location:</span>
                                                    <span className="text-gray-200 flex items-center gap-1">
                                                        {getFlagEmoji(visit.geo?.country)} {visit.geo?.country || "Unknown"}
                                                    </span>
                                                </div>
                                                <div>
                                                    <span className="text-gray-500 block">Time:</span>
                                                    <span className="text-gray-200">
                                                        {new Date(visit.timestamp).toLocaleString(undefined, {
                                                            month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit'
                                                        })}
                                                    </span>
                                                </div>
                                            </div>

                                            {visit.referrer && visit.referrer !== "direct" && (
                                                <div className="text-xs pt-1 text-gray-400 truncate">
                                                    <span className="text-gray-500">Referrer: </span>
                                                    <span className="text-blue-400">{visit.referrer}</span>
                                                </div>
                                            )}
                                        </div>
                                    ))}
                                </div>

                                {/* Table View */}
                                <div className={`overflow-x-auto ${displayStyle === "table" ? "block" : "hidden md:block"}`}>
                                    <table className="w-full text-left border-collapse min-w-[700px]">
                                        <thead>
                                            <tr className="bg-white/5 text-gray-400 text-xs uppercase tracking-wider border-b border-white/5">
                                                <th className="p-4 font-medium">Visitor</th>
                                                <th className="p-4 font-medium">Time</th>
                                                <th className="p-4 font-medium">Location</th>
                                                <th className="p-4 font-medium">System & OS</th>
                                                <th className="p-4 font-medium">Device</th>
                                                <th className="p-4 font-medium">Referrer</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-white/5 text-sm">
                                            {filteredVisits.map((visit, index) => (
                                                <tr key={index} className="hover:bg-white/[0.03] transition-colors duration-150">
                                                    <td className="p-4">
                                                        <p className="text-gray-200 font-medium">
                                                            {getVisitorDisplayName(visit.visitorId, visitorProfiles, visit.ip ? `ip:${visit.ip}` : null)}
                                                        </p>
                                                        <p className="text-xs text-gray-500">IP: {visit.ip || "Unknown"}</p>
                                                    </td>
                                                    <td className="p-4 text-gray-300 whitespace-nowrap">
                                                        <div className="flex items-center gap-2">
                                                            <Clock size={14} className="text-gray-500 flex-shrink-0" />
                                                            <span>
                                                                {new Date(visit.timestamp).toLocaleString(undefined, {
                                                                    month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit'
                                                                })}
                                                            </span>
                                                        </div>
                                                    </td>
                                                    <td className="p-4">
                                                        <div className="flex items-center gap-2.5">
                                                            <span className="text-xl leading-none flex-shrink-0">
                                                                {getFlagEmoji(visit.geo?.country)}
                                                            </span>
                                                            <div>
                                                                <p className="text-gray-200 font-semibold">{visit.geo?.country || "Unknown"}</p>
                                                                <p className="text-xs text-gray-400">{visit.geo?.city || "Unknown City"}</p>
                                                            </div>
                                                        </div>
                                                    </td>
                                                    <td className="p-4 text-gray-400">
                                                        <div className="flex flex-col">
                                                            <span className="text-gray-200 font-medium">{visit.browser?.name || "Unknown"}</span>
                                                            <span className="text-xs text-gray-500">{visit.os?.name} {visit.os?.version}</span>
                                                        </div>
                                                    </td>
                                                    <td className="p-4">
                                                        <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border ${
                                                            visit.device?.type === 'mobile'
                                                                ? 'bg-purple-500/10 text-purple-400 border-purple-500/20'
                                                                : 'bg-blue-500/10 text-blue-400 border-blue-500/20'
                                                        }`}>
                                                            {visit.device?.type === 'mobile' ? <Smartphone size={12} /> : <Monitor size={12} />}
                                                            {visit.device?.type || "Desktop"}
                                                        </span>
                                                    </td>
                                                    <td className="p-4 text-gray-400 max-w-[180px] truncate" title={visit.referrer}>
                                                        {visit.referrer === "direct" || !visit.referrer ? (
                                                            <span className="text-gray-600 italic">Direct</span>
                                                        ) : (
                                                            <div className="flex items-center gap-1.5 hover:text-blue-400 transition-colors cursor-pointer truncate">
                                                                <Search size={12} className="flex-shrink-0" />
                                                                <span className="truncate">
                                                                    {tryParseHostname(visit.referrer)}
                                                                </span>
                                                            </div>
                                                        )}
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </>
                        )}
                    </motion.div>
                )}

                {/* Button Clicks Tab */}
                {activeTab === "actions" && (
                    <motion.div
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.15 }}
                        className="bg-[#1e1e1e]/60 backdrop-blur-xl border border-white/10 rounded-3xl overflow-hidden shadow-2xl"
                    >
                        <div className="p-4 sm:p-6 border-b border-white/5">
                            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
                                <h3 className="text-base sm:text-lg font-bold text-white flex items-center gap-2.5">
                                    <TrendingUp size={20} className="text-purple-400" />
                                    Button Click Activity Log
                                </h3>
                                
                                <div className="flex items-center gap-1.5 bg-[#0a0a0a] p-1 rounded-xl border border-white/10 w-full sm:w-auto justify-center">
                                    <button
                                        onClick={() => setViewMode("users")}
                                        className={`flex-1 sm:flex-none px-4 py-1.5 rounded-lg text-xs font-semibold transition-all duration-300 flex items-center justify-center gap-1.5 ${
                                            viewMode === "users"
                                                ? "bg-purple-600 text-white shadow-md shadow-purple-600/30"
                                                : "text-gray-400 hover:text-white"
                                        }`}
                                    >
                                        <Users size={13} />
                                        <span>By User ({userActivities.length})</span>
                                    </button>
                                    <button
                                        onClick={() => setViewMode("timeline")}
                                        className={`flex-1 sm:flex-none px-4 py-1.5 rounded-lg text-xs font-semibold transition-all duration-300 flex items-center justify-center gap-1.5 ${
                                            viewMode === "timeline"
                                                ? "bg-purple-600 text-white shadow-md shadow-purple-600/30"
                                                : "text-gray-400 hover:text-white"
                                        }`}
                                    >
                                        <Clock size={13} />
                                        <span>Timeline ({filteredActions.length})</span>
                                    </button>
                                </div>
                            </div>
                        </div>

                        {viewMode === "users" && (
                            <div className="divide-y divide-white/5">
                                {userActivities.length === 0 ? (
                                    <div className="p-12 text-center text-gray-400">
                                        <Filter size={32} className="mx-auto mb-2 opacity-50 text-purple-400" />
                                        <p className="font-medium">No user activities found matching filter</p>
                                    </div>
                                ) : (
                                    userActivities.map((user, userIndex) => (
                                        <UserActivityCard
                                            key={userIndex}
                                            user={user}
                                            displayName={getVisitorDisplayName(user.visitorId, visitorProfiles, user.userId)}
                                        />
                                    ))
                                )}
                            </div>
                        )}

                        {viewMode === "timeline" && (
                            <div className="overflow-x-auto">
                                {filteredActions.length === 0 ? (
                                    <div className="p-12 text-center text-gray-400">
                                        <Filter size={32} className="mx-auto mb-2 opacity-50 text-purple-400" />
                                        <p className="font-medium">No click actions found matching filter</p>
                                    </div>
                                ) : (
                                    <table className="w-full text-left border-collapse min-w-[650px]">
                                        <thead>
                                            <tr className="bg-white/5 text-gray-400 text-xs uppercase tracking-wider border-b border-white/5">
                                                <th className="p-4 font-semibold">Visitor</th>
                                                <th className="p-4 font-semibold">Time</th>
                                                <th className="p-4 font-semibold">Action</th>
                                                <th className="p-4 font-semibold">Project</th>
                                                <th className="p-4 font-semibold">Location</th>
                                                <th className="p-4 font-semibold">Device</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-white/5 text-sm">
                                            {filteredActions.map((action, index) => (
                                                <tr key={index} className="hover:bg-white/[0.03] transition-colors duration-150">
                                                    <td className="p-4">
                                                        <p className="text-gray-200 font-medium">
                                                            {getVisitorDisplayName(action.visitorId, visitorProfiles, action.ip ? `ip:${action.ip}` : null)}
                                                        </p>
                                                        <p className="text-xs text-gray-500">IP: {action.ip || "Unknown"}</p>
                                                    </td>
                                                    <td className="p-4 text-gray-300 whitespace-nowrap">
                                                        <div className="flex items-center gap-2">
                                                            <Clock size={14} className="text-gray-500 flex-shrink-0" />
                                                            <span>
                                                                {new Date(action.timestamp).toLocaleString(undefined, {
                                                                    month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit'
                                                                })}
                                                            </span>
                                                        </div>
                                                    </td>
                                                    <td className="p-4">
                                                        <ActionBadge actionType={action.actionType} buttonLabel={action.buttonLabel} />
                                                    </td>
                                                    <td className="p-4">
                                                        {action.projectName ? (
                                                            <div className="max-w-[200px]">
                                                                <p className="text-gray-200 font-semibold truncate" title={action.projectName}>
                                                                    {action.projectName}
                                                                </p>
                                                                {action.projectUrl && (
                                                                    <a 
                                                                        href={action.projectUrl} 
                                                                        target="_blank" 
                                                                        rel="noopener noreferrer"
                                                                        className="text-xs text-blue-400 hover:underline inline-flex items-center gap-1 mt-0.5"
                                                                    >
                                                                        <ExternalLink size={10} />
                                                                        <span>Visit Link</span>
                                                                    </a>
                                                                )}
                                                            </div>
                                                        ) : (
                                                            <span className="text-gray-600 italic text-xs">N/A</span>
                                                        )}
                                                    </td>
                                                    <td className="p-4">
                                                        <div className="flex items-center gap-2">
                                                            <span className="text-xl leading-none flex-shrink-0">
                                                                {getFlagEmoji(action.geo?.country)}
                                                            </span>
                                                            <div>
                                                                <p className="text-gray-200 font-medium">{action.geo?.country || "Unknown"}</p>
                                                                <p className="text-xs text-gray-500">{action.geo?.city || "Unknown City"}</p>
                                                            </div>
                                                        </div>
                                                    </td>
                                                    <td className="p-4">
                                                        <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border ${
                                                            action.device?.type === 'mobile'
                                                                ? 'bg-purple-500/10 text-purple-400 border-purple-500/20'
                                                                : 'bg-blue-500/10 text-blue-400 border-blue-500/20'
                                                        }`}>
                                                            {action.device?.type === 'mobile' ? <Smartphone size={12} /> : <Monitor size={12} />}
                                                            {action.device?.type || "Desktop"}
                                                        </span>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                )}
                            </div>
                        )}
                    </motion.div>
                )}
            </div>
        </div>
    );
}

function formatDuration(firstSeen, lastSeen) {
    if (!firstSeen || !lastSeen) return "0s";
    const diffMs = Math.max(0, new Date(lastSeen) - new Date(firstSeen));
    const seconds = Math.floor(diffMs / 1000);
    if (seconds < 60) return `${seconds}s`;
    const minutes = Math.floor(seconds / 60);
    const remSec = seconds % 60;
    return `${minutes}m ${remSec}s`;
}

function VisitorJourneyCard({
    journey,
    displayName,
    isEditing,
    nameDraft,
    savingName,
    onStartEdit,
    onNameDraftChange,
    onSaveName,
    onCancelEdit,
}) {
    const [isExpanded, setIsExpanded] = useState(false);

    const totalSessions = journey.sessions?.length || 1;
    const totalVisits = journey.visits.length;
    const totalClicks = journey.actions.length;

    return (
        <div className="p-4 sm:p-6 hover:bg-white/[0.02] transition-colors">
            <div className="flex flex-col sm:flex-row justify-between items-start gap-4">
                <div className="flex items-start gap-3 flex-1 min-w-0">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-emerald-500/20 to-teal-500/20 rounded-2xl flex items-center justify-center text-xl sm:text-2xl border border-white/10 flex-shrink-0">
                        {getFlagEmoji(journey.geo?.country)}
                    </div>

                    <div className="flex-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-2 mb-1">
                            {isEditing ? (
                                <div className="flex flex-wrap items-center gap-2">
                                    <input
                                        value={nameDraft}
                                        onChange={(event) => onNameDraftChange(event.target.value)}
                                        onKeyDown={(event) => {
                                            if (event.key === "Enter") onSaveName();
                                            if (event.key === "Escape") onCancelEdit();
                                        }}
                                        maxLength={80}
                                        autoFocus
                                        className="w-44 rounded-lg border border-blue-500/40 bg-black/30 px-2.5 py-1 text-sm text-white outline-none focus:ring-2 focus:ring-blue-500/30"
                                        placeholder="اسم الزائر"
                                    />
                                    <button
                                        type="button"
                                        onClick={onSaveName}
                                        disabled={savingName || !nameDraft.trim()}
                                        className="rounded-lg bg-emerald-600 px-2.5 py-1 text-xs font-semibold text-white disabled:opacity-50 hover:bg-emerald-500 transition-colors"
                                    >
                                        {savingName ? "Saving..." : "Save"}
                                    </button>
                                    <button
                                        type="button"
                                        onClick={onCancelEdit}
                                        className="rounded-lg bg-white/10 px-2.5 py-1 text-xs text-gray-300 hover:bg-white/20 transition-colors"
                                    >
                                        Cancel
                                    </button>
                                </div>
                            ) : (
                                <>
                                    <h4 className="text-gray-200 font-bold text-sm sm:text-base truncate">
                                        {displayName}
                                    </h4>
                                    <button
                                        type="button"
                                        onClick={onStartEdit}
                                        className="rounded-md bg-white/10 px-2 py-1 text-[11px] text-gray-300 hover:bg-white/20 transition-colors flex items-center gap-1"
                                    >
                                        <Edit3 size={11} />
                                        <span>Edit name</span>
                                    </button>
                                </>
                            )}

                            <span className="text-[11px] text-blue-300 bg-blue-500/20 border border-blue-500/30 px-2.5 py-0.5 rounded-full font-medium">
                                {totalSessions} {totalSessions === 1 ? "Session" : "Sessions"}
                            </span>
                            <span className="text-[11px] text-emerald-300 bg-emerald-500/20 border border-emerald-500/30 px-2.5 py-0.5 rounded-full font-medium">
                                {totalVisits} Visits • {totalClicks} Clicks
                            </span>
                        </div>

                        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-gray-400">
                            <span>{journey.geo?.city || "Unknown City"}, {journey.geo?.country || "Unknown Country"}</span>
                            <span className="text-gray-600">•</span>
                            <span className="font-mono text-gray-400">IP: {journey.ip || "Unknown"}</span>
                            <span className="text-gray-600">•</span>
                            <span>{journey.browser?.name || "Browser"} / {journey.os?.name || "OS"}</span>
                            <span className="text-gray-600">•</span>
                            <span className="text-gray-400">
                                Last active: {new Date(journey.lastSeen).toLocaleString(undefined, { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
                            </span>
                        </div>
                    </div>
                </div>

                <button
                    onClick={() => setIsExpanded(!isExpanded)}
                    className="w-full sm:w-auto flex items-center justify-center gap-2 px-3.5 py-2 bg-white/5 hover:bg-white/10 active:bg-white/15 border border-white/10 rounded-xl text-xs font-semibold text-gray-300 transition-all flex-shrink-0"
                >
                    <span>{isExpanded ? "Hide Details" : "View Visitor Sessions"}</span>
                    {isExpanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                </button>
            </div>

            <AnimatePresence>
                {isExpanded && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.25 }}
                        className="mt-4 pt-4 border-t border-white/5 space-y-4"
                    >
                        <h5 className="text-xs sm:text-sm font-semibold text-gray-300 flex items-center gap-2">
                            <Compass size={14} className="text-emerald-400" />
                            Visitor Sessions Breakdown ({journey.sessions.length} sessions)
                        </h5>

                        <div className="space-y-3">
                            {journey.sessions.map((sess, sIdx) => {
                                const sessEvents = [
                                    ...sess.visits.map(v => ({ type: 'visit', data: v, timestamp: v.timestamp })),
                                    ...sess.actions.map(a => ({ type: 'action', data: a, timestamp: a.timestamp }))
                                ].sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));

                                const duration = formatDuration(sess.firstSeen, sess.lastSeen);

                                return (
                                    <div key={sIdx} className="bg-black/30 border border-white/5 rounded-2xl p-3.5 space-y-2.5">
                                        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/5 pb-2">
                                            <div className="flex items-center gap-2">
                                                <span className="text-xs font-mono text-blue-400 bg-blue-500/10 border border-blue-500/20 px-2 py-0.5 rounded-full">
                                                    Session: {sess.sessionId ? sess.sessionId.slice(0, 10) : "Default"}
                                                </span>
                                                <span className="text-xs text-purple-300 bg-purple-500/10 border border-purple-500/20 px-2 py-0.5 rounded-full">
                                                    Duration: {duration}
                                                </span>
                                            </div>
                                            <span className="text-[11px] text-gray-400">
                                                {new Date(sess.firstSeen).toLocaleString(undefined, { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
                                            </span>
                                        </div>

                                        <div className="space-y-2">
                                            {sessEvents.map((evt, evtIdx) => (
                                                <div key={evtIdx} className="flex items-start gap-2.5 p-2 bg-white/[0.02] rounded-xl border border-white/5 text-xs">
                                                    <div className={`w-2 h-2 rounded-full mt-1.5 flex-shrink-0 ${evt.type === 'visit' ? 'bg-blue-400' : 'bg-purple-400'}`} />
                                                    <div className="flex-1 min-w-0">
                                                        <div className="flex items-center justify-between gap-2">
                                                            {evt.type === 'visit' ? (
                                                                <span className="font-semibold text-blue-300">
                                                                    Visited Page ({evt.data.referrer || "Direct"})
                                                                </span>
                                                            ) : (
                                                                <ActionBadge actionType={evt.data.actionType} buttonLabel={evt.data.buttonLabel} />
                                                            )}
                                                            <span className="text-[10px] text-gray-500">
                                                                {new Date(evt.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
                                                            </span>
                                                        </div>
                                                        {evt.type === 'action' && evt.data.projectName && (
                                                            <p className="text-gray-300 mt-0.5">
                                                                Project: <span className="text-purple-300 font-medium">{evt.data.projectName}</span>
                                                            </p>
                                                        )}
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}

function UserActivityCard({ user, displayName }) {
    const [isExpanded, setIsExpanded] = useState(false);
    
    const sortedActions = useMemo(() => {
        return [...user.actions].sort((a, b) => 
            new Date(b.timestamp) - new Date(a.timestamp)
        );
    }, [user.actions]);

    const liveDemoClicks = user.actions.filter(a => a.actionType === "live_demo").length;
    const githubClicks = user.actions.filter(a => a.actionType === "github" || a.actionType === "github_profile").length;
    const contactActions = user.actions.filter(a => a.actionType?.startsWith("contact_")).length;
    const uniqueProjects = new Set(user.actions.filter(a => a.projectName).map(a => a.projectName));

    return (
        <div className="p-3.5 sm:p-5 lg:p-6 hover:bg-white/[0.02] transition-colors">
            <div className="flex flex-col sm:flex-row justify-between items-start gap-4">
                <div className="flex items-start gap-3 flex-1 min-w-0 w-full">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-purple-500/20 to-blue-500/20 rounded-2xl flex items-center justify-center text-xl sm:text-2xl border border-white/10 flex-shrink-0">
                        {getFlagEmoji(user.geo?.country)}
                    </div>
                    
                    <div className="flex-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-2 mb-1">
                            <h4 className="text-gray-200 font-bold text-sm sm:text-base truncate">
                                {displayName}
                            </h4>
                            <span className="text-[11px] text-purple-300 bg-purple-500/20 border border-purple-500/30 px-2 py-0.5 rounded-full font-medium">
                                {user.actions.length} {user.actions.length === 1 ? 'click' : 'clicks'}
                            </span>
                        </div>
                        
                        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-gray-400">
                            <span>{user.geo?.city || "Unknown City"}, {user.geo?.country || "Unknown Country"}</span>
                            <span className="text-gray-600">•</span>
                            <span className="font-mono text-gray-400">IP: {user.ip || "Unknown"}</span>
                            <span className="text-gray-600">•</span>
                            <span>{user.browser?.name || "Browser"} / {user.os?.name || "OS"}</span>
                        </div>
                        
                        <div className="flex flex-wrap gap-1.5 mt-2.5">
                            {liveDemoClicks > 0 && (
                                <span className="text-[11px] bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2 py-0.5 rounded-full font-medium">
                                    {liveDemoClicks} Live Demo
                                </span>
                            )}
                            {githubClicks > 0 && (
                                <span className="text-[11px] bg-purple-500/10 text-purple-400 border border-purple-500/20 px-2 py-0.5 rounded-full font-medium">
                                    {githubClicks} GitHub
                                </span>
                            )}
                            {contactActions > 0 && (
                                <span className="text-[11px] bg-blue-500/10 text-blue-400 border border-blue-500/20 px-2 py-0.5 rounded-full font-medium">
                                    {contactActions} Contact
                                </span>
                            )}
                            {uniqueProjects.size > 0 && (
                                <span className="text-[11px] bg-orange-500/10 text-orange-400 border border-orange-500/20 px-2 py-0.5 rounded-full font-medium">
                                    {uniqueProjects.size} {uniqueProjects.size === 1 ? 'Project' : 'Projects'}
                                </span>
                            )}
                        </div>
                    </div>
                </div>

                <button
                    onClick={() => setIsExpanded(!isExpanded)}
                    className="w-full sm:w-auto flex items-center justify-center gap-2 px-3 py-2 bg-white/5 hover:bg-white/10 active:bg-white/15 border border-white/10 rounded-xl text-xs font-semibold text-gray-300 transition-all flex-shrink-0"
                >
                    <span>{isExpanded ? "Hide Details" : "View Details"}</span>
                    {isExpanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                </button>
            </div>

            <AnimatePresence>
                {isExpanded && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.25 }}
                        className="mt-4 pt-4 border-t border-white/5 space-y-3"
                    >
                        <h5 className="text-xs sm:text-sm font-semibold text-gray-300 flex items-center gap-2">
                            <Clock size={14} className="text-purple-400" />
                            Activity Timeline
                        </h5>
                        
                        <div className="space-y-2.5">
                            {sortedActions.map((action, index) => (
                                <div key={index} className="flex items-start gap-2.5 p-3 bg-white/[0.02] rounded-xl border border-white/5 hover:border-white/10 transition-colors">
                                    <div className="w-2 h-2 rounded-full bg-purple-500 mt-1.5 flex-shrink-0" />
                                    
                                    <div className="flex-1 min-w-0 space-y-1">
                                        <div className="flex flex-wrap items-center justify-between gap-2">
                                            <ActionBadge actionType={action.actionType} buttonLabel={action.buttonLabel} />
                                            <span className="text-[11px] text-gray-500">
                                                {new Date(action.timestamp).toLocaleString(undefined, {
                                                    month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit'
                                                })}
                                            </span>
                                        </div>
                                        
                                        {action.projectName && (
                                            <div className="pt-0.5">
                                                <p className="text-xs sm:text-sm text-gray-200 font-medium truncate" title={action.projectName}>
                                                    {action.projectName}
                                                </p>
                                                {action.projectUrl && (
                                                    <a 
                                                        href={action.projectUrl} 
                                                        target="_blank" 
                                                        rel="noopener noreferrer"
                                                        className="text-[11px] text-blue-400 hover:underline inline-flex items-center gap-1 mt-0.5 break-all"
                                                    >
                                                        <ExternalLink size={10} className="flex-shrink-0" />
                                                        <span className="truncate max-w-[280px] sm:max-w-full">
                                                            {action.projectUrl}
                                                        </span>
                                                    </a>
                                                )}
                                            </div>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}

function ActionBadge({ actionType, buttonLabel }) {
    const getActionStyle = (type) => {
        if (type === "live_demo") {
            return {
                bg: "bg-emerald-500/10",
                text: "text-emerald-400",
                border: "border-emerald-500/20",
                icon: <ExternalLink size={12} />
            };
        } else if (type === "github" || type === "github_profile") {
            return {
                bg: "bg-purple-500/10",
                text: "text-purple-400",
                border: "border-purple-500/20",
                icon: <Github size={12} />
            };
        } else if (type?.startsWith("contact_") || type === "contact_form") {
            return {
                bg: "bg-blue-500/10",
                text: "text-blue-400",
                border: "border-blue-500/20",
                icon: <Mail size={12} />
            };
        } else if (type === "admin_panel") {
            return {
                bg: "bg-orange-500/10",
                text: "text-orange-400",
                border: "border-orange-500/20",
                icon: <Monitor size={12} />
            };
        } else if (type?.startsWith("social_")) {
            return {
                bg: "bg-pink-500/10",
                text: "text-pink-400",
                border: "border-pink-500/20",
                icon: <TrendingUp size={12} />
            };
        } else {
            return {
                bg: "bg-gray-500/10",
                text: "text-gray-300",
                border: "border-gray-500/20",
                icon: <MousePointerClick size={12} />
            };
        }
    };

    const style = getActionStyle(actionType);
    const displayText = buttonLabel || actionType?.replace(/_/g, " ").toUpperCase() || "Unknown";

    return (
        <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold border ${style.bg} ${style.text} ${style.border} tracking-wide`}>
            {style.icon}
            <span className="capitalize truncate max-w-[150px] sm:max-w-[200px]">{displayText}</span>
        </span>
    );
}

function StatsCard({ icon, label, value, subValue, accentColor = "blue" }) {
    const accentStyles = {
        blue: "group-hover:border-blue-500/30",
        emerald: "group-hover:border-emerald-500/30",
        purple: "group-hover:border-purple-500/30",
        orange: "group-hover:border-orange-500/30",
    };

    return (
        <div className={`bg-[#1e1e1e]/60 backdrop-blur-md border border-white/10 p-4 sm:p-5 rounded-3xl transition-all duration-300 hover:bg-[#1e1e1e]/80 group shadow-lg ${accentStyles[accentColor] || ''}`}>
            <div className="flex justify-between items-start mb-3">
                <div className="p-2.5 sm:p-3 bg-white/5 rounded-2xl group-hover:bg-white/10 transition-colors">
                    {icon}
                </div>
                <span className="text-[11px] font-semibold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                    Active
                </span>
            </div>
            <div>
                <p className="text-gray-400 text-xs sm:text-sm font-medium">{label}</p>
                <h3 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-white mt-1 tracking-tight truncate">
                    {value}
                </h3>
                <p className="text-xs text-gray-400 mt-1 truncate" title={subValue}>{subValue}</p>
            </div>
        </div>
    );
}

function getFlagEmoji(countryCode) {
    if (!countryCode || typeof countryCode !== 'string') return "🌍";
    const codePoints = countryCode
        .toUpperCase()
        .split('')
        .map(char => 127397 + char.charCodeAt(0));
    return String.fromCodePoint(...codePoints);
}

function tryParseHostname(url) {
    try {
        if (!url || url === "direct") return "Direct";
        return new URL(url).hostname.replace('www.', '');
    } catch {
        return url;
    }
}
