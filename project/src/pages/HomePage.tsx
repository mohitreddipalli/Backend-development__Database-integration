import { Link } from 'react-router-dom';
import { ArrowRight, Shield, Users, Lock, UserCheck, Zap, Database } from 'lucide-react';

export default function HomePage() {
  const features = [
    {
      icon: Shield,
      title: 'Secure Authentication',
      description: 'Industry-standard password hashing and session management powered by Supabase Auth',
    },
    {
      icon: Users,
      title: 'Role-Based Access',
      description: 'Flexible role system with user and admin permissions for complete access control',
    },
    {
      icon: Lock,
      title: 'Row-Level Security',
      description: 'Database-level security ensuring users can only access their authorized data',
    },
    {
      icon: Zap,
      title: 'Profile Management',
      description: 'Complete profile customization with secure avatar upload and validation',
    },
    {
      icon: Database,
      title: 'CRUD Operations',
      description: 'Full create, read, update, and delete functionality for all user data',
    },
    {
      icon: UserCheck,
      title: 'Input Validation',
      description: 'Server-side validation and prepared statements to prevent SQL injection',
    },
  ];

 	return (
    <div className="min-h-screen bg-white">
      <div className="relative bg-gradient-to-br from-slate-900 via-slate-800 to-zinc-900 overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.pexels.com/photos/3255761/pexels-photo-3255761.jpeg?auto=compress&cs=tinysrgb&w=1920')] bg-cover bg-center opacity-20"></div>
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900/80 via-slate-800/80 to-zinc-900/80"></div>

        <nav className="relative z-10 px-6 py-6">
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-teal-500 to-cyan-600 flex items-center justify-center shadow-lg">
                <span className="text-white font-bold">UH</span>
              </div>
              <span className="text-xl font-bold text-white">UserHub</span>
            </Link>

            <div className="flex items-center gap-4">
              <Link
                to="/login"
                className="px-5 py-2.5 text-white font-medium hover:bg-white/10 rounded-lg transition-colors"
              >
                Sign in
              </Link>
              <Link
                to="/register"
                className="px-5 py-2.5 bg-teal-600 hover:bg-teal-500 text-white font-medium rounded-lg shadow-lg shadow-teal-500/25 transition-colors"
              >
                Get Started
              </Link>
            </div>
          </div>
        </nav>

        <div className="relative z-10 max-w-7xl mx-auto px-6 pt-20 pb-32 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-teal-300 text-sm mb-8">
            <Shield className="w-4 h-4" />
            <span>Secure & Modern User Management</span>
          </div>

          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
            Manage Users with
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-cyan-400">
              Confidence & Security
            </span>
          </h1>

          <p className="text-xl text-slate-300 max-w-3xl mx-auto mb-10 leading-relaxed">
            A complete user management system featuring secure authentication, role-based access control,
            profile management, and comprehensive CRUD operations.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/register"
              className="group px-8 py-4 bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-500 hover:to-cyan-500 text-white font-semibold rounded-xl shadow-2xl shadow-teal-500/25 transition-all duration-200 flex items-center gap-2"
            >
              Start Free
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              to="/login"
              className="px-8 py-4 bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white font-semibold rounded-xl border border-white/20 transition-all"
            >
              Sign in to Dashboard
            </Link>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent"></div>
      </div>

      <div className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
              Everything You Need for User Management
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Built with security best practices and modern technologies to provide a robust foundation
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="group p-6 bg-white rounded-2xl border border-slate-200 hover:border-teal-200 hover:shadow-xl hover:shadow-teal-500/10 transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-teal-500 to-cyan-600 flex items-center justify-center shadow-lg mb-4 group-hover:scale-110 transition-transform">
                  <feature.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">{feature.title}</h3>
                <p className="text-slate-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="py-24 bg-gradient-to-br from-slate-50 to-zinc-50">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-lg text-slate-600 mb-10 max-w-2xl mx-auto">
            Join thousands of developers using secure, modern authentication systems
          </p>
          <Link
            to="/register"
            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-500 hover:to-cyan-500 text-white font-semibold rounded-xl shadow-2xl shadow-teal-500/25 transition-all"
          >
            Create Your Account <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>

      <footer className="bg-slate-900 text-slate-400 py-12">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-teal-500 to-cyan-600 flex items-center justify-center">
              <span className="text-white font-bold text-sm">UH</span>
            </div>
            <span className="text-lg font-bold text-white">UserHub</span>
          </div>
          <p className="text-sm">
            Secure User Management System. Built with React, TypeScript, and Supabase.
          </p>
        </div>
      </footer>
    </div>
  );
}
