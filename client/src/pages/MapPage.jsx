// import { useEffect, useState } from "react";
// import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
// import "leaflet/dist/leaflet.css";
// import L from "leaflet";
// import iconUrl from "leaflet/dist/images/marker-icon.png";
// import iconShadow from "leaflet/dist/images/marker-shadow.png";

// const DefaultIcon = L.icon({
//   iconUrl,
//   shadowUrl: iconShadow,
//   iconSize: [25, 41],
//   iconAnchor: [12, 41],
// });
// L.Marker.prototype.options.icon = DefaultIcon;


// export default function MapPage() {
//   const [locations, setLocations] = useState([]);
//   const [map, setMap] = useState(null);
//   const [currentPos, setCurrentPos] = useState(null);

//   // ✅ User from localStorage
//   const user = JSON.parse(localStorage.getItem("user"));

//   const fetchLocations = async () => {
//     try {
//       const res = await fetch("http://localhost:5000/api/location");
//       const data = await res.json();
//       setLocations(data);
//     } catch (err) {
//       console.error("Error fetching locations:", err);
//     }
//   };

//   const sendLocation = async (type) => {
//     navigator.geolocation.getCurrentPosition(async (position) => {
//       const lat = position.coords.latitude;
//       const lng = position.coords.longitude;
//       const timestamp = new Date().toLocaleString();

//       const res = await fetch(
//         `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lng}&format=json`
//       );
//       const data = await res.json();
//       const address = data.display_name;

//       // ✅ MongoDB id + username save
//       const user = JSON.parse(localStorage.getItem("user"));
//       console.log(user); // {id: "...", username: "..."} ✅

//       const locationData = {
//         userId: user.id, // ✅ now defined
//         username: user.username,
//         type, // start or end
//         lat,
//         lng,
//         address,
//       };

//       await fetch("http://localhost:5000/api/location", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(locationData),
//       });

//       alert(`${type} location saved with address: ${address}`);
//       fetchLocations();
//     });
//   };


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
//         <button
//           onClick={showMyLocation}
//           className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-xl shadow"
//         >
//           Show My Location
//         </button>
//       </div>

//       <MapContainer
//         center={[25.6123, 85.1689]}
//         zoom={13}
//         whenCreated={setMap}
//         className="flex-1"
//         style={{ height: "100%", width: "100%" }}
//       >
//         <TileLayer
//           attribution="&copy; OpenStreetMap contributors"
//           url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
//         />

//         {locations.map((loc, idx) => (
//           <Marker key={idx} position={[loc.lat, loc.lng]}>
//             <Popup>
//               <b>{loc.type?.toUpperCase()} - {loc.timestamp}</b>
//               <br />
//               {loc.address}
//             </Popup>
//           </Marker>
//         ))}

//         {currentPos && (
//           <Marker position={currentPos}>
//             <Popup>📍 Your current location</Popup>
//           </Marker>
//         )}
//       </MapContainer>
//     </div>
//   );
// }
////////////////////////////////////////////////////////


// import React, { useState, useEffect } from "react";
// import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
// import "leaflet/dist/leaflet.css";
// import L from "leaflet";
// import axios from "axios";

// const MapPage = () => {
//   const [locations, setLocations] = useState([]);
//   const [status, setStatus] = useState(""); // "login" | "logout" | ""

//   // ✅ user from localStorage
//   const user = JSON.parse(localStorage.getItem("user")) || null;

//   if (!user) {
//     return <p className="text-red-500 text-center">⚠️ Please login first</p>;
//   }

//   const customIcon = new L.Icon({
//     iconUrl: "https://cdn-icons-png.flaticon.com/512/684/684908.png",
//     iconSize: [35, 35],
//   });

//   // Save Location
//   const saveLocation = async (type) => {
//     if (!navigator.geolocation) {
//       alert("Geolocation not supported");
//       return;
//     }

//     navigator.geolocation.getCurrentPosition(async (position) => {
//       const { latitude, longitude } = position.coords;

//       try {
//         await axios.post("http://localhost:5000/api/location", {
//           userId: user._id,   // ✅ backend me _id bhejo
//           username: user.username,
//           type, // "login" or "logout"
//           latitude,
//           longitude,
//         });

//         setStatus(type); 
//         fetchLocations(type);
//       } catch (error) {
//         console.error("Error saving location:", error);
//       }
//     });
//   };

//   // Fetch Locations
//   const fetchLocations = async (type) => {
//     try {
//       const res = await axios.get("http://localhost:5000/api/location", {
//         params: { userId: user._id, type }, // ✅ same user + type
//       });
//       setLocations(res.data);
//     } catch (error) {
//       console.error("Error fetching locations:", error);
//     }
//   };

//   useEffect(() => {
//     if (status) fetchLocations(status);
//   }, [status]);

//   return (
//     <div>
//       <h2 className="text-xl font-bold mb-2">Welcome {user.username}</h2>
//       <div className="space-x-4 mb-4">
//         <button
//           onClick={() => saveLocation("login")}
//           className="bg-green-500 text-white px-4 py-2 rounded"
//         >
//           Save Location (Login)
//         </button>
//         <button
//           onClick={() => saveLocation("logout")}
//           className="bg-red-500 text-white px-4 py-2 rounded"
//         >
//           Save Location (Logout)
//         </button>
//         <button
//           onClick={() => fetchLocations(status)}
//           className="bg-blue-500 text-white px-4 py-2 rounded"
//           disabled={!status}
//         >
//           Show My Location
//         </button>
//       </div>

//       <MapContainer
//         center={[26.8467, 80.9462]}
//         zoom={13}
//         style={{ height: "500px", width: "100%" }}
//       >
//         <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />

//         {locations.map((loc, idx) => (
//           <Marker key={idx} position={[loc.latitude, loc.longitude]} icon={customIcon}>
//             <Popup>
//               <strong>{loc.username}</strong> <br />
//               Status: {loc.type} <br />
//               Address: {loc.address || "Fetching..."} <br />
//               Time: {new Date(loc.createdAt).toLocaleString()}
//             </Popup>
//           </Marker>
//         ))}
//       </MapContainer>
//     </div>
//   );
// };

// export default MapPage;


import { useEffect, useState } from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import iconUrl from "leaflet/dist/images/marker-icon.png";
import iconShadow from "leaflet/dist/images/marker-shadow.png";

const DefaultIcon = L.icon({
  iconUrl,
  shadowUrl: iconShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});
L.Marker.prototype.options.icon = DefaultIcon;

export default function MapPage() {
  const [locations, setLocations] = useState([]);
  const [map, setMap] = useState(null);
  const [currentPos, setCurrentPos] = useState(null);
  const [status, setStatus] = useState(""); // "start" or "end"

  // ✅ User from localStorage
  const user = JSON.parse(localStorage.getItem("user"));

  // ✅ Fetch only based on status (start/end)
  const fetchLocations = async (type) => {
    try {
      const res = await fetch(
        `http://localhost:5000/api/location?userId=${user.id}&type=${type}`
      );
      const data = await res.json();
      setLocations(data);
    } catch (err) {
      console.error("Error fetching locations:", err);
    }
  };

  // ✅ Save location
  const sendLocation = async (type) => {
    navigator.geolocation.getCurrentPosition(async (position) => {
      const lat = position.coords.latitude;
      const lng = position.coords.longitude;
      const timestamp = new Date().toISOString();

      const res = await fetch(
        `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lng}&format=json`
      );
      const data = await res.json();
      const address = data.display_name;

      const locationData = {
        userId: user.id,
        username: user.username,
        type, // "start" or "end"
        lat,
        lng,
        address,
        timestamp,
      };

      await fetch("http://localhost:5000/api/location", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(locationData),
      });

      alert(`${type} location saved with address: ${address}`);
      setStatus(type);
      fetchLocations(type);
    });
  };

  // ✅ Show current live location (browser)
  const showMyLocation = () => {
    if (!navigator.geolocation) {
      alert("Geolocation not supported in this browser.");
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const latlng = [pos.coords.latitude, pos.coords.longitude];
        setCurrentPos(latlng);
        if (map) {
          map.flyTo(latlng, 16, { duration: 0.8 });
        }
      },
      (err) => {
        console.error(err);
        alert("Location permission denied ya koi error aaya.");
      }
    );
  };

  useEffect(() => {
    if (status) {
      fetchLocations(status); // sirf last status ka data dikhe
    }
  }, [status]);

  return (
    <div className="h-screen w-full flex flex-col">
      <div className="flex flex-wrap justify-center gap-3 p-4 bg-gray-100 shadow">
        <button
          onClick={() => sendLocation("start")}
          className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-xl shadow"
        >
          Save Start Location (Login)
        </button>
        <button
          onClick={() => sendLocation("end")}
          className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-xl shadow"
        >
          Save End Location (Logout)
        </button>
        <button
          onClick={() => fetchLocations(status)}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-xl shadow"
          disabled={!status}
        >
          Show My Location
        </button>
      </div>

      <MapContainer
        center={[25.6123, 85.1689]}
        zoom={13}
        whenCreated={setMap}
        className="flex-1"
        style={{ height: "100%", width: "100%" }}
      >
        <TileLayer
          attribution="&copy; OpenStreetMap contributors"
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {locations.map((loc, idx) => (
          <Marker key={idx} position={[loc.lat, loc.lng]}>
            <Popup>
              <b>{loc.username}</b> <br />
              Type: {loc.type} <br />
              Address: {loc.address} <br />
              Time: {new Date(loc.timestamp).toLocaleString()}
            </Popup>
          </Marker>
        ))}

        {currentPos && (
          <Marker position={currentPos}>
            <Popup>📍 Your current location</Popup>
          </Marker>
        )}
      </MapContainer>
    </div>
  );
}

