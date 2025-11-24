import React, { useState, useEffect, useRef } from 'react';
import { GoogleGenAI, LiveServerMessage, Modality, Blob } from "@google/genai";
import { ReportParameters, AgentType, ChatMessage } from '../types';
import { orchestrateAgentResponse } from '../services/nexusService';

interface InquireProps {
    params: ReportParameters;
    onApplySuggestions?: (suggestions: any) => void;
    [key: string]: any;
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const Inquire: React.FC<InquireProps> = ({ params, onApplySuggestions }) => {
    const [messages, setMessages] = useState<ChatMessage[]>([]);
    const [inputText, setInputText] = useState('');
    const [isLiveConnected, setIsLiveConnected] = useState(false);
    
    // Agent State Visualization
    const [activeAgent, setActiveAgent] = useState<AgentType | null>(null);
    const [agentStatus, setAgentStatus] = useState<string>('');

    // Live API Refs
    const audioContextRef = useRef<AudioContext | null>(null);
    const nextStartTimeRef = useRef<number>(0);
    const sourceNodeRef = useRef<AudioBufferSourceNode | null>(null);
    
    useEffect(() => {
        setMessages([{
            sender: 'ai', 
            text: "Welcome to Nexus. I am your Multi-Agent Intelligence System. 'The Scout' can search the web, 'The Strategist' handles complex analysis, and 'The Diplomat' aids in negotiation. How can we assist?"
        }]);
        return () => {
             if (audioContextRef.current) audioContextRef.current.close();
        };
    }, []);

    const handleSendMessage = async () => {
        if (!inputText.trim()) return;
        
        const userMsg = inputText;
        setMessages(prev => [...prev, { sender: 'user', text: userMsg }]);
        setInputText('');

        // 1. Determine Agent (Mock simulation of visual router)
        if (userMsg.toLowerCase().includes('news') || userMsg.toLowerCase().includes('search')) {
            setActiveAgent('scout');
            setAgentStatus('Scouring global databases...');
        } else if (userMsg.toLowerCase().includes('negotiate')) {
            setActiveAgent('diplomat');
            setAgentStatus('Analyzing cultural nuance...');
        } else {
            setActiveAgent('strategist');
            setAgentStatus('Simulating strategic outcomes...');
        }

        try {
            // 2. Call Orchestrator
            const context = `User is a ${params.organizationType} in ${params.region}. Industry: ${params.industry.join(', ')}.`;
            const response = await orchestrateAgentResponse(userMsg, context);
            
            setMessages(prev => [...prev, { 
                sender: 'ai', 
                text: response.content,
                agent: response.agent,
                sources: response.sources
            }]);
        } catch (e) {
            console.error("Chat Error", e);
            setMessages(prev => [...prev, { sender: 'ai', text: "System overload. Re-routing..." }]);
        } finally {
            setActiveAgent(null);
            setAgentStatus('');
        }
    };

    // --- Live API Logic (Simplified for brevity, same as before) ---
    const startLiveSession = async () => {
        setIsLiveConnected(true);
        const inputAudioContext = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 16000 });
        const outputAudioContext = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
        audioContextRef.current = outputAudioContext;
        const outputNode = outputAudioContext.createGain();
        outputNode.connect(outputAudioContext.destination);
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        
        const sessionPromise = ai.live.connect({
            model: 'gemini-2.5-flash-native-audio-preview-09-2025',
            config: {
                responseModalities: [Modality.AUDIO],
                speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: 'Zephyr' } } },
                systemInstruction: "You are Nexus. Interview the user to populate their strategic report.",
            },
            callbacks: {
                onopen: () => {
                    const source = inputAudioContext.createMediaStreamSource(stream);
                    const scriptProcessor = inputAudioContext.createScriptProcessor(4096, 1, 1);
                    scriptProcessor.onaudioprocess = (e) => {
                        const inputData = e.inputBuffer.getChannelData(0);
                        const pcmBlob = createBlob(inputData);
                        sessionPromise.then(session => session.sendRealtimeInput({ media: pcmBlob }));
                    };
                    source.connect(scriptProcessor);
                    scriptProcessor.connect(inputAudioContext.destination); // Keep alive
                },
                onmessage: async (msg: LiveServerMessage) => {
                    const base64Audio = msg.serverContent?.modelTurn?.parts?.[0]?.inlineData?.data;
                    if (base64Audio) {
                        const binaryString = atob(base64Audio);
                        const bytes = new Uint8Array(binaryString.length);
                        for (let i = 0; i < binaryString.length; i++) bytes[i] = binaryString.charCodeAt(i);
                        const dataInt16 = new Int16Array(bytes.buffer);
                        const buffer = outputAudioContext.createBuffer(1, dataInt16.length, 24000);
                        const channelData = buffer.getChannelData(0);
                        for (let i = 0; i < dataInt16.length; i++) channelData[i] = dataInt16[i] / 32768.0;
                        
                        const source = outputAudioContext.createBufferSource();
                        source.buffer = buffer;
                        source.connect(outputNode);
                        const currentTime = outputAudioContext.currentTime;
                        if (nextStartTimeRef.current < currentTime) nextStartTimeRef.current = currentTime;
                        source.start(nextStartTimeRef.current);
                        nextStartTimeRef.current += buffer.duration;
                    }
                },
                onclose: () => setIsLiveConnected(false),
                onerror: (e) => console.error(e)
            }
        });
    };

    const stopLiveSession = () => {
        setIsLiveConnected(false);
        if (audioContextRef.current) audioContextRef.current.close();
    };

    function createBlob(data: Float32Array): Blob {
        const l = data.length;
        const int16 = new Int16Array(l);
        for (let i = 0; i < l; i++) int16[i] = data[i] * 32768;
        const bytes = new Uint8Array(int16.buffer);
        let binary = '';
        for (let i = 0; i < bytes.byteLength; i++) binary += String.fromCharCode(bytes[i]);
        return { data: btoa(binary), mimeType: 'audio/pcm;rate=16000' };
    }

    return (
        <div className="h-full p-6 flex flex-col bg-white border-r border-gray-200">
            <div className="mb-6 border-b border-gray-100 pb-4">
                <h3 className="text-lg font-bold text-gray-800 flex items-center gap-2">
                    <span className={`w-3 h-3 rounded-full ${isLiveConnected ? 'bg-red-500 animate-pulse' : 'bg-green-500'}`}></span>
                    Nexus AI System
                </h3>
                <p className="text-xs text-gray-500 mt-1">Multi-Agent Orchestrator Active</p>
                
                <button onClick={isLiveConnected ? stopLiveSession : startLiveSession} className={`mt-4 w-full py-3 rounded-lg flex items-center justify-center gap-2 font-bold transition-all ${isLiveConnected ? 'bg-red-100 text-red-700' : 'bg-blue-600 text-white hover:bg-blue-700'}`}>
                    {isLiveConnected ? <><span className="animate-pulse">●</span> End Interview</> : <>🎙️ Live Interview</>}
                </button>
            </div>
            
            <div className="flex-grow overflow-y-auto mb-4 space-y-4 pr-2">
                {messages.map((msg, i) => (
                    <div key={i} className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}>
                        <div className={`max-w-[90%] p-3 rounded-2xl text-sm ${msg.sender === 'user' ? 'bg-blue-600 text-white rounded-br-none' : 'bg-gray-100 text-gray-800 rounded-bl-none border border-gray-200'}`}>
                            {msg.agent && (
                                <div className="text-xs font-bold uppercase tracking-wide mb-1 text-blue-600 border-b border-gray-200 pb-1">
                                    {msg.agent === 'scout' && '🕵️ The Scout'}
                                    {msg.agent === 'strategist' && '🧠 The Strategist'}
                                    {msg.agent === 'diplomat' && '🤝 The Diplomat'}
                                </div>
                            )}
                            {msg.text}
                        </div>
                        {msg.sources && msg.sources.length > 0 && (
                             <div className="mt-1 flex flex-wrap gap-1 max-w-[85%]">
                                {msg.sources.slice(0,2).map((s, idx) => (
                                    <a key={idx} href={s.uri} target="_blank" rel="noreferrer" className="text-[10px] bg-gray-50 border border-gray-200 px-1.5 py-0.5 rounded text-gray-500 hover:text-blue-600 truncate max-w-full block">
                                        🔗 {s.title}
                                    </a>
                                ))}
                            </div>
                        )}
                    </div>
                ))}
                {activeAgent && (
                     <div className="flex items-center gap-2 text-xs text-gray-400 animate-pulse">
                        {activeAgent === 'scout' && '🕵️'}
                        {activeAgent === 'strategist' && '🧠'}
                        {activeAgent === 'diplomat' && '🤝'}
                        <span>{agentStatus}</span>
                     </div>
                )}
            </div>

            <div className="mt-auto relative">
                <input type="text" value={inputText} onChange={(e) => setInputText(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()} placeholder="Ask Nexus..." className="w-full p-4 pr-12 bg-gray-50 border border-gray-300 rounded-xl text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none" />
                <button onClick={handleSendMessage} className="absolute right-2 top-2 p-2 text-blue-600 hover:bg-blue-100 rounded-lg">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" /></svg>
                </button>
            </div>
        </div>
    );
};
export default Inquire;