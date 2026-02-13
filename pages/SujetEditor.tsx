
import React, { useState, useEffect, useRef } from 'react';
import { UE, SujetType, AnneeAcademique, Sujet } from '../types';
import { useNavigate, useParams } from 'react-router-dom';
import { Save, X, Upload, FileText, CheckCircle } from 'lucide-react';

interface Props {
  ues: UE[];
  annees: AnneeAcademique[];
  sujets?: Sujet[];
  onCRUD: (entity: 'sujets', action: 'add' | 'update', data: any) => void;
}

const SujetEditor: React.FC<Props> = ({ ues, annees, sujets = [], onCRUD }) => {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEdit = !!id;
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [formData, setFormData] = useState({
    titre: '',
    type: SujetType.EXAMEN,
    ue: '',
    annee_academique: '',
    visible: true,
    description: ''
  });

  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  useEffect(() => {
    if (isEdit && sujets.length > 0) {
      const existing = sujets.find(s => s.id === Number(id));
      if (existing) {
        setFormData({
          titre: existing.titre,
          type: existing.type,
          ue: existing.ue.toString(),
          annee_academique: existing.annee_academique.toString(),
          visible: existing.visible,
          description: existing.description || ''
        });
      }
    }
  }, [id, isEdit, sujets]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedFile(e.target.files[0]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.ue || !formData.annee_academique) {
      alert('Veuillez sélectionner une UE et une année.');
      return;
    }

    if (!isEdit && !selectedFile) {
      alert('Veuillez sélectionner un fichier.');
      return;
    }

    const payload: any = {
      ...formData,
      ue: parseInt(formData.ue),
      annee_academique: parseInt(formData.annee_academique)
    };

    if (selectedFile) {
      payload.fichier = selectedFile;
    }

    if (isEdit) {
      onCRUD('sujets', 'update', { ...payload, id: Number(id) });
    } else {
      onCRUD('sujets', 'add', payload);
    }
    
    navigate('/sujets');
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">{isEdit ? 'Modifier' : 'Ajouter'} un Sujet</h1>
        <button onClick={() => navigate('/sujets')} className="p-2 text-gray-400 hover:text-red-500 rounded-full hover:bg-red-50"><X size={24} /></button>
      </div>
      <form onSubmit={handleSubmit} className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
        <div className="p-8 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="md:col-span-2">
              <label className="block text-sm font-bold text-gray-700 mb-2">Titre du document <span className="text-red-500">*</span></label>
              <div className="relative">
                <FileText className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300" size={18} />
                <input required type="text" value={formData.titre} onChange={e => setFormData({...formData, titre: e.target.value})} placeholder="Ex: Examen de Génétique 2023" className="w-full pl-12 pr-4 py-3 bg-gray-50 border rounded-xl outline-none focus:ring-2 focus:ring-blue-500 transition-all"/>
              </div>
            </div>
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">Type <span className="text-red-500">*</span></label>
              <select required value={formData.type} onChange={e => setFormData({...formData, type: e.target.value as SujetType})} className="w-full px-4 py-3 bg-gray-50 border rounded-xl outline-none focus:ring-2 focus:ring-blue-500">
                <option value={SujetType.EXAMEN}>EXAMEN</option>
                <option value={SujetType.TD}>TD</option>
                <option value={SujetType.RATTRAPAGE}>RATTRAPAGE</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">Année Académique <span className="text-red-500">*</span></label>
              <select required value={formData.annee_academique} onChange={e => setFormData({...formData, annee_academique: e.target.value})} className="w-full px-4 py-3 bg-gray-50 border rounded-xl outline-none focus:ring-2 focus:ring-blue-500">
                <option value="">Sélectionner une année...</option>
                {annees.map(a => <option key={a.id} value={a.id}>{a.code}</option>)}
              </select>
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-bold text-gray-700 mb-2">UE <span className="text-red-500">*</span></label>
              <select required value={formData.ue} onChange={e => setFormData({...formData, ue: e.target.value})} className="w-full px-4 py-3 bg-gray-50 border rounded-xl outline-none focus:ring-2 focus:ring-blue-500">
                <option value="">Sélectionner une UE...</option>
                {ues.map(ue => <option key={ue.id} value={ue.id}>{ue.code} - {ue.nom}</option>)}
              </select>
            </div>
          </div>

          <div>
             <label className="block text-sm font-bold text-gray-700 mb-2">Fichier du sujet <span className="text-red-500">*</span></label>
             <input 
                type="file" 
                ref={fileInputRef} 
                onChange={handleFileChange} 
                className="hidden" 
                accept=".pdf,.doc,.docx"
              />
             <div 
                onClick={() => fileInputRef.current?.click()}
                className={`p-10 border-2 border-dashed rounded-2xl text-center space-y-4 cursor-pointer transition-all ${
                  selectedFile ? 'bg-green-50 border-green-300' : 'bg-blue-50/30 border-gray-200 hover:border-blue-300'
                }`}
              >
                {selectedFile ? (
                  <>
                    <CheckCircle size={32} className="mx-auto text-green-600" />
                    <div>
                      <p className="font-bold text-green-900">{selectedFile.name}</p>
                      <p className="text-xs text-green-600">{(selectedFile.size / 1024 / 1024).toFixed(2)} Mo</p>
                    </div>
                  </>
                ) : (
                  <>
                    <Upload size={32} className="mx-auto text-blue-600" />
                    <div>
                      <p className="font-bold text-gray-900">Cliquez pour téléverser le document</p>
                      <p className="text-sm text-gray-500">PDF, DOC ou DOCX (Max 10Mo)</p>
                    </div>
                  </>
                )}
              </div>
          </div>

          <div className="md:col-span-2">
              <label className="block text-sm font-bold text-gray-700 mb-2">Description / Notes</label>
              <textarea 
                value={formData.description} 
                onChange={e => setFormData({...formData, description: e.target.value})} 
                placeholder="Précisions sur le sujet..." 
                className="w-full px-4 py-3 bg-gray-50 border rounded-xl outline-none focus:ring-2 focus:ring-blue-500 h-24"
              />
          </div>

          <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
            <div><p className="font-bold text-gray-900">Visibilité</p><p className="text-xs text-gray-500">Rendre le sujet accessible aux étudiants</p></div>
            <button type="button" onClick={() => setFormData({...formData, visible: !formData.visible})} className={`w-14 h-8 rounded-full relative transition-colors ${formData.visible ? 'bg-green-500' : 'bg-gray-300'}`}>
              <div className={`absolute top-1 left-1 w-6 h-6 bg-white rounded-full transition-transform ${formData.visible ? 'translate-x-6' : 'translate-x-0'}`}></div>
            </button>
          </div>
        </div>
        <div className="px-8 py-6 bg-gray-50 border-t flex justify-end gap-3">
          <button type="button" onClick={() => navigate('/sujets')} className="px-6 py-3 text-gray-600 font-bold">Annuler</button>
          <button type="submit" className="px-10 py-3 bg-blue-600 text-white font-bold rounded-xl shadow-lg shadow-blue-500/20 hover:bg-blue-700 transition-all active:scale-95 flex items-center gap-2">
            <Save size={20} />
            {isEdit ? 'Mettre à jour' : 'Enregistrer le sujet'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default SujetEditor;
