import React, { useState } from 'react';
import { ZoneStatus } from '../types';

export const LiveFactoryMap: React.FC = () => {
  const [zones] = useState<ZoneStatus[]>([
    { id: 'z1', name: 'Zone Réception (Cacao)', temperature: 20, humidity: 45, status: 'Normal', lastCheck: '10:00' },
    { id: 'z2', name: 'Torréfaction & Broyage', temperature: 45, humidity: 30, status: 'Warning', lastCheck: '10:05' },
    { id: 'z3', name: 'Conchage', temperature: 55, humidity: 25, status: 'Normal', lastCheck: '10:02' },
    { id: 'z4', name: 'Moulage & Refroidissement', temperature: 18, humidity: 50, status: 'Normal', lastCheck: '10:01' },
    { id: 'z5', name: 'Conditionnement', temperature: 21, humidity: 40, status: 'Normal', lastCheck: '10:04' },
    { id: 'z6', name: 'Stockage Produit Fini', temperature: 19, humidity: 45, status: 'Normal', lastCheck: '09:55' },
  ]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Normal': return 'bg-green-50 border-green-200 text-green-800';
      case 'Warning': return 'bg-yellow-50 border-yellow-200 text-yellow-800';
      case 'Danger': return 'bg-red-50 border-red-200 text-red-800 animate-pulse';
      default: return 'bg-gray-50 border-gray-200 text-gray-800';
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold text-gray-800">Plan de l'Usine - Surveillance IoT</h2>
        <div className="flex gap-4 text-sm">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-green-500"></span> Normal
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-yellow-500"></span> Avertissement
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-red-500"></span> Danger
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {zones.map((zone) => (
          <div 
            key={zone.id} 
            className={`p-5 rounded-xl border-2 transition-all hover:shadow-md cursor-pointer ${getStatusColor(zone.status)}`}
          >
            <div className="flex justify-between items-start">
              <h3 className="font-bold text-lg">{zone.name}</h3>
              {zone.status === 'Warning' && (
                <span className="bg-yellow-200 text-yellow-800 text-xs px-2 py-1 rounded font-bold">!</span>
              )}
            </div>
            
            <div className="mt-4 grid grid-cols-2 gap-4">
              <div className="flex flex-col">
                <span className="text-xs opacity-70 uppercase font-semibold">Température</span>
                <span className="text-xl font-mono font-bold">{zone.temperature}°C</span>
              </div>
              <div className="flex flex-col">
                <span className="text-xs opacity-70 uppercase font-semibold">Humidité</span>
                <span className="text-xl font-mono font-bold">{zone.humidity}%</span>
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-black/5 flex justify-between items-center text-xs opacity-70">
              <span>ID: {zone.id.toUpperCase()}</span>
              <span>MàJ: {zone.lastCheck}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 p-4 bg-gray-50 rounded-lg border border-gray-200">
        <h4 className="font-semibold text-gray-700 mb-2">Détails de la zone sélectionnée (Torréfaction)</h4>
        <p className="text-sm text-gray-600">
          La température dépasse légèrement le seuil nominal de 42°C. Vérifier le circuit de refroidissement du broyeur #2. 
          Une maintenance préventive est recommandée sous 24h.
        </p>
      </div>
    </div>
  );
};