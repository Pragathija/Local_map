// Haversine distance formula calculation in kilometers
export function calculateDistance(lat1, lon1, lat2, lon2) {
  const R = 6371; // Earth's radius in kilometers
  const dLat = (lat2 - lat1) * (Math.PI / 180);
  const dLon = (lon2 - lon1) * (Math.PI / 180);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1 * (Math.PI / 180)) *
      Math.cos(lat2 * (Math.PI / 180)) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  const distance = R * c;
  return Math.round(distance * 100) / 100; // Round to 2 decimal places
}

export const COLLEGE_DATA = {
  id: 'nec-kovilpatti',
  name: 'National Engineering College',
  shortName: 'NEC Kovilpatti',
  type: 'college',
  category: 'college',
  categoryLabel: 'My College',
  yearOfEstablishment: 1984,
  board: 'Autonomous Institution (Affiliated to Anna University)',
  place: 'K.R. Nagar, Kovilpatti, Thoothukudi Dist, Tamil Nadu - 628503',
  coordinates: {
    lat: 9.1722,
    lng: 77.8685
  },
  color: '#f59e0b', // Gold / Amber
  badgeBg: 'bg-amber-500/20 text-amber-300 border-amber-500/40',
  description: 'Leading autonomous engineering institution in Kovilpatti offering UG/PG programs in Technology and Engineering.',
  image: 'https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=600&q=80',
  phone: '04632 - 222502',
  website: 'https://nec.edu.in'
};

export const SCHOOLS_DATA = [
  {
    id: 'sch-1',
    name: 'COUNIAN MAT HR SEC SCHOOL KOVILPATTI',
    yearOfEstablishment: '1992',
    board: 'State Board',
    boardSec: 'State Board',
    category: 'matric',
    categoryLabel: 'Matriculation School',
    place: 'Main Road, Kovilpatti',
    coordinates: { lat: 9.1765, lng: 77.8712 },
    color: '#059669', // Emerald Green
    badgeBg: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40',
    admissionStats: {
      '2024': { totalStudents: 45, joinedNEC: 2 },
      '2025': { totalStudents: 49, joinedNEC: 9 },
      '2026': { totalStudents: 47, joinedNEC: 0 }
    }
  },
  {
    id: 'sch-2',
    name: 'EDUSTAR INTERNATIONAL SCHOOL KOVILPATTI',
    yearOfEstablishment: '2010',
    board: 'CBSE',
    boardSec: 'CBSE',
    category: 'cbse',
    categoryLabel: 'CBSE School',
    place: 'Inam Maniyachi Village, Kovilpatti',
    coordinates: { lat: 9.1620, lng: 77.8790 },
    color: '#2563eb', // Royal Blue
    badgeBg: 'bg-blue-500/20 text-blue-300 border-blue-500/40',
    admissionStats: {
      '2024': { totalStudents: 220, joinedNEC: 10 },
      '2025': { totalStudents: 265, joinedNEC: 13 },
      '2026': { totalStudents: 280, joinedNEC: 12 }
    }
  },
  {
    id: 'sch-3',
    name: 'VELS VIDHYALAYA CBSE SCHOOL',
    yearOfEstablishment: '2017',
    board: 'CBSE',
    boardSec: 'CBSE',
    category: 'cbse',
    categoryLabel: 'CBSE School',
    place: 'East Kovilpatti, Kovilpatti',
    coordinates: { lat: 9.1680, lng: 77.8820 },
    color: '#2563eb',
    badgeBg: 'bg-blue-500/20 text-blue-300 border-blue-500/40',
    admissionStats: {
      '2024': { totalStudents: 110, joinedNEC: 5 },
      '2025': { totalStudents: 145, joinedNEC: 3 },
      '2026': { totalStudents: 165, joinedNEC: 10 }
    }
  },
  {
    id: 'sch-4',
    name: 'KRA VIDHYASHRAM MATRIC HSS KOVILPATTI',
    yearOfEstablishment: '1995',
    board: 'State Board & CBSE',
    boardSec: 'State Board & CBSE',
    category: 'dual',
    categoryLabel: 'Dual Board (State & CBSE)',
    place: 'K.R. Nagar Bypass, Kovilpatti',
    coordinates: { lat: 9.1740, lng: 77.8750 },
    color: '#7c3aed', // Purple
    badgeBg: 'bg-purple-500/20 text-purple-300 border-purple-500/40'
  },
  {
    id: 'sch-5',
    name: 'Shrikarra Vidya Mandir',
    yearOfEstablishment: '2012',
    board: 'CBSE Board',
    boardSec: 'CBSE Board',
    category: 'cbse',
    categoryLabel: 'CBSE School',
    place: 'Nalattinputhur Road, Kovilpatti',
    coordinates: { lat: 9.1810, lng: 77.8780 },
    color: '#2563eb',
    badgeBg: 'bg-blue-500/20 text-blue-300 border-blue-500/40',
    admissionStats: {
      '2024': { totalStudents: 21, joinedNEC: 2 },
      '2025': { totalStudents: 35, joinedNEC: 4 },
      '2026': { totalStudents: 45, joinedNEC: 3 }
    }
  },
  {
    id: 'sch-6',
    name: 'HOLY TRINITY PUBLIC SCHOOL',
    yearOfEstablishment: '2017',
    board: 'CBSE',
    boardSec: 'CBSE',
    category: 'cbse',
    categoryLabel: 'CBSE School',
    place: 'South Kovilpatti, Kovilpatti',
    coordinates: { lat: 9.1590, lng: 77.8730 },
    color: '#2563eb',
    badgeBg: 'bg-blue-500/20 text-blue-300 border-blue-500/40'
  },
  {
    id: 'sch-7',
    name: 'M.M. Vidyashram CBSE School.',
    yearOfEstablishment: 'Not Specified',
    board: 'CBSE Board',
    boardSec: 'CBSE Board.',
    category: 'cbse',
    categoryLabel: 'CBSE School',
    place: 'North Bypass Road, Kovilpatti',
    coordinates: { lat: 9.1850, lng: 77.8690 },
    color: '#2563eb',
    badgeBg: 'bg-blue-500/20 text-blue-300 border-blue-500/40'
  },
  {
    id: 'sch-8',
    name: 'KAMARAJ MATRIC HSS KOVILPATTI',
    yearOfEstablishment: '1982',
    board: 'State Board',
    boardSec: 'State Board',
    category: 'matric',
    categoryLabel: 'Matriculation School',
    place: 'Old Bus Stand Area, Kovilpatti',
    coordinates: { lat: 9.1700, lng: 77.8670 },
    color: '#059669',
    badgeBg: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40',
    admissionStats: {
      '2024': { totalStudents: 85, joinedNEC: 19 },
      '2025': { totalStudents: 95, joinedNEC: 19 },
      '2026': { totalStudents: 95, joinedNEC: 11 }
    }
  },
  {
    id: 'sch-9',
    name: 'EVEREST MARIAPPA NADAR HSS KOVILPATTI',
    yearOfEstablishment: '1985',
    board: 'State Board',
    boardSec: 'State Board',
    category: 'matric',
    categoryLabel: 'Higher Secondary School',
    place: 'Everest Nagar, Kovilpatti',
    coordinates: { lat: 9.1735, lng: 77.8775 },
    color: '#059669',
    badgeBg: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
  },
  {
    id: 'sch-10',
    name: 'EVEREST MATRICULATION SCHOOL',
    yearOfEstablishment: '1990',
    board: 'State Board',
    boardSec: 'State Board',
    category: 'matric',
    categoryLabel: 'Matriculation School',
    place: 'Everest Campus, Kovilpatti',
    coordinates: { lat: 9.1742, lng: 77.8780 },
    color: '#059669',
    badgeBg: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
  },
  {
    id: 'sch-11',
    name: 'G G HSS KOVILPATTI',
    yearOfEstablishment: '1955',
    board: 'State Board',
    boardSec: 'State Board.',
    category: 'matric',
    categoryLabel: 'Govt Girls HSS',
    place: 'Bazaar Street, Kovilpatti',
    coordinates: { lat: 9.1710, lng: 77.8740 },
    color: '#059669',
    badgeBg: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
  },
  {
    id: 'sch-12',
    name: 'JOHN BOSCO MATRIC HSS KOVILPATTI',
    yearOfEstablishment: '1973',
    board: 'State Board',
    boardSec: 'State Board',
    category: 'matric',
    categoryLabel: 'Matriculation School',
    place: 'Church Road, Kovilpatti',
    coordinates: { lat: 9.1780, lng: 77.8700 },
    color: '#059669',
    badgeBg: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
  },
  {
    id: 'sch-13',
    name: 'KR SARATHA GOVT HR SEC SCHOOL NALATINPUTHUR',
    yearOfEstablishment: '1943',
    board: 'State Board',
    boardSec: 'State Board',
    category: 'matric',
    categoryLabel: 'Govt Hr Sec School',
    place: 'Nalattinputhur, Kovilpatti',
    coordinates: { lat: 9.1910, lng: 77.8620 },
    color: '#059669',
    badgeBg: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
  },
  {
    id: 'sch-14',
    name: 'NADAR HSS KOVILPATTI',
    yearOfEstablishment: '1960',
    board: 'State Board',
    boardSec: 'State Board',
    category: 'matric',
    categoryLabel: 'Higher Secondary School',
    place: 'Station Road, Kovilpatti',
    coordinates: { lat: 9.1728, lng: 77.8760 },
    color: '#059669',
    badgeBg: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40',
    admissionStats: {
      '2024': { totalStudents: 98, joinedNEC: 22 },
      '2025': { totalStudents: 95, joinedNEC: 15 },
      '2026': { totalStudents: 100, joinedNEC: 20 }
    }
  },
  {
    id: 'sch-15',
    name: 'St Pauls Matriculation Higher Secondary School Kovilpatti',
    yearOfEstablishment: '1984',
    board: 'State Board',
    boardSec: 'State Board',
    category: 'matric',
    categoryLabel: 'Matriculation School',
    place: 'PVP Nagar, Kovilpatti',
    coordinates: { lat: 9.1755, lng: 77.8685 },
    color: '#059669',
    badgeBg: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40',
    admissionStats: {
      '2024': { totalStudents: 95, joinedNEC: 10 },
      '2025': { totalStudents: 75, joinedNEC: 16 },
      '2026': { totalStudents: 93, joinedNEC: 14 }
    }
  },
  {
    id: 'sch-16',
    name: 'CKT Matric Hr Sec School KUMARAGIRI',
    yearOfEstablishment: '1999',
    board: 'State Board',
    boardSec: 'State Board',
    category: 'matric',
    categoryLabel: 'Matriculation School',
    place: 'Kumaragiri, Kovilpatti',
    coordinates: { lat: 9.1510, lng: 77.8550 },
    color: '#059669',
    badgeBg: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
  },
  {
    id: 'sch-17',
    name: 'LAKSHMI MILLS HIGHER SECONDARY SCHOOL KOVILPATTI',
    yearOfEstablishment: '1966',
    board: 'State Board',
    boardSec: 'State Board.',
    category: 'matric',
    categoryLabel: 'Higher Secondary School',
    place: 'Lakshmi Mills Colony, Kovilpatti',
    coordinates: { lat: 9.1695, lng: 77.8640 },
    color: '#059669',
    badgeBg: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
  },
  {
    id: 'sch-18',
    name: 'LAKSHMI SRINIVASA VIDHYALAYA MATRICULATION SCHOOL KOVILPATTI',
    yearOfEstablishment: '2003',
    board: 'State Board',
    boardSec: 'State Board.',
    category: 'matric',
    categoryLabel: 'Matriculation School',
    place: 'Lakshmi Mills Colony Road, Kovilpatti',
    coordinates: { lat: 9.1685, lng: 77.8655 },
    color: '#059669',
    badgeBg: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
  }
];

// Attach distance to each school from NEC Kovilpatti
export const PROCESSED_SCHOOLS = SCHOOLS_DATA.map(school => {
  const distanceKm = calculateDistance(
    COLLEGE_DATA.coordinates.lat,
    COLLEGE_DATA.coordinates.lng,
    school.coordinates.lat,
    school.coordinates.lng
  );
  
  // Calculate approximate drive time (average speed 30km/h in city + 2 mins buffer)
  const driveMinutes = Math.max(2, Math.round((distanceKm / 30) * 60 + 2));

  return {
    ...school,
    distanceFromCollege: distanceKm,
    estimatedDriveTime: `${driveMinutes} mins drive`
  };
});

// Helper function to create realistic curved Google Maps polyline coordinates between NEC and destination
export function generateRoutePoints(origin, destination) {
  const start = [origin.lat, origin.lng];
  const end = [destination.lat, destination.lng];

  // Midpoint with small offset to simulate road curve
  const midLat = (origin.lat + destination.lat) / 2;
  const midLng = (origin.lng + destination.lng) / 2;

  // Add road waypoint deviation
  const deltaLat = (destination.lat - origin.lat);
  const deltaLng = (destination.lng - origin.lng);
  
  const curveLat = midLat + deltaLng * 0.15;
  const curveLng = midLng - deltaLat * 0.15;

  return [
    start,
    [curveLat, curveLng],
    end
  ];
}
