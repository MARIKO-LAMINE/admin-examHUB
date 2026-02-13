
import React, { useState } from 'react';
import { Filiere } from '../types';
import { Edit2, Trash2, Search, Plus, Filter, BookOpen, X, Check, AlertCircle, Inbox } from 'lucide-react';
import DeleteModal from '../DeleteModal';

interface Props {
  filieres: Filiere[];
  onCRUD: (entity: 'filieres', action: 'add' | 'update' | 'delete', data: any) => void;
}

const FiliereManagement: React.FC<Props> = ({ filieres, onCRUD }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingFiliere, setEditingFiliere] = useState<Filiere | null>(null);
  const [formData, setFormData] = useState({ code: '', nom: '', description: '', active: true });
  
  // Deletion Modal State
  const [itemToDelete, setItemToDelete] = useState<Filiere | null>(null);

  // Filter States
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'active' | 'inactive'>('all');

  const openModal = (filiere?: Filiere) => {
    if (filiere) {
      setEditingFiliere(filiere);
      setFormData({ code: filiere.code, nom: filiere.nom, description: filiere.description, active: filiere.active });
    } else {
      setEditingFiliere(null);
      setFormData({ code: '', nom: '', description: '', active: true });
    }
    setIsModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingFiliere) {
      onCRUD('filieres', 'update', { ...editingFiliere, ...formData });
    } else {
      onCRUD('filieres', 'add', { ...formData, nb_ues: 0 });
    }
    setIsModalOpen(false);
  };

  const filteredFilieres = filieres.filter(f => {
    const matchesSearch = 
      f.nom.toLowerCase().includes(searchTerm.toLowerCase()) || 
      f.code.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = 
      statusFilter === 'all' ? true : 
      statusFilter === 'active' ? f.active : !f.active;

    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Gestion des Filières</h1>
          <p className="text-gray-500">Gérez les départements et filières académiques.</p>
        </div>
        <button 
          onClick={() => openModal()}
          className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-xl font-bold flex items-center gap-2 shadow-lg shadow-blue-500/20 transition-all active:scale-95"
        >
          <Plus size={20} /> Ajouter une Filière
        </button>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="p-4 border-b border-gray-100 flex flex-wrap gap-4 items-center justify-between bg-gray-50/50">
          <div className="relative w-full max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input 
              type="text" 
              placeholder="Rechercher une filière..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
            />
          </div>
          <div className="flex items-center gap-2">
            <Filter size={18} className="text-gray-400" />
            <select 
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as any)}
              className="bg-white border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-600 outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="all">Tous les statuts</option>
              <option value="active">Actifs uniquement</option>
              <option value="inactive">Inactifs uniquement</option>
            </select>
          </div>
        </div>
        
        <div className="overflow-x-auto">
          {filteredFilieres.length > 0 ? (
            <table className="w-full text-left">
              <thead className="bg-gray-50 text-gray-500 uppercase text-xs font-bold tracking-wider">
                <tr>
                  <th className="px-6 py-4">Code</th>
                  <th className="px-6 py-4">Nom</th>
                  <th className="px-6 py-4 text-center">UEs</th>
                  <th className="px-6 py-4 text-center">Statut</th>
                  <th className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filteredFilieres.map((f) => (
                  <tr key={f.id} className="hover:bg-blue-50/30 transition-colors group">
                    <td className="px-6 py-4"><span className="bg-blue-100 text-blue-700 px-2 py-1 rounded text-xs font-bold">{f.code}</span></td>
                    <td className="px-6 py-4 font-semibold text-gray-900">{f.nom}</td>
                    <td className="px-6 py-4 text-center font-bold text-blue-600">{f.nb_ues}</td>
                    <td className="px-6 py-4 text-center">
                      <span className={`px-2 py-1 rounded-full text-[10px] font-bold ${f.active ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-400'}`}>
                        {f.active ? 'ACTIF' : 'INACTIF'}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button onClick={() => openModal(f)} className="p-2 text-blue-600 hover:bg-blue-100 rounded-lg transition-colors" title="Modifier"><Edit2 size={18} /></button>
                        <button onClick={() => setItemToDelete(f)} className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors" title="Supprimer"><Trash2 size={18} /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <div className="p-12 text-center">
              <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4 text-gray-300">
                <Inbox size={32} />
              </div>
              <h3 className="text-gray-900 font-bold">Aucune filière trouvée</h3>
              <p className="text-gray-500 text-sm mt-1">Essayez de modifier vos termes de recherche ou vos filtres.</p>
              <button 
                onClick={() => { setSearchTerm(''); setStatusFilter('all'); }}
                className="mt-4 text-blue-600 font-bold text-sm hover:underline"
              >
                Réinitialiser les filtres
              </button>
            </div>
          )}
        </div>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/30 backdrop-blur-sm" onClick={() => setIsModalOpen(false)}></div>
          <div className="relative bg-white w-full max-w-md rounded-2xl shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200">
            <div className="flex items-center justify-between p-6 border-b">
              <h2 className="text-xl font-bold text-gray-900">{editingFiliere ? 'Modifier' : 'Ajouter'} une Filière</h2>
              <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-gray-600"><X size={24}/></button>
            </div>
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div className="grid grid-cols-3 gap-4">
                <div className="col-span-1">
                  <label className="block text-sm font-bold text-gray-700 mb-1">Code</label>
                  <input required value={formData.code} onChange={e => setFormData({...formData, code: e.target.value.toUpperCase()})} type="text" className="w-full px-3 py-2 border rounded-lg outline-none focus:ring-2 focus:ring-blue-500 uppercase"/>
                </div>
                <div className="col-span-2">
                  <label className="block text-sm font-bold text-gray-700 mb-1">Nom</label>
                  <input required value={formData.nom} onChange={e => setFormData({...formData, nom: e.target.value})} type="text" className="w-full px-3 py-2 border rounded-lg outline-none focus:ring-2 focus:ring-blue-500"/>
                </div>
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1">Description</label>
                <textarea value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} className="w-full px-3 py-2 border rounded-lg outline-none focus:ring-2 focus:ring-blue-500" rows={3}></textarea>
              </div>
              <div className="flex items-center gap-2">
                <input type="checkbox" id="filiere-active" checked={formData.active} onChange={e => setFormData({...formData, active: e.target.checked})} className="w-4 h-4 rounded text-blue-600 focus:ring-blue-500 cursor-pointer"/>
                <label htmlFor="filiere-active" className="text-sm font-semibold text-gray-700 cursor-pointer">Filière Active</label>
              </div>
              <div className="pt-4 flex gap-3">
                <button type="button" onClick={() => setIsModalOpen(false)} className="flex-1 py-2 font-bold text-gray-500 hover:bg-gray-100 rounded-lg transition-colors">Annuler</button>
                <button type="submit" className="flex-1 py-2 font-bold bg-blue-600 text-white rounded-lg shadow-lg shadow-blue-500/20 hover:bg-blue-700 transition-all active:scale-95">Enregistrer</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation */}
      <DeleteModal 
        isOpen={!!itemToDelete}
        onClose={() => setItemToDelete(null)}
        onConfirm={() => itemToDelete && onCRUD('filieres', 'delete', itemToDelete)}
        title="Supprimer la Filière ?"
        itemName={itemToDelete?.nom}
        message="Cette action supprimera définitivement cette filière. Cette opération est irréversible."
      />
    </div>
  );
};

export default FiliereManagement;
