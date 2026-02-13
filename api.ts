
import { AppState, NotificationItem, Sujet, Filiere, Niveau, UE, AnneeAcademique, StatisticsData } from './types';
import { GoogleGenAI, Type } from "@google/genai";

const API_BASE_URL = window.location.origin.includes('localhost') ? 'http://localhost:8000' : '';

/**
 * Service de communication avec l'API Sujethèque UNA
 */
class ApiService {
  private token: string | null = localStorage.getItem('access_token');

  private get headers() {
    return {
      'Content-Type': 'application/json',
      ...(this.token ? { 'Authorization': `Bearer ${this.token}` } : {}),
    };
  }

  setToken(token: string) {
    this.token = token;
    localStorage.setItem('access_token', token);
  }

  logout() {
    this.token = null;
    localStorage.removeItem('access_token');
    localStorage.removeItem('user');
  }

  // --- AUTHENTIFICATION ---

  async login(credentials: any) {
    const response = await fetch(`${API_BASE_URL}/api/auth/login/`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(credentials),
    });
    if (!response.ok) throw new Error('Identifiants invalides');
    const data = await response.json();
    this.setToken(data.access);
    localStorage.setItem('user', JSON.stringify(data.user));
    return data;
  }

  // --- SERVICES DE DONNÉES ---

  async getInitialData(): Promise<AppState> {
    try {
      // On lance les requêtes en parallèle pour la performance
      const [filieres, niveaux, ues, annees, sujets, analytics] = await Promise.all([
        this.fetchList('/api/core/filieres/'),
        this.fetchList('/api/core/niveaux/'),
        this.fetchList('/api/core/ues/'),
        this.fetchList('/api/core/annees/'),
        this.fetchList('/api/sujets/'),
        this.getStats()
      ]);

      return {
        filieres,
        niveaux,
        ues,
        annees,
        sujets,
        notifications: [], // Gérées localement ou via IA
        statistics: this.mapAnalyticsToStats(analytics)
      };
    } catch (error) {
      console.error("Failed to load initial data", error);
      throw error;
    }
  }

  private async fetchList(path: string) {
    const response = await fetch(`${API_BASE_URL}${path}`, { headers: this.headers });
    if (!response.ok) throw new Error(`Error fetching ${path}`);
    const data = await response.json();
    return data.results || data; // Gère la pagination de l'API
  }

  private async getStats() {
    const response = await fetch(`${API_BASE_URL}/api/analytics/stats/`, { headers: this.headers });
    if (!response.ok) return null;
    return await response.json();
  }

  // Mapping des analytics réels vers la structure du dashboard
  private mapAnalyticsToStats(data: any): StatisticsData {
    if (!data) return { history: [], trends: { sujets: 0, publics: 0, downloads: 0, views: 0 }, daily: { views: 0, downloads_weekly: 0, conversion_rate: 0, active_sessions: 0 } };
    
    return {
      history: [], // Optionnel: à peupler si l'API fournit l'historique
      trends: {
        sujets: 0,
        publics: 0,
        downloads: 0,
        views: 0
      },
      daily: {
        views: data.total_vues || 0,
        downloads_weekly: data.total_telechargements || 0,
        conversion_rate: 0,
        active_sessions: 0
      }
    };
  }

  // --- CRUD GÉNÉRIQUE ---

  async createItem(entity: string, item: any) {
    const pathMap: Record<string, string> = {
      'filieres': '/api/core/filieres/',
      'niveaux': '/api/core/niveaux/',
      'ues': '/api/core/ues/',
      'sujets': '/api/sujets/'
    };

    const isMultipart = entity === 'sujets';
    const body = isMultipart ? this.toFormData(item) : JSON.stringify(item);
    
    const headers = { ...this.headers };
    if (isMultipart) delete (headers as any)['Content-Type'];

    const response = await fetch(`${API_BASE_URL}${pathMap[entity]}`, {
      method: 'POST',
      headers,
      body
    });
    if (!response.ok) throw new Error('Erreur lors de la création');
    return await response.json();
  }

  async updateItem(entity: string, id: number, item: any) {
    const pathMap: Record<string, string> = {
      'filieres': `/api/core/filieres/${id}/`,
      'niveaux': `/api/core/niveaux/${id}/`,
      'ues': `/api/core/ues/${id}/`,
      'sujets': `/api/sujets/${id}/`
    };

    const response = await fetch(`${API_BASE_URL}${pathMap[entity]}`, {
      method: 'PATCH',
      headers: this.headers,
      body: JSON.stringify(item)
    });
    if (!response.ok) throw new Error('Erreur lors de la mise à jour');
    return await response.json();
  }

  async deleteItem(entity: string, id: number) {
    const pathMap: Record<string, string> = {
      'filieres': `/api/core/filieres/${id}/`,
      'niveaux': `/api/core/niveaux/${id}/`,
      'ues': `/api/core/ues/${id}/`,
      'sujets': `/api/sujets/${id}/`
    };

    const response = await fetch(`${API_BASE_URL}${pathMap[entity]}`, {
      method: 'DELETE',
      headers: this.headers
    });
    if (!response.ok) throw new Error('Erreur lors de la suppression');
  }

  async toggleVisibility(entity: string, id: number, currentVisible: boolean) {
    if (entity !== 'sujets') return !currentVisible;
    const response = await fetch(`${API_BASE_URL}/api/sujets/${id}/toggle_visibility/`, {
      method: 'PATCH',
      headers: this.headers
    });
    const data = await response.json();
    return data.visible;
  }

  private toFormData(obj: any): FormData {
    const formData = new FormData();
    Object.keys(obj).forEach(key => {
      if (obj[key] !== null && obj[key] !== undefined) {
        formData.append(key, obj[key]);
      }
    });
    return formData;
  }

  // --- TÉLÉCHARGEMENT ET PARTAGE ---

  async downloadSujet(sujet: Sujet): Promise<void> {
    // Appel à l'endpoint de téléchargement sécurisé documenté
    const response = await fetch(`${API_BASE_URL}/api/sujets/${sujet.id}/download/`, {
      headers: this.headers
    });
    if (!response.ok) throw new Error('Erreur de téléchargement');
    
    const blob = await response.blob();
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `UNA_${sujet.ue_code}_${sujet.annee}.pdf`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }

  async shareSujet(sujet: Sujet): Promise<'shared' | 'copied'> {
    const shareData = {
      title: `Sujethèque UNA - ${sujet.titre}`,
      text: `Consultez le sujet de ${sujet.ue_nom} (${sujet.annee})`,
      url: `${window.location.origin}/#/sujets/view/${sujet.id}`,
    };

    if (navigator.share && navigator.canShare && navigator.canShare(shareData)) {
      await navigator.share(shareData);
      return 'shared';
    } else {
      await navigator.clipboard.writeText(shareData.url);
      return 'copied';
    }
  }

  // --- SERVICES INTELLIGENCE ARTIFICIELLE ---

  async generateAiInsights(state: AppState): Promise<NotificationItem[]> {
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const statsSummary = {
        totalSujets: state.sujets.length,
        totalDownloads: state.sujets.reduce((acc, s) => acc + s.nb_telechargements, 0),
        topUES: state.ues.sort((a, b) => b.nb_sujets - a.nb_sujets).slice(0, 3).map(u => ({ code: u.code, subjects: u.nb_sujets })),
      };

      const prompt = `Analyze academic data for 'Sujethèque UNA' and generate 3 professional notification objects in JSON.
      Data: ${JSON.stringify(statsSummary)}`;

      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                title: { type: Type.STRING },
                message: { type: Type.STRING },
                type: { type: Type.STRING, description: "insight, milestone, alert" }
              },
              required: ["title", "message", "type"]
            }
          }
        }
      });

      const insights = JSON.parse(response.text || "[]");
      return insights.map((insight: any, index: number) => ({
        id: `ai-${Date.now()}-${index}`,
        ...insight,
        timestamp: new Date().toISOString(),
        read: false
      }));
    } catch (error) {
      return [];
    }
  }

  // --- EXPORTS ---

  exportToCsv(state: AppState) {
    const rows = [["Type", "Code", "Nom", "Stats"]];
    state.sujets.forEach(s => rows.push(["SUJET", s.ue_code, s.titre, s.nb_telechargements.toString()]));
    const csvContent = "data:text/csv;charset=utf-8," + rows.map(e => e.join(",")).join("\n");
    const link = document.createElement("a");
    link.setAttribute("href", encodeURI(csvContent));
    link.setAttribute("download", "export_una.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }

  exportToPdf() {
    window.print();
  }
}

export const apiService = new ApiService();
