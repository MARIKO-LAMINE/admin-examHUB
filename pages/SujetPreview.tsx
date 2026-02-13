
import React, { useState } from 'react';
import { Sujet } from '../types';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Download, Eye, Share2, Printer, ShieldCheck, Loader2 } from 'lucide-react';
import { apiService } from '../api';

interface Props {
  sujets: Sujet[];
  onNotification: (message: string, type: 'success' | 'error') => void;
}

const SujetPreview: React.FC<Props> = ({ sujets, onNotification }) => {
  const navigate = useNavigate();
  const { id } = useParams();
  const [isDownloading, setIsDownloading] = useState(false);
  
  const sujet = sujets.find(s => s.id === Number(id));

  if (!sujet) return <div className="p-10 text-center text-gray-500">Document introuvable.</div>;

  const handleDownload = async () => {
    setIsDownloading(true);
    try {
      await apiService.downloadSujet(sujet);
      onNotification('Téléchargement démarré avec succès.', 'success');
    } catch (e) {
      onNotification('Échec du téléchargement.', 'error');
    } finally {
      setIsDownloading(false);
    }
  };

  const handleShare = async () => {
    try {
      const result = await apiService.shareSujet(sujet);
      if (result === 'copied') {
        onNotification('Lien copié dans le presse-papier.', 'success');
      } else {
        onNotification('Lien partagé avec succès.', 'success');
      }
    } catch (e) {
      onNotification('Erreur lors du partage.', 'error');
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-gray-500 hover:text-blue-600 font-bold transition-colors">
          <ArrowLeft size={20} /> Retour
        </button>
        <div className="flex gap-2">
          <button 
            onClick={handleShare}
            title="Partager le document"
            className="p-2 bg-white border rounded-xl hover:text-blue-600 hover:border-blue-200 transition-all active:scale-90"
          >
            <Share2 size={20} />
          </button>
          <button 
            onClick={handleDownload}
            disabled={isDownloading}
            className="flex items-center gap-2 px-6 py-2 bg-blue-600 text-white rounded-xl font-bold shadow-lg shadow-blue-500/20 hover:bg-blue-700 transition-all active:scale-95 disabled:opacity-70"
          >
            {isDownloading ? <Loader2 size={20} className="animate-spin" /> : <Download size={20} />}
            Télécharger
          </button>
        </div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="lg:col-span-3 bg-white rounded-3xl shadow-xl border border-gray-200 overflow-hidden min-h-[600px] flex flex-col">
           <div className="p-4 bg-gray-50 border-b flex items-center justify-between">
              <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Aperçu PDF</span>
              <div className="flex items-center gap-2 text-[10px] font-black text-blue-500 bg-blue-50 px-2 py-0.5 rounded border border-blue-100"><ShieldCheck size={12} /> SÉCURISÉ</div>
           </div>
           <div className="flex-1 bg-gray-100 flex items-center justify-center p-12">
              <div className="w-full h-full max-w-2xl bg-white shadow-2xl rounded-lg border border-gray-200 p-12 flex flex-col gap-8 opacity-80 pointer-events-none select-none relative group">
                 {/* Overlay pour renforcer l'aspect filigrane */}
                 <div className="absolute inset-0 flex items-center justify-center opacity-[0.03] pointer-events-none rotate-[-45deg]">
                    <span className="text-9xl font-black uppercase">UNIVERSITÉ NANGUI ABROGOUA</span>
                 </div>
                 
                 <div className="flex justify-between items-start">
                    <div className="w-16 h-16 bg-gray-100 rounded-lg"></div>
                    <div className="text-right">
                       <p className="text-[8px] font-black text-gray-300">RÉPUBLIQUE DE CÔTE D'IVOIRE</p>
                       <p className="text-[6px] font-bold text-gray-200">Union - Discipline - Travail</p>
                    </div>
                 </div>

                 <h2 className="text-xl font-bold text-gray-400 text-center border-b-2 border-gray-100 pb-4">{sujet.titre}</h2>
                 
                 <div className="space-y-4">
                   <div className="h-4 bg-gray-100 w-full rounded"></div>
                   <div className="h-4 bg-gray-100 w-5/6 rounded"></div>
                   <div className="h-4 bg-gray-100 w-4/6 rounded"></div>
                 </div>

                 <div className="w-full h-32 bg-gray-50/50 border-2 border-dashed border-gray-100 rounded-3xl flex items-center justify-center relative">
                    <div className="text-gray-200 font-black text-4xl rotate-12 uppercase tracking-tighter opacity-20">COPIE DE TRAVAIL</div>
                 </div>

                 <div className="mt-auto pt-8 border-t border-gray-50 flex justify-between">
                    <div className="h-4 bg-gray-50 w-24 rounded"></div>
                    <div className="h-4 bg-gray-50 w-24 rounded"></div>
                 </div>
              </div>
           </div>
        </div>
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200 space-y-4">
             <h3 className="font-bold text-gray-900 text-lg">Métadonnées</h3>
             <div className="space-y-3">
                <div className="flex justify-between text-sm"><span className="text-gray-500">Type</span><span className="font-bold text-blue-600">{sujet.type}</span></div>
                <div className="flex justify-between text-sm"><span className="text-gray-500">UE</span><span className="font-bold text-gray-900">{sujet.ue_code}</span></div>
                <div className="flex justify-between text-sm"><span className="text-gray-500">Année</span><span className="font-bold text-gray-900">{sujet.annee}</span></div>
                <div className="flex justify-between text-sm"><span className="text-gray-500">Ajouté le</span><span className="font-bold text-gray-900">{new Date(sujet.date_ajout).toLocaleDateString()}</span></div>
             </div>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200">
             <h3 className="font-bold text-gray-900 text-lg mb-4">Statistiques</h3>
             <div className="grid grid-cols-2 gap-4">
                <div className="bg-blue-50 p-4 rounded-xl text-center">
                   <Eye className="mx-auto text-blue-500 mb-1" size={20} /><p className="text-xl font-black text-blue-700">{sujet.nb_vues}</p><p className="text-[10px] font-bold text-blue-400 uppercase">Vues</p>
                </div>
                <div className="bg-amber-50 p-4 rounded-xl text-center">
                   <Download className="mx-auto text-amber-500 mb-1" size={20} /><p className="text-xl font-black text-amber-700">{sujet.nb_telechargements}</p><p className="text-[10px] font-bold text-amber-400 uppercase">Downloads</p>
                </div>
             </div>
          </div>
          
          <div className="bg-indigo-50 p-6 rounded-2xl border border-indigo-100 flex flex-col items-center text-center">
             <Printer className="text-indigo-500 mb-3" size={24} />
             <p className="text-xs font-bold text-indigo-900">Impression optimisée</p>
             <p className="text-[10px] text-indigo-600 mt-1">Le document est formaté pour une impression A4 standard.</p>
             <button 
                onClick={() => window.print()}
                className="mt-4 text-xs font-black text-indigo-600 uppercase tracking-widest hover:underline"
              >
                Lancer l'impression
              </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SujetPreview;
