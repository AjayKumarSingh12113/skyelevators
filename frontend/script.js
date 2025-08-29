const map = L.map('map').setView([25.6123, 85.1689], 13);

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
  attribution: '&copy; OpenStreetMap contributors'
}).addTo(map);

function sendLocation(type) {
  navigator.geolocation.getCurrentPosition(async position => {
    const lat = position.coords.latitude;
    const lng = position.coords.longitude; 
    
    const timestamp = new Date().toLocaleString();
    const userId = 'user001';

    // Reverse Geocoding (OpenCage or Nominatim)
    const res = await fetch(`https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lng}&format=json`);
    const data = await res.json();
    const address = data.display_name;

    const locationData = { userId, type, lat, lng, address, timestamp };

    await fetch('http://localhost:5000/api/location', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(locationData)
    });

    alert(`${type} location saved with address: ${address}`);
  });
}

async function showLocations() {
  const res = await fetch('http://localhost:5000/api/location');
  const locations = await res.json();

  locations.forEach(loc => {
    const marker = L.marker([loc.lat, loc.lng]).addTo(map);
    marker.bindPopup(`<b>${loc.type.toUpperCase()} - ${loc.timestamp}</b><br>${loc.address}`);
  });
}