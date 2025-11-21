export enum IncidentSeverity {
  LOW = 'Faible',
  MEDIUM = 'Moyenne',
  HIGH = 'Élevée',
  CRITICAL = 'Critique'
}

export interface Incident {
  id: string;
  date: string;
  location: string;
  description: string;
  severity: IncidentSeverity;
  status: 'Ouvert' | 'En cours' | 'Résolu';
}

export interface ZoneStatus {
  id: string;
  name: string;
  temperature: number; // Celsius
  humidity: number; // %
  status: 'Normal' | 'Warning' | 'Danger';
  lastCheck: string;
}

export interface SafetyKPI {
  daysWithoutAccident: number;
  openIncidents: number;
  complianceScore: number; // 0-100
  activeAlerts: number;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}