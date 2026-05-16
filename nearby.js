function findNearbyOffice(scheme) {
  if(!scheme) return null;
  // A mock to simulate geolocation based finding
  return {
     name: scheme.applying_office || 'District Welfare Office',
     address: 'Near Collectorate Building, City Center',
     distance: '2.5 km',
     phone: scheme.helpline || '1800-111-555'
  };
}

if(typeof window !== 'undefined') window.findNearbyOffice = findNearbyOffice;
