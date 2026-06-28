/*import { useState } from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import { Maximize2, Minimize2 } from "lucide-react";
import "./Dashboard.css";

function Dashboard() {
  const [isFullscreen, setIsFullscreen] = useState(false);

  // Dummy data for users
  const locations = {
    tourist1: { digitalId: "tourist1",name:"Prince Singh", latitude: 28.6139, longitude: 77.2090 }, // Delhi
    tourist2: { digitalId: "tourist2", name:"Prince Singh", latitude: 19.0760, longitude: 72.8777 }, // Mumbai
    tourist3: { digitalId: "tourist3", name:"Prince Singh",  latitude: 12.9716, longitude: 77.5946 }, // Bengaluru
    tourist4: { digitalId: "tourist4",name:"Prince Singh",  latitude: 13.0827, longitude: 80.2707 }, // Chennai
    tourist5: { digitalId: "tourist5",name:"Prince Singh",  latitude: 22.5726, longitude: 88.3639 }, // Kolkata
    tourist6: { digitalId: "tourist6",name:"Prince Singh",  latitude: 17.3850, longitude: 78.4867 }, // Hyderabad
    tourist7: { digitalId: "tourist7",name:"Prince Singh",  latitude: 26.9124, longitude: 75.7873 }, // Jaipur
    tourist8: { digitalId: "tourist8",name:"Prince Singh",  latitude: 23.0225, longitude: 72.5714 }, // Ahmedabad
    tourist9: { digitalId: "tourist9", name:"Prince Singh", latitude: 21.1702, longitude: 72.8311 }, // Surat
    tourist10: { digitalId: "tourist10",name:"Prince Singh",  latitude: 18.5204, longitude: 73.8567 }, // Pune
    tourist11: { digitalId: "tourist11",name:"Prince Singh",  latitude: 25.3176, longitude: 82.9739 }, // Varanasi
    tourist12: { digitalId: "tourist12",name:"Prince Singh",  latitude: 11.0168, longitude: 76.9558 }, // Coimbatore
    tourist13: { digitalId: "tourist13",name:"Prince Singh",  latitude: 15.2993, longitude: 74.1240 }, // Goa
    tourist14: { digitalId: "tourist14", name:"Prince Singh", latitude: 30.7333, longitude: 76.7794 }, // Chandigarh
    tourist15: { digitalId: "tourist15", name:"Prince Singh", latitude: 32.2190, longitude: 76.3234 }, // Dharamshala
    tourist16: { digitalId: "tourist16",name:"Prince Singh",  latitude: 34.0837, longitude: 74.7973 }, // Srinagar
    tourist17: { digitalId: "tourist17",name:"Prince Singh",  latitude: 31.3260, longitude: 75.5762 }, // Jalandhar
    tourist18: { digitalId: "tourist18", name:"Prince Singh", latitude: 22.3072, longitude: 73.1812 }, // Vadodara
    tourist19: { digitalId: "tourist19", name:"Prince Singh", latitude: 26.1445, longitude: 91.7362 }, // Guwahati
    tourist20: { digitalId: "tourist20", name:"Prince Singh", latitude: 27.1767, longitude: 78.0081 }, // Agra (Taj Mahal)
  };


  return (
    <div className="dashboard-container">

      <div className={`map-wrapper ${isFullscreen ? "fullscreen" : ""}`}>
        <div className="map-header">
          <h2>Tourist Locations</h2>
          <button
            className="fullscreen-btn"
            onClick={() => setIsFullscreen(!isFullscreen)}
          >
            {isFullscreen ? <Minimize2 size={20} /> : <Maximize2 size={20} />}
          </button>
        </div>

        <MapContainer
          center={[20.5937, 78.9629]}
          zoom={5}
          scrollWheelZoom={true}
          className="map-container"
        >
          <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />

          {Object.values(locations).map((loc) => (
            <Marker key={loc.digitalId} position={[loc.latitude, loc.longitude]}>
              <Popup>
                <b>{loc.digitalId}</b> <br/>
                <b>{loc.name}</b>
                <br />
                Lat: {loc.latitude.toFixed(4)} <br />
                Lng: {loc.longitude.toFixed(4)}
              </Popup>
            </Marker>
          ))}
        </MapContainer>
      </div>


        <div>
          <li>jhhdf</li>
        </div>

    </div>


  );
}

export default Dashboard;*/

import { useState } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import { Maximize2, Minimize2 } from "lucide-react";
import "leaflet/dist/leaflet.css"; // Required CSS for Leaflet
import styles from "./Dashboard.module.css";

// --- Helper Components ---

// Reusable Stat Card Component from the original dashboard
const StatCard = ({ value, label, subLabel }) => (
  <div className={styles.statCard}>
    <div className={styles.statValue}>{value}</div>
    <div className={styles.statLabel}>{label}</div>
    {subLabel && <div className={styles.statSubLabel}>{subLabel}</div>}
  </div>
);

// Helper to change map view when a tourist is clicked
function ChangeView({ center, zoom }) {
  const map = useMap();
  if (center) {
    map.flyTo(center, zoom, { animate: true, duration: 1 });
  }
  return null;
}

// --- Main Merged Dashboard Component ---
const Dashboard = () => {
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [selectedLocation, setSelectedLocation] = useState(null);

  // Dummy data for users/tourists
  const locations = {
    tourist1: { digitalId: "tourist1", name: "Prince Singh", latitude: 28.6139, longitude: 77.209 }, // Delhi
    tourist2: { digitalId: "tourist2", name: "Navendu Jha ", latitude: 19.076, longitude: 72.8777 }, // Mumbai
    tourist3: { digitalId: "tourist3", name: "Riya Raj", latitude: 12.9716, longitude: 77.5946 }, // Bengaluru
    tourist4: { digitalId: "tourist4", name: "Vihaan Kumar", latitude: 13.0827, longitude: 80.2707 }, // Chennai
    tourist5: { digitalId: "tourist5", name: "Ananya Gupta", latitude: 22.5726, longitude: 88.3639 }, // Kolkata
    tourist6: { digitalId: "tourist6", name: "Sai Reddy", latitude: 17.385, longitude: 78.4867 }, // Hyderabad
    tourist7: { digitalId: "tourist7", name: "Diya Singh", latitude: 26.9124, longitude: 75.7873 }, // Jaipur
    tourist20: { digitalId: "tourist20", name: "Zara Khan", latitude: 27.1767, longitude: 78.0081 }, // Agra
  };

  const handleTouristClick = (loc) => {
    setSelectedLocation({
      lat: loc.latitude,
      lng: loc.longitude,
    });
  };

  return (
    <div className={styles.dashboardContainer}>
      <h1 className={styles.dashboardTitle}></h1>
      <div className={styles.dashboardGrid}>
        
        {/* --- Header --- */}
        <header className={styles.header}>
          <h2>Good Morning, Officer</h2>
        </header>

        {/* --- Stats Section --- */}
        <section className={styles.stats}>
          <StatCard value={Object.keys(locations).length} label="Active Tourists" />
          <StatCard value="4" label="Active incidents" subLabel="50% alerts" />
          <StatCard value="250" label="Verified IDs" />
        </section>

        {/* --- INTERACTIVE TOURIST LIST (Replaces Alerts/Analytics) --- */}
        <section className={`${styles.card} ${styles.touristListCard}`}>
            <h3>Tourist List</h3>
            <ul className={styles.touristList}>
              {Object.values(locations).map((loc) => (
                <li
                  key={loc.digitalId}
                  className={styles.touristListItem}
                  onClick={() => handleTouristClick(loc)}
                >
                  <div className={styles.touristName}>{loc.name}</div>
                  <div className={styles.touristId}>ID: {loc.digitalId}</div>
                </li>
              ))}
            </ul>
        </section>

        {/* --- INTERACTIVE MAP (Replaces Map Placeholder) --- */}
        <section className={`${styles.card} ${styles.mapCard} ${isFullscreen ? styles.fullscreen : ""}`}>
            <div className={styles.mapHeader}>
                <h2>Live Locations</h2>
                <button
                    className={styles.fullscreenBtn}
                    onClick={() => setIsFullscreen(!isFullscreen)}
                >
                    {isFullscreen ? <Minimize2 size={20} /> : <Maximize2 size={20} />}
                </button>
            </div>
            <MapContainer
                center={[20.5937, 78.9629]}
                zoom={5}
                scrollWheelZoom={true}
                className={styles.mapContainer}
            >
                <ChangeView center={selectedLocation} zoom={13} />
                <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />
                {Object.values(locations).map((loc) => (
                    <Marker key={loc.digitalId} position={[loc.latitude, loc.longitude]}>
                    <Popup>
                        <b>ID: {loc.digitalId}</b> <br />
                        <b>Name: {loc.name}</b>
                    </Popup>
                    </Marker>
                ))}
            </MapContainer>
        </section>

      </div>
    </div>
  );
};

export default Dashboard;
