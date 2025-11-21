import React, { useState } from 'react';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { DashboardHome } from './components/DashboardHome';
import { LiveFactoryMap } from './components/LiveFactoryMap';
import { IncidentReportForm } from './components/IncidentReportForm';
import { GeminiSafetyAssistant } from './components/GeminiSafetyAssistant';
import { SafetyKPI } from './types';

const initialKPI: SafetyKPI = {
  daysWithoutAccident: 42,
  openIncidents: 3,
  complianceScore: 94,
  activeAlerts: 1,
};

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false); // For mobile if implemented later

  const renderView = () => {
    switch (currentView) {
      case 'dashboard':
        return <DashboardHome kpi={initialKPI} />;
      case 'map':
        return <LiveFactoryMap />;
      case 'incidents':
        return <IncidentReportForm />;
      case 'assistant':
        return <GeminiSafetyAssistant />;
      default:
        return <DashboardHome kpi={initialKPI} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 font-sans">
      <Header />
      <Sidebar currentView={currentView} setView={setCurrentView} />
      
      <main className="pt-20 lg:pl-64 p-6 transition-all duration-300">
        <div className="max-w-7xl mx-auto">
          {/* Page Header */}
          <div className="mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
               <h1 className="text-2xl font-bold text-gray-800">
                 {currentView === 'dashboard' && 'Tableau de Bord Général'}
                 {currentView === 'map' && 'Surveillance Usine (Temps Réel)'}
                 {currentView === 'incidents' && 'Signalement Incident'}
                 {currentView === 'assistant' && 'Assistant Sécurité IA'}
               </h1>
               <p className="text-gray-500 text-sm mt-1">
                 {currentView === 'dashboard' && `Vue d'ensemble de la performance HSE - ${new Date().toLocaleDateString('fr-FR', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}`}
                 {currentView === 'map' && 'Monitoring des zones critiques et capteurs IoT'}
                 {currentView === 'incidents' && 'Formulaire digital de déclaration d\'événements indésirables'}
                 {currentView === 'assistant' && 'Posez vos questions sur les procédures et risques'}
               </p>
            </div>
            
            {currentView === 'dashboard' && (
                <div className="flex gap-3">
                    <button className="bg-white border border-gray-200 text-gray-600 px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-50">
                        Exporter PDF
                    </button>
                    <button className="bg-sotuchoc-dark text-white px-4 py-2 rounded-lg text-sm font-medium shadow-sm hover:bg-opacity-90">
                        + Nouveau Rapport
                    </button>
                </div>
            )}
          </div>

          {/* Content */}
          <div className="animate-fade-in">
             {renderView()}
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;