
import React, { useEffect } from 'react';
import { NotificationItem } from '../types';
import { 
  Bell, 
  BrainCircuit, 
  TrendingUp, 
  Trophy, 
  AlertTriangle, 
  Clock, 
  CheckCircle2, 
  Sparkles,
  Inbox
} from 'lucide-react';

interface Props {
  notifications: NotificationItem[];
  onMarkRead: () => void;
}

const NotificationIcon = ({ type }: { type: NotificationItem['type'] }) => {
  switch (type) {
    case 'insight': return <div className="p-3 bg-indigo-50 text-indigo-600 rounded-2xl"><TrendingUp size={20} /></div>;
    case 'milestone': return <div className="p-3 bg-amber-50 text-amber-600 rounded-2xl"><Trophy size={20} /></div>;
    case 'alert': return <div className="p-3 bg-red-50 text-red-600 rounded-2xl"><AlertTriangle size={20} /></div>;
    default: return <div className="p-3 bg-blue-50 text-blue-600 rounded-2xl"><Bell size={20} /></div>;
  }
};

const NotificationsPage: React.FC<Props> = ({ notifications, onMarkRead }) => {
  useEffect(() => {
    // Mark as read when viewing the page
    const timer = setTimeout(onMarkRead, 2000);
    return () => clearTimeout(timer);
  }, [onMarkRead]);

  return (
    <div className="space-y-8 pb-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-black text-gray-900 tracking-tight flex items-center gap-3">
            Centre de Notifications
            <span className="px-3 py-1 bg-indigo-100 text-indigo-700 text-[10px] font-black uppercase rounded-full tracking-widest flex items-center gap-1 border border-indigo-200">
              <BrainCircuit size={10} /> Powered by Agent IA
            </span>
          </h1>
          <p className="text-gray-500 font-medium mt-1">Consultez les analyses prédictives et les alertes de performance.</p>
        </div>
        <button 
          onClick={onMarkRead}
          className="px-5 py-2.5 bg-white border border-gray-100 rounded-xl text-sm font-bold text-gray-600 hover:bg-gray-50 shadow-sm transition-all active:scale-95"
        >
          Tout marquer comme lu
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-4">
          {notifications.length > 0 ? (
            notifications.map((note) => (
              <div 
                key={note.id} 
                className={`group relative bg-white p-6 rounded-3xl border transition-all hover:shadow-xl hover:shadow-blue-900/5 ${
                  !note.read ? 'border-blue-200 bg-blue-50/10' : 'border-gray-100'
                }`}
              >
                {!note.read && (
                  <div className="absolute top-6 right-6 w-2 h-2 bg-blue-600 rounded-full animate-pulse shadow-lg shadow-blue-500/50"></div>
                )}
                
                <div className="flex items-start gap-6">
                  <NotificationIcon type={note.type} />
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-black text-gray-900 leading-tight">{note.title}</h3>
                      {note.type === 'insight' && (
                        <span className="flex items-center gap-1 text-[8px] font-black text-indigo-500 bg-indigo-50 px-1.5 py-0.5 rounded border border-indigo-100 uppercase tracking-tighter">
                          <Sparkles size={8} /> IA Insight
                        </span>
                      )}
                    </div>
                    <p className="text-gray-600 text-sm font-medium leading-relaxed">{note.message}</p>
                    <div className="mt-4 flex items-center gap-4">
                      <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest flex items-center gap-1">
                        <Clock size={12} /> {new Date(note.timestamp).toLocaleString()}
                      </span>
                      {note.read && (
                        <span className="text-[10px] font-bold text-green-500 uppercase tracking-widest flex items-center gap-1">
                          <CheckCircle2 size={12} /> Consulté
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="py-20 bg-white rounded-[2.5rem] border border-dashed border-gray-200 flex flex-col items-center justify-center text-center">
              <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mb-6 text-gray-300">
                <Inbox size={40} />
              </div>
              <h3 className="text-xl font-black text-gray-900">Aucune notification</h3>
              <p className="text-gray-500 mt-2 max-w-sm">L'Agent IA est en train d'analyser vos données. Revenez d'ici quelques instants.</p>
            </div>
          )}
        </div>

        <div className="space-y-6">
          <div className="bg-gradient-to-br from-indigo-600 to-blue-700 p-8 rounded-[2.5rem] text-white shadow-2xl shadow-blue-500/20 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 group-hover:scale-110 transition-transform duration-500"></div>
            <BrainCircuit size={48} className="text-blue-200/50 mb-6" />
            <h3 className="text-xl font-black mb-4">À propos de l'IA</h3>
            <p className="text-sm text-blue-100 font-medium leading-relaxed opacity-80">
              Notre agent analyse en temps réel l'évolution de la banque de sujets pour vous fournir des informations stratégiques et optimiser la gestion académique.
            </p>
            <div className="mt-8 space-y-3">
              <div className="flex items-center gap-3 text-xs font-bold text-blue-200">
                <CheckCircle2 size={14} /> Analyse de popularité
              </div>
              <div className="flex items-center gap-3 text-xs font-bold text-blue-200">
                <CheckCircle2 size={14} /> Détection de lacunes
              </div>
              <div className="flex items-center gap-3 text-xs font-bold text-blue-200">
                <CheckCircle2 size={14} /> Alertes de téléchargements
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-[2rem] shadow-sm border border-gray-100">
            <h4 className="text-sm font-black text-gray-900 uppercase tracking-widest mb-4">Paramètres</h4>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                <span className="text-xs font-bold text-gray-600 uppercase">Alertes par Email</span>
                <div className="w-10 h-5 bg-green-500 rounded-full relative">
                  <div className="absolute right-1 top-1 w-3 h-3 bg-white rounded-full"></div>
                </div>
              </div>
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                <span className="text-xs font-bold text-gray-600 uppercase">Analyses IA Hebdo</span>
                <div className="w-10 h-5 bg-gray-200 rounded-full relative">
                  <div className="absolute left-1 top-1 w-3 h-3 bg-white rounded-full"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NotificationsPage;
