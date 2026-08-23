import React from 'react';
import { COLLEGE_DATA } from '../data/schoolsData';

export default function SchoolCard({ institution, onClose }) {
  if (!institution) return null;

  const isCollege = institution.type === 'college';
  const mapsDirectionUrl = !isCollege
    ? `https://www.google.com/maps/dir/?api=1&origin=${COLLEGE_DATA.coordinates.lat},${COLLEGE_DATA.coordinates.lng}&destination=${institution.coordinates.lat},${institution.coordinates.lng}&travelmode=driving`
    : `https://www.google.com/maps/search/?api=1&query=${institution.coordinates.lat},${institution.coordinates.lng}`;

  return (
    <div className="absolute bottom-4 right-4 z-20 w-80 sm:w-96 bg-white rounded-lg p-4 border border-slate-300 shadow-lg animate-in fade-in slide-in-from-bottom-2 duration-200">
      {/* Card Header */}
      <div className="flex items-start justify-between gap-2 mb-2">
        <div>
          <span className={`inline-block text-[11px] font-semibold px-2 py-0.5 rounded mb-1 ${
            isCollege 
              ? 'bg-amber-100 text-amber-800'
              : institution.category === 'cbse' 
              ? 'bg-blue-100 text-blue-800' 
              : institution.category === 'dual'
              ? 'bg-purple-100 text-purple-800'
              : 'bg-emerald-100 text-emerald-800'
          }`}>
            {institution.categoryLabel || institution.board}
          </span>
          <h3 className="font-bold text-slate-900 text-sm leading-snug">
            {institution.name}
          </h3>
        </div>

        <button 
          onClick={onClose}
          className="text-slate-400 hover:text-slate-700 p-1 text-xs"
        >
          &times;
        </button>
      </div>

      {/* Place */}
      <p className="text-xs text-slate-600 mb-3">
        📍 {institution.place}
      </p>

      {/* Details Table */}
      <div className="bg-slate-50 p-2.5 rounded border border-slate-200 text-xs space-y-1.5 mb-3">
        <div className="flex justify-between text-slate-600">
          <span>Year of Establishment:</span>
          <span className="font-semibold text-slate-900">{institution.yearOfEstablishment || 'N/A'}</span>
        </div>
        <div className="flex justify-between text-slate-600">
          <span>Board of Study:</span>
          <span className="font-semibold text-slate-900">{institution.boardSec || institution.board}</span>
        </div>
        {!isCollege && (
          <>
            <div className="flex justify-between text-slate-600 pt-1 border-t border-slate-200">
              <span className="font-medium text-amber-800">Distance from NEC:</span>
              <span className="font-bold text-amber-800">{institution.distanceFromCollege} km</span>
            </div>
            <div className="flex justify-between text-slate-600">
              <span>Estimated Drive Time:</span>
              <span className="font-semibold text-slate-800">{institution.estimatedDriveTime}</span>
            </div>
          </>
        )}
      </div>

      {/* Google Maps Button */}
      <a
        href={mapsDirectionUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="w-full flex items-center justify-center gap-1.5 bg-amber-600 hover:bg-amber-700 text-white font-semibold text-xs py-2 px-3 rounded transition-colors shadow-sm"
      >
        <span>Get Directions in Google Maps</span>
        <span>&rarr;</span>
      </a>
    </div>
  );
}
