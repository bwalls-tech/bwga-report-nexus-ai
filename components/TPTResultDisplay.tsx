import React from 'react';
import type { TPT_Simulation } from '../types';

export const TPTResultDisplay: React.FC<{ sim: TPT_Simulation }> = ({ sim }) => (
    <div className="space-y-3">
        <div className="bg-nexus-surface-50 p-3 rounded-lg border border-nexus-border-medium">
            <h4 className="text-xs font-bold uppercase text-nexus-text-muted mb-1">Impact Analysis</h4>
            <p className="text-sm italic text-nexus-text-secondary">{sim.impactAnalysis}</p>
        </div>
        <div className="grid grid-cols-1 gap-2">
            {sim.predictedOutcomes.map(o => (
                <div key={o.metric} className="p-3 border-l-4 border-nexus-accent-cyan bg-white shadow-sm rounded-r-md flex justify-between items-center">
                    <p className="font-semibold text-sm text-nexus-text-primary">{o.metric}</p>
                    <div className="text-right">
                        <p className="text-xs text-nexus-text-muted uppercase tracking-wider">Projected Shift</p>
                        <p className="font-bold text-lg text-nexus-accent-cyan flex items-center gap-2">
                            {o.startValue} 
                            <span className="text-nexus-text-secondary text-sm">→</span> 
                            {o.endValue}
                        </p>
                    </div>
                </div>
            ))}
        </div>
    </div>
);