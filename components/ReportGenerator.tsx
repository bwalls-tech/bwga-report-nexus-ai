import React, { useState, useEffect, useCallback, useRef } from 'react';
import type { ReportParameters, UserProfile as UserProfileType, ReportSuggestions } from '../types.ts';
import { getDynamicScopeSuggestions } from '../services/nexusService.ts';
import { REGIONS_AND_COUNTRIES, INDUSTRIES, AI_PERSONAS, TIERS_BY_ORG_TYPE, GLOBAL_CITY_DATABASE, INDUSTRIES_BY_ORG_TYPE, STEP_3_LABELS } from '../constants.tsx';
import Inquire from './Inquire.tsx';
import { ArrowUpIcon, Settings, Layers, Zap, BrainCircuit, Users, TrendingUp, Cog, ShieldCheck } from './Icons.tsx';
import { ProfileStep } from './ProfileStep.tsx';
import { ManualEntrySelect } from './ManualEntrySelect.tsx';
import PredictiveGrowthModel from './PredictiveGrowthModel.tsx';
import AlternativeLocationMatcher from './AlternativeLocationMatcher.tsx';
import DueDiligenceSuite from './DueDiligenceSuite.tsx';
import PartnerIntelligenceDashboard from './PartnerIntelligenceDashboard.tsx';
import RelationshipBuilder from './RelationshipBuilder.tsx';
import RegionalComfortIndex from './RegionalComfortIndex.tsx';
import StakeholderPerspectiveModule from './StakeholderPerspectiveModule.tsx';
import { ReviewStep } from './ReviewStep.tsx';
import QualityAnalysis from './QualityAnalysis.tsx';
import { IntelligenceDashboard } from './IntelligenceDashboard.tsx'; 
import { TradeDisruptionWidget } from './TradeDisruptionModel.tsx'; 

interface ReportGeneratorProps {
    params: ReportParameters;
    onParamsChange: (params: ReportParameters) => void;
    onReportUpdate: (params: ReportParameters, content: string, error: string | null, generating: boolean) => void;
    onProfileUpdate: (profile: UserProfileType) => void;
    isGenerating: boolean; 
    onApplySuggestions: (suggestions: ReportSuggestions) => void;
    savedReports: ReportParameters[];
    onSaveReport: (params: ReportParameters) => void;
    onLoadReport: (params: ReportParameters) => void;
    onDeleteReport: (reportName: string) => void;
    onScopeComplete: () => void;
}

const FileTextIcon = ({className}: {className?:string}) => <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>;

// --- PHASE DEFINITIONS ---
const PHASES = [
    {
        id: 'phase-1',
        title: 'System Configuration',
        description: 'Initialize Nexus AI parameters, Tiers, and Modules.',
        icon: Settings,
        steps: [1, 4] 
    },
    {
        id: 'phase-2',
        title: 'Strategic Context',
        description: 'Define Region, Industry, and Core Objectives.',
        icon: Layers,
        steps: [2, 3, 10] 
    },
    {
        id: 'phase-3',
        title: 'Intelligence & Simulation',
        description: 'Deep-dive analytics, Partners, and Risk Modeling.',
        icon: BrainCircuit,
        steps: [5, 6, 8, 11, 99] 
    },
    {
        id: 'phase-4',
        title: 'Execution & Reporting',
        description: 'Roadmaps, Relationship building, and Final Output.',
        icon: FileTextIcon, 
        steps: [7, 9, 12] 
    }
];

// Step-specific descriptive metadata
const STEP_METADATA: Record<number, { title: string, description: string }> = {
    1: { title: "Organization Profile & Setup", description: "Configure the core identity of the organization driving this intelligence mission." },
    4: { title: "Service Level Selection", description: "Choose the depth of analysis and service tier required for this report." },
    2: { title: "Market & AI Team Allocation", description: "Define the target region and industry. The AI will automatically recommend a specialized analyst team based on your sector." },
    3: { title: "Strategic Objectives", description: "Articulate specific goals, problems, and value propositions to guide the analysis." },
    10: { title: "Regional Readiness Check", description: "Assess the operational comfort and readiness of the target region." },
    5: { title: "Due Diligence", description: "Perform initial vetting and risk checks on potential partners." },
    6: { title: "Partner Intelligence", description: "Deep-dive analysis into specific partner capabilities and alignment." },
    8: { title: "Predictive Modeling", description: "Generate forward-looking economic and growth scenarios." },
    11: { title: "Location Matching", description: "Compare and find alternative locations that match your criteria." },
    99: { title: "Trade Simulation", description: "Simulate geopolitical and trade disruption scenarios." },
    7: { title: "Relationship Strategy", description: "Develop culturally attuned communication and engagement plans." },
    9: { title: "Stakeholder Analysis", description: "Map key stakeholders and analyze their perspectives and influence." },
    12: { title: "Final Review & Output", description: "Review the synthesized intelligence and generate the final report." }
};

// --- COMPONENTS ---

const WizardStepContent = React.memo((props: any) => {
    const {
        stepId, params, handleChange, onParamsChange, handleMultiSelectToggle, targetRegion, setTargetRegion, targetCountry, setTargetCountry,
        isManualIndustry, setIsManualIndustry, relevantIndustries, inputStyles, labelStyles, currentTiers, step3Labels,
        suggestedObjectives, suggestedPartners, loadingSuggestions, savedReports, onSaveReport, onLoadReport, onDeleteReport
    } = props;

    const stepInfo = STEP_METADATA[stepId] || { title: "Analysis Step", description: "Proceed with analysis." };

    // Filter Personas based on Org Type AND Industry (Step 2 Logic)
    const relevantPersonas = AI_PERSONAS.filter(persona => {
        // 1. Org Type Filter
        const orgMatch = !persona.applicableOrgs || persona.applicableOrgs.includes(params.organizationType);
        
        // 2. Industry Filter (if industry is selected)
        let industryMatch = true;
        const selectedIndustryTitle = params.industry.length > 0 
            ? INDUSTRIES.find(i => i.id === params.industry[0])?.title 
            : null;

        if (selectedIndustryTitle && persona.applicableIndustries && persona.applicableIndustries.length > 0) {
            industryMatch = persona.applicableIndustries.includes(selectedIndustryTitle);
        }

        return orgMatch; // We show all org-relevant, but highlight industry-specific ones
    });

    const selectedIndustryTitle = params.industry.length > 0 
            ? INDUSTRIES.find(i => i.id === params.industry[0])?.title 
            : null;

    switch (stepId) {
        // --- PHASE 1: CONFIGURATION ---
        case 1: return (
            <div className="space-y-8">
                <div className="bg-white border border-gray-200 p-6 rounded-xl shadow-sm">
                    <div className="mb-6 border-b border-gray-100 pb-4">
                        <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                            <Zap className="w-5 h-5 text-black" /> {stepInfo.title}
                        </h3>
                        <p className="text-sm text-gray-500 mt-1">{stepInfo.description}</p>
                    </div>
                    <ProfileStep 
                        params={params} 
                        handleChange={handleChange}
                        onParamsChange={onParamsChange}
                        inputStyles={inputStyles} 
                        labelStyles={labelStyles}
                        savedReports={savedReports}
                        onSave={onSaveReport}
                        onLoad={onLoadReport}
                        onDelete={onDeleteReport}
                    />
                </div>
            </div>
        );
        case 4: return (
            <div className="space-y-6">
                <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
                    <div className="mb-6 border-b border-gray-100 pb-4">
                        <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                            <Layers className="w-5 h-5 text-black" /> {stepInfo.title}
                        </h3>
                        <p className="text-sm text-gray-500 mt-1">{stepInfo.description}</p>
                    </div>
                    <p className="text-xs text-gray-500 mb-4">Available tiers for {params.organizationType || 'Default'} organizations:</p>
                    <div className="space-y-3">
                        {currentTiers.map((tier: any) => (
                            <label key={tier.id} className={`block p-4 rounded-lg border cursor-pointer transition-all ${params.tier.includes(tier.id) ? 'border-black bg-gray-50' : 'border-gray-200 hover:border-gray-400 bg-white'}`}>
                                <div className="flex justify-between mb-1">
                                    <span className="font-bold text-gray-900">{tier.title}</span>
                                    <input type="checkbox" checked={params.tier.includes(tier.id)} onChange={() => handleMultiSelectToggle('tier', tier.id)} className="h-5 w-5 accent-black" />
                                </div>
                                <p className="text-xs text-gray-600 leading-relaxed">{tier.desc}</p>
                            </label>
                        ))}
                    </div>
                </div>
            </div>
        );

        // --- PHASE 2: CONTEXT ---
        case 2: return (
            <div className="space-y-8">
                <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
                    <div className="mb-6 border-b border-gray-100 pb-4">
                        <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                            <Settings className="w-5 h-5 text-black" /> {stepInfo.title}
                        </h3>
                        <p className="text-sm text-gray-500 mt-1">{stepInfo.description}</p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6 mb-6">
                        <div className="space-y-2">
                            <label className={labelStyles}>Target Region / Market Scope</label>
                            <select value={targetRegion} onChange={e => { setTargetRegion(e.target.value); if (e.target.value.includes("Global")) setTargetCountry("All Regions"); else setTargetCountry(''); }} className={inputStyles}>
                                <option value="">Select Region</option>
                                {REGIONS_AND_COUNTRIES.map(region => <option key={region.name} value={region.name}>{region.name}</option>)}
                            </select>
                        </div>
                        <div className="space-y-2">
                            <label className={labelStyles}>Specific Jurisdiction (Country/State)</label>
                            <select value={targetCountry} onChange={e => { setTargetCountry(e.target.value); handleChange('region', `${e.target.value}, ${targetRegion}`); }} disabled={!targetRegion} className={inputStyles}>
                                <option value="">Select Jurisdiction</option>
                                {REGIONS_AND_COUNTRIES.find(r => r.name === targetRegion)?.countries.map(country => <option key={country} value={country}>{country}</option>)}
                            </select>
                        </div>
                    </div>
                    
                    <div className="pt-4 border-t border-gray-200 mb-6">
                        <label className={labelStyles}>Core Industry Sector</label>
                        <ManualEntrySelect
                            label="Industry"
                            options={relevantIndustries}
                            value={params.industry.length > 0 && !isManualIndustry ? INDUSTRIES.find(i => i.id === params.industry[0]) : undefined}
                            onSelect={(option) => handleChange('industry', [option.id])}
                            onManualChange={(value) => handleChange('customIndustry', value)}
                            isManual={isManualIndustry}
                            setIsManual={setIsManualIndustry}
                            manualValue={params.customIndustry || ''}
                            displayKey="title"
                            valueKey="id"
                        />
                    </div>

                    {/* AI Analyst Team Selection - Now Integrated into Step 2 */}
                    <div className="pt-6 border-t border-gray-200 animate-fade-in">
                        <h4 className="text-base font-bold text-gray-900 mb-2 flex items-center gap-2"><Users className="w-5 h-5 text-gray-800"/> Specialized AI Analyst Team</h4>
                        <p className="text-xs text-gray-500 mb-4">
                            {selectedIndustryTitle 
                                ? `Recommended agents for ${selectedIndustryTitle} sector:` 
                                : "Select an Industry above to see recommended agents."}
                        </p>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                            {relevantPersonas.map((persona: any) => {
                                const Icon = persona.icon;
                                const isRecommended = selectedIndustryTitle && persona.applicableIndustries && persona.applicableIndustries.includes(selectedIndustryTitle);
                                
                                return (
                                <button key={persona.id} onClick={() => handleMultiSelectToggle('aiPersona', persona.id)} className={`p-3 rounded-lg border text-left transition-all flex items-start gap-3 ${params.aiPersona.includes(persona.id) ? 'border-black bg-gray-50 shadow-sm' : 'border-gray-200 hover:bg-gray-50 bg-white'} ${isRecommended ? 'ring-1 ring-green-400 bg-green-50/30' : ''}`}>
                                    <div className={`p-2 rounded-md ${params.aiPersona.includes(persona.id) ? 'bg-white' : 'bg-gray-100'}`}>
                                        <Icon className={`w-5 h-5 ${params.aiPersona.includes(persona.id) ? 'text-black' : 'text-gray-400'}`} />
                                    </div>
                                    <div>
                                        <div className="font-semibold text-sm text-gray-900 flex items-center gap-2">
                                            {persona.title}
                                            {isRecommended && <span className="px-1.5 py-0.5 rounded bg-green-100 text-green-800 text-[10px] font-bold">Recommended</span>}
                                        </div>
                                        <p className="text-xs text-gray-500 mt-0.5">{persona.description}</p>
                                    </div>
                                </button>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </div>
        );
        case 3: return (
            <div className="space-y-6">
                <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
                    <div className="mb-6 border-b border-gray-100 pb-4">
                        <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                            <TrendingUp className="w-5 h-5 text-black" /> {stepInfo.title}
                        </h3>
                        <p className="text-sm text-gray-500 mt-1">{stepInfo.description}</p>
                    </div>
                    <div>
                        <label className={labelStyles}>{step3Labels.valueProp}</label>
                        <textarea value={params.valueProposition} onChange={e => handleChange('valueProposition', e.target.value)} rows={3} className={inputStyles} placeholder="What unique value do you bring?" />
                    </div>
                    <div className="mt-4">
                        <label className={labelStyles}>{step3Labels.objective}</label>
                        <div className="flex flex-wrap gap-2 mb-2">
                            {loadingSuggestions ? <span className="text-xs text-black animate-pulse">AI Analyzing...</span> : 
                                suggestedObjectives.map((obj: string, i: number) => (
                                <button key={i} onClick={() => handleChange('problemStatement', obj)} className="text-xs px-3 py-1 bg-gray-100 text-gray-800 rounded-full hover:bg-gray-200 border border-gray-300 transition-colors">+ {obj}</button>
                                ))
                            }
                        </div>
                        <textarea value={params.problemStatement} onChange={e => handleChange('problemStatement', e.target.value)} rows={4} className={inputStyles} />
                    </div>
                    <QualityAnalysis params={params} />
                </div>
            </div>
        );
        case 10: return <RegionalComfortIndex region={targetRegion} country={targetCountry} />;

        // --- PHASE 3: INTELLIGENCE & SIMULATION ---
        case 5: return <DueDiligenceSuite partnerName={params.idealPartnerProfile} partnerType="Organization" />;
        case 6: return <PartnerIntelligenceDashboard params={params} />;
        case 8: return <PredictiveGrowthModel location={GLOBAL_CITY_DATABASE[targetCountry]} timeHorizon={5} onModelComplete={() => {}} />;
        case 11: return <AlternativeLocationMatcher originalLocation={GLOBAL_CITY_DATABASE[targetCountry]} requirements={{}} />;
        case 99: return (
            <div className="space-y-6">
                <div className="bg-white p-6 rounded-xl text-gray-900 border border-gray-300 shadow-sm">
                    <h3 className="text-xl font-bold mb-2">Strategic Simulation Engine</h3>
                    <p className="text-gray-600 text-sm mb-6">Model tariff impacts, trade disruptions, and economic shifts in real-time.</p>
                    <TradeDisruptionWidget mode="simulator" />
                </div>
            </div>
        );

        // --- PHASE 4: EXECUTION ---
        case 7: return <RelationshipBuilder partnerName={params.idealPartnerProfile} partnerType="org" />;
        case 9: return <StakeholderPerspectiveModule selectedPerspectives={params.stakeholderPerspectives || []} onPerspectiveChange={(val) => handleChange('stakeholderPerspectives', val)} primaryObjective={params.problemStatement} />;
        case 12: return <ReviewStep reportData={{ title: params.reportName, sections: []}} updateReportData={() => {}} />;
        
        default: return null;
    }
});

const ReportGenerator: React.FC<ReportGeneratorProps> = ({
    params,
    onParamsChange,
    savedReports,
    onSaveReport,
    onLoadReport,
    onDeleteReport
}) => {
    const [activePhaseId, setActivePhaseId] = useState('phase-1');
    const [activeStepIndex, setActiveStepIndex] = useState(0); 
    
    const [targetRegion, setTargetRegion] = useState('');
    const [targetCountry, setTargetCountry] = useState('');
    const [isManualIndustry, setIsManualIndustry] = useState(false);
    const [suggestedObjectives, setSuggestedObjectives] = useState<string[]>([]);
    const [suggestedPartners, setSuggestedPartners] = useState<string[]>([]);
    const [loadingSuggestions, setLoadingSuggestions] = useState(false);

    // Scroll container ref
    const scrollContainerRef = useRef<HTMLDivElement>(null);

    // Auto-Return Logic: If we are loading a saved report, sync state
    useEffect(() => {
        if (params.reportName && params.region) {
            const parts = params.region.split(', ');
            if (parts.length > 1) {
                setTargetCountry(parts[0]);
                setTargetRegion(parts[1]);
            } else {
                setTargetRegion(params.region);
            }
        }
    }, [params.reportName]);

    // Scroll to top effect
    useEffect(() => {
        if (scrollContainerRef.current) {
            scrollContainerRef.current.scrollTop = 0;
        }
    }, [activePhaseId, activeStepIndex]);

    // Get current phase and step ID
    const currentPhaseIndex = PHASES.findIndex(p => p.id === activePhaseId);
    const currentPhase = PHASES[currentPhaseIndex];
    const currentStepId = currentPhase.steps[activeStepIndex];

    // Styles (White Theme)
    const inputStyles = "w-full p-3 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-black outline-none transition-all text-sm text-gray-900 shadow-sm placeholder-gray-400";
    const labelStyles = "block text-sm font-bold text-gray-800 mb-2 tracking-wide";

    const handleChange = useCallback((field: keyof ReportParameters, value: any) => {
        onParamsChange({ ...params, [field]: value });
    }, [params, onParamsChange]);

    const handleMultiSelectToggle = useCallback((field: keyof ReportParameters, value: string) => {
        const currentValues = params[field] as string[] || [];
        const newValues = currentValues.includes(value) ? currentValues.filter(v => v !== value) : [...currentValues, value];
        if (newValues.length === 0 && (params[field] as string[]).length > 0) return; 
        onParamsChange({ ...params, [field]: newValues });
    }, [params, onParamsChange]);

    // Suggestions Effect
    useEffect(() => {
        if (currentStepId === 3 && params.region && params.industry.length > 0 && suggestedObjectives.length === 0) {
             setLoadingSuggestions(true);
             getDynamicScopeSuggestions(params.region, targetCountry, params.industry[0], params.organizationType)
                .then(data => {
                    setSuggestedObjectives(data.objectives);
                    setSuggestedPartners(data.partners);
                    setLoadingSuggestions(false);
                });
        }
    }, [currentStepId, params.region, targetCountry, params.industry, params.organizationType, suggestedObjectives.length]);

    const handleNext = () => {
        if (activeStepIndex < currentPhase.steps.length - 1) {
            setActiveStepIndex(prev => prev + 1);
        } else if (currentPhaseIndex < PHASES.length - 1) {
            setActivePhaseId(PHASES[currentPhaseIndex + 1].id);
            setActiveStepIndex(0);
        }
    };

    const handleBack = () => {
        if (activeStepIndex > 0) {
            setActiveStepIndex(prev => prev - 1);
        } else if (currentPhaseIndex > 0) {
            const prevPhase = PHASES[currentPhaseIndex - 1];
            setActivePhaseId(prevPhase.id);
            setActiveStepIndex(prevPhase.steps.length - 1);
        }
    };

    // Ensure user can return to start easily
    const handleReset = () => {
        setActivePhaseId('phase-1');
        setActiveStepIndex(0);
    };

    const currentTiers = TIERS_BY_ORG_TYPE[params.organizationType] || TIERS_BY_ORG_TYPE['Default'] || [];
    const step3Labels = STEP_3_LABELS[params.organizationType] || STEP_3_LABELS['Default'];
    const relevantIndustries = INDUSTRIES; 

    // Logic to check if "scoring" or "readiness" should be shown
    // We only show it if Opportunity Score has been calculated (triggered by user input/sim)
    const showMetrics = params.opportunityScore && params.opportunityScore.totalScore > 0;

    return (
        <div className="flex gap-8 items-start h-[calc(100vh-100px)] bg-gray-50 text-gray-900">
            
            {/* Phase Navigation (Left Rail) */}
            <div className="w-64 flex-shrink-0 space-y-4 hidden lg:block">
                {PHASES.map((phase, idx) => {
                    const isActive = phase.id === activePhaseId;
                    const isPast = idx < currentPhaseIndex;
                    const Icon = phase.icon;
                    
                    return (
                        <div key={phase.id} className={`relative p-4 rounded-xl border transition-all duration-300 ${isActive ? 'bg-white border-black shadow-md' : 'bg-transparent border-transparent opacity-60'}`}>
                            <div className="flex items-center gap-3 mb-1">
                                <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${isActive ? 'bg-black text-white' : isPast ? 'bg-green-100 text-green-600' : 'bg-gray-200 text-gray-500'}`}>
                                    {isPast ? '✓' : <Icon className="w-4 h-4" />}
                                </div>
                                <h3 className={`font-bold text-sm ${isActive ? 'text-black' : 'text-gray-500'}`}>{phase.title}</h3>
                            </div>
                            <p className="text-xs text-gray-500 pl-11">{phase.description}</p>
                            {/* Connector */}
                            {idx < PHASES.length - 1 && (
                                <div className="absolute left-8 top-14 bottom-0 w-px bg-gray-300 -ml-0.5 h-6" />
                            )}
                        </div>
                    );
                })}
                <button onClick={handleReset} className="mt-8 ml-4 text-xs text-gray-500 hover:text-black transition-colors">
                    ⟲ Reset Workflow
                </button>
            </div>

            {/* Main Content Card */}
            <div className="flex-grow flex flex-col h-full bg-white rounded-2xl shadow-xl border border-gray-200 overflow-hidden">
                
                {/* Header */}
                <header className="px-8 py-6 border-b border-gray-200 bg-white flex justify-between items-center">
                    <div>
                        <h2 className="text-2xl font-extrabold text-gray-900 tracking-tight">{currentPhase.title}</h2>
                        <p className="text-sm text-gray-500 mt-1">Step {activeStepIndex + 1} of {currentPhase.steps.length}: {currentPhase.description}</p>
                    </div>
                    
                    {/* Opportunity Window - HIDDEN UNTIL INPUT */}
                    {showMetrics && (
                        <div className="hidden md:flex items-center gap-4 animate-fade-in">
                            <div className="px-4 py-2 bg-gray-50 rounded-lg border border-gray-200 shadow-sm">
                                <span className="block text-xs font-bold text-gray-400 uppercase tracking-wider">Readiness</span>
                                <span className="text-lg font-bold text-green-600">Calculated</span>
                            </div>
                            <div className="px-4 py-2 bg-gray-50 rounded-lg border border-gray-200 shadow-sm">
                                <span className="block text-xs font-bold text-gray-400 uppercase tracking-wider">Nexus Score</span>
                                <span className="text-lg font-bold text-blue-600">{params.opportunityScore?.totalScore || 0}</span>
                            </div>
                        </div>
                    )}
                </header>

                {/* Scrollable Body */}
                <div ref={scrollContainerRef} className="flex-grow overflow-y-auto p-8 bg-gray-50">
                    <div className="max-w-4xl mx-auto">
                        <WizardStepContent
                            stepId={currentStepId}
                            params={params}
                            handleChange={handleChange}
                            onParamsChange={onParamsChange}
                            handleMultiSelectToggle={handleMultiSelectToggle}
                            targetRegion={targetRegion}
                            setTargetRegion={setTargetRegion}
                            targetCountry={targetCountry}
                            setTargetCountry={setTargetCountry}
                            isManualIndustry={isManualIndustry}
                            setIsManualIndustry={setIsManualIndustry}
                            relevantIndustries={relevantIndustries}
                            inputStyles={inputStyles}
                            labelStyles={labelStyles}
                            currentTiers={currentTiers}
                            step3Labels={step3Labels}
                            suggestedObjectives={suggestedObjectives}
                            suggestedPartners={suggestedPartners}
                            loadingSuggestions={loadingSuggestions}
                            savedReports={savedReports}
                            onSaveReport={onSaveReport}
                            onLoadReport={onLoadReport}
                            onDeleteReport={onDeleteReport}
                        />
                    </div>
                </div>

                {/* Footer */}
                <footer className="px-8 py-4 border-t border-gray-200 bg-white flex justify-between items-center">
                    <button 
                        onClick={handleBack} 
                        disabled={currentPhaseIndex === 0 && activeStepIndex === 0}
                        className="px-6 py-2.5 rounded-lg text-gray-600 font-medium hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                    >
                        Back
                    </button>
                    
                    <div className="flex gap-2">
                        <button 
                            onClick={handleNext}
                            className="px-8 py-2.5 rounded-lg bg-black text-white font-bold hover:bg-gray-800 shadow-md transition-all transform hover:-translate-y-0.5"
                        >
                            {currentPhaseIndex === PHASES.length - 1 && activeStepIndex === currentPhase.steps.length - 1 ? 'Generate Final Report' : 'Continue'}
                        </button>
                    </div>
                </footer>
            </div>
            
            {/* Right Rail */}
            <div className="w-80 flex-shrink-0 hidden xl:block bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden h-full">
                <Inquire params={params} />
            </div>
        </div>
    );
};

export default ReportGenerator;