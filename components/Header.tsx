import React from 'react';

export const Header: React.FC = () => {
  return (
    <header className="bg-white shadow-sm h-16 flex items-center justify-between px-6 fixed w-full top-0 z-30 border-b border-gray-200">
      <div className="flex items-center gap-3">
        {/* Logo Placeholder / Simulating SOTUCHOC Logo */}
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-sotuchoc-red rotate-45 flex items-center justify-center rounded-sm">
             <div className="w-3 h-3 bg-white rounded-full"></div>
          </div>
          <h1 className="text-2xl font-bold text-sotuchoc-red tracking-tight">SOTU<span className="text-sotuchoc-dark">CHOC</span></h1>
        </div>
        <span className="text-gray-400 text-sm ml-2 border-l border-gray-300 pl-2 hidden md:block">
          Système de Gestion de la Sécurité (HSE)
        </span>
      </div>

      <div className="flex items-center gap-4">
        <button className="p-2 text-gray-500 hover:bg-gray-100 rounded-full relative">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
            <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" />
          </svg>
          <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-red-500 border-2 border-white rounded-full"></span>
        </button>
        
        <div className="flex items-center gap-3 pl-4 border-l border-gray-200">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-medium text-gray-900">Responsable HSE</p>
            <p className="text-xs text-gray-500">Usine Tunis</p>
          </div>
          <div className="w-9 h-9 rounded-full bg-sotuchoc-brown text-white flex items-center justify-center font-semibold">
            JD
          </div>
        </div>
      </div>
    </header>
  );
};