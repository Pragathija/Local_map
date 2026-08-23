import React, { useEffect, useRef } from 'react';
import L from 'leaflet';
import { COLLEGE_DATA, PROCESSED_SCHOOLS, generateRoutePoints } from '../data/schoolsData';

// Standard Google Maps style SVG teardrop pin
function createTeardropPinSVG(category, color, isHovered, isSelected, isCollege = false) {
  const pinColor = isCollege ? '#d97706' : color;
  const dotColor = '#ffffff';

  return `
    <div class="custom-pin ${isSelected ? 'active-pin' : ''}" style="width: 30px; height: 40px;">
      <svg width="30" height="40" viewBox="0 0 24 32" fill="none" xmlns="http://www.w3.org/2000/svg">
        <!-- Teardrop Body -->
        <path 
          d="M12 0C5.37 0 0 5.37 0 12C0 21 12 32 12 32C12 32 24 21 24 12C24 5.37 18.63 0 12 0Z" 
          fill="${pinColor}" 
          stroke="#ffffff" 
          stroke-width="1.6"
        />
        <!-- Inner Center Dot -->
        <circle cx="12" cy="10.5" r="4.2" fill="${dotColor}"/>
        ${isCollege ? '<circle cx="12" cy="10.5" r="2" fill="' + pinColor + '"/>' : ''}
      </svg>
    </div>
  `;
}

export default function MapContainer({
  mapStyle,
  hoveredId,
  setHoveredId,
  selectedId,
  setSelectedId,
  filteredSchools,
  onSelectInstitution
}) {
  const mapContainerRef = useRef(null);
  const mapRef = useRef(null);
  const tileLayerRef = useRef(null);
  const markersRef = useRef({});
  const routePolylineRef = useRef(null);
  const routeDecorationsRef = useRef([]);

  // Initialize Map
  useEffect(() => {
    if (!mapContainerRef.current || mapRef.current) return;

    const map = L.map(mapContainerRef.current, {
      center: [9.1722, 77.8685], // NEC Kovilpatti
      zoom: 14,
      zoomControl: false,
      attributionControl: false
    });

    L.control.zoom({ position: 'topright' }).addTo(map);
    mapRef.current = map;

    return () => {
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
      }
    };
  }, []);

  // Map Tile Layer
  useEffect(() => {
    if (!mapRef.current) return;

    if (tileLayerRef.current) {
      mapRef.current.removeLayer(tileLayerRef.current);
    }

    let tileUrl = '';
    let maxZoom = 19;

    if (mapStyle === 'satellite') {
      tileUrl = 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}';
    } else if (mapStyle === 'dark') {
      tileUrl = 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png';
    } else {
      // Standard realistic street map
      tileUrl = 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png';
    }

    const tileLayer = L.tileLayer(tileUrl, {
      maxZoom,
      subdomains: 'abcd',
    }).addTo(mapRef.current);

    tileLayerRef.current = tileLayer;
  }, [mapStyle]);

  // Render & Update Markers
  useEffect(() => {
    if (!mapRef.current) return;
    const map = mapRef.current;

    // Clear previous markers
    Object.values(markersRef.current).forEach(marker => marker.remove());
    markersRef.current = {};

    // 1. National Engineering College Marker
    const collegeIcon = L.divIcon({
      className: 'custom-leaflet-icon',
      html: createTeardropPinSVG(
        'college', 
        COLLEGE_DATA.color, 
        hoveredId === COLLEGE_DATA.id, 
        selectedId === COLLEGE_DATA.id,
        true
      ),
      iconSize: [30, 40],
      iconAnchor: [15, 40]
    });

    const collegeMarker = L.marker([COLLEGE_DATA.coordinates.lat, COLLEGE_DATA.coordinates.lng], {
      icon: collegeIcon,
      zIndexOffset: 2000
    }).addTo(map);

    // College Tooltip
    collegeMarker.bindTooltip(`
      <div class="text-xs">
        <div class="font-bold text-slate-900">${COLLEGE_DATA.name}</div>
        <div class="text-slate-500 text-[11px]">${COLLEGE_DATA.place}</div>
        <div class="text-[10px] text-amber-700 font-medium mt-0.5">My College Location</div>
      </div>
    `, {
      direction: 'top',
      offset: [0, -36],
      className: 'custom-leaflet-tooltip'
    });

    collegeMarker.on('mouseover', () => setHoveredId(COLLEGE_DATA.id));
    collegeMarker.on('mouseout', () => setHoveredId(null));
    collegeMarker.on('click', () => onSelectInstitution(COLLEGE_DATA));

    markersRef.current[COLLEGE_DATA.id] = collegeMarker;

    // 2. School Pins
    filteredSchools.forEach(school => {
      const isHovered = hoveredId === school.id;
      const isSelected = selectedId === school.id;

      const schoolIcon = L.divIcon({
        className: 'custom-leaflet-icon',
        html: createTeardropPinSVG(
          school.category, 
          school.color, 
          isHovered, 
          isSelected,
          false
        ),
        iconSize: [30, 40],
        iconAnchor: [15, 40]
      });

      const marker = L.marker([school.coordinates.lat, school.coordinates.lng], {
        icon: schoolIcon,
        zIndexOffset: isHovered || isSelected ? 1000 : 500
      }).addTo(map);

      // Clean tooltip showing school info & distance from NEC
      marker.bindTooltip(`
        <div class="text-xs max-w-xs">
          <div class="font-bold text-slate-900">${school.name}</div>
          <div class="text-slate-500 text-[11px] mt-0.5">${school.board} &bull; Est. ${school.yearOfEstablishment || 'N/A'}</div>
          <div class="text-amber-700 font-semibold text-[11px] mt-1 pt-1 border-t border-slate-100">
            ${school.distanceFromCollege} km from NEC Kovilpatti
          </div>
        </div>
      `, {
        direction: 'top',
        offset: [0, -36],
        className: 'custom-leaflet-tooltip'
      });

      marker.on('mouseover', () => setHoveredId(school.id));
      marker.on('mouseout', () => setHoveredId(null));
      marker.on('click', () => onSelectInstitution(school));

      markersRef.current[school.id] = marker;
    });

  }, [filteredSchools, hoveredId, selectedId]);

  // Standard Google Maps style direction route line
  useEffect(() => {
    if (!mapRef.current) return;
    const map = mapRef.current;

    if (routePolylineRef.current) {
      map.removeLayer(routePolylineRef.current);
      routePolylineRef.current = null;
    }
    routeDecorationsRef.current.forEach(layer => map.removeLayer(layer));
    routeDecorationsRef.current = [];

    const activeId = hoveredId || selectedId;
    if (!activeId || activeId === COLLEGE_DATA.id) return;

    const activeSchool = PROCESSED_SCHOOLS.find(s => s.id === activeId);
    if (!activeSchool) return;

    const routePoints = generateRoutePoints(COLLEGE_DATA.coordinates, activeSchool.coordinates);

    // Standard Google Maps blue route line
    const polyline = L.polyline(routePoints, {
      color: '#4285f4',
      weight: 4.5,
      opacity: 0.85,
      lineCap: 'round',
      lineJoin: 'round'
    }).addTo(map);

    routePolylineRef.current = polyline;

    // Midpoint Distance Badge
    const midPointIndex = Math.floor(routePoints.length / 2);
    const midCoords = routePoints[midPointIndex];
    
    const distanceBadgeIcon = L.divIcon({
      className: 'route-badge-icon',
      html: `
        <div class="px-2.5 py-0.5 rounded bg-white text-slate-800 font-semibold text-xs border border-slate-300 shadow-sm flex items-center gap-1 -translate-x-1/2 -translate-y-1/2">
          <span>${activeSchool.distanceFromCollege} km</span>
          <span class="text-slate-500 font-normal text-[11px]">(${activeSchool.estimatedDriveTime})</span>
        </div>
      `,
      iconSize: [0, 0]
    });

    const badgeMarker = L.marker(midCoords, { icon: distanceBadgeIcon, zIndexOffset: 3000 }).addTo(map);
    routeDecorationsRef.current.push(badgeMarker);

  }, [hoveredId, selectedId]);

  return (
    <div className="relative w-full h-[calc(100vh-3.5rem)] flex-1 overflow-hidden">
      {/* Map Container */}
      <div ref={mapContainerRef} className="w-full h-full bg-slate-100 z-0" />

      {/* Clean Pin Legend */}
      <div className="absolute top-3 left-3 z-10 bg-white/95 p-3 rounded-lg border border-slate-200 shadow-sm hidden sm:block">
        <div className="text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1.5">
          Map Categories
        </div>
        <div className="space-y-1 text-xs">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-amber-600"></span>
            <span className="text-slate-900 font-semibold">National Engineering College</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-blue-600"></span>
            <span className="text-slate-700">CBSE School</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-emerald-600"></span>
            <span className="text-slate-700">State Board / Matric</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-purple-600"></span>
            <span className="text-slate-700">Dual Board</span>
          </div>
        </div>
      </div>
    </div>
  );
}
