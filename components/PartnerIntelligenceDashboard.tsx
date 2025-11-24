import React, { useState, useEffect } from 'react';
import type { ReportParameters } from '../types';

interface PartnerProfile {
  id: string;
  name: string;
  type: 'government' | 'ngo' | 'academic' | 'community' | 'business' | 'international';
  credibilityScore: number;
  trackRecord: Array<{
    project: string;
    outcome: 'success' | 'partial' | 'failure';
    year: number;
    description: string;
  }>;
  expertise: string[];
  culturalContext: {
    communicationStyle: string;
    decisionMaking: string;
    relationshipBuilding: string;
    conflictResolution: string;
  };
  riskFactors: Array<{
    category: string;
    level: 'low' | 'medium' | 'high';
    description: string;
  }>;
  contactInfo: {
    primary: string;
    backup?: string;
    preferredMethod: 'email' | 'phone' | 'in-person' | 'formal-letter';
  };
  lastUpdated: string;
}

interface PartnerIntelligenceDashboardProps {
  params: Partial<ReportParameters>;
  onPartnerSelect?: (partner: PartnerProfile) => void;
}

const PartnerIntelligenceDashboard: React.FC<PartnerIntelligenceDashboardProps> = ({
  params,
  onPartnerSelect
}) => {
  const [partners, setPartners] = useState<PartnerProfile[]>([]);
  const [selectedPartner, setSelectedPartner] = useState<PartnerProfile | null>(null);
  const [filterType, setFilterType] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState('');

  // Mock data - in real implementation, this would come from API
  useEffect(() => {
    const mockPartners: PartnerProfile[] = [
      {
        id: 'gov-ministry-energy',
        name: 'Ministry of Energy - Kenya',
        type: 'government',
        credibilityScore: 87,
        trackRecord: [
          { project: 'Solar Farm Initiative', outcome: 'success', year: 2023, description: 'Successfully implemented 200MW solar capacity' },
          { project: 'Rural Electrification', outcome: 'success', year: 2022, description: 'Connected 50,000 households to grid' }
        ],
        expertise: ['Energy Policy', 'Infrastructure Development', 'Regulatory Framework'],
        culturalContext: {
          communicationStyle: 'Formal and hierarchical',
          decisionMaking: 'Consensus-based with ministerial approval',
          relationshipBuilding: 'Long-term partnerships valued',
          conflictResolution: 'Mediation through formal channels'
        },
        riskFactors: [
          { category: 'Political', level: 'medium', description: 'Government changes can affect commitments' },
          { category: 'Bureaucratic', level: 'low', description: 'Standard approval processes in place' }
        ],
        contactInfo: {
          primary: 'perm-sec@energy.go.ke',
          preferredMethod: 'formal-letter'
        },
        lastUpdated: '2024-11-15'
      },
      {
        id: 'ngo-green-development',
        name: 'Green Development Initiative',
        type: 'ngo',
        credibilityScore: 92,
        trackRecord: [
          { project: 'Community Solar Training', outcome: 'success', year: 2023, description: 'Trained 500 local technicians' },
          { project: 'Sustainable Agriculture', outcome: 'success', year: 2022, description: 'Implemented in 20 villages' }
        ],
        expertise: ['Community Development', 'Sustainable Energy', 'Capacity Building'],
        culturalContext: {
          communicationStyle: 'Collaborative and community-focused',
          decisionMaking: 'Participatory with community input',
          relationshipBuilding: 'Trust-based, long-term engagement',
          conflictResolution: 'Community mediation preferred'
        },
        riskFactors: [
          { category: 'Funding', level: 'medium', description: 'Dependent on donor funding cycles' },
          { category: 'Capacity', level: 'low', description: 'Strong local network and expertise' }
        ],
        contactInfo: {
          primary: 'director@gdi.org',
          backup: '+254-700-123456',
          preferredMethod: 'email'
        },
        lastUpdated: '2024-11-18'
      },
      {
        id: 'academic-tech-university',
        name: 'Technical University of Kenya',
        type: 'academic',
        credibilityScore: 89,
        trackRecord: [
          { project: 'Engineering Research Partnership', outcome: 'success', year: 2023, description: 'Joint research on renewable energy' },
          { project: 'Student Internship Program', outcome: 'success', year: 2022, description: 'Placed 200 students in industry' }
        ],
        expertise: ['Engineering Education', 'Research & Development', 'Technical Training'],
        culturalContext: {
          communicationStyle: 'Academic and evidence-based',
          decisionMaking: 'Committee-based with academic review',
          relationshipBuilding: 'Knowledge-sharing and collaboration',
          conflictResolution: 'Academic dispute resolution processes'
        },
        riskFactors: [
          { category: 'Academic Calendar', level: 'low', description: 'Semester-based availability' },
          { category: 'Funding', level: 'medium', description: 'Research grant dependencies' }
        ],
        contactInfo: {
          primary: 'research@tukenya.ac.ke',
          preferredMethod: 'email'
        },
        lastUpdated: '2024-11-12'
      }
    ];
    setPartners(mockPartners);
  }, []);

  const filteredPartners = partners.filter(partner => {
    const matchesType = filterType === 'all' || partner.type === filterType;
    const matchesSearch = partner.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         partner.expertise.some(exp => exp.toLowerCase().includes(searchTerm.toLowerCase()));
    return matchesType && matchesSearch;
  });

  const getCredibilityColor = (score: number) => {
    if (score >= 85) return 'text-green-600';
    if (score >= 70) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getRiskColor = (level: string) => {
    switch (level) {
      case 'low': return 'text-green-600';
      case 'medium': return 'text-yellow-600';
      case 'high': return 'text-red-600';
      default: return 'text-gray-400';
    }
  };

  return (
    <div className="partner-intelligence-dashboard space-y-6 text-gray-900">
      <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
        <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-3">
          <span className="text-black">🤝</span>
          Partner Intelligence Dashboard
        </h2>
        <p className="text-gray-500 mb-6">
          Comprehensive intelligence on potential partners across government, NGO, academic, and community sectors.
          Build confidence through verified track records, cultural insights, and risk assessments.
        </p>

        {/* Search and Filter Controls */}
        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <div className="flex-1">
            <input
              type="text"
              placeholder="Search partners by name or expertise..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-4 py-2 bg-white border border-gray-300 rounded-lg text-gray-900 placeholder-gray-400 focus:ring-2 focus:ring-black focus:outline-none"
            />
          </div>
          <div className="flex gap-2 flex-wrap">
            {['all', 'government', 'ngo', 'academic', 'community', 'business', 'international'].map(type => (
              <button
                key={type}
                onClick={() => setFilterType(type)}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  filterType === type
                    ? 'bg-black text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {type === 'all' ? 'All Types' : type.charAt(0).toUpperCase() + type.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {/* Partner Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredPartners.map(partner => (
            <div
              key={partner.id}
              className="partner-card bg-gray-50 p-4 rounded-lg border border-gray-200 hover:border-black transition-colors cursor-pointer"
              onClick={() => {
                setSelectedPartner(partner);
                onPartnerSelect?.(partner);
              }}
            >
              <div className="flex justify-between items-start mb-3">
                <div>
                  <h3 className="font-bold text-gray-900 text-lg">{partner.name}</h3>
                  <span className={`text-xs px-2 py-1 rounded-full font-semibold ${
                    partner.type === 'government' ? 'bg-blue-100 text-blue-700' :
                    partner.type === 'ngo' ? 'bg-green-100 text-green-700' :
                    partner.type === 'academic' ? 'bg-purple-100 text-purple-700' :
                    partner.type === 'community' ? 'bg-orange-100 text-orange-700' :
                    'bg-gray-200 text-gray-700'
                  }`}>
                    {partner.type.charAt(0).toUpperCase() + partner.type.slice(1)}
                  </span>
                </div>
                <div className="text-right">
                  <div className={`text-lg font-bold ${getCredibilityColor(partner.credibilityScore)}`}>
                    {partner.credibilityScore}
                  </div>
                  <div className="text-xs text-gray-500">Credibility</div>
                </div>
              </div>

              <div className="mb-3">
                <div className="text-sm text-gray-500 mb-2">Key Expertise:</div>
                <div className="flex flex-wrap gap-1">
                  {partner.expertise.slice(0, 2).map(exp => (
                    <span key={exp} className="text-xs bg-white border border-gray-200 px-2 py-1 rounded text-gray-700">
                      {exp}
                    </span>
                  ))}
                  {partner.expertise.length > 2 && (
                    <span className="text-xs text-gray-400">+{partner.expertise.length - 2} more</span>
                  )}
                </div>
              </div>

              <div className="mb-3">
                <div className="text-sm text-gray-500 mb-1">Recent Success:</div>
                <div className="text-sm text-gray-900 font-medium">
                  {partner.trackRecord[0]?.project || 'No recent projects'}
                </div>
              </div>

              <div className="flex justify-between items-center text-xs text-gray-500 border-t border-gray-200 pt-2 mt-2">
                <span>Risk: <span className={`font-bold ${getRiskColor(partner.riskFactors[0]?.level || 'low')}`}>
                  {partner.riskFactors[0]?.level.toUpperCase() || 'LOW'}
                </span></span>
                <span>Updated: {new Date(partner.lastUpdated).toLocaleDateString()}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Detailed Partner View Modal */}
      {selectedPartner && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl">
            <div className="p-6 border-b border-gray-200 bg-gray-50 rounded-t-xl">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-2xl font-bold text-gray-900">{selectedPartner.name}</h3>
                  <span className={`text-sm px-3 py-1 rounded-full font-medium inline-block mt-2 ${
                    selectedPartner.type === 'government' ? 'bg-blue-100 text-blue-800' :
                    selectedPartner.type === 'ngo' ? 'bg-green-100 text-green-800' :
                    selectedPartner.type === 'academic' ? 'bg-purple-100 text-purple-800' :
                    selectedPartner.type === 'community' ? 'bg-orange-100 text-orange-800' :
                    'bg-gray-200 text-gray-800'
                  }`}>
                    {selectedPartner.type.charAt(0).toUpperCase() + selectedPartner.type.slice(1)} Partner
                  </span>
                </div>
                <button
                  onClick={() => setSelectedPartner(null)}
                  className="text-gray-400 hover:text-black text-3xl leading-none"
                >
                  &times;
                </button>
              </div>
            </div>

            <div className="p-6 space-y-6">
              {/* Credibility Overview */}
              <div className="grid md:grid-cols-3 gap-4">
                <div className="bg-gray-50 p-4 rounded-lg text-center border border-gray-200">
                  <div className={`text-3xl font-bold ${getCredibilityColor(selectedPartner.credibilityScore)}`}>
                    {selectedPartner.credibilityScore}
                  </div>
                  <div className="text-sm text-gray-500">Credibility Score</div>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg text-center border border-gray-200">
                  <div className="text-3xl font-bold text-blue-600">
                    {selectedPartner.trackRecord.length}
                  </div>
                  <div className="text-sm text-gray-500">Projects Completed</div>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg text-center border border-gray-200">
                  <div className="text-3xl font-bold text-orange-600">
                    {selectedPartner.expertise.length}
                  </div>
                  <div className="text-sm text-gray-500">Expertise Areas</div>
                </div>
              </div>

              {/* Track Record */}
              <div>
                <h4 className="text-lg font-bold text-gray-900 mb-3">Track Record</h4>
                <div className="space-y-3">
                  {selectedPartner.trackRecord.map((record, index) => (
                    <div key={index} className="bg-white border border-gray-200 p-4 rounded-lg hover:shadow-sm transition-shadow">
                      <div className="flex justify-between items-start mb-2">
                        <h5 className="font-bold text-gray-900">{record.project}</h5>
                        <span className={`text-xs px-2 py-1 rounded font-medium ${
                          record.outcome === 'success' ? 'bg-green-100 text-green-800' :
                          record.outcome === 'partial' ? 'bg-yellow-100 text-yellow-800' :
                          'bg-red-100 text-red-800'
                        }`}>
                          {record.outcome.toUpperCase()}
                        </span>
                      </div>
                      <p className="text-sm text-gray-600">{record.description}</p>
                      <div className="text-xs text-gray-400 mt-2">{record.year}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Cultural Context */}
              <div>
                <h4 className="text-lg font-bold text-gray-900 mb-3">Cultural & Communication Context</h4>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="bg-blue-50 p-4 rounded-lg border border-blue-100">
                    <h5 className="font-bold text-blue-800 mb-2 text-sm uppercase">Communication Style</h5>
                    <p className="text-sm text-blue-900">{selectedPartner.culturalContext.communicationStyle}</p>
                  </div>
                  <div className="bg-blue-50 p-4 rounded-lg border border-blue-100">
                    <h5 className="font-bold text-blue-800 mb-2 text-sm uppercase">Decision Making</h5>
                    <p className="text-sm text-blue-900">{selectedPartner.culturalContext.decisionMaking}</p>
                  </div>
                  <div className="bg-blue-50 p-4 rounded-lg border border-blue-100">
                    <h5 className="font-bold text-blue-800 mb-2 text-sm uppercase">Relationship Building</h5>
                    <p className="text-sm text-blue-900">{selectedPartner.culturalContext.relationshipBuilding}</p>
                  </div>
                  <div className="bg-blue-50 p-4 rounded-lg border border-blue-100">
                    <h5 className="font-bold text-blue-800 mb-2 text-sm uppercase">Conflict Resolution</h5>
                    <p className="text-sm text-blue-900">{selectedPartner.culturalContext.conflictResolution}</p>
                  </div>
                </div>
              </div>

              {/* Risk Assessment */}
              <div>
                <h4 className="text-lg font-bold text-gray-900 mb-3">Risk Assessment</h4>
                <div className="space-y-3">
                  {selectedPartner.riskFactors.map((risk, index) => (
                    <div key={index} className="bg-white border border-gray-200 p-4 rounded-lg">
                      <div className="flex justify-between items-start mb-2">
                        <h5 className="font-bold text-gray-900">{risk.category} Risk</h5>
                        <span className={`text-xs px-2 py-1 rounded font-bold ${
                            risk.level === 'low' ? 'bg-green-100 text-green-800' : 
                            risk.level === 'medium' ? 'bg-yellow-100 text-yellow-800' : 'bg-red-100 text-red-800'
                        }`}>
                          {risk.level.toUpperCase()}
                        </span>
                      </div>
                      <p className="text-sm text-gray-600">{risk.description}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Contact Information */}
              <div className="bg-gray-50 p-6 rounded-xl border border-gray-200">
                <h4 className="text-lg font-bold text-gray-900 mb-4">Contact Information</h4>
                <div className="space-y-3">
                  <div className="flex justify-between border-b border-gray-200 pb-2">
                    <span className="text-sm font-medium text-gray-500">Primary Contact</span>
                    <span className="text-sm font-bold text-gray-900">{selectedPartner.contactInfo.primary}</span>
                  </div>
                  {selectedPartner.contactInfo.backup && (
                    <div className="flex justify-between border-b border-gray-200 pb-2">
                      <span className="text-sm font-medium text-gray-500">Backup Contact</span>
                      <span className="text-sm font-bold text-gray-900">{selectedPartner.contactInfo.backup}</span>
                    </div>
                  )}
                  <div className="flex justify-between pt-1">
                    <span className="text-sm font-medium text-gray-500">Preferred Method</span>
                    <span className="text-sm font-bold text-blue-600 capitalize">{selectedPartner.contactInfo.preferredMethod}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PartnerIntelligenceDashboard;