
import React from 'react';
import { AppState } from '../types';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Cell, Legend } from 'recharts';
import { COLORS } from '../constants';
import { BarChart3, TrendingUp, Download, Eye, GraduationCap, MapPin, Trophy, FileJson, FileType } from 'lucide-react';
import { apiService } from '../api';

interface Props {
  state: AppState;
  onNotification: (message: string, type: 'success' | 'error') => void;
}

const Statistics: React.FC<Props> = ({ state, onNotification }) => {
  const historyData = state.statistics.history;
  const dailyStats = state.statistics.daily;

  const topUEsProductive = [...state.ues]
    .sort((a, b) => b.nb_sujets - a.nb_sujets)
    .slice(0, 5)
    .map(ue => ({ name: ue.code, count: ue.nb_sujets }));

  const ueStatsMap = new Map<string, { name: string, views: number, downloads: number }>();
  state.sujets.forEach(s => {
    const key = s.ue_code;
    const current = ueStatsMap.get(key) || { name: s.ue_code, views: 0, downloads: 0 };
    current.views += s.nb_vues;
    current.downloads += s.nb_telechargements;
    ueStatsMap.set(key, current);
  });

  const top10Performance = Array.from(ueStatsMap.values())
    .sort((a, b) => (b.views + b.downloads) - (a.views + a.downloads))
    .slice(0, 10);

  const handleExportPDF = () => {
    try {
      apiService.exportToPdf();
      onNotification('Impression/Export PDF lancé.', 'success');
    } catch (error) {
      onNotification('Échec de l\'export PDF.', 'error');
    }
  };

  const handleExportCSV = () => {
    try {
      apiService.exportToCsv(state);
      onNotification('Données exportées au format CSV.', 'success');
    } catch (error) {
      onNotification('Erreur lors de l\'exportation CSV.', 'error');
    }
  };

  return (
    <div className="space-y-6 pb-12">
      <div className="flex items-center justify-between no-print">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Analytique & Performance</h1>
          <p className="text-gray-500">Données détaillées sur l'usage de la Sujethèque.</p>
        </div>
        <div className="flex gap-2">
          <button 
            onClick={handleExportPDF}
            className="bg-white border border-gray-200 text-gray-600 px-4 py-2 rounded-xl text-sm font-bold hover:bg-gray-50 flex items-center gap-2 transition-all active:scale-95 shadow-sm"
          >
            <FileType size={16} /> Exporter PDF
          </button>
          <button 
            onClick={handleExportCSV}
            className="bg-blue-600 text-white px-4 py-2 rounded-xl text-sm font-bold shadow-lg shadow-blue-500/20 flex items-center gap-2 hover:bg-blue-700 transition-all active:scale-95"
          >
            <FileJson size={16} /> Exporter CSV
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <h3 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2">
            <TrendingUp className="text-blue-600" size={20} /> Évolution de l'Audience
          </h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={historyData}>
                <defs>
                  <linearGradient id="colorViews" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor={COLORS.blue} stopOpacity={0.1}/>
                    <stop offset="95%" stopColor={COLORS.blue} stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F3F4F6" />
                <XAxis dataKey="year" axisLine={false} tickLine={false} />
                <YAxis axisLine={false} tickLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#fff', borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }}
                />
                <Area type="monotone" dataKey="views" name="Vues" stroke={COLORS.blue} fillOpacity={1} fill="url(#colorViews)" strokeWidth={3} />
                <Area type="monotone" dataKey="downloads" name="Téléchargements" stroke={COLORS.gold} fill="transparent" strokeWidth={3} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <h3 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2">
            <GraduationCap className="text-amber-500" size={20} /> Top 5 UE Productives
          </h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={topUEsProductive} layout="vertical">
                <XAxis type="number" hide />
                <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} width={60} />
                <Tooltip cursor={{fill: 'transparent'}} />
                <Bar dataKey="count" name="Nombre de Sujets" radius={[0, 4, 4, 0]}>
                  {topUEsProductive.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={index === 0 ? COLORS.blue : '#E2E8F0'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
        <h3 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2">
          <Trophy className="text-yellow-500" size={20} /> Top 10 UEs les plus performantes
        </h3>
        <div className="h-[500px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart 
              data={top10Performance} 
              layout="vertical" 
              margin={{ top: 5, right: 30, left: 40, bottom: 5 }}
            >
              <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} stroke="#F3F4F6" />
              <XAxis type="number" axisLine={false} tickLine={false} />
              <YAxis 
                dataKey="name" 
                type="category" 
                axisLine={false} 
                tickLine={false} 
                tick={{ fontSize: 12, fontWeight: 600, fill: '#374151' }}
              />
              <Tooltip 
                cursor={{ fill: '#F9FAFB' }}
                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)' }}
              />
              <Legend verticalAlign="top" height={36}/>
              <Bar dataKey="views" name="Vues" fill={COLORS.blue} radius={[0, 4, 4, 0]} barSize={15} />
              <Bar dataKey="downloads" name="Téléchargements" fill={COLORS.gold} radius={[0, 4, 4, 0]} barSize={15} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-blue-600 p-6 rounded-2xl text-white shadow-lg shadow-blue-500/20">
          <div className="flex justify-between items-start mb-4">
            <div className="p-2 bg-white/20 rounded-lg"><Eye size={20} /></div>
            <span className="text-[10px] font-bold uppercase tracking-wider bg-white/10 px-2 py-0.5 rounded">En direct</span>
          </div>
          <p className="text-white/70 text-sm font-medium">Vues Quotidiennes</p>
          <p className="text-3xl font-black mt-1">{dailyStats.views.toLocaleString()}</p>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-gray-100">
           <div className="flex justify-between items-start mb-4">
             <div className="p-2 bg-blue-50 text-blue-600 rounded-lg"><Download size={20} /></div>
           </div>
          <p className="text-gray-500 text-sm font-medium">Téléchargements Hebdo</p>
          <p className="text-3xl font-black text-gray-900 mt-1">{dailyStats.downloads_weekly.toLocaleString()}</p>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-gray-100">
           <div className="flex justify-between items-start mb-4">
             <div className="p-2 bg-amber-50 text-amber-600 rounded-lg"><BarChart3 size={20} /></div>
           </div>
          <p className="text-gray-500 text-sm font-medium">Taux de Conversion</p>
          <p className="text-3xl font-black text-gray-900 mt-1">{dailyStats.conversion_rate}%</p>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-gray-100">
           <div className="flex justify-between items-start mb-4">
             <div className="p-2 bg-green-50 text-green-600 rounded-lg"><MapPin size={20} /></div>
           </div>
          <p className="text-gray-500 text-sm font-medium">Sessions Actives</p>
          <p className="text-3xl font-black text-gray-900 mt-1">{dailyStats.active_sessions}</p>
        </div>
      </div>
      
      <style>{`
        @media print {
          .no-print { display: none !important; }
          body { background: white !important; }
          header, aside { display: none !important; }
          .p-8 { padding: 0 !important; }
          .max-w-7xl { max-width: 100% !important; }
        }
      `}</style>
    </div>
  );
};

export default Statistics;
