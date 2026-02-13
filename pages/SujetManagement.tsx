
import React, { useState, useEffect } from 'react';
import { Sujet, UE, SujetType } from '../types';
import { FileText, Eye, Download, Search, Filter, MoreVertical, CheckCircle2, XCircle, ExternalLink, Trash2, Edit, Inbox } from 'lucide-react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import DeleteModal from '../DeleteModal';

interface Props {
  sujets: Sujet[];
  ues: UE[];
  onCRUD: (entity: 'sujets', action: 'toggle' | 'delete', data: any) => void;
}

const SujetManagement: React.FC<Props> = ({ sujets, ues, onCRUD }) => {
  const [searchParams] = useSearchParams();
  const [searchTerm, setSearchTerm] = useState(searchParams.get('search') || '');

  // Deletion Modal State
  const [itemToDelete, setItemToDelete] = useState<Sujet | null>(null);
  
  // Update search term if URL params change
  useEffect(() => {
    const urlSearch = searchParams.get('search');
    if (urlSearch !== null) {
      setSearchTerm(urlSearch);
    }
  }, [searchParams]);

  const filteredSujets = sujets.filter(s => {
    const term = searchTerm.toLowerCase();
    return (
      s.titre.toLowerCase().includes(term) ||
      s.ue_code.toLowerCase().includes(term) ||
      s.ue_nom.toLowerCase().includes(term) ||
      s.annee.toLowerCase().includes(term)
    );
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Banque de Sujets</h1>
          <p className="text-gray-500">Accès, modification et contrôle des documents.</p>
        </div>
        <Link to="/sujets/add" className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-xl font-bold flex items-center gap-2 shadow-lg shadow-blue-500/20">
          <FileText size={20} /> Nouveau Document
        </Link>
      </div>
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="p-4 bg-gray-50 border-b border-gray-100 flex flex-wrap gap-4 items-center justify-between">
          <div className="flex gap-4 items-center flex-1">
            <div className="relative w-full max-w-xs">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
              <input 
                type="text" 
                placeholder="Rechercher un sujet..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-9 pr-4 py-2 bg-white border border-gray-200 rounded-lg outline-none text-sm focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>
          <button className="p-2 bg-white border border-gray-200 rounded-lg text-gray-400"><Filter size={18} /></button>
        </div>
        <div className="overflow-x-auto">
          {filteredSujets.length > 0 ? (
            <table className="w-full text-left">
              <thead className="bg-gray-50 text-gray-500 uppercase text-[10px] font-black tracking-widest border-b">
                <tr>
                  <th className="px-6 py-4">Sujet</th>
                  <th className="px-6 py-4">UE / Année</th>
                  <th className="px-6 py-4">Type</th>
                  <th className="px-6 py-4">Statut</th>
                  <th className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filteredSujets.map(sujet => (
                  <tr key={sujet.id} className="hover:bg-blue-50/20 transition-colors group">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 bg-red-50 text-red-500 rounded flex items-center justify-center font-bold text-xs border border-red-100">PDF</div>
                        <div>
                          <p className="text-sm font-bold text-gray-900 line-clamp-1">{sujet.titre}</p>
                          <p className="text-[10px] text-gray-400 font-medium">{new Date(sujet.date_ajout).toLocaleDateString()}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <p className="text-xs font-bold text-blue-700">{sujet.ue_nom}</p>
                      <p className="text-[10px] font-black text-amber-500 uppercase">{sujet.annee}</p>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${sujet.type === SujetType.EXAMEN ? 'bg-blue-100 text-blue-700' : 'bg-green-100 text-green-700'}`}>
                        {sujet.type}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <button 
                        onClick={() => onCRUD('sujets', 'toggle', sujet)}
                        className={`flex items-center gap-1 font-bold text-xs transition-colors ${sujet.visible ? 'text-green-600' : 'text-gray-400'}`}
                      >
                        {sujet.visible ? <CheckCircle2 size={14} /> : <XCircle size={14} />}
                        {sujet.visible ? 'Visible' : 'Masqué'}
                      </button>
                    </td>
                    <td className="px-6 py-4 text-right">
                       <div className="flex items-center justify-end gap-1">
                         <Link to={`/sujets/view/${sujet.id}`} className="p-2 text-gray-400 hover:text-blue-600 transition-colors" title="Aperçu"><ExternalLink size={16} /></Link>
                         <Link to={`/sujets/edit/${sujet.id}`} className="p-2 text-gray-400 hover:text-blue-600 transition-colors" title="Modifier"><Edit size={16} /></Link>
                         <button onClick={() => setItemToDelete(sujet)} className="p-2 text-gray-400 hover:text-red-500 transition-colors" title="Supprimer"><Trash2 size={16} /></button>
                       </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <div className="p-16 text-center">
              <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-6 text-gray-300">
                <Inbox size={40} />
              </div>
              <h3 className="text-lg font-bold text-gray-900">Aucun sujet trouvé</h3>
              <p className="text-gray-500 mt-1 max-w-sm mx-auto">Nous n'avons trouvé aucun document correspondant à "{searchTerm}".</p>
              <button 
                onClick={() => setSearchTerm('')}
                className="mt-6 text-blue-600 font-bold hover:underline"
              >
                Afficher tous les sujets
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Delete Confirmation */}
      <DeleteModal 
        isOpen={!!itemToDelete}
        onClose={() => setItemToDelete(null)}
        onConfirm={() => itemToDelete && onCRUD('sujets', 'delete', itemToDelete)}
        title="Supprimer le Sujet ?"
        itemName={itemToDelete?.titre}
        message="Voulez-vous vraiment retirer ce document de la banque de sujets ? Les étudiants ne pourront plus y accéder."
      />
    </div>
  );
};

export default SujetManagement;
