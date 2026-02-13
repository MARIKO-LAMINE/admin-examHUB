
import React, { useState, useEffect, useMemo } from 'react';
import { UE, Filiere, Niveau } from '../types';
import { 
  Plus, 
  Search, 
  Filter, 
  BookOpen, 
  X, 
  Award, 
  Edit2, 
  Trash2, 
  AlignLeft, 
  ChevronLeft, 
  ChevronRight,
  Inbox
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import DeleteModal from '../DeleteModal';

interface Props {
  ues: UE[];
  filieres: Filiere[];
  niveaux: Niveau[];
  onCRUD: (entity: 'ues', action: 'add' | 'update' | 'delete', data: any) => void;
}

const UEManagement: React.FC<Props> = ({ ues, filieres, niveaux, onCRUD }) => {
  const navigate = useNavigate();
  const [selectedUE, setSelectedUE] = useState<UE | null>(null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingUE, setEditingUE] = useState<UE | null>(null);

  // Deletion Modal State
  const [itemToDelete, setItemToDelete] = useState<UE | null>(null);
  
  // Filter & Pagination States
  const [searchTerm, setSearchTerm] = useState('');
  const [filiereFilter, setFiliereFilter] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  const [formData, setFormData] = useState({ 
    code: '', 
    nom: '', 
    description: '',
    credits: 5, 
    filiere: 0, 
    niveau: 0, 
    active: true 
  });

  // Reset page when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, filiereFilter]);

  // Compute filtered list
  const filteredUes = useMemo(() => {
    return ues.filter(ue => {
      const matchesSearch = ue.nom.toLowerCase().includes(searchTerm.toLowerCase()) || 
                           ue.code.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesFiliere = filiereFilter === '' || ue.filiere === Number(filiereFilter);
      return matchesSearch && matchesFiliere;
    });
  }, [ues, searchTerm, filiereFilter]);

  // Pagination logic
  const totalPages = Math.ceil(filteredUes.length / itemsPerPage);
  const currentItems = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return filteredUes.slice(start, start + itemsPerPage);
  }, [filteredUes, currentPage]);

  const openForm = (ue?: UE) => {
    if (ue) {
      setEditingUE(ue);
      setFormData({ 
        code: ue.code, 
        nom: ue.nom, 
        description: ue.description || '',
        credits: ue.credits, 
        filiere: ue.filiere, 
        niveau: ue.niveau, 
        active: ue.active 
      });
    } else {
      setEditingUE(null);
      setFormData({ 
        code: '', 
        nom: '', 
        description: '',
        credits: 5, 
        filiere: filieres[0]?.id || 0, 
        niveau: niveaux[0]?.id || 0, 
        active: true 
      });
    }
    setIsFormOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const filNom = filieres.find(f => f.id === Number(formData.filiere))?.code || '';
    const nivNom = niveaux.find(n => n.id === Number(formData.niveau))?.code || '';
    
    const payload = { 
      ...formData, 
      filiere: Number(formData.filiere),
      niveau: Number(formData.niveau),
      filiere_nom: filNom, 
      niveau_nom: nivNom 
    };

    if (editingUE) {
      onCRUD('ues', 'update', { ...editingUE, ...payload });
    } else {
      onCRUD('ues', 'add', { ...payload, nb_sujets: 0 });
    }
    setIsFormOpen(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Unités d'Enseignement (UE)</h1>
          <p className="text-gray-500">Gérez le catalogue des cours et crédits.</p>
        </div>
        <button onClick={() => openForm()} className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-xl font-bold shadow-lg shadow-blue-500/20 flex items-center gap-2 transition-all active:scale-95">
          <Plus size={20} /> Nouvelle UE
        </button>
      </div>

      <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-200 flex flex-wrap gap-4 items-center">
        <div className="flex-1 min-w-[300px] relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          <input 
            type="text" 
            placeholder="Rechercher par code ou nom..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 bg-white"
          />
        </div>
        <select 
          value={filiereFilter}
          onChange={(e) => setFiliereFilter(e.target.value)}
          className="bg-white border border-gray-200 rounded-lg px-4 py-2 text-sm text-gray-600 outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="">Toutes les Filières</option>
          {filieres.map(f => <option key={f.id} value={f.id}>{f.code} - {f.nom}</option>)}
        </select>
        <button className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg border border-gray-200"><Filter size={20} /></button>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 min-h-[400px]">
        {currentItems.length > 0 ? (
          currentItems.map(ue => (
            <div key={ue.id} className="bg-white p-5 rounded-2xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow group relative flex flex-col justify-between">
              <div>
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-indigo-50 rounded-xl flex items-center justify-center text-indigo-600 font-bold border border-indigo-100">{ue.code.slice(0, 3)}</div>
                    <div className="flex-1">
                      <h3 className="font-bold text-gray-900 group-hover:text-blue-600 transition-colors">{ue.nom}</h3>
                      <div className="flex items-center gap-2 mt-0.5">
                        <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">{ue.code}</span>
                        <span className="text-xs px-2 py-0.5 bg-gray-100 text-gray-600 rounded-full font-medium">Crédits: {ue.credits}</span>
                      </div>
                      {ue.description && (
                        <p className="text-xs text-gray-500 mt-2 line-clamp-2">{ue.description}</p>
                      )}
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-1">
                    <div className="flex gap-1">
                      <span className="px-2 py-1 bg-blue-50 text-blue-700 text-[10px] font-black rounded border border-blue-100 uppercase">{ue.filiere_nom}</span>
                      <span className="px-2 py-1 bg-amber-50 text-amber-700 text-[10px] font-black rounded border border-amber-100 uppercase">{ue.niveau_nom}</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-between pt-4 border-t border-gray-50">
                <div className="flex items-center gap-1"><BookOpen size={14} className="text-blue-500" /><span className="text-sm font-bold text-gray-500">{ue.nb_sujets} Sujets</span></div>
                <div className="flex items-center gap-1">
                  <button onClick={() => setSelectedUE(ue)} className="px-3 py-1.5 text-sm font-bold text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">Détails</button>
                  <button onClick={() => openForm(ue)} className="p-2 text-gray-400 hover:text-blue-600" title="Modifier"><Edit2 size={16}/></button>
                  <button onClick={() => setItemToDelete(ue)} className="p-2 text-gray-400 hover:text-red-500" title="Supprimer"><Trash2 size={16}/></button>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="col-span-full py-20 bg-white rounded-3xl border border-dashed border-gray-200 flex flex-col items-center justify-center text-center">
            <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mb-6 text-gray-300">
              <Inbox size={40} />
            </div>
            <h3 className="text-lg font-bold text-gray-900">Aucune UE trouvée</h3>
            <p className="text-gray-500 mt-1 max-w-sm mx-auto">Désolé, nous n'avons trouvé aucune unité d'enseignement correspondant à vos critères.</p>
            <button 
              onClick={() => { setSearchTerm(''); setFiliereFilter(''); }}
              className="mt-6 text-blue-600 font-bold hover:underline"
            >
              Réinitialiser les filtres
            </button>
          </div>
        )}
      </div>

      {/* Pagination Footer */}
      {totalPages > 1 && (
        <div className="flex flex-col sm:flex-row items-center justify-between bg-white px-6 py-4 rounded-2xl shadow-sm border border-gray-200 gap-4">
          <div className="text-sm text-gray-500">
            Affichage de <span className="font-bold text-gray-900">{(currentPage - 1) * itemsPerPage + 1}</span> à <span className="font-bold text-gray-900">{Math.min(currentPage * itemsPerPage, filteredUes.length)}</span> sur <span className="font-bold text-gray-900">{filteredUes.length}</span> résultats
          </div>
          <div className="flex items-center gap-2">
            <button 
              disabled={currentPage === 1}
              onClick={() => setCurrentPage(prev => prev - 1)}
              className="p-2 rounded-lg border border-gray-200 hover:bg-gray-50 text-gray-600 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronLeft size={20} />
            </button>
            <div className="flex items-center gap-1">
              {[...Array(totalPages)].map((_, i) => (
                <button
                  key={i + 1}
                  onClick={() => setCurrentPage(i + 1)}
                  className={`w-10 h-10 rounded-lg text-sm font-bold transition-all ${
                    currentPage === i + 1 
                      ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/20' 
                      : 'hover:bg-gray-50 text-gray-600 border border-transparent'
                  }`}
                >
                  {i + 1}
                </button>
              ))}
            </div>
            <button 
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage(prev => prev + 1)}
              className="p-2 rounded-lg border border-gray-200 hover:bg-gray-50 text-gray-600 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      )}

      {/* Form Modal */}
      {isFormOpen && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/30 backdrop-blur-sm" onClick={() => setIsFormOpen(false)}></div>
          <div className="relative bg-white w-full max-w-lg rounded-2xl shadow-2xl p-6 animate-in zoom-in duration-200 overflow-y-auto max-h-[90vh]">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-900">{editingUE ? 'Modifier' : 'Ajouter'} une UE</h2>
              <button onClick={() => setIsFormOpen(false)} className="p-2 text-gray-400 hover:bg-gray-100 rounded-full"><X size={20} /></button>
            </div>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-1">Code</label>
                  <input required value={formData.code} onChange={e => setFormData({...formData, code: e.target.value.toUpperCase()})} type="text" className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"/>
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-1">Crédits</label>
                  <input required value={formData.credits} onChange={e => setFormData({...formData, credits: parseInt(e.target.value)})} type="number" className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"/>
                </div>
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1">Nom du cours</label>
                <input required value={formData.nom} onChange={e => setFormData({...formData, nom: e.target.value})} type="text" className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"/>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-1">Filière</label>
                  <select required value={formData.filiere} onChange={e => setFormData({...formData, filiere: parseInt(e.target.value)})} className="w-full px-3 py-2 border rounded-lg bg-white focus:ring-2 focus:ring-blue-500 outline-none">
                    {filieres.map(f => <option key={f.id} value={f.id}>{f.code}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-1">Niveau</label>
                  <select required value={formData.niveau} onChange={e => setFormData({...formData, niveau: parseInt(e.target.value)})} className="w-full px-3 py-2 border rounded-lg bg-white focus:ring-2 focus:ring-blue-500 outline-none">
                    {niveaux.map(n => <option key={n.id} value={n.id}>{n.code}</option>)}
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1">Description (Optionnel)</label>
                <textarea 
                  value={formData.description} 
                  onChange={e => setFormData({...formData, description: e.target.value})} 
                  className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" 
                  rows={3}
                  placeholder="Objectifs du cours, prérequis, etc..."
                ></textarea>
              </div>
              <div className="flex items-center gap-2">
                <input type="checkbox" checked={formData.active} onChange={e => setFormData({...formData, active: e.target.checked})} className="w-4 h-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"/>
                <label className="text-sm font-semibold text-gray-700">UE Active</label>
              </div>
              <div className="pt-6 flex gap-3">
                <button type="button" onClick={() => setIsFormOpen(false)} className="flex-1 py-2 font-bold text-gray-500 hover:bg-gray-50 rounded-lg transition-colors">Annuler</button>
                <button type="submit" className="flex-1 py-2 font-bold bg-blue-600 text-white rounded-lg shadow-lg shadow-blue-500/20 hover:bg-blue-700 transition-all active:scale-95">Enregistrer</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Details Modal */}
      {selectedUE && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-gray-900/40 backdrop-blur-sm" onClick={() => setSelectedUE(null)}></div>
          <div className="relative bg-white w-full max-w-lg rounded-3xl shadow-2xl border overflow-hidden animate-in zoom-in duration-200">
            <div className="p-8 space-y-6">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 bg-blue-600 rounded-2xl flex items-center justify-center text-white shadow-lg"><Award size={28} /></div>
                  <div>
                    <h2 className="text-xl font-bold text-gray-900">{selectedUE.nom}</h2>
                    <p className="text-blue-600 font-bold tracking-widest text-xs uppercase">{selectedUE.code}</p>
                  </div>
                </div>
                <button onClick={() => setSelectedUE(null)} className="p-2 text-gray-400 hover:bg-gray-100 rounded-full transition-colors"><X size={20} /></button>
              </div>

              {selectedUE.description && (
                <div className="p-4 bg-gray-50 rounded-2xl border border-gray-100">
                  <div className="flex items-center gap-2 text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">
                    <AlignLeft size={12} />
                    Description
                  </div>
                  <p className="text-sm text-gray-600 leading-relaxed italic">{selectedUE.description}</p>
                </div>
              )}

              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 bg-gray-50 rounded-2xl border border-gray-100">
                  <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Filière</p>
                  <p className="font-bold text-gray-900">{selectedUE.filiere_nom}</p>
                </div>
                <div className="p-4 bg-gray-50 rounded-2xl border border-gray-100">
                  <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Niveau</p>
                  <p className="font-bold text-gray-900">{selectedUE.niveau_nom}</p>
                </div>
                <div className="p-4 bg-gray-50 rounded-2xl border border-gray-100">
                  <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Crédits</p>
                  <p className="font-bold text-gray-900">{selectedUE.credits} Points</p>
                </div>
                <div className="p-4 bg-gray-50 rounded-2xl border border-gray-100">
                  <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Sujets</p>
                  <p className="font-bold text-gray-900">{selectedUE.nb_sujets} Documents</p>
                </div>
              </div>

              <div className="flex flex-col gap-3">
                <button 
                  onClick={() => navigate(`/sujets?search=${selectedUE.code}`)}
                  className="w-full py-3 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 transition-all active:scale-95 shadow-lg shadow-blue-500/20"
                >
                  Consulter les sujets
                </button>
                <button 
                  onClick={() => setSelectedUE(null)}
                  className="w-full py-3 bg-gray-100 text-gray-600 font-bold rounded-xl hover:bg-gray-200 transition-colors"
                >
                  Fermer
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation */}
      <DeleteModal 
        isOpen={!!itemToDelete}
        onClose={() => setItemToDelete(null)}
        onConfirm={() => itemToDelete && onCRUD('ues', 'delete', itemToDelete)}
        title="Supprimer l'UE ?"
        itemName={itemToDelete?.nom}
        message="Attention : La suppression d'une Unité d'Enseignement entraînera l'indisponibilité des sujets associés à celle-ci."
      />
    </div>
  );
};

export default UEManagement;
