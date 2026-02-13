
import React, { useState } from 'react';
import { Niveau } from '../types';
import { Plus, GripVertical, Edit2, Trash2, GraduationCap, X } from 'lucide-react';
import DeleteModal from '../DeleteModal';

interface Props {
  niveaux: Niveau[];
  onCRUD: (entity: 'niveaux', action: 'add' | 'update' | 'delete', data: any) => void;
}

const NiveauManagement: React.FC<Props> = ({ niveaux, onCRUD }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingNiveau, setEditingNiveau] = useState<Niveau | null>(null);
  const [formData, setFormData] = useState({ code: '', nom: '', ordre: 1, active: true });

  // Deletion Modal State
  const [itemToDelete, setItemToDelete] = useState<Niveau | null>(null);

  const openModal = (niveau?: Niveau) => {
    if (niveau) {
      setEditingNiveau(niveau);
      setFormData({ code: niveau.code, nom: niveau.nom, ordre: niveau.ordre, active: niveau.active });
    } else {
      setEditingNiveau(null);
      setFormData({ code: '', nom: '', ordre: niveaux.length + 1, active: true });
    }
    setIsModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingNiveau) {
      onCRUD('niveaux', 'update', { ...editingNiveau, ...formData });
    } else {
      onCRUD('niveaux', 'add', formData);
    }
    setIsModalOpen(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Gestion des Niveaux</h1>
          <p className="text-gray-500">Structurez le parcours académique.</p>
        </div>
        <button onClick={() => openModal()} className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-xl font-bold flex items-center gap-2 shadow-lg shadow-blue-500/20 active:scale-95 transition-all">
          <Plus size={20} /> Nouveau Niveau
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {niveaux.map((n) => (
          <div key={n.id} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200 hover:border-blue-300 transition-colors relative group">
            <div className="absolute top-4 right-4 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
               <button onClick={() => openModal(n)} className="p-1.5 text-blue-600 hover:bg-blue-50 rounded-md transition-colors" title="Modifier"><Edit2 size={16} /></button>
               <button onClick={() => setItemToDelete(n)} className="p-1.5 text-red-500 hover:bg-red-50 rounded-md transition-colors" title="Supprimer"><Trash2 size={16} /></button>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600 border border-blue-100">
                <GraduationCap size={24} />
              </div>
              <div>
                <h3 className="font-bold text-lg text-gray-900">{n.nom}</h3>
                <span className="text-sm font-medium text-blue-500 bg-blue-50 px-2 py-0.5 rounded uppercase">{n.code}</span>
              </div>
            </div>
            <div className="mt-6 flex items-center justify-between">
              <div className="text-xs text-gray-400 font-bold tracking-widest uppercase">Ordre: {n.ordre}</div>
              <div className="text-gray-300"><GripVertical size={20} /></div>
            </div>
          </div>
        ))}
        <button onClick={() => openModal()} className="border-2 border-dashed border-gray-300 rounded-2xl p-6 flex flex-col items-center justify-center gap-2 text-gray-400 hover:border-blue-400 hover:text-blue-500 transition-all group">
          <div className="w-10 h-10 rounded-full border-2 border-dashed border-gray-300 flex items-center justify-center group-hover:border-blue-400"><Plus size={24} /></div>
          <span className="font-bold">Ajouter un niveau</span>
        </button>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/30 backdrop-blur-sm" onClick={() => setIsModalOpen(false)}></div>
          <div className="relative bg-white w-full max-w-sm rounded-2xl shadow-2xl animate-in zoom-in duration-200">
            <div className="flex items-center justify-between p-6 border-b">
              <h2 className="text-xl font-bold text-gray-900">{editingNiveau ? 'Modifier' : 'Ajouter'} Niveau</h2>
              <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-gray-600"><X size={24}/></button>
            </div>
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1">Code</label>
                <input required value={formData.code} onChange={e => setFormData({...formData, code: e.target.value})} type="text" className="w-full px-3 py-2 border rounded-lg" placeholder="Ex: L1"/>
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1">Nom Complet</label>
                <input required value={formData.nom} onChange={e => setFormData({...formData, nom: e.target.value})} type="text" className="w-full px-3 py-2 border rounded-lg" placeholder="Ex: Licence 1"/>
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1">Ordre d'affichage</label>
                <input required value={formData.ordre} onChange={e => setFormData({...formData, ordre: parseInt(e.target.value)})} type="number" className="w-full px-3 py-2 border rounded-lg"/>
              </div>
              <div className="pt-4 flex gap-3">
                <button type="button" onClick={() => setIsModalOpen(false)} className="flex-1 py-2 font-bold text-gray-500 hover:bg-gray-100 rounded-lg">Annuler</button>
                <button type="submit" className="flex-1 py-2 font-bold bg-blue-600 text-white rounded-lg hover:bg-blue-700">Enregistrer</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation */}
      <DeleteModal 
        isOpen={!!itemToDelete}
        onClose={() => setItemToDelete(null)}
        onConfirm={() => itemToDelete && onCRUD('niveaux', 'delete', itemToDelete)}
        title="Supprimer le Niveau ?"
        itemName={itemToDelete?.nom}
        message="Voulez-vous vraiment supprimer ce niveau académique ? Cela pourrait impacter les UEs et sujets liés."
      />
    </div>
  );
};

export default NiveauManagement;
