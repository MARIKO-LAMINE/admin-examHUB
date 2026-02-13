
import React, { useState } from 'react';
import { 
  User, 
  Mail, 
  Phone, 
  Shield, 
  Key, 
  Edit3, 
  Save, 
  Camera, 
  Briefcase, 
  Clock, 
  Settings,
  ShieldCheck,
  AlertTriangle,
  // Added missing imports to fix "Cannot find name" errors on lines 206 and 233
  FileText,
  GraduationCap
} from 'lucide-react';

const Profile: React.FC = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [userData, setUserData] = useState({
    name: 'Admin Nangui',
    email: 'admin.una@univ-na.ci',
    phone: '+225 07 00 00 00 00',
    department: 'Scolarité Centrale',
    role: 'Administrateur Principal',
    staffId: 'UNA-ADM-2024-001',
    lastLogin: 'Aujourd\'hui à 08:45'
  });

  const [passwordForm, setPasswordForm] = useState({
    current: '',
    new: '',
    confirm: ''
  });

  const handleSave = () => {
    setIsEditing(false);
    // Logic to save profile changes would go here
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8 pb-12">
      {/* Header Profile Card */}
      <div className="relative">
        <div className="h-48 bg-gradient-to-r from-blue-600 to-indigo-800 rounded-3xl shadow-lg"></div>
        <div className="absolute -bottom-16 left-8 flex items-end gap-6">
          <div className="relative group">
            <div className="w-32 h-32 rounded-3xl bg-white border-4 border-white shadow-xl flex items-center justify-center text-4xl font-black text-blue-600 overflow-hidden">
              AD
            </div>
            <button className="absolute bottom-2 right-2 p-2 bg-blue-600 text-white rounded-xl shadow-lg opacity-0 group-hover:opacity-100 transition-opacity">
              <Camera size={16} />
            </button>
          </div>
          <div className="pb-4">
            <h1 className="text-3xl font-black text-gray-900 leading-tight">{userData.name}</h1>
            <p className="text-blue-600 font-bold uppercase tracking-widest text-xs flex items-center gap-2">
              <ShieldCheck size={14} /> {userData.role}
            </p>
          </div>
        </div>
        <div className="absolute top-4 right-4 flex gap-2">
          {!isEditing ? (
            <button 
              onClick={() => setIsEditing(true)}
              className="px-4 py-2 bg-white/20 hover:bg-white/30 backdrop-blur-md text-white border border-white/30 rounded-xl font-bold text-sm transition-all flex items-center gap-2"
            >
              <Edit3 size={16} /> Modifier le profil
            </button>
          ) : (
            <button 
              onClick={handleSave}
              className="px-6 py-2 bg-green-500 hover:bg-green-600 text-white shadow-lg rounded-xl font-bold text-sm transition-all flex items-center gap-2"
            >
              <Save size={16} /> Enregistrer
            </button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-20">
        {/* Information Section */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
            <h3 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2">
              <User size={20} className="text-blue-500" /> Informations Personnelles
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-400 uppercase tracking-widest flex items-center gap-1">
                  <User size={12} /> Nom Complet
                </label>
                {isEditing ? (
                  <input 
                    type="text" 
                    value={userData.name} 
                    onChange={e => setUserData({...userData, name: e.target.value})}
                    className="w-full px-4 py-2 border rounded-xl outline-none focus:ring-2 focus:ring-blue-500"
                  />
                ) : (
                  <p className="font-bold text-gray-900">{userData.name}</p>
                )}
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-400 uppercase tracking-widest flex items-center gap-1">
                  <Mail size={12} /> Adresse Email
                </label>
                {isEditing ? (
                  <input 
                    type="email" 
                    value={userData.email} 
                    onChange={e => setUserData({...userData, email: e.target.value})}
                    className="w-full px-4 py-2 border rounded-xl outline-none focus:ring-2 focus:ring-blue-500"
                  />
                ) : (
                  <p className="font-bold text-gray-900">{userData.email}</p>
                )}
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-400 uppercase tracking-widest flex items-center gap-1">
                  <Phone size={12} /> Téléphone
                </label>
                {isEditing ? (
                  <input 
                    type="text" 
                    value={userData.phone} 
                    onChange={e => setUserData({...userData, phone: e.target.value})}
                    className="w-full px-4 py-2 border rounded-xl outline-none focus:ring-2 focus:ring-blue-500"
                  />
                ) : (
                  <p className="font-bold text-gray-900">{userData.phone}</p>
                )}
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-400 uppercase tracking-widest flex items-center gap-1">
                  <Briefcase size={12} /> Département
                </label>
                <p className="font-bold text-gray-900">{userData.department}</p>
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-400 uppercase tracking-widest flex items-center gap-1">
                  <Shield size={12} /> Matricule
                </label>
                <p className="font-bold text-blue-600">{userData.staffId}</p>
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-400 uppercase tracking-widest flex items-center gap-1">
                  <Clock size={12} /> Dernière Connexion
                </label>
                <p className="font-bold text-gray-600">{userData.lastLogin}</p>
              </div>
            </div>
          </div>

          {/* Security Settings */}
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
            <h3 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2">
              <Key size={20} className="text-amber-500" /> Sécurité du Compte
            </h3>
            <div className="space-y-6">
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl border border-gray-100">
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-amber-100 text-amber-600 rounded-xl flex items-center justify-center">
                    <AlertTriangle size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">Double Authentification (2FA)</h4>
                    <p className="text-xs text-gray-500">Ajoutez une couche de sécurité supplémentaire à votre compte.</p>
                  </div>
                </div>
                <button className="w-14 h-8 bg-gray-200 rounded-full relative transition-colors">
                  <div className="absolute top-1 left-1 w-6 h-6 bg-white rounded-full shadow-sm"></div>
                </button>
              </div>

              <div className="space-y-4">
                <p className="font-bold text-gray-700 text-sm">Changer le mot de passe</p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <input 
                    type="password" 
                    placeholder="Mot de passe actuel" 
                    className="w-full px-4 py-2 border rounded-xl outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                  />
                  <input 
                    type="password" 
                    placeholder="Nouveau mot de passe" 
                    className="w-full px-4 py-2 border rounded-xl outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                  />
                  <button className="bg-blue-600 text-white font-bold py-2 px-4 rounded-xl text-sm hover:bg-blue-700 transition-colors">
                    Mettre à jour
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar Statistics */}
        <div className="space-y-6">
          <div className="bg-blue-600 p-8 rounded-3xl text-white shadow-xl shadow-blue-500/20">
            <h3 className="font-bold text-xl mb-6">Activité Administrative</h3>
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
                  <FileText size={20} />
                </div>
                <div>
                  <p className="text-3xl font-black">156</p>
                  <p className="text-xs text-blue-100 font-bold uppercase tracking-widest">Sujets Ajoutés</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
                  <Settings size={20} />
                </div>
                <div>
                  <p className="text-3xl font-black">12</p>
                  <p className="text-xs text-blue-100 font-bold uppercase tracking-widest">UES Gérées</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
            <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
              <Clock size={18} className="text-indigo-500" /> Activités Récentes
            </h3>
            <div className="space-y-4">
              {[
                { label: 'Connexion réussie', time: 'Il y a 2h', icon: ShieldCheck, color: 'green' },
                { label: 'Sujet "Algèbre" modifié', time: 'Il y a 5h', icon: Edit3, color: 'blue' },
                { label: 'Nouvelle UE ajoutée', time: 'Hier', icon: GraduationCap, color: 'indigo' }
              ].map((activity, idx) => (
                <div key={idx} className="flex gap-3 items-start">
                  <div className={`p-1.5 bg-${activity.color}-50 text-${activity.color}-600 rounded-lg mt-0.5`}>
                    <activity.icon size={14} />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-gray-800">{activity.label}</p>
                    <p className="text-[10px] font-medium text-gray-400">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
