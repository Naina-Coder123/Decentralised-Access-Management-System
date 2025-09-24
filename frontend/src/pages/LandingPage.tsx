import React from 'react';
import { Link } from 'react-router-dom';
import { Shield, Users, CheckCircle, Lock, Globe, Zap } from 'lucide-react';

const LandingPage = () => {
  const features = [
    {
      icon: Shield,
      title: 'VerifEYE',
      description: 'Complete control over your digital identity without intermediaries'
    },
    {
      icon: Lock,
      title: 'Privacy First',
      description: 'Zero-knowledge proofs ensure privacy in every verification'
    },
    {
      icon: Globe,
      title: 'Interoperable',
      description: 'Works across platforms and organizations globally'
    }
  ];

  return (
    <div className="relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-600/5 to-teal-600/5">
        <div className="absolute top-20 left-20 w-72 h-72 bg-blue-400/20 rounded-full mix-blend-multiply filter blur-xl animate-blob"></div>
        <div className="absolute top-40 right-20 w-72 h-72 bg-teal-400/20 rounded-full mix-blend-multiply filter blur-xl animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-8 left-20 w-72 h-72 bg-purple-400/20 rounded-full mix-blend-multiply filter blur-xl animate-blob animation-delay-4000"></div>
      </div>

      {/* Hero Section */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16">
        <div className="text-center">
          <div className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-blue-600/10 to-teal-600/10 rounded-full mb-8 animate-fade-in">
            <Zap className="h-4 w-4 text-blue-600 mr-2" />
            <span className="text-sm font-medium text-blue-600">Next-Generation Identity Management</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-6 animate-fade-in-up">
            Own Your
            <span className="block bg-gradient-to-r from-blue-600 to-teal-600 bg-clip-text text-transparent">
              Digital Identity
            </span>
          </h1>
          
          <p className="text-xl text-gray-600 mb-12 max-w-3xl mx-auto animate-fade-in-up animation-delay-300">
            Self-Sovereign Identity platform that puts you in control. Issue, hold, and verify credentials 
            with complete privacy and security using cutting-edge cryptographic technology.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up animation-delay-600">
            <Link
              to="/holder"
              className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-blue-600 to-teal-600 text-white font-medium rounded-xl hover:from-blue-700 hover:to-teal-700 transform hover:scale-105 transition-all duration-200 shadow-lg hover:shadow-xl"
            >
              <Users className="h-5 w-5 mr-2" />
              Start as Holder
            </Link>
            <Link
              to="/issuer"
              className="inline-flex items-center px-8 py-4 bg-white text-blue-600 font-medium rounded-xl border-2 border-blue-200 hover:bg-blue-50 transform hover:scale-105 transition-all duration-200 shadow-lg hover:shadow-xl"
            >
              <Shield className="h-5 w-5 mr-2" />
              Issue Credentials
            </Link>
          </div>
        </div>

        {/* Problem Statement */}
        <div className="mt-32 grid lg:grid-cols-2 gap-16 items-center">
          <div className="animate-fade-in-left">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              The Identity Crisis
            </h2>
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center">
                  <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Centralized Control</h3>
                  <p className="text-gray-600">Your identity is controlled by corporations and governments</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center">
                  <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Privacy Violations</h3>
                  <p className="text-gray-600">Personal data is harvested and sold without consent</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center">
                  <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Security Breaches</h3>
                  <p className="text-gray-600">Centralized databases are honeypots for hackers</p>
                </div>
              </div>
            </div>
          </div>

          <div className="animate-fade-in-right">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              The SSI Solution
            </h2>
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                  <CheckCircle className="w-4 h-4 text-green-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">You Own Your Data</h3>
                  <p className="text-gray-600">Complete control over your digital identity and credentials</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                  <CheckCircle className="w-4 h-4 text-green-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Privacy by Design</h3>
                  <p className="text-gray-600">Share only what's necessary using zero-knowledge proofs</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                  <CheckCircle className="w-4 h-4 text-green-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Decentralized Security</h3>
                  <p className="text-gray-600">No single point of failure or data honeypots</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Features Section */}
        <div className="mt-32">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Powerful Features</h2>
            <p className="text-xl text-gray-600">Everything you need for secure, private identity management</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-white/70 backdrop-blur-sm rounded-2xl p-8 border border-blue-100 hover:border-blue-200 transform hover:-translate-y-2 transition-all duration-300 shadow-lg hover:shadow-xl animate-fade-in-up"
                style={{ animationDelay: `${index * 200}ms` }}
              >
                <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-teal-600 rounded-xl flex items-center justify-center mb-6">
                  <feature.icon className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="mt-32 text-center">
          <div className="bg-gradient-to-r from-blue-600 to-teal-600 rounded-3xl p-12 text-white animate-fade-in">
            <h2 className="text-3xl font-bold mb-4">Ready to Take Control?</h2>
            <p className="text-xl mb-8 opacity-90">Join the identity revolution and experience true digital sovereignty</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/holder"
                className="inline-flex items-center px-8 py-4 bg-white text-blue-600 font-medium rounded-xl hover:bg-gray-50 transform hover:scale-105 transition-all duration-200"
              >
                Get Your Digital Wallet
              </Link>
              <Link
                to="/verifier"
                className="inline-flex items-center px-8 py-4 bg-blue-800 text-white font-medium rounded-xl hover:bg-blue-900 transform hover:scale-105 transition-all duration-200"
              >
                Start Verifying
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;