
import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, Navigate, Link, useLocation, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  BookOpen, 
  Layers, 
  GraduationCap, 
  FileText, 
  BarChart3, 
  PlusCircle, 
  LogOut, 
  Search, 
  Bell, 
  Menu, 
  X,
  User,
  Loader2,
  CloudUpload,
  CheckCircle,
  AlertCircle,
  BrainCircuit
} from 'lucide-react';
import { AppState, SujetType, Filiere, Niveau, UE, Sujet, AnneeAcademique, NotificationItem } from './types';
import { MeshBackground } from './constants';
import { apiService } from './api';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import FiliereManagement from './pages/FiliereManagement';
import NiveauManagement from './pages/NiveauManagement';
import UEManagement from './pages/UEManagement';
import SujetManagement from './pages/SujetManagement';
import Statistics from './pages/Statistics';
import SujetEditor from './pages/SujetEditor';
import SujetPreview from './pages/SujetPreview';
import Profile from './pages/Profile';
import NotificationsPage from './pages/Notifications';

const SidebarItem = ({ to, icon: Icon, label, active, isOpen }: { to: string, icon: any, label: string, active: boolean, isOpen: boolean }) => (
  <Link 
    to={to} 
    title={!isOpen ? label : undefined}
    className={`flex items-center rounded-xl transition-all duration-300 group mb-1 ${
      isOpen ? 'gap-3 px-4 py-3' : 'justify-center p-3 mx-2'
    } ${
      active 
        ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/30 translate-x-1' 
        : 'text-gray-500 hover:bg-blue-50 hover:text-blue-600'
    }`}
  >
    <Icon size={20} className={active ? 'text-white' : 'group-hover:text-blue-600 group-hover:scale-110 transition-transform'} />
    {isOpen && <span className="font-semibold tracking-tight whitespace-nowrap overflow-hidden text-ellipsis">{label}</span>}
  </Link>
);

const NotificationToast = ({ message, type, onClose }: { message: string, type: 'success' | 'error', onClose: () => void }) => {
  useEffect(() => {
    const timer = setTimeout(onClose, 3000);
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div className={`fixed bottom-8 right-8 z-[200] flex items-center gap-3 px-6 py-4 rounded-2xl shadow-2xl border animate-in slide-in-from-right-10 duration-300 ${
      type === 'success' ? 'bg-green-50 border-green-100 text-green-700' : 'bg-red-50 border-red-100 text-red-700'
    }`}>
      {type === 'success' ? <CheckCircle size={20} /> : <AlertCircle size={20} />}
      <span className="font-bold text-sm">{message}</span>
      <button onClick={onClose} className="ml-4 opacity-50 hover:opacity-100"><X size={16} /></button>
    </div>
  );
};

const AppLayout: React.FC<{ children: React.ReactNode, state: AppState, isSyncing: boolean, isAiThinking: boolean }> = ({ children, state, isSyncing, isAiThinking }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  
  const unreadCount = state.notifications.filter(n => !n.read).length;

  if (location.pathname === '/login') return <>{children}</>;

  const handleLogout = () => {
    navigate('/login');
  };

  return (
    <div className="flex h-screen overflow-hidden bg-[#F8FAFC]">
      <MeshBackground />

      <aside className={`bg-white/80 backdrop-blur-xl border-r border-gray-100 transition-all duration-500 z-50 flex flex-col shadow-2xl shadow-blue-900/5 ${isSidebarOpen ? 'w-64' : 'w-20'}`}>
        <div className={`p-6 flex items-center transition-all duration-300 ${isSidebarOpen ? 'gap-3' : 'justify-center'}`}>
          <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-700 rounded-xl flex-shrink-0 flex items-center justify-center text-white font-black text-xl shadow-lg shadow-blue-500/20">S</div>
          {isSidebarOpen && (
            <div className="flex flex-col">
              <span className="text-xl font-black text-blue-900 leading-none">Sujethèque</span>
              <span className="text-[10px] font-bold text-blue-400 uppercase tracking-widest mt-1">Admin Panel</span>
            </div>
          )}
        </div>
        
        <nav className={`flex-1 space-y-1 py-4 overflow-y-auto no-scrollbar transition-all duration-300 ${isSidebarOpen ? 'px-4' : 'px-0'}`}>
          <SidebarItem to="/dashboard" icon={LayoutDashboard} label="Dashboard" active={location.pathname === '/dashboard'} isOpen={isSidebarOpen} />
          <div className="pt-4 pb-2"><div className="h-px bg-gray-100 mx-4"></div></div>
          <SidebarItem to="/filieres" icon={BookOpen} label="Filières" active={location.pathname === '/filieres'} isOpen={isSidebarOpen} />
          <SidebarItem to="/niveaux" icon={Layers} label="Niveaux" active={location.pathname === '/niveaux'} isOpen={isSidebarOpen} />
          <SidebarItem to="/ues" icon={GraduationCap} label="UE" active={location.pathname === '/ues'} isOpen={isSidebarOpen} />
          <div className="pt-4 pb-2"><div className="h-px bg-gray-100 mx-4"></div></div>
          <SidebarItem to="/sujets" icon={FileText} label="Sujets" active={location.pathname === '/sujets'} isOpen={isSidebarOpen} />
          <SidebarItem to="/stats" icon={BarChart3} label="Statistiques" active={location.pathname === '/stats'} isOpen={isSidebarOpen} />
          <div className="pt-4 pb-2"><div className="h-px bg-gray-100 mx-4"></div></div>
          <SidebarItem to="/sujets/add" icon={PlusCircle} label="Nouveau Sujet" active={location.pathname === '/sujets/add'} isOpen={isSidebarOpen} />
          <SidebarItem to="/profile" icon={User} label="Mon Profil" active={location.pathname === '/profile'} isOpen={isSidebarOpen} />
        </nav>

        <div className={`p-4 border-t border-gray-50 transition-all duration-300 ${!isSidebarOpen && 'flex justify-center'}`}>
          <button 
            onClick={handleLogout}
            className={`flex items-center text-gray-400 hover:text-red-500 transition-all duration-300 group hover:bg-red-50 rounded-xl ${isSidebarOpen ? 'gap-3 w-full px-4 py-3' : 'p-3'}`}
          >
            <LogOut size={20} className="group-hover:scale-110 transition-transform" />
            {isSidebarOpen && <span className="font-bold">Déconnexion</span>}
          </button>
        </div>
      </aside>

      <div className="flex-1 flex flex-col overflow-hidden relative">
        <header className="h-20 bg-white/40 backdrop-blur-md border-b border-white/50 flex items-center justify-between px-8 z-40 sticky top-0">
          <div className="flex items-center gap-6">
            <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="p-2.5 bg-white text-gray-600 hover:bg-blue-50 hover:text-blue-600 rounded-xl shadow-sm border border-gray-100 transition-all active:scale-90">
              {isSidebarOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
            
            <div className="flex gap-2">
              {isSyncing && (
                <div className="flex items-center gap-2 px-3 py-1.5 bg-blue-50 rounded-lg animate-pulse">
                  <CloudUpload size={16} className="text-blue-600" />
                  <span className="text-[10px] font-black text-blue-600 uppercase tracking-widest">Sync...</span>
                </div>
              )}
              {isAiThinking && (
                <div className="flex items-center gap-2 px-3 py-1.5 bg-indigo-50 rounded-lg border border-indigo-100 animate-pulse">
                  <BrainCircuit size={16} className="text-indigo-600" />
                  <span className="text-[10px] font-black text-indigo-600 uppercase tracking-widest">IA Analyse...</span>
                </div>
              )}
            </div>
          </div>

          <div className="flex items-center gap-6">
            <div className="relative group hidden md:block">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-blue-500 transition-colors" size={18} />
              <input type="text" placeholder="Rechercher..." className="pl-12 pr-6 py-2.5 bg-white/70 border border-white/80 rounded-2xl w-72 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white focus:w-80 shadow-sm transition-all text-sm font-medium"/>
            </div>
            
            <Link to="/notifications" className="relative p-2.5 bg-white text-gray-500 hover:bg-blue-50 hover:text-blue-600 rounded-xl shadow-sm border border-gray-100 transition-all">
              <Bell size={20} />
              {unreadCount > 0 && (
                <span className="absolute top-2.5 right-2.5 w-4 h-4 bg-red-500 rounded-full border-2 border-white flex items-center justify-center text-[8px] text-white font-black animate-bounce">
                  {unreadCount}
                </span>
              )}
            </Link>

            <Link to="/profile" className="flex items-center gap-3 pl-6 border-l border-gray-200 group">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-black text-gray-900 group-hover:text-blue-600 transition-colors leading-none">Admin Nangui</p>
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-1">Super Admin</p>
              </div>
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-indigo-500 to-blue-600 flex items-center justify-center text-white font-black border-2 border-white shadow-xl group-hover:scale-105 transition-all">AD</div>
            </Link>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-8 relative no-scrollbar">
          <div className="max-w-7xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-700">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
};

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSyncing, setIsSyncing] = useState(false);
  const [isAiThinking, setIsAiThinking] = useState(false);
  const [notification, setNotification] = useState<{ message: string, type: 'success' | 'error' } | null>(null);

  const triggerAiAnalysis = async (state: AppState) => {
    setIsAiThinking(true);
    try {
      const aiNotes = await apiService.generateAiInsights(state);
      setAppState(prev => prev ? { ...prev, notifications: [...aiNotes, ...prev.notifications] } : null);
    } catch (e) {
      console.error("AI Analysis failed");
    } finally {
      setIsAiThinking(false);
    }
  };

  useEffect(() => {
    const initApp = async () => {
      try {
        const data = await apiService.getInitialData();
        setAppState(data);
        // Delay AI analysis slightly to prioritize UI rendering
        setTimeout(() => triggerAiAnalysis(data), 2000);
      } catch (error) {
        setNotification({ message: 'Erreur de connexion au serveur.', type: 'error' });
      } finally {
        setIsLoading(false);
      }
    };
    initApp();
  }, []);

  const handleCRUD = async (entity: keyof AppState, action: 'add' | 'update' | 'delete' | 'toggle', data: any) => {
    if (!appState) return;
    setIsSyncing(true);

    try {
      let result: any;
      let newState: AppState | null = null;

      switch (action) {
        case 'add':
          result = await apiService.createItem(entity, data);
          // Added explicit cast to any[] to fix non-iterable property error (StatisticsData is not iterable)
          newState = { ...appState, [entity]: [...(appState[entity] as any[]), result] };
          break;
        case 'update':
          result = await apiService.updateItem(entity, data.id, data);
          newState = { ...appState, [entity]: (appState[entity] as any[]).map(item => item.id === data.id ? result : item) };
          break;
        case 'delete':
          await apiService.deleteItem(entity, data.id);
          newState = { ...appState, [entity]: (appState[entity] as any[]).filter(item => item.id !== data.id) };
          break;
        case 'toggle':
          const newVisible = await apiService.toggleVisibility(entity, data.id, data.visible);
          newState = { ...appState, [entity]: (appState[entity] as any[]).map(item => item.id === data.id ? { ...item, visible: newVisible } : item) };
          break;
      }
      
      if (newState) {
        setAppState(newState);
        setNotification({ message: 'Opération réussie', type: 'success' });
        // Re-run AI insights on content change
        if (action === 'add' || action === 'delete') {
          triggerAiAnalysis(newState);
        }
      }
    } catch (error) {
      setNotification({ message: 'Une erreur est survenue.', type: 'error' });
    } finally {
      setIsSyncing(false);
    }
  };

  const markNotificationsRead = () => {
    if (!appState) return;
    setAppState({
      ...appState,
      notifications: appState.notifications.map(n => ({ ...n, read: true }))
    });
  };

  if (isLoading || !appState) {
    return (
      <div className="h-screen w-screen flex flex-col items-center justify-center bg-[#F8FAFC]">
        <div className="relative">
          <Loader2 className="w-16 h-16 text-blue-600 animate-spin mb-4" strokeWidth={1} />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-2 h-2 bg-blue-600 rounded-full animate-ping"></div>
          </div>
        </div>
        <p className="text-blue-900 font-black tracking-[0.2em] uppercase text-xs mt-4">Sujethèque UNA</p>
      </div>
    );
  }

  const handleNotification = (msg: string, type: string) => {
    setNotification({ message: msg, type: type as 'success' | 'error' });
  };

  return (
    <HashRouter>
      <AppLayout state={appState} isSyncing={isSyncing} isAiThinking={isAiThinking}>
        <Routes>
          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route path="/login" element={<Login />} />
          <Route path="/dashboard" element={<Dashboard state={appState} />} />
          <Route path="/filieres" element={<FiliereManagement filieres={appState.filieres} onCRUD={handleCRUD} />} />
          <Route path="/niveaux" element={<NiveauManagement niveaux={appState.niveaux} onCRUD={handleCRUD} />} />
          <Route path="/ues" element={<UEManagement ues={appState.ues} filieres={appState.filieres} niveaux={appState.niveaux} onCRUD={handleCRUD} />} />
          <Route path="/sujets" element={<SujetManagement sujets={appState.sujets} ues={appState.ues} onCRUD={handleCRUD} />} />
          <Route path="/stats" element={<Statistics state={appState} onNotification={handleNotification} />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/notifications" element={<NotificationsPage notifications={appState.notifications} onMarkRead={markNotificationsRead} />} />
          <Route path="/sujets/add" element={<SujetEditor ues={appState.ues} annees={appState.annees} onCRUD={handleCRUD} />} />
          <Route path="/sujets/edit/:id" element={<SujetEditor ues={appState.ues} annees={appState.annees} sujets={appState.sujets} onCRUD={handleCRUD} />} />
          <Route path="/sujets/view/:id" element={<SujetPreview sujets={appState.sujets} onNotification={handleNotification} />} />
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </AppLayout>
      {notification && (
        <NotificationToast 
          message={notification.message} 
          type={notification.type} 
          onClose={() => setNotification(null)} 
        />
      )}
    </HashRouter>
  );
};

export default App;
