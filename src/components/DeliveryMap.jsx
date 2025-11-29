import React, { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Polyline, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Fix for default marker icons in React Leaflet
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

let DefaultIcon = L.icon({
    iconUrl: icon,
    shadowUrl: iconShadow,
    iconSize: [25, 41],
    iconAnchor: [12, 41]
});

L.Marker.prototype.options.icon = DefaultIcon;

// Custom icons
const storeIcon = new L.Icon({
    iconUrl: 'https://cdn-icons-png.flaticon.com/512/3082/3082383.png', // Store icon
    iconSize: [35, 35],
    iconAnchor: [17, 35],
    popupAnchor: [0, -35]
});

const homeIcon = new L.Icon({
    iconUrl: 'https://cdn-icons-png.flaticon.com/512/25/25694.png', // Home icon
    iconSize: [30, 30],
    iconAnchor: [15, 30],
    popupAnchor: [0, -30]
});

const riderIcon = new L.Icon({
    iconUrl: 'https://cdn-icons-png.flaticon.com/512/7541/7541900.png', // Scooter/Rider icon
    iconSize: [40, 40],
    iconAnchor: [20, 20],
    popupAnchor: [0, -20]
});

function MapUpdater({ center }) {
  const map = useMap();
  useEffect(() => {
    map.setView(center);
  }, [center, map]);
  return null;
}

export function DeliveryMap({ progress }) {
  // Mock coordinates
  const storePos = [40.7128, -74.0060]; // New York
  const homePos = [40.7300, -73.9950]; // Nearby

  // Calculate rider position based on progress
  const lat = storePos[0] + (homePos[0] - storePos[0]) * (progress / 100);
  const lng = storePos[1] + (homePos[1] - storePos[1]) * (progress / 100);
  const riderPos = [lat, lng];

  return (
    <div className="delivery-map-container">
      <MapContainer 
        center={riderPos} 
        zoom={14} 
        scrollWheelZoom={false} 
        style={{ height: '100%', width: '100%' }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        
        <Marker position={storePos} icon={storeIcon}>
          <Popup>Grosary Store</Popup>
        </Marker>
        
        <Marker position={homePos} icon={homeIcon}>
          <Popup>Your Location</Popup>
        </Marker>

        <Marker position={riderPos} icon={riderIcon}>
          <Popup>Your Order</Popup>
        </Marker>

        <Polyline positions={[storePos, homePos]} color="var(--color-primary)" dashArray="10, 10" />
        
        <MapUpdater center={riderPos} />
      </MapContainer>
      
      <style>{`
        .delivery-map-container {
          height: 300px;
          width: 100%;
          border-radius: var(--radius-lg);
          overflow: hidden;
          border: 2px solid var(--color-border);
          margin-bottom: var(--spacing-md);
          position: relative;
          z-index: 0; /* Ensure it doesn't overlap incorrectly */
        }
        .leaflet-container {
          height: 100%;
          width: 100%;
        }
      `}</style>
    </div>
  );
}
