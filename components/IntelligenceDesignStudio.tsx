
import React, { useState, useEffect } from 'react';
import { ReportParameters, UserProfile } from '../types';
import { Gateway } from './Gateway';
import { StrategicCanvas } from './StrategicCanvas';
import Inquire from './Inquire';

interface DesignStudioProps {
    params: ReportParameters;
    onParamsChange: (params: ReportParameters) => void;
    onProfileUpdate: (profile: UserProfile) => void;
}

export const IntelligenceDesignStudio: React.FC<DesignStudioProps> = ({
    params,
    onParamsChange,
    onProfileUpdate
}) => {
    const [isSetupComplete, setIsSetupComplete] = useState(false);

    // Auto-Scroll to top when view changes
    useEffect(() => {
        const container = document.getElementById('studio-scroll-container');
        if (container) {
            container.scrollTo({ top: 0, behavior: 'smooth' });
        }
    }, [isSetupComplete]);

    const handleBackToSetup = () => {
        setIsSetupComplete(false);
    };

    return (
        <div className="flex h-full w-full bg-gray-100 overflow-hidden">
            {/* Main Workspace - Flex grow to take available width */}
            <div className="flex-1 flex flex-col h-full overflow-hidden relative">
                {/* Scrollable Content Area */}
                <div className="flex-1 overflow-y-auto h-full w-full scroll-smooth" id="studio-scroll-container">
                    {!isSetupComplete ? (
                        <Gateway 
                            params={params} 
                            onUpdate={onParamsChange} 
                            onComplete={() => setIsSetupComplete(true)} 
                        />
                    ) : (
                        <StrategicCanvas 
                            params={params} 
                            onParamsChange={onParamsChange} 
                            onBack={handleBackToSetup}
                        />
                    )}
                </div>
            </div>

            {/* AI Co-Pilot (Fixed width on the right) */}
            <div className="w-96 border-l border-gray-200 bg-white shadow-xl z-40 flex-shrink-0 hidden xl:block h-full">
                <Inquire params={params} />
            </div>
        </div>
    );
};
