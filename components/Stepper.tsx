import React from 'react';

interface StepperProps {
    steps: string[];
    currentStep: number;
    onStepClick: (stepIndex: number) => void;
}

const Stepper: React.FC<StepperProps> = ({ steps, currentStep, onStepClick }) => {
    return (
        <div className="w-full">
            <div className="flex items-center justify-between relative">
                {/* Connecting Line */}
                <div className="absolute top-1/2 left-0 w-full h-1 bg-gray-200 -z-0 transform -translate-y-1/2 rounded-full"></div>
                <div 
                    className="absolute top-1/2 left-0 h-1 bg-gray-800 -z-0 transform -translate-y-1/2 rounded-full transition-all duration-500" 
                    style={{ width: `${((currentStep - 1) / (steps.length - 1)) * 100}%` }}
                ></div>

                {steps.map((step, index) => {
                    const stepNum = index + 1;
                    const isActive = stepNum <= currentStep;
                    const isCompleted = stepNum < currentStep;

                    return (
                        <div key={index} className="relative z-10 flex flex-col items-center group cursor-pointer" onClick={() => onStepClick(stepNum)}>
                            <div 
                                className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-all duration-300 border-2 
                                ${isActive ? 'bg-gray-800 border-gray-800 text-white scale-110 shadow-md' : 'bg-white border-gray-300 text-gray-400 hover:border-gray-500'}`}
                            >
                                {isCompleted ? '✓' : stepNum}
                            </div>
                            <div className={`absolute top-12 w-32 text-center text-xs font-semibold transition-colors duration-300 ${isActive ? 'text-gray-800' : 'text-gray-400'}`}>
                                {step}
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default Stepper;