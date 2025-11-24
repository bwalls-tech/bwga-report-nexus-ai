import React from 'react';
import { ReportParameters } from '../types';
import { FileText, Zap, GlobeIcon, ActivityIcon, PlusCircleIcon, LayoutDashboardIcon } from './Icons';

interface CommandCenterProps {
    savedReports: ReportParameters[];
    onCreateNew: () => void;
    onLoadReport: (report: ReportParameters) => void;
    onOpenInstant: () => void;
    onOpenSimulator: () => void;
}

const CommandCenter: React.FC<CommandCenterProps> = ({ 
    savedReports, 
    onCreateNew, 
    onLoadReport,
    onOpenInstant,
    onOpenSimulator 
}) => {
    return (
        <div className="min-h-full bg-gray-50 text-gray-900 p-6 md:p-10 overflow-y-auto">
            {/* Header */}
            <header className="mb-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-extrabold tracking-tight text-gray-900 flex items-center gap-3">
                        <GlobeIcon className="w-8 h-8 text-black" />
                        Strategic Command Center
                    </h1>
                    <p className="text-gray-500 mt-2">
                        Global Intelligence Overview & Mission Control
                    </p>
                </div>
                <div className="flex items-center gap-2 text-sm font-medium text-green-700 bg-green-50 px-3 py-1 rounded-full border border-green-200">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                    </span>
                    System Operational
                </div>
            </header>

            {/* Main Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                
                {/* Left Col: Quick Actions & Active Missions */}
                <div className="lg:col-span-2 space-y-8">
                    
                    {/* Quick Launch */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <button 
                            onClick={onCreateNew}
                            className="group relative overflow-hidden bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-all duration-300 border border-gray-200 text-left"
                        >
                            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                                <PlusCircleIcon className="w-24 h-24 text-black" />
                            </div>
                            <div className="relative z-10">
                                <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center mb-4">
                                    <FileText className="w-6 h-6 text-gray-800" />
                                </div>
                                <h3 className="text-xl font-bold text-gray-900 mb-1">Launch New Mission</h3>
                                <p className="text-gray-500 text-sm">Start a comprehensive strategic report wizard.</p>
                            </div>
                        </button>

                        <button 
                            onClick={onOpenInstant}
                            className="group relative overflow-hidden bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-all duration-300 border border-gray-200 text-left"
                        >
                            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                                <Zap className="w-24 h-24 text-black" />
                            </div>
                            <div className="relative z-10">
                                <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center mb-4">
                                    <LayoutDashboardIcon className="w-6 h-6 text-gray-800" />
                                </div>
                                <h3 className="text-xl font-bold text-gray-900 mb-1">Instant Intelligence</h3>
                                <p className="text-gray-500 text-sm">Generate rapid insights with one click.</p>
                            </div>
                        </button>
                    </div>

                    {/* Active Operations List */}
                    <div className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm">
                        <div className="p-5 border-b border-gray-200 flex justify-between items-center">
                            <h3 className="font-bold text-lg text-gray-900 flex items-center gap-2">
                                <ActivityIcon className="w-5 h-5 text-black" />
                                Active Operations
                            </h3>
                            <span className="text-xs text-gray-500 uppercase tracking-wider">
                                {savedReports.length} Missions Active
                            </span>
                        </div>
                        
                        {savedReports.length === 0 ? (
                            <div className="p-10 text-center">
                                <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <FileText className="w-8 h-8 text-gray-400" />
                                </div>
                                <p className="text-gray-500 mb-4">No active missions found.</p>
                                <button onClick={onCreateNew} className="text-black hover:underline text-sm font-medium transition-colors">
                                    + Initialize First Mission
                                </button>
                            </div>
                        ) : (
                            <div className="divide-y divide-gray-100">
                                {savedReports.map((report, idx) => (
                                    <div 
                                        key={idx} 
                                        className="p-4 hover:bg-gray-50 transition-colors cursor-pointer group flex items-center justify-between"
                                        onClick={() => onLoadReport(report)}
                                    >
                                        <div className="flex items-center gap-4">
                                            <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-xs font-bold text-gray-600 border border-gray-200">
                                                {report.region.substring(0, 2).toUpperCase()}
                                            </div>
                                            <div>
                                                <h4 className="font-bold text-gray-900 group-hover:text-black transition-colors">
                                                    {report.reportName || 'Untitled Operation'}
                                                </h4>
                                                <div className="flex items-center gap-3 mt-1">
                                                    <span className="text-xs text-gray-500 flex items-center gap-1">
                                                        <span className="w-1.5 h-1.5 rounded-full bg-yellow-500"></span>
                                                        {report.organizationType}
                                                    </span>
                                                    <span className="text-xs text-gray-500">
                                                        {report.industry[0] || 'General Sector'}
                                                    </span>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="text-right">
                                            <span className="text-xs font-mono text-gray-400 block mb-1">
                                                {new Date(report.createdAt || Date.now()).toLocaleDateString()}
                                            </span>
                                            <span className="inline-block px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-blue-50 text-blue-700 border border-blue-100">
                                                {report.status || 'In Progress'}
                                            </span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>

                {/* Right Col: Visualizations & Tools */}
                <div className="space-y-8">
                    {/* Placeholder for Global Threat Map */}
                    <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm">
                        <h3 className="font-bold text-sm text-gray-500 uppercase tracking-wider mb-4">Global Threat Index</h3>
                        <div className="aspect-square bg-gray-50 rounded-lg relative overflow-hidden flex items-center justify-center border border-gray-200 group cursor-pointer" onClick={onOpenSimulator}>
                            {/* Abstract Map Circles */}
                            <div className="absolute inset-0 opacity-30">
                                <div className="absolute top-1/4 left-1/4 w-32 h-32 border border-black rounded-full animate-ping" style={{ animationDuration: '3s' }}></div>
                                <div className="absolute bottom-1/3 right-1/3 w-24 h-24 border border-red-500 rounded-full animate-ping" style={{ animationDuration: '4s' }}></div>
                            </div>
                            <div className="text-center relative z-10">
                                <span className="text-4xl font-black text-gray-900 block">High</span>
                                <span className="text-xs text-red-600 font-bold">Volatility Detected</span>
                            </div>
                            <div className="absolute bottom-0 left-0 right-0 bg-white/90 p-4 border-t border-gray-100">
                                <p className="text-xs text-gray-600 font-mono text-center">Open Simulator to analyze impact &rarr;</p>
                            </div>
                        </div>
                    </div>

                    {/* System Status */}
                    <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm">
                        <h3 className="font-bold text-sm text-gray-500 uppercase tracking-wider mb-4">Nexus Brain Status</h3>
                        <div className="space-y-3">
                            <div className="flex justify-between items-center text-sm">
                                <span className="text-gray-600">NSIL Engine</span>
                                <span className="text-green-600 font-bold">Online</span>
                            </div>
                            <div className="w-full bg-gray-100 h-1 rounded-full">
                                <div className="bg-green-500 h-1 rounded-full w-full"></div>
                            </div>
                            
                            <div className="flex justify-between items-center text-sm mt-2">
                                <span className="text-gray-600">RROI Diagnostic</span>
                                <span className="text-green-600 font-bold">Online</span>
                            </div>
                            <div className="w-full bg-gray-100 h-1 rounded-full">
                                <div className="bg-green-500 h-1 rounded-full w-[95%]"></div>
                            </div>

                            <div className="flex justify-between items-center text-sm mt-2">
                                <span className="text-gray-600">Trade Simulator</span>
                                <span className="text-yellow-600 font-bold">Standby</span>
                            </div>
                            <div className="w-full bg-gray-100 h-1 rounded-full">
                                <div className="bg-yellow-500 h-1 rounded-full w-[100%]"></div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CommandCenter;