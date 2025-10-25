import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, Activity, Shield, Users, Clock, FileText, Smartphone, Lock } from 'lucide-react';

export default function Home() {
  const features = [
    {
      icon: Heart,
      title: "Complete Health Records",
      description: "Access your complete medical history, prescriptions, and treatment plans all in one secure place.",
      color: "from-red-500 to-pink-500"
    },
    {
      icon: Activity,
      title: "Real-time Vital Monitoring",
      description: "Track your vital signs, health metrics, and wellness data with instant updates and insights.",
      color: "from-blue-500 to-cyan-500"
    },
    {
      icon: Shield,
      title: "Secure & Private",
      description: "Your health data is encrypted and protected with industry-leading security standards.",
      color: "from-green-500 to-emerald-500"
    },
    {
      icon: Users,
      title: "Family Health Management",
      description: "Manage health records for your entire family from a single, convenient dashboard.",
      color: "from-purple-500 to-violet-500"
    },
    {
      icon: Clock,
      title: "Appointment Scheduling",
      description: "Book, reschedule, and manage your medical appointments with ease and flexibility.",
      color: "from-orange-500 to-amber-500"
    },
    {
      icon: FileText,
      title: "Digital Prescriptions",
      description: "Get instant access to your prescriptions, medication history, and pharmacy information.",
      color: "from-indigo-500 to-blue-500"
    }
  ];

  const stats = [
    { value: "50K+", label: "Active Patients" },
    { value: "1M+", label: "Health Records" },
    { value: "500+", label: "Healthcare Providers" },
    { value: "99.9%", label: "Uptime" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 mt-6">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
          <div className="text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/80 backdrop-blur-sm rounded-full shadow-lg mb-8">
              <Heart className="w-5 h-5 text-red-500 animate-pulse" />
              <span className="text-sm font-semibold text-gray-700">Digital Health Management System</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-6 leading-tight">
              Your Health,
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent"> Simplified</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-600 mb-12 max-w-3xl mx-auto">
              Manage your complete health journey with our advanced digital health card system. 
              Secure, accessible, and designed for modern healthcare.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to={"/createcard"} className="px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl font-semibold text-lg shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all">
                Get Started
              </Link>
              <button className="px-8 py-4 bg-white text-gray-700 rounded-xl font-semibold text-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all border border-gray-200">
                Learn More
              </button>
            </div>
          </div>
        </div>

        {/* Floating Cards Animation */}
        <div className="absolute top-20 left-10 hidden lg:block">
          <div className="w-20 h-20 bg-gradient-to-br from-blue-400 to-blue-600 rounded-2xl shadow-2xl opacity-20 animate-pulse"></div>
        </div>
        <div className="absolute bottom-32 right-20 hidden lg:block">
          <div className="w-32 h-32 bg-gradient-to-br from-purple-400 to-pink-600 rounded-full shadow-2xl opacity-20 animate-pulse"></div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-2">
                {stat.value}
              </div>
              <div className="text-gray-600 font-medium">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Features Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Everything You Need
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            A comprehensive platform designed to make healthcare management effortless and efficient.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index} 
              className="group bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100"
            >
              <div className={`w-16 h-16 bg-gradient-to-br ${feature.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                <feature.icon className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">{feature.title}</h3>
              <p className="text-gray-600 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* CTA Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl p-12 md:p-16 text-center shadow-2xl">
          <Smartphone className="w-16 h-16 text-white mx-auto mb-6" />
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Ready to Transform Your Healthcare?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Join thousands of patients who are already managing their health smarter with our digital health card system.
          </p>
          <Link to={"/createcard"} className="px-10 py-5 bg-white text-blue-600 rounded-xl font-bold text-lg shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all">
            Create Your Health Card
          </Link>
        </div>
      </div>

      {/* Trust Badges */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex flex-wrap justify-center items-center gap-8 text-gray-400">
          <div className="flex items-center gap-2">
            <Lock className="w-5 h-5" />
            <span className="font-semibold">HIPAA Compliant</span>
          </div>
          <div className="flex items-center gap-2">
            <Shield className="w-5 h-5" />
            <span className="font-semibold">256-bit Encryption</span>
          </div>
          <div className="flex items-center gap-2">
            <Heart className="w-5 h-5" />
            <span className="font-semibold">ISO 27001 Certified</span>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-gray-400">© 2025 Patient Health Card. All rights reserved.</p>
        </div>
      </div>
    </div>
  );
}