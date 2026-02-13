
import React from 'react';
import { AlertTriangle, X } from 'lucide-react';

interface DeleteModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  message: string;
  itemName?: string;
}

const DeleteModal: React.FC<DeleteModalProps> = ({ isOpen, onClose, onConfirm, title, message, itemName }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-gray-900/60 backdrop-blur-md animate-in fade-in duration-300" 
        onClick={onClose}
      ></div>
      
      {/* Modal Content */}
      <div className="relative bg-white w-full max-w-md rounded-[2.5rem] shadow-2xl border border-white/20 overflow-hidden animate-in zoom-in slide-in-from-bottom-8 duration-300">
        <div className="p-8">
          <div className="flex justify-center mb-6">
            <div className="w-20 h-20 bg-red-50 rounded-3xl flex items-center justify-center text-red-500 shadow-inner relative group">
              <div className="absolute inset-0 bg-red-500/10 rounded-3xl animate-ping group-hover:animate-none"></div>
              <AlertTriangle size={40} className="relative z-10" />
            </div>
          </div>
          
          <div className="text-center space-y-2">
            <h2 className="text-2xl font-black text-gray-900 leading-tight">{title}</h2>
            {itemName && (
              <p className="inline-block px-3 py-1 bg-red-50 text-red-600 text-xs font-black rounded-lg border border-red-100 uppercase tracking-widest mb-2">
                {itemName}
              </p>
            )}
            <p className="text-gray-500 font-medium leading-relaxed">
              {message}
            </p>
          </div>

          <div className="mt-10 flex gap-3">
            <button 
              onClick={onClose}
              className="flex-1 py-4 font-black text-gray-500 hover:bg-gray-50 rounded-2xl transition-all active:scale-95"
            >
              Annuler
            </button>
            <button 
              onClick={() => {
                onConfirm();
                onClose();
              }}
              className="flex-1 py-4 bg-gradient-to-br from-red-500 to-red-700 text-white font-black rounded-2xl shadow-xl shadow-red-500/30 hover:shadow-red-500/40 hover:scale-[1.02] transition-all active:scale-95"
            >
              Supprimer
            </button>
          </div>
        </div>
        
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 p-2 text-gray-400 hover:text-gray-900 hover:bg-gray-100 rounded-xl transition-all"
        >
          <X size={20} />
        </button>
      </div>
    </div>
  );
};

export default DeleteModal;
