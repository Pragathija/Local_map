import React, { useState, useMemo } from 'react';
import Navbar from './components/Navbar';
import MapContainer from './components/MapContainer';
import SchoolCard from './components/SchoolCard';
import { COLLEGE_DATA, PROCESSED_SCHOOLS } from './data/schoolsData';

export default function App() {
  const [mapStyle, setMapStyle] = useState('street'); // Default to Real Street Map!
  const [hoveredId, setHoveredId] = useState(null);
  const [selectedId, setSelectedId] = useState(null);
  const [activeFilter, setActiveFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Institution counts
  const cbseCount = useMemo(() => PROCESSED_SCHOOLS.filter(s => s.category === 'cbse').length, []);
  const matricCount = useMemo(() => PROCESSED_SCHOOLS.filter(s => s.category === 'matric').length, []);
  const dualCount = useMemo(() => PROCESSED_SCHOOLS.filter(s => s.category === 'dual').length, []);

  // Filtered Schools list
  const filteredSchools = useMemo(() => {
    return PROCESSED_SCHOOLS.filter(school => {
      if (activeFilter === 'cbse' && school.category !== 'cbse') return false;
      if (activeFilter === 'matric' && school.category !== 'matric') return false;
      if (activeFilter === 'dual' && school.category !== 'dual') return false;

      if (searchQuery.trim() !== '') {
        const query = searchQuery.toLowerCase();
        return (
          school.name.toLowerCase().includes(query) ||
          school.board.toLowerCase().includes(query) ||
          school.yearOfEstablishment.toString().includes(query) ||
          school.place.toLowerCase().includes(query)
        );
      }
      return true;
    });
  }, [activeFilter, searchQuery]);

  // Currently selected institution object
  const activeInstitution = useMemo(() => {
    const targetId = selectedId || hoveredId;
    if (targetId === COLLEGE_DATA.id) return COLLEGE_DATA;
    return PROCESSED_SCHOOLS.find(s => s.id === targetId) || null;
  }, [selectedId, hoveredId]);

  const handleSelectInstitution = (inst) => {
    setSelectedId(inst.id);
  };

  const handleClearSelection = () => {
    setSelectedId(null);
    setHoveredId(null);
  };

  return (
    <div className="flex flex-col h-screen w-screen overflow-hidden bg-slate-50 text-slate-900 font-sans">
      {/* Top Light Navbar */}
      <Navbar
        schoolsCount={PROCESSED_SCHOOLS.length}
        cbseCount={cbseCount}
        matricCount={matricCount}
        dualCount={dualCount}
        mapStyle={mapStyle}
        setMapStyle={setMapStyle}
        activeFilter={activeFilter}
        setActiveFilter={setActiveFilter}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        selectedInstitution={activeInstitution}
        clearSelection={handleClearSelection}
      />

      {/* Main Full-Width Map Layout (No Sidebar) */}
      <div className="flex-1 flex relative overflow-hidden">
        <div className="relative w-full h-[calc(100vh-4rem)]">
          <MapContainer
            mapStyle={mapStyle}
            hoveredId={hoveredId}
            setHoveredId={setHoveredId}
            selectedId={selectedId}
            setSelectedId={setSelectedId}
            filteredSchools={filteredSchools}
            onSelectInstitution={handleSelectInstitution}
          />

          {/* Floating Detail Card on Hover / Selection */}
          <SchoolCard
            institution={activeInstitution}
            onClose={handleClearSelection}
            onFocus={() => {}}
          />
        </div>
      </div>
    </div>
  );
}
