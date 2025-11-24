
import React, { useState } from 'react';
import { IntelligenceDesignStudio } from './components/IntelligenceDesignStudio';
import Dashboard from './components/Dashboard'; // Live Intel
import { ReportParameters, UserProfile, ReportSuggestions } from './types';
import { NexusLogo, GlobeIcon, LayoutDashboardIcon } from './components/Icons';
import { LandingPage } from './components/LandingPage';

const initialParams: ReportParameters = {
    reportName: '',
    userName: '',
    userDepartment: '',
    organizationType: '',
    organizationSubType: '',
    userCountry: '',
    userTier: '',
    skillLevel: 'experienced', // Default
    region: '',
    industry: [],
    customIndustry: '',
    idealPartnerProfile: '',
    problemStatement: '', // Intent
    analysisTimeframe: 'Last 12 Months',
    tier: ['Tier 1'],
    aiPersona: [],
    customAiPersona: '',
    reportId: '',
    createdAt: new Date().toISOString(),
    status: 'draft',
    analyticalModules: [],
    reportLength: 'standard',
    outputFormat: 'report',
    stakeholderPerspectives: [],
    // New defaults
    includeCrossSectorMatches: false,
    matchCount: 5,
    partnershipSupportNeeds: [],
    partnerDiscoveryMode: false,
    strategicMode: 'discovery',
    searchScope: 'Regional',
    intentTags: [],
    comparativeContext: [],
    additionalContext: '',
    
    // Enhanced Strategic Mode defaults
    relationshipStage: 'Initial Outreach',
    dueDiligenceDepth: 'Standard',
    partnerCapabilities: [],
    operationalPriority: 'Balanced',
    riskTolerance: 'Moderate',
    expansionTimeline: '12-18 Months'
};

type ViewMode = 'intelligence-system' | 'live-feed';

const App: React.FC = () => {
    const [params, setParams] = useState<ReportParameters>(initialParams);
    const [viewMode, setViewMode] = useState<ViewMode>('intelligence-system');
    const [hasEntered, setHasEntered] = useState(false); // Gating State
    
    const handleParamsChange = (newParams: ReportParameters) => {
        setParams(newParams);
    };

    const handleProfileUpdate = (profile: UserProfile) => {
        console.log('Profile Updated:', profile);
    };

    const startNewMission = () => {
        setParams({
            ...initialParams, 
            reportId: Math.random().toString(36).substr(2, 9),
            createdAt: new Date().toISOString()
        });
        setViewMode('intelligence-system');
    };

    // 1. Show Landing Page if not entered
    if (!hasEntered) {
        return <LandingPage onEnter={() => setHasEntered(true)} />;
    }

    // 2. Show Main App if entered
    return (
        <div className="h-screen w-full bg-slate-50 font-sans text-slate-900 flex flex-col overflow-hidden">
            {/* Professional Top Navigation Bar - White with Orange Accents */}
            <header className="bg-white border-b border-slate-200 z-50 shadow-sm h-16 flex-shrink-0 flex items-center justify-between px-6">
                <div className="flex items-center gap-4 cursor-pointer" onClick={startNewMission}>
                    <div className="w-10 h-10 bg-gradient-to-br from-orange-50 to-white border border-orange-100 rounded-xl flex items-center justify-center shadow-sm">
                        <NexusLogo className="w-6 h-6 text-orange-600" />
                    </div>
                    <div>
                        <h1 className="text-lg font-bold text-slate-900 leading-none tracking-tight">BW Global Advisory</h1>
                        <span className="text-xs text-slate-500 font-medium">Intelligence Platform</span>
                    </div>
                </div>

                <div className="hidden md:flex items-center bg-slate-100 p-1 rounded-lg border border-slate-200">
                    <button 
                        onClick={() => setViewMode('intelligence-system')}
                        className={`flex items-center gap-2 px-4 py-1.5 rounded-md text-sm font-semibold transition-all ${
                            viewMode === 'intelligence-system' 
                            ? 'bg-white text-slate-900 shadow-sm' 
                            : 'text-slate-500 hover:text-slate-800'
                        }`}
                    >
                        <LayoutDashboardIcon className="w-4 h-4" />
                        Design Studio
                    </button>
                    <button 
                        onClick={() => setViewMode('live-feed')}
                        className={`flex items-center gap-2 px-4 py-1.5 rounded-md text-sm font-semibold transition-all ${
                            viewMode === 'live-feed' 
                            ? 'bg-white text-slate-900 shadow-sm' 
                            : 'text-slate-500 hover:text-slate-800'
                        }`}
                    >
                        <GlobeIcon className="w-4 h-4" />
                        Global Data Hub
                    </button>
                </div>

                <div className="flex items-center gap-4">
                    <button 
                        onClick={startNewMission}
                        className="hidden lg:flex items-center gap-2 text-xs font-bold text-white bg-slate-900 hover:bg-orange-600 px-4 py-2 rounded-md transition-colors shadow-sm"
                    >
                        + New Mission
                    </button>
                </div>
            </header>

            {/* Main Workspace */}
            <main className="flex-grow w-full overflow-hidden">
                {viewMode === 'intelligence-system' ? (
                    <IntelligenceDesignStudio
                        params={params}
                        onParamsChange={handleParamsChange}
                        onProfileUpdate={handleProfileUpdate}
                    />
                ) : (
                    <div className="h-full overflow-y-auto">
                        <Dashboard 
                            onAnalyze={(item) => console.log("Analyzing", item)} 
                            onStartSymbiosis={(ctx) => console.log("Symbiosis", ctx)} 
                        />
                    </div>
                )}
            </main>
        </div>
    );
};

export default App;