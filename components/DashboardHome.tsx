import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line } from 'recharts';
import { SafetyKPI } from '../types';

const dataIncidents = [
  { name: 'Jan', incidents: 2 },
  { name: 'Fév', incidents: 1 },
  { name: 'Mar', incidents: 3 },
  { name: 'Avr', incidents: 0 },
  { name: 'Mai', incidents: 1 },
  { name: 'Juin', incidents: 0 },
];

const dataTemp = [
  { time: '08:00', temp: 22 },
  { time: '10:00', temp: 23 },
  { time: '12:00', temp: 24 },
  { time: '14:00', temp: 25 },
  { time: '16:00', temp: 23 },
  { time: '18:00', temp: 21 },
];

interface DashboardProps {
  kpi: SafetyKPI;
}

export const DashboardHome: React.FC<DashboardProps> = ({ kpi }) => {
  return (
    <div className="space-y-6">
      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 relative overflow-hidden">
          <div className="absolute right-0 top-0 h-full w-2 bg-green-500"></div>
          <p className="text-gray-500 text-sm font-medium uppercase">Jours Sans Accident</p>
          <h3 className="text-4xl font-bold text-gray-800 mt-2">{kpi.daysWithoutAccident}</h3>
          <p className="text-xs text-green-600 mt-2 flex items-center gap-1">
             <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"></path></svg>
             +12 jours vs mois dernier
          </p>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 relative overflow-hidden">
          <div className="absolute right-0 top-0 h-full w-2 bg-yellow-500"></div>
          <p className="text-gray-500 text-sm font-medium uppercase">Incidents Ouverts</p>
          <h3 className="text-4xl font-bold text-gray-800 mt-2">{kpi.openIncidents}</h3>
          <p className="text-xs text-yellow-600 mt-2">Attention requise</p>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 relative overflow-hidden">
          <div className="absolute right-0 top-0 h-full w-2 bg-blue-500"></div>
          <p className="text-gray-500 text-sm font-medium uppercase">Score Conformité</p>
          <h3 className="text-4xl font-bold text-gray-800 mt-2">{kpi.complianceScore}%</h3>
          <p className="text-xs text-blue-600 mt-2">Audit ISO 22000: Conforme</p>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 relative overflow-hidden">
          <div className="absolute right-0 top-0 h-full w-2 bg-sotuchoc-red"></div>
          <p className="text-gray-500 text-sm font-medium uppercase">Alertes Capteurs</p>
          <h3 className="text-4xl font-bold text-gray-800 mt-2">{kpi.activeAlerts}</h3>
          <p className="text-xs text-red-600 mt-2">Zone: Broyage (Temp)</p>
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-bold text-gray-800">Historique des Incidents</h3>
            <button className="text-sm text-sotuchoc-red hover:underline">Voir rapport</button>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={dataIncidents}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="name" tick={{fill: '#666', fontSize: 12}} />
                <YAxis tick={{fill: '#666', fontSize: 12}} />
                <Tooltip 
                  contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'}}
                />
                <Bar dataKey="incidents" fill="#E30613" radius={[4, 4, 0, 0]} barSize={30} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-bold text-gray-800">Température Zone Stockage Chocolat</h3>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-green-500"></span>
              <span className="text-xs text-gray-500">En direct</span>
            </div>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={dataTemp}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="time" tick={{fill: '#666', fontSize: 12}} />
                <YAxis domain={[15, 30]} tick={{fill: '#666', fontSize: 12}} />
                <Tooltip 
                  contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'}}
                />
                <Line type="monotone" dataKey="temp" stroke="#5D4037" strokeWidth={3} dot={{fill: '#5D4037', r: 4}} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
         <button className="flex items-center justify-center gap-2 p-4 bg-white border border-gray-200 rounded-xl hover:bg-gray-50 transition shadow-sm">
            <span className="p-2 bg-red-100 text-sotuchoc-red rounded-lg">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" x2="12" y1="8" y2="12"/><line x1="12" x2="12.01" y1="16" y2="16"/></svg>
            </span>
            <span className="font-semibold text-gray-700">Signaler Urgence</span>
         </button>
         <button className="flex items-center justify-center gap-2 p-4 bg-white border border-gray-200 rounded-xl hover:bg-gray-50 transition shadow-sm">
            <span className="p-2 bg-blue-100 text-blue-600 rounded-lg">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="8.5" cy="7" r="4"/><line x1="20" x2="20" y1="8" y2="14"/><line x1="23" x2="17" y1="11" y2="11"/></svg>
            </span>
            <span className="font-semibold text-gray-700">Gérer Équipes</span>
         </button>
         <button className="flex items-center justify-center gap-2 p-4 bg-white border border-gray-200 rounded-xl hover:bg-gray-50 transition shadow-sm">
            <span className="p-2 bg-yellow-100 text-yellow-700 rounded-lg">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/><path d="M12 18v-6"/><path d="M12 12l-4 4"/></svg>
            </span>
            <span className="font-semibold text-gray-700">Check-list Hygiène</span>
         </button>
      </div>
    </div>
  );
};