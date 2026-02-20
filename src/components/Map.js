'use client';

import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import { useEffect } from 'react';
import attractions from '../data/attractions.json';

// Calculate center based on attractions or default to Egypt center
const CENTER = [26.8206, 30.8025]; // Approximate center of Egypt


export default function Map() {

  // Fix for missing marker icons
  useEffect(() => {
    delete L.Icon.Default.prototype._getIconUrl;
    L.Icon.Default.mergeOptions({
      iconRetinaUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon-2x.png',
      iconUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon.png',
      shadowUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-shadow.png',
    });
  }, []);

  return (
    <MapContainer center={CENTER} zoom={6} scrollWheelZoom={true} style={{ height: '100%', width: '100%' }}>
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      {attractions.map((attraction) => (
        <Marker key={attraction.id} position={[attraction.lat, attraction.lng]}>
          <Popup>
            <div style={{ maxWidth: '250px' }}>
              <h3 style={{ margin: '0 0 5px 0' }}>{attraction.name}</h3>
              <img
                src={attraction.image}
                alt={attraction.name}
                style={{ width: '100%', height: '150px', objectFit: 'cover', borderRadius: '4px', marginBottom: '8px' }}
              />
              <p style={{ margin: 0, fontSize: '0.9em' }}>{attraction.history}</p>
            </div>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}
