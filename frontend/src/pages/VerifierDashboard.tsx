import React, { useState } from 'react';
import { Search, CheckCircle, XCircle, Clock, AlertTriangle, Shield, Scan, FileCheck } from 'lucide-react';

interface VerificationRequest {
  id: string;
  holderName: string;
  credentialType: string;
  requestDate: string;
  status: 'pending' | 'verified' | 'rejected' | 'expired';
  riskLevel: 'low' | 'medium' | 'high';
  issuer: string;
}

const VerifierDashboard = () => {
  const [verificationRequests] = useState<VerificationRequest[]>([
    {
      id: '1',
      holderName: 'John Doe',
      credentialType: 'University Degree',
      requestDate: '2024-01-20',
      status: 'verified',
      riskLevel: 'low',
      issuer: 'MIT University'
    },
    {
      id: '2',
      holderName: 'Jane Smith',
      credentialType: 'Professional License',
      requestDate: '2024-01-19',
      status: 'verified',
      riskLevel: 'low',
      issuer: 'State Licensing Board'
    },
    {
      id: '3',
      holderName: 'Mike Johnson',
      credentialType: 'Identity Verification',
      requestDate: '2024-01-18',
      status: 'pending',
      riskLevel: 'medium',
      issuer: 'Government Services'
    },
    {
      id: '4',
      holderName: 'Sarah Wilson',
      credentialType: 'Medical License',
      requestDate: '2024-01-17',
      status: 'rejected',
      riskLevel: 'high',
      issuer: 'Medical Board'
    }
  ]);

  const [newRequest, setNewRequest] = useState({
    credentialType: '',
    requirements: ''
  });

  const [showNewRequestForm, setShowNewRequestForm] = useState(false);

  const handleNewRequest = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle new verification request
    console.log('New verification request:', newRequest);
    setNewRequest({ credentialType: '', requirements: '' });
    setShowNewRequestForm(false);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'verified': return 'text-green-600 bg-green-100';
      case 'rejected': return 'text-red-600 bg-red-100';
      case 'pending': return 'text-yellow-600 bg-yellow-100';
      case 'expired': return 'text-gray-600 bg-gray-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'verified': return CheckCircle;
      case 'rejected': return XCircle;
      case 'pending': return Clock;
      case 'expired': return AlertTriangle;
      default: return Clock;
    }
  };

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case 'low': return 'text-green-600 bg-green-100';
      case 'medium': return 'text-yellow-600 bg-yellow-100';
      case 'high': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const stats = [
    { 
      label: 'Total Verifications', 
      value: verificationRequests.length, 
      color: 'from-blue-600 to-blue-700', 
      icon: FileCheck 
    },
    { 
      label: 'Verified', 
      value: verificationRequests.filter(r => r.status === 'verified').length, 
      color: 'from-green-600 to-green-700', 
      icon: CheckCircle 
    },
    { 
      label: 'Pending', 
      value: verificationRequests.filter(r => r.status === 'pending').length, 
      color: 'from-yellow-600 to-yellow-700', 
      icon: Clock 
    },
    { 
      label: 'Rejected', 
      value: verificationRequests.filter(r => r.status === 'rejected').length, 
      color: 'from-red-600 to-red-700', 
      icon: XCircle 
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 flex items-center">
            <Shield className="h-8 w-8 mr-3 text-blue-600" />
            Verifier Dashboard
          </h1>
          <p className="text-gray-600 mt-2">Request and verify credentials securely</p>
        </div>
        <button
          onClick={() => setShowNewRequestForm(true)}
          className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-blue-600 to-teal-600 text-white font-medium rounded-xl hover:from-blue-700 hover:to-teal-700 transform hover:scale-105 transition-all duration-200 shadow-lg"
        >
          <Scan className="h-5 w-5 mr-2" />
          New Verification
        </button>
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

      {/* Quick Verification Tool */}
      <div className="bg-white rounded-2xl p-8 border border-gray-100 shadow-lg mb-8">
        <div className="text-center mb-6">
          <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-teal-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <Scan className="h-8 w-8 text-white" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Quick Verification</h2>
          <p className="text-gray-600">Scan QR code or enter verification details to validate a credential</p>
        </div>

        <div className="max-w-lg mx-auto">
          <div className="flex space-x-4 mb-6">
            <input
              type="text"
              placeholder="Enter verification code or scan QR"
              className="flex-1 px-6 py-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent text-center text-lg"
            />
            <button className="px-8 py-4 bg-gradient-to-r from-blue-600 to-teal-600 text-white font-medium rounded-xl hover:from-blue-700 hover:to-teal-700 transform hover:scale-105 transition-all duration-200">
              <Search className="h-5 w-5" />
            </button>
          </div>
          
          <div className="text-center">
            <button className="inline-flex items-center px-6 py-3 border border-blue-300 text-blue-600 rounded-xl hover:bg-blue-50 transition-all duration-200">
              <Scan className="h-4 w-4 mr-2" />
              Scan QR Code
            </button>
          </div>
        </div>
      </div>

      {/* New Request Form Modal */}
      {showNewRequestForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full animate-scale-in">
            <div className="p-6 border-b border-gray-100">
              <h2 className="text-2xl font-bold text-gray-900">New Verification Request</h2>
              <p className="text-gray-600 mt-1">Create a verification request for specific credentials</p>
            </div>
            
            <form onSubmit={handleNewRequest} className="p-6 space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Required Credential Type
                </label>
                <select
                  required
                  value={newRequest.credentialType}
                  onChange={(e) => setNewRequest({ ...newRequest, credentialType: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="">Select credential type</option>
                  <option value="University Degree">University Degree</option>
                  <option value="Professional License">Professional License</option>
                  <option value="Identity Verification">Identity Verification</option>
                  <option value="Employment Verification">Employment Verification</option>
                  <option value="Medical License">Medical License</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Additional Requirements
                </label>
                <textarea
                  value={newRequest.requirements}
                  onChange={(e) => setNewRequest({ ...newRequest, requirements: e.target.value })}
                  rows={4}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Specify any additional verification requirements..."
                />
              </div>

              <div className="flex justify-end space-x-4 pt-4">
                <button
                  type="button"
                  onClick={() => setShowNewRequestForm(false)}
                  className="px-6 py-3 border border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 transition-all duration-200"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-8 py-3 bg-gradient-to-r from-blue-600 to-teal-600 text-white font-medium rounded-xl hover:from-blue-700 hover:to-teal-700 transform hover:scale-105 transition-all duration-200"
                >
                  Create Request
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Verification Requests Table */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-lg overflow-hidden">
        <div className="p-6 border-b border-gray-100">
          <h2 className="text-xl font-semibold text-gray-900">Verification History</h2>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-4 text-left text-sm font-medium text-gray-500 uppercase tracking-wider">
                  Holder
                </th>
                <th className="px-6 py-4 text-left text-sm font-medium text-gray-500 uppercase tracking-wider">
                  Credential Type
                </th>
                <th className="px-6 py-4 text-left text-sm font-medium text-gray-500 uppercase tracking-wider">
                  Issuer
                </th>
                <th className="px-6 py-4 text-left text-sm font-medium text-gray-500 uppercase tracking-wider">
                  Request Date
                </th>
                <th className="px-6 py-4 text-left text-sm font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-4 text-left text-sm font-medium text-gray-500 uppercase tracking-wider">
                  Risk Level
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {verificationRequests.map((request, index) => {
                const StatusIcon = getStatusIcon(request.status);
                return (
                  <tr
                    key={request.id}
                    className="hover:bg-gray-50 transition-colors duration-200 animate-fade-in-up"
                    style={{ animationDelay: `${index * 50}ms` }}
                  >
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-teal-600 rounded-full flex items-center justify-center">
                          <span className="text-white font-medium text-sm">
                            {request.holderName.split(' ').map(n => n[0]).join('')}
                          </span>
                        </div>
                        <div className="ml-4">
                          <div className="text-sm font-medium text-gray-900">{request.holderName}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {request.credentialType}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {request.issuer}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {request.requestDate}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(request.status)}`}>
                        <StatusIcon className="h-3 w-3 mr-1" />
                        {request.status.charAt(0).toUpperCase() + request.status.slice(1)}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${getRiskColor(request.riskLevel)}`}>
                        {request.riskLevel.charAt(0).toUpperCase() + request.riskLevel.slice(1)}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default VerifierDashboard;