
import React, { useState } from 'react';
import { ShieldCheck, GlobeIcon, Zap, FileText, CloseIcon, NexusLogo, CheckCircle, BarChart, BrainCircuit, TrendingUp, Layers, Settings, Target } from './Icons';

// Additional Icons for the Landing Page
const QuoteIcon = ({ className }: { className?: string }) => (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24"><path d="M14.017 21L14.017 18C14.017 16.8954 14.9124 16 16.017 16H19.017C19.5693 16 20.017 15.5523 20.017 15V9C20.017 8.44772 19.5693 8 19.017 8H15.017C14.4647 8 14.017 8.44772 14.017 9V11C14.017 11.5523 13.5693 12 13.017 12H12.017V5H22.017V15C22.017 18.3137 19.3307 21 16.017 21H14.017ZM5.0166 21L5.0166 18C5.0166 16.8954 5.91203 16 7.0166 16H10.0166C10.5689 16 11.0166 15.5523 11.0166 15V9C11.0166 8.44772 10.5689 8 10.0166 8H6.0166C5.46432 8 5.0166 8.44772 5.0166 9V11C5.0166 11.5523 4.56889 12 4.0166 12H3.0166V5H13.0166V15C13.0166 18.3137 10.3303 21 7.0166 21H5.0166Z" /></svg>
);

interface LandingPageProps {
    onEnter: () => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onEnter }) => {
    const [isTncOpen, setIsTncOpen] = useState(false);
    const [isComplianceOpen, setIsComplianceOpen] = useState(false);
    const [accepted, setAccepted] = useState(false);

    return (
        <div className="min-h-screen bg-white flex flex-col font-sans text-slate-900 selection:bg-nexus-gold-500 selection:text-white">
            
            {/* 1. HERO SECTION - Midnight Blue */}
            <div className="relative bg-nexus-midnight text-white pt-32 pb-24 px-6 text-center overflow-hidden border-b border-slate-800">
                {/* Decorative Background Elements */}
                <div className="absolute top-0 left-0 w-full h-full overflow-hidden opacity-10">
                    <div className="absolute top-[-10%] right-[-5%] w-[600px] h-[600px] bg-blue-900 rounded-full blur-[100px]"></div>
                    <div className="absolute bottom-[-10%] left-[-5%] w-[600px] h-[600px] bg-nexus-gold-700 rounded-full blur-[100px]"></div>
                </div>

                <div className="relative z-10 max-w-5xl mx-auto flex flex-col items-center">
                    <div className="mb-8 animate-fade-in">
                        <div className="inline-flex items-center justify-center p-3 bg-white/5 border border-white/10 rounded-2xl shadow-2xl mb-8 backdrop-blur-sm">
                            <NexusLogo className="w-12 h-12 text-nexus-gold-400" />
                        </div>
                        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight leading-tight mb-4">
                            BWGA Nexus
                        </h1>
                        <h2 className="text-2xl md:text-4xl font-serif text-nexus-gold-400 tracking-wide">
                            Investment Intelligence Platform
                        </h2>
                    </div>
                    
                    <p className="text-lg md:text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed font-light mb-10">
                        A comprehensive, enterprise-grade investment analysis system. We combine advanced algorithmic analysis with professional reporting to break the misconceptions of unknown markets and unlock global value.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4">
                        <button onClick={() => document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' })} className="px-8 py-4 bg-nexus-gold-500 text-white font-bold rounded-lg hover:bg-nexus-gold-600 transition-all shadow-lg">
                            Access the Platform
                        </button>
                        <button onClick={() => document.getElementById('system')?.scrollIntoView({ behavior: 'smooth' })} className="px-8 py-4 bg-white/10 text-white font-semibold rounded-lg hover:bg-white/20 transition-all border border-white/20">
                            How It Works
                        </button>
                    </div>
                </div>
            </div>

            {/* 2. THE PROBLEM (Narrative) - Marble/White */}
            <div className="py-24 px-6 bg-slate-50">
                <div className="max-w-6xl mx-auto">
                    <div className="grid md:grid-cols-2 gap-16 items-start">
                        <div>
                            <h3 className="text-3xl font-serif font-bold text-nexus-midnight mb-6 flex items-center gap-3">
                                <span className="w-1 h-8 bg-nexus-gold-500 rounded-full"></span>
                                The 100-Year Confidence Gap
                            </h3>
                            <p className="text-lg text-slate-600 leading-relaxed">
                                For a century, the primary barrier to regional investment has not been a lack of opportunity, but a lack of confidence. This gap is created by high information costs, fear of unknown risks (political, social, operational), and the inability for local leaders and global investors to speak the same strategic language.
                            </p>
                        </div>

                        <div>
                            <h3 className="text-3xl font-serif font-bold text-nexus-midnight mb-6 flex items-center gap-3">
                                <span className="w-1 h-8 bg-nexus-gold-500 rounded-full"></span>
                                Strapping a Rocket to a Cart
                            </h3>
                            <p className="text-lg text-slate-600 leading-relaxed">
                                Major consulting firms are using AI to make a decades-old process faster, not smarter. Their model was built for an era where "boots on the ground" was prohibitively expensive. <strong className="text-nexus-midnight">We built a new engine.</strong> We move beyond static data to "Live Symbiosis"—finding deals no human would spot.
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* 3. THE PLATFORM (System Architecture) - Clean White */}
            <div id="system" className="py-24 px-6 bg-white border-y border-slate-200">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-16">
                        <span className="text-nexus-gold-600 font-bold tracking-widest uppercase text-sm">System Architecture</span>
                        <h2 className="text-4xl font-bold text-nexus-midnight mt-2 mb-4">Enterprise-Grade Investment Intelligence</h2>
                        <p className="text-slate-500 max-w-2xl mx-auto text-lg">
                            A complete solution for investment decision-making, strategic planning, and risk assessment.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        {[
                            {
                                icon: BrainCircuit,
                                title: "12-Component Algo",
                                desc: "Advanced investment algorithm with industry-specific multipliers tailored to local realities."
                            },
                            {
                                icon: Layers,
                                title: "3-Tier Classification",
                                desc: "Automatic categorization of opportunities into Premium, Strategic, and Emerging tiers."
                            },
                            {
                                icon: TrendingUp,
                                title: "Real-time ROI",
                                desc: "Dynamic financial projections with break-even analysis and cash flow forecasting."
                            },
                            {
                                icon: ShieldCheck,
                                title: "Comprehensive Risk",
                                desc: "Deep-dive assessment covering political, operational, and market risks with mitigation strategies."
                            },
                            {
                                icon: Target,
                                title: "Monte Carlo Sim",
                                desc: "Predictive stress-testing running 1,000+ iterations to model best and worst-case scenarios."
                            },
                            {
                                icon: Settings,
                                title: "Sensitivity Analysis",
                                desc: "Isolate variables like infrastructure cost and labor rates to see impact on viability."
                            }
                        ].map((feature, i) => {
                            const Icon = feature.icon;
                            return (
                                <div key={i} className="p-8 rounded-xl bg-slate-50 border border-slate-100 hover:border-nexus-gold-400 hover:shadow-xl transition-all duration-300 group">
                                    <div className="w-14 h-14 bg-white rounded-xl flex items-center justify-center mb-6 shadow-sm border border-slate-100 group-hover:bg-nexus-midnight transition-colors">
                                        <Icon className="w-7 h-7 text-nexus-midnight group-hover:text-nexus-gold-400" />
                                    </div>
                                    <h4 className="text-xl font-bold text-nexus-midnight mb-3">{feature.title}</h4>
                                    <p className="text-slate-600 leading-relaxed">{feature.desc}</p>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>

            {/* 4. THE REVOLUTION (Breaking Misconceptions) - Midnight/Dark */}
            <div className="bg-nexus-midnight py-24 px-6 text-white relative overflow-hidden">
                <div className="absolute inset-0 opacity-5 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
                <div className="max-w-5xl mx-auto relative z-10">
                    <div className="grid md:grid-cols-2 gap-16 items-center">
                        <div>
                            <h2 className="text-3xl md:text-4xl font-bold mb-6 leading-tight">
                                A System Never Before Developed.
                            </h2>
                            <div className="space-y-6 text-slate-300 text-lg leading-relaxed">
                                <p>
                                    What people have been missing is an <strong className="text-white">affordable, standardized lens</strong> to view the world. There needs to be a system that can break the misconceptions of "unknown places."
                                </p>
                                <p>
                                    Whether you are a Mayor in Mindanao, an Investor in Zurich, or an NGO in Nairobi, Nexus AI provides the same rigorous, data-backed intelligence. It allows you to do research on what is really going on in the world, removing the "fear tax" from emerging markets.
                                </p>
                            </div>
                        </div>
                        <div className="bg-white/5 p-8 rounded-2xl border border-white/10 backdrop-blur-md">
                            <QuoteIcon className="w-10 h-10 text-nexus-gold-500 mb-6" />
                            <p className="text-xl font-serif italic text-slate-200 leading-relaxed mb-6">
                                "I built this system after years of working directly with local leaders who had the will, the people, and the resources—but not the platform to show it. Nexus AI is the tool I wish they had. It's a bridge of confidence."
                            </p>
                            <div className="flex items-center gap-4">
                                <div className="w-10 h-1 bg-nexus-gold-500 rounded-full"></div>
                                <div className="font-bold text-sm uppercase tracking-widest text-nexus-gold-400">The Founder, BW Global Advisory</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* 5. PRICING & ACCESS - Marble/White (Prestige) */}
            <div id="pricing" className="py-24 px-6 bg-slate-50">
                <div className="max-w-6xl mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-bold text-nexus-midnight mb-4">Simple, Transparent Access</h2>
                        <p className="text-slate-600 max-w-2xl mx-auto text-lg">
                            Gain full access to the BW Nexus Investment Intelligence Platform. No hidden fees.
                        </p>
                    </div>

                    {/* Pricing Grid */}
                    <div className="grid md:grid-cols-4 gap-6 mb-16">
                        
                        {/* 7 Day Pass - Highlighted */}
                        <div className="md:col-span-4 lg:col-span-1 bg-nexus-midnight text-white rounded-2xl p-8 flex flex-col items-center text-center shadow-2xl transform scale-105 z-10 border border-slate-800">
                            <div className="bg-nexus-gold-500 text-white text-xs font-bold px-3 py-1 rounded-full mb-6 uppercase tracking-wider">Most Popular</div>
                            <h3 className="text-xl font-bold text-white mb-2">7 Day Pass</h3>
                            <div className="text-5xl font-bold text-nexus-gold-400 mb-2">$15</div>
                            <p className="text-slate-400 text-sm mb-8">One-time payment</p>
                            <ul className="space-y-3 text-sm text-slate-300 mb-8 text-left w-full">
                                <li className="flex gap-2"><CheckCircle className="w-4 h-4 text-green-400" /> Unlimited Reports</li>
                                <li className="flex gap-2"><CheckCircle className="w-4 h-4 text-green-400" /> All 12 Modules</li>
                                <li className="flex gap-2"><CheckCircle className="w-4 h-4 text-green-400" /> PDF & Word Export</li>
                            </ul>
                        </div>

                        {/* Quarterly */}
                        <div className="bg-white border border-slate-200 rounded-2xl p-8 flex flex-col items-center text-center hover:border-nexus-gold-400 transition-all hover:shadow-lg">
                            <h3 className="text-lg font-bold text-nexus-midnight mb-4">Quarterly</h3>
                            <div className="text-4xl font-bold text-slate-900 mb-2">$175</div>
                            <p className="text-slate-500 text-xs mb-8">Billed every 3 months</p>
                            <ul className="space-y-3 text-sm text-slate-600 text-left w-full">
                                <li className="flex gap-2"><CheckCircle className="w-4 h-4 text-blue-600" /> Unlimited Reports</li>
                                <li className="flex gap-2"><CheckCircle className="w-4 h-4 text-blue-600" /> All 12 Modules</li>
                                <li className="flex gap-2"><CheckCircle className="w-4 h-4 text-blue-600" /> Strategic Archives</li>
                            </ul>
                        </div>

                        {/* Bi-Annual */}
                        <div className="bg-white border border-slate-200 rounded-2xl p-8 flex flex-col items-center text-center hover:border-nexus-gold-400 transition-all hover:shadow-lg relative overflow-hidden">
                            <div className="absolute top-0 right-0 bg-nexus-gold-500 text-xs font-bold px-2 py-1 text-white">VALUE</div>
                            <h3 className="text-lg font-bold text-nexus-midnight mb-4">Bi-Annual</h3>
                            <div className="text-4xl font-bold text-slate-900 mb-2">$435</div>
                            <p className="text-slate-500 text-xs mb-8">Billed every 6 months</p>
                            <ul className="space-y-3 text-sm text-slate-600 text-left w-full">
                                <li className="flex gap-2"><CheckCircle className="w-4 h-4 text-blue-600" /> Everything in Quarterly</li>
                                <li className="flex gap-2"><CheckCircle className="w-4 h-4 text-blue-600" /> Priority Processing</li>
                                <li className="flex gap-2"><CheckCircle className="w-4 h-4 text-blue-600" /> Dedicated Support</li>
                            </ul>
                        </div>

                        {/* Annual */}
                        <div className="bg-white border border-slate-200 rounded-2xl p-8 flex flex-col items-center text-center hover:border-nexus-gold-400 transition-all hover:shadow-lg">
                            <h3 className="text-lg font-bold text-nexus-midnight mb-4">Annual</h3>
                            <div className="text-4xl font-bold text-slate-900 mb-2">$777</div>
                            <p className="text-slate-500 text-xs mb-8">Billed yearly</p>
                            <ul className="space-y-3 text-sm text-slate-600 text-left w-full">
                                <li className="flex gap-2"><CheckCircle className="w-4 h-4 text-blue-600" /> Everything in Bi-Annual</li>
                                <li className="flex gap-2"><CheckCircle className="w-4 h-4 text-blue-600" /> VIP Strategy Session</li>
                                <li className="flex gap-2"><CheckCircle className="w-4 h-4 text-blue-600" /> Early Access Features</li>
                            </ul>
                        </div>
                    </div>

                    {/* Gateway */}
                    <div className="max-w-md mx-auto text-center">
                        <button 
                            onClick={() => setIsTncOpen(true)}
                            className="text-sm text-slate-500 hover:text-nexus-midnight transition-colors underline decoration-slate-300 underline-offset-4 mb-8 block mx-auto"
                        >
                            Review Terms & Conditions
                        </button>

                        <label className="flex items-center justify-center gap-3 mb-6 cursor-pointer group select-none">
                            <div 
                                onClick={() => setAccepted(!accepted)}
                                className={`w-6 h-6 rounded border transition-all flex items-center justify-center ${accepted ? 'bg-nexus-gold-500 border-nexus-gold-500' : 'border-slate-400 bg-white group-hover:border-nexus-gold-500'}`}
                            >
                                {accepted && <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>}
                            </div>
                            <span className="text-slate-600 font-medium group-hover:text-nexus-midnight transition-colors">I agree to the Terms & Conditions</span>
                        </label>

                        <button 
                            onClick={onEnter}
                            disabled={!accepted}
                            className={`w-full py-4 rounded-lg font-bold text-lg tracking-wide uppercase transition-all ${
                                accepted 
                                ? 'bg-nexus-midnight text-white hover:bg-slate-900 shadow-xl transform hover:-translate-y-1' 
                                : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                            }`}
                        >
                            Enter Platform
                        </button>
                    </div>

                </div>
            </div>

            {/* Footer */}
            <footer className="bg-white py-8 border-t border-slate-200 text-slate-500">
                <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-xs">&copy; 2024 BW Global Advisory. All Rights Reserved.</p>
                    <button onClick={() => setIsComplianceOpen(true)} className="text-xs font-bold hover:text-nexus-midnight uppercase tracking-widest transition-colors">
                        Compliance & Ethics
                    </button>
                </div>
            </footer>

            {/* Modals */}
            {isTncOpen && (
                <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                    <div className="bg-white w-full max-w-3xl h-[80vh] rounded-xl shadow-2xl flex flex-col border border-slate-200">
                        <div className="p-6 border-b border-slate-200 flex justify-between items-center bg-slate-50 rounded-t-xl">
                            <h3 className="text-lg font-bold text-nexus-midnight">Terms & Conditions</h3>
                            <button onClick={() => setIsTncOpen(false)} className="text-slate-400 hover:text-nexus-midnight"><CloseIcon className="w-6 h-6" /></button>
                        </div>
                        <div className="flex-grow overflow-y-auto p-8 text-sm text-slate-600 leading-relaxed space-y-6">
                            <h4 className="font-bold text-xl text-nexus-midnight">BW Nexus AI Platform Agreement</h4>
                            <p>By clicking "Accept and Continue," you agree to be bound by the following terms.</p>
                            <section>
                                <h5 className="font-bold text-nexus-midnight mb-2">1. Service Description</h5>
                                <p>AI-powered intelligence for regional development. Provided "as-is".</p>
                            </section>
                            <section>
                                <h5 className="font-bold text-nexus-midnight mb-2">2. User Responsibilities</h5>
                                <p>You are responsible for accuracy and independent verification.</p>
                            </section>
                            <section>
                                <h5 className="font-bold text-nexus-midnight mb-2">3. Data & Privacy</h5>
                                <p>Information you provide is used solely for generating reports. We do not sell your data.</p>
                            </section>
                        </div>
                        <div className="p-6 border-t border-slate-200 flex justify-end gap-3 bg-slate-50 rounded-b-xl">
                            <button onClick={() => setIsTncOpen(false)} className="px-5 py-2 bg-white border border-slate-300 text-slate-700 rounded hover:bg-slate-50 font-medium">Close</button>
                            <button onClick={() => { setAccepted(true); setIsTncOpen(false); }} className="px-5 py-2 bg-nexus-gold-500 text-white font-bold rounded hover:bg-nexus-gold-600">I Agree</button>
                        </div>
                    </div>
                </div>
            )}

            {isComplianceOpen && (
                <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                    <div className="bg-white w-full max-w-4xl h-[85vh] rounded-xl shadow-2xl flex flex-col border border-slate-200">
                        <div className="p-6 border-b border-slate-200 flex justify-between items-center bg-slate-50 rounded-t-xl">
                            <div className="flex items-center gap-3">
                                <ShieldCheck className="w-6 h-6 text-nexus-gold-500" />
                                <h3 className="text-lg font-bold text-nexus-midnight">Governance & Ethics</h3>
                            </div>
                            <button onClick={() => setIsComplianceOpen(false)} className="text-slate-400 hover:text-nexus-midnight"><CloseIcon className="w-6 h-6" /></button>
                        </div>
                        <div className="flex-grow overflow-y-auto p-10 text-sm text-slate-600 leading-relaxed space-y-8">
                            <div>
                                <h2 className="text-xl font-bold text-nexus-midnight mb-4">Ethical AI Framework</h2>
                                <p>We are committed to responsible AI development, prioritizing human-centricity, fairness, and transparency in all our algorithms.</p>
                            </div>
                            <div>
                                <h2 className="text-xl font-bold text-nexus-midnight mb-4">Company Profile</h2>
                                <p>BW Global Advisory envisions a world where latent economic potential is unlocked through strategic symbiosis, not just competitive extraction.</p>
                            </div>
                        </div>
                        <div className="p-6 border-t border-slate-200 flex justify-end bg-slate-50 rounded-b-xl">
                            <button onClick={() => setIsComplianceOpen(false)} className="px-6 py-2 bg-nexus-midnight text-white font-bold rounded hover:bg-slate-800">Close</button>
                        </div>
                    </div>
                </div>
            )}

        </div>
    );
};
