import React, { useState, useMemo } from 'react';
import { 
  Search, 
  MapPin, 
  Navigation, 
  GraduationCap, 
  BookOpen, 
  Building2, 
  ArrowRight, 
  Calendar,
  CheckCircle2,
  ChevronRight,
  Sparkles,
  ExternalLink,
  Compass,
  SlidersHorizontal
} from 'lucide-react';
import { COLLEGE_DATA, PROCESSED_SCHOOLS } from '../data/schoolsData';

export default function Sidebar({
  hoveredId,
  setHoveredId,
  selectedId,
  setSelectedId,
  activeFilter,
  setActiveFilter,
  searchQuery,
  setSearchQuery,
  onFocusLocation
}) {
  // Sort schools by distance from college
  const filteredSchools = useMemo(() => {
    return PROCESSED_SCHOOLS.filter(school => {
      // Board category filter
      if (activeFilter === 'cbse' && school.category !== 'cbse') return false;
      if (activeFilter === 'matric' && school.category !== 'matric') return false;
      if (activeFilter === 'dual' && school.category !== 'dual') return false;

      // Text search filter
      if (searchQuery.trim() !== '') {
        const query = searchQuery.toLowerCase();
        const matchesName = school.name.toLowerCase().includes(query);
        const matchesBoard = school.board.toLowerCase().includes(query);
        const matchesEst = school.yearOfEstablishment.toString().includes(query);
        const matchesPlace = school.place.toLowerCase().includes(query);
        return matchesName || matchesBoard || matchesEst || matchesPlace;
      }
      return true;
    }).sort((a, b) => a.distanceFromCollege - b.distanceFromCollege);
  }, [activeFilter, searchQuery]);

  return (
    <aside className="w-full lg:w-96 bg-slate-900/95 border-r border-slate-800/80 flex flex-col h-[calc(100vh-4rem)] z-20 shrink-0">
      {/* College Banner Highlight */}
      <div 
        onMouseEnter={() => setHoveredId(COLLEGE_DATA.id)}
        onMouseLeave={() => setHoveredId(null)}
        onClick={() => onFocusLocation(COLLEGE_DATA)}
        className={`p-4 bg-gradient-to-b from-amber-950/40 via-amber-900/20 to-slate-900/80 border-b border-amber-500/30 cursor-pointer transition-all duration-200 relative overflow-hidden group ${
          hoveredId === COLLEGE_DATA.id || selectedId === COLLEGE_DATA.id ? 'ring-2 ring-amber-400 bg-amber-950/60' : ''
        }`}
      >
        <div className="absolute top-0 right-0 w-24 h-24 bg-amber-500/10 rounded-full blur-2xl group-hover:bg-amber-500/20 transition-all pointer-events-none"></div>

        <div className="flex items-start justify-between mb-2">
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-xl bg-amber-500 text-slate-950 font-bold shadow-lg shadow-amber-500/20">
              <GraduationCap className="w-5 h-5" />
            </span>
            <div>
              <span className="text-[10px] font-extrabold tracking-wider uppercase text-amber-400">
                Main Campus Location
              </span>
              <h2 className="font-bold text-white text-sm group-hover:text-amber-300 transition-colors">
                {COLLEGE_DATA.name}
              </h2>
            </div>
          </div>
        </div>

        <p className="text-xs text-slate-300 mb-2 leading-relaxed">
          {COLLEGE_DATA.place}
        </p>

        <div className="flex items-center justify-between text-xs pt-2 border-t border-amber-500/20">
          <div className="flex items-center gap-3 text-amber-200/80">
            <span className="flex items-center gap-1 font-medium">
              <Calendar className="w-3.5 h-3.5 text-amber-400" /> Est. {COLLEGE_DATA.yearOfEstablishment}
            </span>
            <span className="px-2 py-0.5 rounded bg-amber-400/10 text-amber-300 text-[10px] font-semibold">
              Autonomous
            </span>
          </div>
          <span className="text-[11px] font-semibold text-amber-400 flex items-center gap-1 group-hover:translate-x-1 transition-transform">
            Focus Map <ChevronRight className="w-3.5 h-3.5" />
          </span>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="p-4 border-b border-slate-800 space-y-3 bg-slate-950/40">
        {/* Search Input */}
        <div className="relative">
          <Search className="w-4 h-4 absolute left-3 top-3 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search school by name, board, or year..."
            className="w-full bg-slate-950 text-white placeholder-slate-500 text-xs rounded-xl pl-9 pr-4 py-2.5 border border-slate-800 focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition-all"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-2.5 text-slate-500 hover:text-slate-300 text-xs"
            >
              &times;
            </button>
          )}
        </div>

        {/* Category Filters */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
          <button
            onClick={() => setActiveFilter('all')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-all ${
              activeFilter === 'all'
                ? 'bg-slate-700 text-white shadow-md font-semibold ring-1 ring-slate-500'
                : 'bg-slate-950 text-slate-400 hover:text-slate-200 border border-slate-800'
            }`}
          >
            All ({PROCESSED_SCHOOLS.length})
          </button>
          <button
            onClick={() => setActiveFilter('cbse')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-all flex items-center gap-1.5 ${
              activeFilter === 'cbse'
                ? 'bg-blue-600 text-white shadow-md font-semibold ring-1 ring-blue-400'
                : 'bg-slate-950 text-blue-400 hover:bg-blue-950/40 border border-blue-900/50'
            }`}
          >
            <span className="w-2 h-2 rounded-full bg-blue-400"></span>
            CBSE ({PROCESSED_SCHOOLS.filter(s => s.category === 'cbse').length})
          </button>
          <button
            onClick={() => setActiveFilter('matric')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-all flex items-center gap-1.5 ${
              activeFilter === 'matric'
                ? 'bg-emerald-600 text-white shadow-md font-semibold ring-1 ring-emerald-400'
                : 'bg-slate-950 text-emerald-400 hover:bg-emerald-950/40 border border-emerald-900/50'
            }`}
          >
            <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
            State Board ({PROCESSED_SCHOOLS.filter(s => s.category === 'matric').length})
          </button>
          <button
            onClick={() => setActiveFilter('dual')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-all flex items-center gap-1.5 ${
              activeFilter === 'dual'
                ? 'bg-purple-600 text-white shadow-md font-semibold ring-1 ring-purple-400'
                : 'bg-slate-950 text-purple-400 hover:bg-purple-950/40 border border-purple-900/50'
            }`}
          >
            <span className="w-2 h-2 rounded-full bg-purple-400"></span>
            Dual ({PROCESSED_SCHOOLS.filter(s => s.category === 'dual').length})
          </button>
        </div>
      </div>

      {/* Schools List Header */}
      <div className="px-4 py-2 bg-slate-950/60 border-b border-slate-800/60 flex items-center justify-between text-xs text-slate-400">
        <span className="font-semibold uppercase tracking-wider text-[11px] text-slate-400">
          Schools ({filteredSchools.length})
        </span>
        <span className="text-[11px] text-slate-400">
          Sorted by distance from NEC
        </span>
      </div>

      {/* Schools Scrollable Cards List */}
      <div className="flex-1 overflow-y-auto p-3 space-y-2.5">
        {filteredSchools.length === 0 ? (
          <div className="text-center py-10 text-slate-500 space-y-2">
            <Building2 className="w-8 h-8 mx-auto opacity-50" />
            <p className="text-xs">No schools found matching your search filter.</p>
          </div>
        ) : (
          filteredSchools.map((school, index) => {
            const isHovered = hoveredId === school.id;
            const isSelected = selectedId === school.id;

            return (
              <div
                key={school.id}
                onMouseEnter={() => setHoveredId(school.id)}
                onMouseLeave={() => setHoveredId(null)}
                onClick={() => {
                  setSelectedId(school.id);
                  onFocusLocation(school);
                }}
                className={`p-3.5 rounded-xl transition-all duration-200 cursor-pointer border relative overflow-hidden group ${
                  isSelected || isHovered
                    ? 'bg-slate-800/90 border-slate-600 shadow-xl scale-[1.01]'
                    : 'bg-slate-950/40 hover:bg-slate-800/50 border-slate-800/80'
                }`}
              >
                {/* Accent Color Left Edge Bar */}
                <div 
                  className="absolute left-0 top-0 bottom-0 w-1.5 transition-all"
                  style={{ backgroundColor: school.color }}
                ></div>

                <div className="pl-2">
                  {/* Top Bar: Name & Distance Tag */}
                  <div className="flex items-start justify-between gap-2 mb-1.5">
                    <h3 className="font-bold text-xs text-white group-hover:text-amber-300 transition-colors line-clamp-2">
                      {index + 1}. {school.name}
                    </h3>
                    <div className="shrink-0 flex flex-col items-end">
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30 flex items-center gap-1">
                        <Navigation className="w-2.5 h-2.5 text-amber-400" />
                        {school.distanceFromCollege} km
                      </span>
                      <span className="text-[10px] text-slate-400 mt-0.5">
                        ~{school.estimatedDriveTime}
                      </span>
                    </div>
                  </div>

                  {/* Middle Info: Board & Year */}
                  <div className="flex items-center gap-2 mb-2 flex-wrap">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-semibold border ${school.badgeBg}`}>
                      {school.board}
                    </span>
                    {school.yearOfEstablishment && (
                      <span className="text-[11px] text-slate-400 flex items-center gap-1">
                        <Calendar className="w-3 h-3 text-slate-500" />
                        Est: {school.yearOfEstablishment}
                      </span>
                    )}
                  </div>

                  {/* Bottom Bar: Action buttons */}
                  <div className="flex items-center justify-between text-[11px] text-slate-400 pt-2 border-t border-slate-800/60">
                    <span className="truncate max-w-[200px] text-slate-400">
                      {school.place}
                    </span>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        // Open direct Google Maps directions
                        const mapsUrl = `https://www.google.com/maps/dir/?api=1&origin=${COLLEGE_DATA.coordinates.lat},${COLLEGE_DATA.coordinates.lng}&destination=${school.coordinates.lat},${school.coordinates.lng}&travelmode=driving`;
                        window.open(mapsUrl, '_blank');
                      }}
                      className="flex items-center gap-1 text-amber-400 hover:text-amber-300 font-medium text-[10px] bg-amber-500/10 hover:bg-amber-500/20 px-2 py-1 rounded transition-colors"
                      title="Open in Google Maps"
                    >
                      <span>G-Maps</span>
                      <ExternalLink className="w-2.5 h-2.5" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Footer Info Bar */}
      <div className="p-3 bg-slate-950 border-t border-slate-800 text-[11px] text-slate-500 flex items-center justify-between">
        <span>National Engineering College, Kovilpatti</span>
        <span className="text-amber-400/80 font-medium">18 Schools Mapped</span>
      </div>
    </aside>
  );
}
