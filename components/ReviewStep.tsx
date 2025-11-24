
import React, { useState } from 'react';
import { generateSpeech, decodeAudioData } from '../services/nexusService';
import { Modality } from "@google/genai";

export const ReviewStep = ({ reportData, updateReportData }: { reportData?: any; updateReportData?: any }) => {
    const [isPlaying, setIsPlaying] = useState(false);
    const [audioLoading, setAudioLoading] = useState(false);

    const sections = reportData?.sections || [];
    const title = reportData?.title || "Report Summary";

    const handleListen = async () => {
        if (isPlaying) return;
        setAudioLoading(true);
        
        // Construct a summary text
        const textToSay = `Executive Briefing for ${title}. ${sections.map((s: any) => s.title + ". " + s.content).join(". ")}`;
        
        const base64Audio = await generateSpeech(textToSay);
        
        if (base64Audio) {
            try {
                const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
                const audioBuffer = await decodeAudioData(base64Audio, audioContext);
                
                const source = audioContext.createBufferSource();
                source.buffer = audioBuffer;
                source.connect(audioContext.destination);
                source.start();
                
                setAudioLoading(false);
                setIsPlaying(true);
                
                source.onended = () => {
                    setIsPlaying(false);
                    audioContext.close();
                };
            } catch (e) {
                console.error("Audio Playback Error", e);
                setAudioLoading(false);
            }
        } else {
            setAudioLoading(false);
        }
    };

    return (
        <div className="space-y-4">
            <div className="flex justify-between items-center">
                <h3 className="text-xl font-bold text-gray-800">Executive Summary Review</h3>
                <button 
                    onClick={handleListen}
                    disabled={isPlaying || audioLoading || sections.length === 0}
                    className={`flex items-center gap-2 px-4 py-2 rounded-full font-semibold text-sm transition-all ${isPlaying ? 'bg-green-100 text-green-700' : 'bg-gray-800 text-white hover:bg-gray-900 disabled:opacity-50 disabled:cursor-not-allowed'}`}
                >
                    {audioLoading ? (
                        <span className="animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full"></span>
                    ) : isPlaying ? (
                        <>
                            <span className="animate-pulse">●</span> Playing
                        </>
                    ) : (
                        <>
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" /></svg>
                            Listen to Briefing
                        </>
                    )}
                </button>
            </div>
            
            <div className="bg-gray-50 p-4 rounded-lg border border-gray-200 min-h-[100px]">
                {sections.length > 0 ? (
                    sections.map((s: any, i: number) => (
                        <div key={i} className="mb-3">
                            <h5 className="font-bold text-sm text-gray-700">{s.title}</h5>
                            <p className="text-sm text-gray-600">{s.content}</p>
                        </div>
                    ))
                ) : (
                    <div className="text-center text-gray-400 text-sm py-4">
                        No sections available to display. Run analysis modules first.
                    </div>
                )}
            </div>
        </div>
    );
};
