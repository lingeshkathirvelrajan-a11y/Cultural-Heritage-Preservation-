import React from 'react';
import { MapContainer, TileLayer, Marker, Popup, ZoomControl } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { Link } from 'react-router-dom';

// Fix default leaflet icons
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
});

const createCustomIcon = (type) => {
  const colors = { heritage: '#5C4033', museum: '#1a56db', festival: '#e57e12', default: '#5C4033' };
  const color = colors[type] || colors.default;
  return L.divIcon({
    className: '',
    html: `<div style="background:${color};width:32px;height:32px;border-radius:50% 50% 50% 0;transform:rotate(-45deg);border:3px solid white;box-shadow:0 3px 10px rgba(0,0,0,0.3)">
      <div style="transform:rotate(45deg);width:100%;height:100%;display:flex;align-items:center;justify-content:center;font-size:12px">
        ${type === 'museum' ? '🏛' : type === 'festival' ? '🎉' : '🏛️'}
      </div>
    </div>`,
    iconSize: [32, 32],
    iconAnchor: [16, 32],
    popupAnchor: [0, -32],
  });
};

const InteractiveMap = ({
  markers = [],
  center = [20.5937, 78.9629],
  zoom = 5,
  height = '400px',
  className = '',
}) => {
  return (
    <div className={`rounded-2xl overflow-hidden shadow-cultural border border-primary-100 ${className}`} style={{ height }}>
      <MapContainer
        center={center}
        zoom={zoom}
        style={{ height: '100%', width: '100%' }}
        zoomControl={false}
        scrollWheelZoom={false}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <ZoomControl position="bottomright" />

        {markers.map((marker, i) => (
          <Marker
            key={i}
            position={[marker.lat, marker.lng]}
            icon={createCustomIcon(marker.type)}
          >
            <Popup maxWidth={200}>
              <div className="p-1">
                {marker.image && (
                  <img src={marker.image} alt={marker.title} className="w-full h-24 object-cover rounded-lg mb-2" />
                )}
                <p className="font-semibold text-accent-700 text-sm">{marker.title}</p>
                {marker.subtitle && <p className="text-xs text-gray-500 mt-0.5">{marker.subtitle}</p>}
                {marker.link && (
                  <Link to={marker.link} className="block mt-2 text-xs text-accent-500 hover:text-accent-700 font-medium">
                    View Details →
                  </Link>
                )}
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
};

export default InteractiveMap;
