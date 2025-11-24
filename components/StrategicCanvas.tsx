
import React, { useState, useEffect } from 'react';
import { ReportParameters } from '../types';
import { BrainCircuit, ShieldCheck, Users, TrendingUp, GlobeIcon, FileText, Settings, CheckCircle, CloseIcon, Target, Zap } from './Icons';
import DueDiligenceSuite from './DueDiligenceSuite';
import PartnerIntelligenceDashboard from './PartnerIntelligenceDashboard';
import PredictiveGrowthModel from './PredictiveGrowthModel';
import AlternativeLocationMatcher from './AlternativeLocationMatcher';
import RelationshipBuilder from './RelationshipBuilder';
import { TradeDisruptionWidget } from './TradeDisruptionModel';
import QualityAnalysis from './QualityAnalysis';
import { ReviewStep } from './ReviewStep';
import { calculateIVAS } from '../services/nexusService';
import { DELIVERABLE_OPTIONS, GLOBAL_CITY_DATABASE } from '../constants';

interface CanvasProps {
    params: ReportParameters;
    onParamsChange: (params: ReportParameters) => void;
    onBack: () => void;
}

// Map Modules to Components
const MODULE_MAP: Record<string, any> = {
    'Partner Intelligence': PartnerIntelligenceDashboard,
    'Due Diligence': DueDiligenceSuite,
    'Predictive Growth': PredictiveGrowthModel,
    'Location Matcher': AlternativeLocationMatcher,
    'Relationship Builder': RelationshipBuilder,
    'Trade Simulator': TradeDisruptionWidget,
    'Quality Audit': QualityAnalysis,
    'Final Report': ReviewStep
};

export const StrategicCanvas: React.FC<CanvasProps> = ({ params, onParamsChange, onBack }) => {
    const [activeModule, setActiveModule] = useState<string | null>(null);
    const [ivasScore, setIvasScore] = useState<any>(null);
    const [intelSignals, setIntelSignals] = useState<string[]>([]);

    // Simulate "Incoming Intelligence" (The Pre-Look)
    useEffect(() => {
        const signals = [];
        if (params.targetPartner) signals.push(`Target Profile Found: ${params.targetPartner}`);
        if (params.industry[0]) signals.push(`Sector Volatility Detected in ${params.industry[0]}`);
        if (params.region) signals.push(`New Regulatory Framework in ${params.region}`);
        if (params.comparisonHub) signals.push(`Cost Advantage vs ${params.comparisonHub}: +15%`);
        
        // Stagger signals for "Live" feel
        let i = 0;
        const interval = setInterval(() => {
            if (i < signals.length) {
                setIntelSignals(prev => [...prev, signals[i]]);
                i++;
            } else {
                clearInterval(interval);
            }
        }, 800);
        return () => clearInterval(interval);
    }, [params]);

    const handleModuleClick = (moduleName: string) => setActiveModule(moduleName);
    const closeModule = () => setActiveModule(null);

    const toggleDeliverable = (id: string) => {
        const current = params.deliverableType || [];
        // Allow multiple selection or toggle
        // Logic: If 'letter_only' is picked, it might be exclusive, but let's allow flexible mix
        const updated = current.includes(id) ? current.filter(i => i !== id) : [...current, id];
        onParamsChange({ ...params, deliverableType: updated });
    };

    const getWorkflow = () => {
        const intents = params.strategicObjectives || [];
        let modules: { id: string, title: string, desc: string, icon: any, recommended: boolean }[] = [];
        const seenIds = new Set();

        const addModule = (mod: any) => {
            if (!seenIds.has(mod.id)) {
                modules.push(mod);
                seenIds.add(mod.id);
            }
        };

        addModule({ id: 'Quality Audit', title: 'Data Readiness', desc: 'Check data availability.', icon: CheckCircle, recommended: false });

        // Logic based on Intents
        if (intents.some(i => i.includes('Investment') || i.includes('FDI') || i.includes('Capital'))) {
            addModule({ id: 'Predictive Growth', title: 'Growth Modeling', desc: 'Simulate economic potential.', icon: TrendingUp, recommended: true });
            addModule({ id: 'Partner Intelligence', title: 'Investor Profiling', desc: 'Identify ideal investors.', icon: Users, recommended: true });
        }
        if (intents.some(i => i.includes('Supply') || i.includes('Risk') || i.includes('Resilience'))) {
            addModule({ id: 'Trade Simulator', title: 'Threat Simulation', desc: 'Model tariff impacts.', icon: Settings, recommended: true });
            addModule({ id: 'Location Matcher', title: 'Alt. Sourcing', desc: 'Find safer hubs.', icon: GlobeIcon, recommended: true });
        }
        if (intents.some(i => i.includes('Market') || i.includes('Entry') || i.includes('Expansion'))) {
            addModule({ id: 'Location Matcher', title: 'Market Fit', desc: 'Compare entry points.', icon: GlobeIcon, recommended: true });
            addModule({ id: 'Due Diligence', title: 'Competitor Risk', desc: 'Analyze local players.', icon: ShieldCheck, recommended: true });
        }
        // Fallback
        if (modules.length < 2) {
             addModule({ id: 'Partner Intelligence', title: 'Partner Search', desc: 'Find JVs & distributors.', icon: Users, recommended: true });
             addModule({ id: 'Relationship Builder', title: 'Outreach Strategy', desc: 'Draft negotiation plans.', icon: BrainCircuit, recommended: true });
        }

        addModule({ id: 'Final Report', title: 'Generate Report', desc: 'Compile intelligence.', icon: FileText, recommended: false });
        return modules;
    };

    const workflow = getWorkflow();

    const renderModule = () => {
        const Component = MODULE_MAP[activeModule || ''];
        if (!Component) return null;

        // Map params to specific component props
        let props = {};
        
        // Determine safe defaults for complex components
        const defaultCity = Object.values(GLOBAL_CITY_DATABASE)[0]; 
        // Ideally find city matching params.region, but fallback to default for stability
        const matchingCity = Object.values(GLOBAL_CITY_DATABASE).find(c => params.region.includes(c.region)) || defaultCity;

        if (activeModule === 'Due Diligence') {
            props = { 
                partnerName: params.targetPartner || params.idealPartnerProfile || "Potential Partner",
                partnerType: "Organization"
            };
        } else if (activeModule === 'Predictive Growth') {
             props = {
                 location: matchingCity,
                 timeHorizon: 5,
                 onModelComplete: () => {}
             };
        } else if (activeModule === 'Location Matcher') {
             props = {
                 originalLocation: matchingCity,
                 requirements: {}
             };
        } else if (activeModule === 'Relationship Builder') {
            props = {
                partnerName: params.targetPartner || "Target Entity",
                partnerType: "government" // default
            };
        } else if (activeModule === 'Final Report') {
            props = {
                reportData: {
                    title: params.reportName || "Strategic Intelligence Report",
                    sections: [
                        { title: "Strategic Context", content: params.problemStatement || "Objective defined in setup." },
                        { title: "Market Focus", content: `${params.region} - ${params.industry.join(', ')}` },
                        { title: "Key Insights", content: "Analysis complete. Ready for export." }
                    ]
                },
                updateReportData: () => {}
            };
        } else if (activeModule === 'Partner Intelligence' || activeModule === 'Quality Audit') {
            props = { params };
        } else if (activeModule === 'Trade Simulator') {
            props = { mode: 'simulator' };
        }

        return (
            <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
                <div className="bg-white w-full max-w-6xl h-[90vh] rounded-2xl shadow-2xl overflow-hidden flex flex-col animate-scale-in">
                    <header className="p-6 border-b border-gray-200 flex justify-between items-center bg-gray-50 flex-shrink-0">
                        <h2 className="text-2xl font-bold text-gray-900">{activeModule}</h2>
                        <button onClick={closeModule} className="p-2 hover:bg-gray-200 rounded-full transition-colors"><CloseIcon className="w-6 h-6 text-gray-500" /></button>
                    </header>
                    <div className="flex-grow overflow-y-auto p-8 bg-gray-50/50">
                        <Component {...props} />
                    </div>
                </div>
            </div>
        );
    };

    return (
        <div className="min-h-full bg-gray-50 p-8 pb-32">
            <button onClick={onBack} className="text-sm font-semibold text-gray-500 hover:text-black flex items-center gap-2 mb-6 transition-colors">&larr; Edit Configuration</button>

            {/* MISSION BRIEFING CENTER (THE PRE-LOOK) */}
            <div className="bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden mb-8">
                <div className="bg-black text-white p-6 flex justify-between items-center">
                    <h2 className="text-xl font-bold flex items-center gap-2"><Target className="w-6 h-6 text-red-500 animate-pulse" /> Mission Briefing Center</h2>
                    <div className="text-xs text-gray-400 uppercase tracking-wider">Live Intelligence Feed</div>
                </div>
                <div className="p-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* 1. Target Profile */}
                    <div className="border-r border-gray-100 pr-8">
                        <h3 className="text-xs font-bold text-gray-500 uppercase mb-4">Target Profile</h3>
                        <div className="space-y-3">
                            <div><span className="text-xs text-gray-400 block">Region</span><span className="font-bold text-lg">{params.region}</span></div>
                            <div><span className="text-xs text-gray-400 block">Core Sector</span><span className="font-bold text-lg">{params.industry[0]}</span></div>
                            <div><span className="text-xs text-gray-400 block">Primary Objective</span><span className="font-bold text-blue-600">{(params.strategicObjectives || [])[0] || 'General Analysis'}</span></div>
                        </div>
                    </div>
                    
                    {/* 2. Incoming Signals (The "Pre-Look") */}
                    <div className="border-r border-gray-100 pr-8">
                        <h3 className="text-xs font-bold text-gray-500 uppercase mb-4">Incoming Signals</h3>
                        <div className="space-y-2">
                            {intelSignals.length === 0 ? (
                                <div className="text-sm text-gray-400 italic animate-pulse">Scanning global networks...</div>
                            ) : (
                                intelSignals.map((sig, i) => (
                                    <div key={i} className="flex items-center gap-2 text-sm font-medium text-gray-800 animate-slide-down">
                                        <span className="w-2 h-2 bg-green-500 rounded-full"></span> {sig}
                                    </div>
                                ))
                            )}
                        </div>
                    </div>

                    {/* 3. Launch Control */}
                    <div className="flex flex-col justify-center">
                        <button className="w-full py-4 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 shadow-lg transition-all transform hover:-translate-y-1 flex items-center justify-center gap-2 text-lg">
                            <Zap className="w-6 h-6" /> Initialize Mission
                        </button>
                        <p className="text-xs text-center text-gray-400 mt-2">Activates {workflow.length} analytical engines.</p>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                {/* Workflow */}
                <div className="lg:col-span-8 space-y-6">
                    <div className="flex items-center justify-between">
                        <h3 className="text-lg font-bold text-gray-900">Strategic Workflow</h3>
                        <span className="text-xs bg-gray-200 text-gray-700 px-2 py-1 rounded">Ready to Execute</span>
                    </div>
                    <div className="space-y-3">
                        {workflow.map((step, index) => {
                            const Icon = step.icon;
                            return (
                                <button key={step.id} onClick={() => handleModuleClick(step.id)} className="w-full text-left bg-white p-4 rounded-xl shadow-sm border border-gray-200 hover:border-blue-500 hover:shadow-md transition-all flex items-center gap-4 group">
                                    <div className="w-10 h-10 bg-gray-50 text-gray-500 rounded-lg flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white font-mono font-bold">{index + 1}</div>
                                    <div className="flex-grow">
                                        <h4 className="font-bold text-gray-900">{step.title}</h4>
                                        <p className="text-xs text-gray-500">{step.desc}</p>
                                    </div>
                                    <Icon className="w-5 h-5 text-gray-300 group-hover:text-blue-500" />
                                </button>
                            );
                        })}
                    </div>
                </div>

                {/* Configuration Panel (Deliverables Moved Here) */}
                <div className="lg:col-span-4 space-y-6">
                    <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
                        <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-4">Deliverable Configuration</h3>
                        <div className="space-y-3">
                            {DELIVERABLE_OPTIONS.map((opt) => (
                                <button
                                    key={opt.id}
                                    onClick={() => toggleDeliverable(opt.id)}
                                    className={`w-full text-left p-3 rounded-lg border text-sm transition-all ${
                                        (params.deliverableType || []).includes(opt.id)
                                        ? 'bg-gray-900 text-white border-gray-900'
                                        : 'bg-white text-gray-600 border-gray-200 hover:bg-gray-50'
                                    }`}
                                >
                                    <div className="font-bold">{opt.label}</div>
                                    <div className={`text-xs mt-1 ${
                                        (params.deliverableType || []).includes(opt.id) ? 'text-gray-300' : 'text-gray-400'
                                    }`}>{opt.desc} ({opt.pages})</div>
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
            {activeModule && renderModule()}
        </div>
    );
};
