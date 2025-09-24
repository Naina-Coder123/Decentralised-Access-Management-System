import React, { useState } from 'react';
import { Wallet, Share2, Trash2, Eye, EyeOff, Award, Calendar, Shield, Building, ChevronDown, ChevronRight } from 'lucide-react';

interface Credential {
  id: string;
  type: string;
  issuer: string;
  issuerLogo: string;
  issuedDate: string;
  expiryDate: string;
  status: 'active' | 'expired';
  description: string;
  verificationCount: number;
}

const HolderDashboard = () => {
  const [credentials] = useState<Credential[]>([
    {
      id: '1',
      type: 'Computer Science Degree',
      issuer: 'MIT University',
      issuerLogo: '🎓',
      issuedDate: '2024-05-15',
      expiryDate: '2029-05-15',
      status: 'active',
      description: 'Bachelor of Science in Computer Science with specialization in AI and Machine Learning',
      verificationCount: 12
    },
    {
      id: '2',
      type: 'Professional Driver License',
      issuer: 'Department of Motor Vehicles',
      issuerLogo: '🚗',
      issuedDate: '2024-01-20',
      expiryDate: '2028-01-20',
      status: 'active',
      description: 'Class A Commercial Driver License with endorsements for hazardous materials',
      verificationCount: 5
    },
    {
      id: '3',
      type: 'AWS Cloud Practitioner',
      issuer: 'Amazon Web Services',
      issuerLogo: '☁️',
      issuedDate: '2023-08-10',
      expiryDate: '2024-08-10',
      status: 'expired',
      description: 'AWS Certified Cloud Practitioner certification demonstrating foundational cloud knowledge',
      verificationCount: 8
    },
    {
      id: '4',
      type: 'Identity Verification',
      issuer: 'Government Identity Services',
      issuerLogo: '🏛️',
      issuedDate: '2024-03-01',
      expiryDate: '2034-03-01',
      status: 'active',
      description: 'Official government-issued digital identity verification with biometric data',
      verificationCount: 25
    }
  ]);

  const [expandedCard, setExpandedCard] = useState<string | null>(null);
  const [shareModalOpen, setShareModalOpen] = useState<string | null>(null);

  const toggleCardExpansion = (id: string) => {
    setExpandedCard(expandedCard === id ? null : id);
  };

  const handleShare = (credentialId: string) => {
    setShareModalOpen(credentialId);
  };

  const handleRevoke = (credentialId: string) => {
    // In a real app, this would revoke the credential
    console.log('Revoking credential:', credentialId);
  };

  const activeCredentials = credentials.filter(c => c.status === 'active');
  const expiredCredentials = credentials.filter(c => c.status === 'expired');
  const totalVerifications = credentials.reduce((sum, c) => sum + c.verificationCount, 0);

  const stats = [
    { label: 'Total Credentials', value: credentials.length, color: 'from-blue-600 to-blue-700', icon: Award },
    { label: 'Active', value: activeCredentials.length, color: 'from-green-600 to-green-700', icon: Shield },
    { label: 'Total Verifications', value: totalVerifications, color: 'from-purple-600 to-purple-700', icon: Eye },
    { label: 'Expired', value: expiredCredentials.length, color: 'from-yellow-600 to-yellow-700', icon: Calendar }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 flex items-center">
            <Wallet className="h-8 w-8 mr-3 text-blue-600" />
            Digital Wallet
          </h1>
          <p className="text-gray-600 mt-2">Manage your verifiable credentials securely</p>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => (
          <div
            key={index}
            className="bg-white rounded-2xl p-6 border border-gray-100 shadow-lg hover:shadow-xl transition-all duration-300 animate-fade-in-up"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">{stat.label}</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">{stat.value}</p>
              </div>
              <div className={`w-12 h-12 bg-gradient-to-r ${stat.color} rounded-xl flex items-center justify-center`}>
                <stat.icon className="h-6 w-6 text-white" />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Active Credentials */}
      <div className="mb-12">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Active Credentials</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {activeCredentials.map((credential, index) => (
            <div
              key={credential.id}
              className="bg-white rounded-2xl border border-gray-100 shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden animate-fade-in-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Card Header */}
              <div className="bg-gradient-to-r from-blue-600 to-teal-600 p-6 text-white">
                <div className="flex items-center justify-between mb-4">
                  <div className="text-3xl">{credential.issuerLogo}</div>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                    <span className="text-sm font-medium">Active</span>
                  </div>
                </div>
                <h3 className="text-lg font-semibold mb-1">{credential.type}</h3>
                <p className="text-blue-100 text-sm">{credential.issuer}</p>
              </div>

              {/* Card Content */}
              <div className="p-6">
                <div className="flex items-center justify-between text-sm text-gray-600 mb-4">
                  <div className="flex items-center">
                    <Calendar className="h-4 w-4 mr-1" />
                    Issued: {credential.issuedDate}
                  </div>
                  <div className="flex items-center">
                    <Eye className="h-4 w-4 mr-1" />
                    {credential.verificationCount} uses
                  </div>
                </div>

                {/* Expandable Details */}
                <button
                  onClick={() => toggleCardExpansion(credential.id)}
                  className="flex items-center justify-between w-full text-left mb-4 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors duration-200"
                >
                  <span className="text-sm font-medium text-gray-700">Credential Details</span>
                  {expandedCard === credential.id ? (
                    <ChevronDown className="h-4 w-4 text-gray-500" />
                  ) : (
                    <ChevronRight className="h-4 w-4 text-gray-500" />
                  )}
                </button>

                {expandedCard === credential.id && (
                  <div className="mb-4 p-4 bg-gray-50 rounded-lg animate-fade-in">
                    <p className="text-sm text-gray-600 mb-3">{credential.description}</p>
                    <div className="grid grid-cols-2 gap-4 text-xs">
                      <div>
                        <span className="font-medium text-gray-700">Expires:</span>
                        <p className="text-gray-600">{credential.expiryDate}</p>
                      </div>
                      <div>
                        <span className="font-medium text-gray-700">Issuer:</span>
                        <p className="text-gray-600">{credential.issuer}</p>
                      </div>
                    </div>
                  </div>
                )}

                {/* Action Buttons */}
                <div className="flex space-x-3">
                  <button
                    onClick={() => handleShare(credential.id)}
                    className="flex-1 inline-flex items-center justify-center px-4 py-2 bg-gradient-to-r from-blue-600 to-teal-600 text-white text-sm font-medium rounded-lg hover:from-blue-700 hover:to-teal-700 transform hover:scale-105 transition-all duration-200"
                  >
                    <Share2 className="h-4 w-4 mr-2" />
                    Share Proof
                  </button>
                  <button
                    onClick={() => handleRevoke(credential.id)}
                    className="px-4 py-2 border border-red-300 text-red-600 text-sm font-medium rounded-lg hover:bg-red-50 transform hover:scale-105 transition-all duration-200"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Expired Credentials */}
      {expiredCredentials.length > 0 && (
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Expired Credentials</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {expiredCredentials.map((credential, index) => (
              <div
                key={credential.id}
                className="bg-white rounded-2xl border border-gray-200 shadow-lg opacity-75 hover:opacity-100 transition-all duration-300 overflow-hidden"
              >
                <div className="bg-gradient-to-r from-gray-500 to-gray-600 p-6 text-white">
                  <div className="flex items-center justify-between mb-4">
                    <div className="text-3xl opacity-75">{credential.issuerLogo}</div>
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-yellow-400 rounded-full"></div>
                      <span className="text-sm font-medium">Expired</span>
                    </div>
                  </div>
                  <h3 className="text-lg font-semibold mb-1">{credential.type}</h3>
                  <p className="text-gray-200 text-sm">{credential.issuer}</p>
                </div>
                
                <div className="p-6">
                  <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                    <div className="flex items-center">
                      <Calendar className="h-4 w-4 mr-1" />
                      Expired: {credential.expiryDate}
                    </div>
                  </div>
                  <button className="w-full px-4 py-2 bg-gray-100 text-gray-500 text-sm font-medium rounded-lg cursor-not-allowed">
                    Expired
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Share Modal */}
      {shareModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full animate-scale-in">
            <div className="p-6 border-b border-gray-100">
              <h2 className="text-xl font-bold text-gray-900">Share Credential Proof</h2>
              <p className="text-gray-600 mt-1">Generate a verifiable proof for this credential</p>
            </div>
            
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Verifier Request ID
                </label>
                <input
                  type="text"
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Enter verification request ID"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Select what to share
                </label>
                <div className="space-y-2">
                  <label className="flex items-center">
                    <input type="checkbox" defaultChecked className="mr-2" />
                    <span className="text-sm text-gray-700">Credential type</span>
                  </label>
                  <label className="flex items-center">
                    <input type="checkbox" defaultChecked className="mr-2" />
                    <span className="text-sm text-gray-700">Issuer information</span>
                  </label>
                  <label className="flex items-center">
                    <input type="checkbox" className="mr-2" />
                    <span className="text-sm text-gray-700">Issue date</span>
                  </label>
                </div>
              </div>
            </div>

            <div className="p-6 border-t border-gray-100 flex justify-end space-x-4">
              <button
                onClick={() => setShareModalOpen(null)}
                className="px-6 py-2 border border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 transition-all duration-200"
              >
                Cancel
              </button>
              <button className="px-6 py-2 bg-gradient-to-r from-blue-600 to-teal-600 text-white font-medium rounded-xl hover:from-blue-700 hover:to-teal-700 transform hover:scale-105 transition-all duration-200">
                Generate Proof
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default HolderDashboard;