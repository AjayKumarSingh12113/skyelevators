// import { useEffect, useState } from "react";
// import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
// import "leaflet/dist/leaflet.css";
// import L from "leaflet";

// // Leaflet default marker fix (Vite/React)
// import iconUrl from "leaflet/dist/images/marker-icon.png";
// import iconShadow from "leaflet/dist/images/marker-shadow.png";
// const DefaultIcon = L.icon({
//   iconUrl,
//   shadowUrl: iconShadow,
//   iconSize: [25, 41],
//   iconAnchor: [12, 41],
// });
// L.Marker.prototype.options.icon = DefaultIcon;

// export default function App() {
//   const [locations, setLocations] = useState([]);
//   const [map, setMap] = useState(null);         // ✅ NEW: map instance
//   const [currentPos, setCurrentPos] = useState(null); // ✅ NEW: current location marker

//   // Fetch saved locations from backend
//   const fetchLocations = async () => {
//     try {
//       const res = await fetch("http://localhost:5000/api/location");
//       const data = await res.json();
//       setLocations(data);
//     } catch (err) {
//       console.error("Error fetching locations:", err);
//     }
//   };

//   // Save current location (start/end)
//   const sendLocation = async (type) => {
//     navigator.geolocation.getCurrentPosition(async (position) => {
//       const lat = position.coords.latitude;
//       const lng = position.coords.longitude;
//       const timestamp = new Date().toLocaleString();
//       const userId = "user001";

//       // Reverse Geocoding
//       const res = await fetch(
//         `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lng}&format=json`
//       );
//       const data = await res.json();
//       const address = data.display_name;

//       const locationData = { userId, type, lat, lng, address, timestamp };

//       await fetch("http://localhost:5000/api/location", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(locationData),
//       });

//       alert(`${type} location saved with address: ${address}`);
//       fetchLocations();
//     });
//   };

//   // ✅ NEW: Show my current location on map (center + marker)
//   const showMyLocation = () => {
//     if (!navigator.geolocation) {
//       alert("Geolocation not supported in this browser.");
//       return;
//     }
//     navigator.geolocation.getCurrentPosition(
//       (pos) => {
//         const latlng = [pos.coords.latitude, pos.coords.longitude];
//         setCurrentPos(latlng);
//         if (map) {
//           map.flyTo(latlng, 16, { duration: 0.8 });
//         }
//       },
//       (err) => {
//         console.error(err);
//         alert("Location permission denied ya koi error aaya.");
//       }
//     );
//   };

//   useEffect(() => {
//     fetchLocations();
//   }, []);

//   return (
//     <div className="h-screen w-full flex flex-col">
//       {/* Controls */}
//       <div className="flex flex-wrap justify-center gap-3 p-4 bg-gray-100 shadow">
//         <button
//           onClick={() => sendLocation("start")}
//           className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-xl shadow"
//         >
//           Save Start Location
//         </button>
//         <button
//           onClick={() => sendLocation("end")}
//           className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-xl shadow"
//         >
//           Save End Location
//         </button>

//         {/* ✅ NEW BUTTON */}
//         <button
//           onClick={showMyLocation}
//           className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-xl shadow"
//         >
//           Show My Location
//         </button>
//       </div>

//       {/* Map */}
//       <MapContainer
//         center={[25.6123, 85.1689]}
//         zoom={13}
//         whenCreated={setMap} // ✅ NEW: capture map instance
//         className="flex-1"
//         style={{ height: "100%", width: "100%" }}
//       >
//         <TileLayer
//           attribution="&copy; OpenStreetMap contributors"
//           url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
//         />

//         {/* Saved markers from backend */}
//         {locations.map((loc, idx) => (
//           <Marker key={idx} position={[loc.lat, loc.lng]}>
//             <Popup>
//               <b>{loc.type?.toUpperCase()} - {loc.timestamp}</b>
//               <br />
//               {loc.address}
//             </Popup>
//           </Marker>
//         ))}

//         {/* ✅ NEW: current user location marker */}
//         {currentPos && (
//           <Marker position={currentPos}>
//             <Popup>📍 Your current location</Popup>
//           </Marker>
//         )}
//       </MapContainer>
//     </div>
//   );
// }



// import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
// import MapPage from "./pages/MapPage";
// import Login from "./pages/Login";
// import Signup from "./pages/Signup";

// export default function App() {
//   return (
//     <Router>
//       {/* Simple Navbar */}
//       <div className="p-4 bg-gray-200 flex gap-4">
//         <Link to="/" className="text-blue-600 font-semibold">Map</Link>
//         <Link to="/login" className="text-blue-600 font-semibold">Login</Link>
//         <Link to="/signup" className="text-blue-600 font-semibold">Signup</Link>
//       </div>

//       <Routes>
//         <Route path="/" element={<MapPage />} />
//         <Route path="/login" element={<Login />} />
//         <Route path="/signup" element={<Signup />} />
//       </Routes>
//     </Router>
//   );
// }


import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import MapPage from "./pages/MapPage";
import Login from "./pages/Login";
import Signup from "./pages/Signup";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        <Route path="/map" element={<MapPage />} />
      </Routes>
    </Router>
  );
}

export default App;

