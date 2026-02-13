
import React from 'react';
import { FileText, Eye, Download, CheckCircle2, TrendingUp, Server, Cloud, FileBox, Calendar, Sparkles } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { AppState, SujetType } from '../types';
import { COLORS } from '../constants';

const StatCard = ({ title, value, icon: Icon, color, trend }: any) => (
  <div className="bg-white/70 backdrop-blur-md p-6 rounded-3xl shadow-sm border border-white/60 flex flex-col justify-between hover:shadow-xl hover:shadow-blue-900/5 transition-all group overflow-hidden relative">
    <div className={`absolute -right-4 -top-4 w-24 h-24 bg-${color}-500/5 rounded-full blur-2xl group-hover:scale-150 transition-transform`}></div>
    
    <div className="flex items-start justify-between relative z-10">
      <div className={`p-4 rounded-2xl bg-${color}-50 text-${color}-600 shadow-inner`}><Icon size={24} /></div>
      {trend !== undefined && (
        <div className={`px-3 py-1 rounded-full text-[10px] font-black flex items-center gap-1 ${trend > 0 ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'}`}>
          <TrendingUp size={12} className={trend < 0 ? 'rotate-180' : ''} />
          {trend > 0 ? '+' : ''}{trend}%
        </div>
      )}
    </div>
    <div className="mt-6 relative z-10">
      <h3 className="text-gray-400 text-xs font-black uppercase tracking-widest">{title}</h3>
      <p className="text-3xl font-black text-gray-900 mt-1 tracking-tight">{value}</p>
    </div>
  </div>
);

const Dashboard: React.FC<{ state: AppState }> = ({ state }) => {
  const totalSujets = state.sujets.length;
  const visibleSujets = state.sujets.filter(s => s.visible).length;
  const totalDownloads = state.sujets.reduce((acc, s) => acc + s.nb_telechargements, 0);
  const totalViews = state.sujets.reduce((acc, s) => acc + s.nb_vues, 0);

  const typeData = [
    { name: 'EXAMEN', value: state.sujets.filter(s => s.type === SujetType.EXAMEN).length },
    { name: 'TD', value: state.sujets.filter(s => s.type === SujetType.TD).length },
    { name: 'RATTRAPAGE', value: state.sujets.filter(s => s.type === SujetType.RATTRAPAGE).length },
  ];

  const PIE_COLORS = [COLORS.blue, COLORS.gold, '#34d399'];

  return (
    <div className="space-y-8">
      <div className="relative overflow-hidden bg-gradient-to-r from-blue-700 to-indigo-800 rounded-[2.5rem] p-10 text-white shadow-2xl shadow-blue-500/20">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-blue-400/10 rounded-full translate-y-1/2 -translate-x-1/2 blur-2xl"></div>
        
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 backdrop-blur-md rounded-full text-blue-200 text-[10px] font-black uppercase tracking-widest mb-6 border border-white/10">
              <Sparkles size={12} /> Vue d'ensemble académique
            </div>
            <h1 className="text-4xl font-black mb-4 leading-tight tracking-tight">Bonjour, <span className="text-blue-200">Admin Nangui.</span> 👋</h1>
            <p className="text-blue-100 text-lg font-medium opacity-80 leading-relaxed">
              La plateforme est actuellement à pleine capacité. Vous avez <span className="text-white font-bold underline decoration-blue-400 underline-offset-4">{totalSujets} documents</span> archivés et sécurisés.
            </p>
          </div>
          <div className="flex gap-4">
            <div className="p-4 bg-white/10 backdrop-blur-xl rounded-3xl border border-white/10 text-center min-w-[120px]">
              <Calendar className="mx-auto mb-2 text-blue-300" size={24} />
              <p className="text-xs font-bold text-blue-200 uppercase tracking-widest">Semestre</p>
              <p className="text-xl font-black">2023-S2</p>
            </div>
            <div className="p-4 bg-white/10 backdrop-blur-xl rounded-3xl border border-white/10 text-center min-w-[120px]">
              <Server className="mx-auto mb-2 text-green-300" size={24} />
              <p className="text-xs font-bold text-blue-200 uppercase tracking-widest">Serveur</p>
              <p className="text-xl font-black">Stable</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Banque de Sujets" value={totalSujets} icon={FileText} color="blue" trend={state.statistics.trends.sujets} />
        <StatCard title="Documents Publics" value={visibleSujets} icon={CheckCircle2} color="green" trend={state.statistics.trends.publics} />
        <StatCard title="Total Downloads" value={totalDownloads} icon={Download} color="amber" trend={state.statistics.trends.downloads} />
        <StatCard title="Vues Globales" value={totalViews} icon={Eye} color="indigo" trend={state.statistics.trends.views} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1 bg-white p-8 rounded-[2rem] shadow-sm border border-gray-100">
          <h2 className="text-lg font-black text-gray-900 mb-8 flex items-center gap-3">
            <div className="p-2 bg-blue-50 text-blue-600 rounded-xl"><FileBox size={18} /></div>
            Répartition par Type
          </h2>
          <div className="h-64 relative">
             <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Total</span>
                <span className="text-2xl font-black text-gray-900">{totalSujets}</span>
             </div>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={typeData} cx="50%" cy="50%" innerRadius={70} outerRadius={90} paddingAngle={8} dataKey="value" stroke="none">
                  {typeData.map((entry, index) => <Cell key={`cell-${index}`} fill={PIE_COLORS[index % PIE_COLORS.length]} />)}
                </Pie>
                <Tooltip 
                  contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 20px 25px -5px rgba(0,0,0,0.1)' }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-8 grid grid-cols-1 gap-3">
            {typeData.map((item, idx) => (
              <div key={item.name} className="flex items-center justify-between p-3 bg-gray-50 rounded-2xl border border-gray-100">
                <div className="flex items-center gap-3">
                  <div className="w-2.5 h-2.5 rounded-full shadow-sm" style={{ backgroundColor: PIE_COLORS[idx] }}></div>
                  <span className="text-xs font-bold text-gray-600 uppercase tracking-widest">{item.name}</span>
                </div>
                <span className="font-black text-gray-900">{item.value}</span>
              </div>
            ))}
          </div>
        </div>
        
        <div className="lg:col-span-2 bg-white p-8 rounded-[2rem] shadow-sm border border-gray-100 flex flex-col">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-lg font-black text-gray-900 flex items-center gap-3">
              <div className="p-2 bg-green-50 text-green-600 rounded-xl"><TrendingUp size={18} /></div>
              Sujets par UE
            </h2>
            <div className="flex gap-2">
               <span className="px-2 py-1 bg-blue-50 text-blue-600 text-[10px] font-black rounded-lg">LIVE DATA</span>
            </div>
          </div>
          <div className="flex-1 min-h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={state.ues} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="8 8" vertical={false} stroke="#f3f4f6" />
                <XAxis 
                  dataKey="code" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 10, fontWeight: '800', fill: '#94a3b8' }} 
                  dy={10}
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 10, fontWeight: '800', fill: '#94a3b8' }} 
                />
                <Tooltip 
                  cursor={{ fill: '#F1F5F9', radius: 12 }} 
                  contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 20px 25px -5px rgba(0,0,0,0.1)' }}
                />
                <Bar 
                  dataKey="nb_sujets" 
                  fill={COLORS.blue} 
                  radius={[8, 8, 8, 8]} 
                  barSize={32} 
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
