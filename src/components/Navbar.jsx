import React from 'react';
import { COLLEGE_DATA } from '../data/schoolsData';

export default function Navbar({ 
  schoolsCount, 
  cbseCount, 
  matricCount, 
  dualCount,
  mapStyle, 
  setMapStyle, 
  activeFilter,
  setActiveFilter,
  selectedInstitution,
  clearSelection
}) {
  return (
    <header className="h-14 bg-white border-b border-slate-200 px-4 flex items-center justify-between z-30 shrink-0 select-none shadow-sm">
      {/* Brand / Header Title */}
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-lg bg-amber-600 flex items-center justify-center text-white font-bold text-sm">
          NEC
        </div>
        <div>
          <h1 className="font-bold text-sm text-slate-900 leading-tight">
            National Engineering College, Kovilpatti
          </h1>
          <p className="text-[11px] text-slate-500">
            Nearby Schools Location & Distance Directory
          </p>
        </div>
      </div>

      {/* Board Category Filter Pills */}
      <div className="hidden md:flex items-center gap-1 bg-slate-100 p-1 rounded-lg border border-slate-200 text-xs">
        <button
          onClick={() => setActiveFilter('all')}
          className={`px-3 py-1 rounded font-medium transition-colors ${
            activeFilter === 'all'
              ? 'bg-white text-slate-900 shadow-sm border border-slate-200'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          All Schools ({schoolsCount})
        </button>
        <button
          onClick={() => setActiveFilter('cbse')}
          className={`px-3 py-1 rounded font-medium transition-colors flex items-center gap-1.5 ${
            activeFilter === 'cbse'
              ? 'bg-blue-600 text-white shadow-sm'
              : 'text-slate-600 hover:text-blue-600'
          }`}
        >
          <span className="w-2 h-2 rounded-full bg-blue-500"></span>
          CBSE ({cbseCount})
        </button>
        <button
          onClick={() => setActiveFilter('matric')}
          className={`px-3 py-1 rounded font-medium transition-colors flex items-center gap-1.5 ${
            activeFilter === 'matric'
              ? 'bg-emerald-600 text-white shadow-sm'
              : 'text-slate-600 hover:text-emerald-600'
          }`}
        >
          <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
          State Board ({matricCount})
        </button>
        <button
          onClick={() => setActiveFilter('dual')}
          className={`px-3 py-1 rounded font-medium transition-colors flex items-center gap-1.5 ${
            activeFilter === 'dual'
              ? 'bg-purple-600 text-white shadow-sm'
              : 'text-slate-600 hover:text-purple-600'
          }`}
        >
          <span className="w-2 h-2 rounded-full bg-purple-500"></span>
          Dual ({dualCount})
        </button>
      </div>

      {/* Right Controls */}
      <div className="flex items-center gap-2">
        {selectedInstitution && (
          <button
            onClick={clearSelection}
            className="text-xs bg-slate-100 hover:bg-slate-200 text-slate-700 px-2.5 py-1 rounded font-medium border border-slate-300 transition-colors"
          >
            Reset View
          </button>
        )}

        {/* Map View Selector */}
        <div className="flex items-center bg-slate-100 p-0.5 rounded-lg border border-slate-200 text-xs">
          <button
            onClick={() => setMapStyle('street')}
            className={`px-2.5 py-1 rounded font-medium transition-colors ${
              mapStyle === 'street'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Map
          </button>
          <button
            onClick={() => setMapStyle('satellite')}
            className={`px-2.5 py-1 rounded font-medium transition-colors ${
              mapStyle === 'satellite'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Satellite
          </button>
        </div>
      </div>
    </header>
  );
}
