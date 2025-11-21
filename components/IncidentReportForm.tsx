import React, { useState } from 'react';
import { analyzeIncident } from '../services/geminiService';

export const IncidentReportForm: React.FC = () => {
  const [description, setDescription] = useState('');
  const [location, setLocation] = useState('Zone Réception');
  const [analysis, setAnalysis] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleAnalyze = async () => {
    if (!description) return;
    setIsAnalyzing(true);
    const result = await analyzeIncident(description);
    setAnalysis(result);
    setIsAnalyzing(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    // In a real app, this would post to a backend
    setTimeout(() => {
        setSubmitted(false);
        setDescription('');
        setAnalysis(null);
    }, 3000);
  };

  return (
    <div className="max-w-3xl mx-auto bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
      <div className="bg-sotuchoc-red p-6 text-white">
        <h2 className="text-xl font-bold">Nouveau Rapport d'Incident</h2>
        <p className="text-red-100 text-sm mt-1">Signalez tout danger, accident ou presque-accident.</p>
      </div>

      <div className="p-6">
        {submitted ? (
            <div className="text-center py-12">
                <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                </div>
                <h3 className="text-xl font-bold text-gray-800">Rapport Enregistré</h3>
                <p className="text-gray-500">Le responsable HSE a été notifié.</p>
            </div>
        ) : (
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Lieu de l'incident</label>
              <select 
                value={location} 
                onChange={(e) => setLocation(e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-sotuchoc-red focus:border-transparent outline-none"
              >
                <option>Zone Réception (Cacao)</option>
                <option>Torréfaction & Broyage</option>
                <option>Conchage</option>
                <option>Moulage</option>
                <option>Conditionnement</option>
                <option>Stockage</option>
                <option>Bureaux</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Date & Heure</label>
              <input 
                type="datetime-local" 
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-sotuchoc-red focus:border-transparent outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Description détaillée</label>
            <textarea 
              rows={4}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Décrivez ce qui s'est passé, les personnes impliquées et les conséquences..."
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-sotuchoc-red focus:border-transparent outline-none"
            ></textarea>
            <div className="mt-2 flex justify-end">
                <button 
                    type="button"
                    onClick={handleAnalyze}
                    disabled={!description || isAnalyzing}
                    className="text-sm text-sotuchoc-red font-medium hover:text-red-800 flex items-center gap-1"
                >
                    {isAnalyzing ? 'Analyse en cours...' : 'Analyser avec IA pour recommandations'}
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/></svg>
                </button>
            </div>
          </div>

          {analysis && (
            <div className="bg-blue-50 border border-blue-100 rounded-lg p-4">
                <h4 className="text-blue-800 font-semibold mb-2 flex items-center gap-2">
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" x2="12" y1="16" y2="12"/><line x1="12" x2="12.01" y1="8" y2="8"/></svg>
                    Analyse IA (Recommandations)
                </h4>
                <div className="text-sm text-blue-800 whitespace-pre-line">
                    {analysis}
                </div>
            </div>
          )}

          <div className="pt-4 border-t border-gray-100 flex justify-end gap-4">
            <button type="button" className="px-6 py-2 text-gray-600 hover:bg-gray-100 rounded-lg font-medium transition-colors">Annuler</button>
            <button 
                type="submit" 
                className="px-6 py-2 bg-sotuchoc-red hover:bg-red-700 text-white rounded-lg font-medium shadow-sm transition-colors"
            >
                Soumettre le Rapport
            </button>
          </div>
        </form>
        )}
      </div>
    </div>
  );
};