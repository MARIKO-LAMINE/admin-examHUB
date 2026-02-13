
export enum SujetType {
  EXAMEN = 'EXAMEN',
  TD = 'TD',
  RATTRAPAGE = 'RATTRAPAGE'
}

export interface Filiere {
  id: number;
  code: string;
  nom: string;
  description: string;
  active: boolean;
  nb_ues: number;
  created_at: string;
}

export interface Niveau {
  id: number;
  code: string;
  nom: string;
  ordre: number;
  active: boolean;
  created_at: string;
}

export interface AnneeAcademique {
  id: number;
  code: string;
  annee_debut: number;
  annee_fin: number;
  active: boolean;
  nb_sujets: number;
  created_at: string;
}

export interface UE {
  id: number;
  code: string;
  nom: string;
  description?: string;
  credits: number;
  filiere: number;
  filiere_nom: string;
  niveau: number;
  niveau_nom: string;
  active: boolean;
  nb_sujets: number;
  created_at?: string;
}

export interface Sujet {
  id: number;
  titre: string;
  type: SujetType;
  type_display?: string;
  description?: string;
  ue: number;
  ue_code: string;
  ue_nom: string;
  filiere_nom: string;
  niveau_nom: string;
  annee: string;
  annee_academique: number;
  nb_telechargements: number;
  nb_vues: number;
  date_ajout: string;
  date_modification?: string;
  visible: boolean;
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  type: 'insight' | 'milestone' | 'alert' | 'info';
  timestamp: string;
  read: boolean;
}

export interface HistoryPoint {
  year: string;
  downloads: number;
  views: number;
}

export interface StatisticsData {
  history: HistoryPoint[];
  trends: {
    sujets: number;
    publics: number;
    downloads: number;
    views: number;
  };
  daily: {
    views: number;
    downloads_weekly: number;
    conversion_rate: number;
    active_sessions: number;
  };
}

export interface AppState {
  filieres: Filiere[];
  niveaux: Niveau[];
  ues: UE[];
  sujets: Sujet[];
  annees: AnneeAcademique[];
  notifications: NotificationItem[];
  statistics: StatisticsData;
}
