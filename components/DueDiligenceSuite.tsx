import React, { useState, useEffect } from 'react';
import { generateSearchGroundedContent } from '../services/nexusService';

interface DueDiligenceSuiteProps {
    partnerName: string;
    partnerType: string;
}

const DueDiligenceSuite: React.FC<DueDiligenceSuiteProps> = ({ partnerName, partnerType }) => {
    const [report, setReport] = useState<{text: string, sources: any[]} | null>(null);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        let isMounted = true;

        const fetchData = async () => {
            if (partnerName) {
                if (isMounted) {
                    setLoading(true);
                    setReport(null);
                }
                
                try {
                    const query = `Conduct a due diligence check on ${partnerName} (${partnerType}). Look for recent legal issues, financial news, and reputation risks. Provide a summary with citations.`;
                    const result = await generateSearchGroundedContent(query);
                    
                    if (isMounted) {
                        setReport(result);
                        setLoading(false);
                    }
                } catch (error) {
                    console.error("Due Diligence Error:", error);
                    if (isMounted) setLoading(false);
                }
            } else {
                if (isMounted) {
                    setReport(null);
                    setLoading(false);
                }
            }
        };

        fetchData();

        return () => {
            isMounted = false;
        };
    }, [partnerName, partnerType]);

    return (
        <div className="p-6 bg-white rounded-xl border border-gray-200 shadow-sm">
            <h4 className="text-lg font-semibold text-gray-800 mb-2 flex items-center gap-2">
                Due Diligence Module
                <span className="px-2 py-0.5 rounded-full bg-blue-100 text-blue-700 text-xs font-bold">Search Grounded</span>
            </h4>
            
            {loading ? (
                <div className="space-y-3 animate-pulse">
                    <div className="h-4 bg-gray-200 rounded w-full"></div>
                    <div className="h-4 bg-gray-200 rounded w-5/6"></div>
                    <p className="text-xs text-gray-400">Scanning global databases...</p>
                </div>
            ) : !partnerName ? (
                 <p className="text-sm text-gray-500 italic">Please define an Ideal Partner Profile in the "Scope & Context" step to run due diligence.</p>
            ) : (
                <div>
                    <div className="text-sm text-gray-700 mb-4 whitespace-pre-wrap leading-relaxed">{report?.text || "No information found."}</div>
                    {report?.sources && report.sources.length > 0 && (
                        <div className="mt-4 pt-4 border-t border-gray-100">
                            <h5 className="text-xs font-bold text-gray-500 uppercase mb-2">Sources</h5>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                                {report.sources.map((chunk, i) => (
                                    chunk.web?.uri && (
                                        <a key={i} href={chunk.web.uri} target="_blank" rel="noopener noreferrer" className="text-xs text-blue-600 hover:underline truncate block flex items-center gap-1">
                                            <span className="text-gray-400">🔗</span> {chunk.web.title || chunk.web.uri}
                                        </a>
                                    )
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};
export default DueDiligenceSuite;