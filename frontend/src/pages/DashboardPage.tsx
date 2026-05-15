import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  LogOut, 
  LayoutDashboard, 
  Users, 
  BarChart3, 
  Settings, 
  Bell, 
  Search,
  ArrowUpRight,
  TrendingUp,
  ShieldCheck
} from 'lucide-react';

import api from '../services/api';

const DashboardPage = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await api.get('/auth/profile');
        setUser(response.data);
      } catch (err: any) {
        console.error('Failed to fetch profile:', err);
        setError('Unauthorized: Missing Databricks SSO Headers');
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, []);

  const handleLogout = () => {
    // In Databricks, logout usually happens via the workspace.
    // We can just redirect to the root or a logout landing page if needed.
    window.location.href = '/'; 
  };

  if (loading) return (
    <div className="flex items-center justify-center h-screen">
      <div className="w-8 h-8 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin"></div>
    </div>
  );

  if (error) return (
    <div className="flex items-center justify-center h-screen flex-col gap-4">
      <div className="glass p-8 text-center">
        <h2 className="text-2xl font-bold text-red-400 mb-2">Access Denied</h2>
        <p className="text-slate-400">{error}</p>
        <button onClick={() => window.location.reload()} className="btn-primary mt-4">Retry</button>
      </div>
    </div>
  );

  if (!user) return null;

  const stats = [
    { label: 'Total Revenue', value: '$45,231', change: '+20.1%', icon: BarChart3, color: 'text-blue-400' },
    { label: 'Active Users', value: '2,345', change: '+15.2%', icon: Users, color: 'text-purple-400' },
    { label: 'Security Score', value: '98%', change: '+0.5%', icon: ShieldCheck, color: 'text-emerald-400' },
    { label: 'Growth Rate', value: '12.4%', change: '+4.3%', icon: TrendingUp, color: 'text-orange-400' },
  ];

  return (
    <div className="flex h-screen overflow-hidden">
      {/* Sidebar */}
      <aside className="w-64 glass m-4 mr-0 hidden md:flex flex-col">
        <div className="p-6">
          <div className="flex items-center gap-3 mb-10">
            <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center font-bold text-xl">N</div>
            <span className="font-bold text-xl tracking-tight">Nexus OS</span>
          </div>

          <nav className="space-y-1">
            {[
              { icon: LayoutDashboard, label: 'Dashboard', active: true },
              { icon: Users, label: 'Customers' },
              { icon: BarChart3, label: 'Analytics' },
              { icon: Settings, label: 'Settings' },
            ].map((item) => (
              <button
                key={item.label}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                  item.active ? 'bg-indigo-600/20 text-indigo-400 border border-indigo-600/20' : 'text-slate-400 hover:text-white hover:bg-white/5'
                }`}
              >
                <item.icon className="w-5 h-5" />
                <span className="font-medium">{item.label}</span>
              </button>
            ))}
          </nav>
        </div>

        <div className="mt-auto p-6 border-t border-white/5">
          <button 
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-slate-400 hover:text-red-400 hover:bg-red-400/10 transition-all"
          >
            <LogOut className="w-5 h-5" />
            <span className="font-medium">Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto p-4 md:p-8">
        {/* Header */}
        <header className="flex items-center justify-between mb-10">
          <div>
            <h1 className="text-3xl font-bold mb-1">Good afternoon, {user.email?.split('@')[0] || 'User'}</h1>
            <p className="text-slate-400">Connected as {user.email}</p>
          </div>

          <div className="flex items-center gap-4">
            <div className="relative hidden lg:block">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
              <input 
                type="text" 
                placeholder="Search anything..." 
                className="bg-slate-900/50 border border-white/10 rounded-full pl-10 pr-4 py-2 text-sm outline-none focus:border-indigo-500/50 transition-all"
              />
            </div>
            <button className="p-2 rounded-full glass hover:bg-white/10 transition-all relative">
              <Bell className="w-5 h-5" />
              <span className="absolute top-0 right-0 w-2 h-2 bg-indigo-500 rounded-full"></span>
            </button>
            <div className="w-10 h-10 rounded-full border-2 border-indigo-500 p-0.5">
              <img src={`https://ui-avatars.com/api/?name=${user.email}&background=6366f1&color=fff`} className="w-full h-full rounded-full" alt="avatar" />
            </div>
          </div>
        </header>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="glass p-6 group hover:border-indigo-500/30 transition-all cursor-default"
            >
              <div className="flex items-center justify-between mb-4">
                <div className={`p-3 rounded-xl bg-slate-900/50 ${stat.color}`}>
                  <stat.icon className="w-6 h-6" />
                </div>
                <span className="text-emerald-400 text-sm font-semibold flex items-center gap-1">
                  {stat.change}
                  <ArrowUpRight className="w-3 h-3" />
                </span>
              </div>
              <p className="text-slate-400 text-sm font-medium mb-1">{stat.label}</p>
              <h3 className="text-2xl font-bold">{stat.value}</h3>
            </motion.div>
          ))}
        </div>

        {/* Main Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 glass p-8">
            <h3 className="text-xl font-bold mb-6">Recent Activity</h3>
            <div className="space-y-6">
              {[1, 2, 3].map((_, i) => (
                <div key={i} className="flex items-center gap-4 p-4 rounded-2xl hover:bg-white/5 transition-all cursor-pointer">
                  <div className="w-12 h-12 rounded-full bg-slate-800 flex items-center justify-center">
                    <Users className="w-6 h-6 text-slate-400" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold">New user registered</h4>
                    <p className="text-sm text-slate-400">User #4829 just joined the platform</p>
                  </div>
                  <span className="text-xs text-slate-500">2h ago</span>
                </div>
              ))}
            </div>
          </div>

          <div className="glass p-8 bg-indigo-600/5 border-indigo-500/20">
            <h3 className="text-xl font-bold mb-6">Security Overview</h3>
            <div className="p-4 bg-slate-900/50 rounded-2xl mb-6">
              <div className="flex items-center gap-3 mb-2">
                <ShieldCheck className="w-5 h-5 text-emerald-400" />
                <span className="font-semibold">System Secure</span>
              </div>
              <p className="text-xs text-slate-400">All protocols are functioning normally. Last scan completed 15m ago.</p>
            </div>
            <div className="space-y-4">
              <div className="flex justify-between text-sm">
                <span className="text-slate-400">User</span>
                <span className="font-semibold text-indigo-400">{user.email}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-400">Role</span>
                <span className="font-semibold">Viewer (OBO)</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-400">Last Auth</span>
                <span className="font-semibold">Just now</span>
              </div>
            </div>
            <button className="btn-primary mt-8">View Detailed Report</button>
          </div>
        </div>
      </main>
    </div>
  );
};

export default DashboardPage;
