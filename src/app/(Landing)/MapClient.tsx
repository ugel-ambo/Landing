'use client';

import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import { MapPin, Mail, Clock, Navigation, ExternalLink } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

const ugelData = {
  name: 'UGEL Ambo',
  address: 'Bl. Ayancocha Nro. 3 Ayancocha (Misma Plaza de Ayancocha), Ambo, Huánuco',
  email: 'ugelambo308@gmail.com',
  schedule: 'Lunes a Viernes: 8:00 AM - 5:00 PM',
  position: [-10.109838, -76.208217] as [number, number],
};

// Marcador personalizado con color de marca y animación de pulso
const brandIcon = L.divIcon({
  className: 'ugel-marker',
  html: `
    <span class="ugel-marker__pulse"></span>
    <span class="ugel-marker__pin">
      <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 21s-7-6.2-7-11a7 7 0 1 1 14 0c0 4.8-7 11-7 11Z" fill="#049dd9" stroke="#ffffff" stroke-width="1.5"/>
        <circle cx="12" cy="10" r="2.6" fill="#ffffff"/>
      </svg>
    </span>
  `,
  iconSize: [36, 36],
  iconAnchor: [18, 34],
  popupAnchor: [0, -30],
});

const contactItems = [
  {
    icon: MapPin,
    label: 'Dirección',
    value: ugelData.address,
  },
  {
    icon: Mail,
    label: 'Correo electrónico',
    value: ugelData.email,
    href: `mailto:${ugelData.email}`,
  },
  {
    icon: Clock,
    label: 'Horario de atención',
    value: ugelData.schedule,
  },
];

export default function MapClient() {
  const gmapsUrl = `https://www.google.com/maps?q=${ugelData.position[0]},${ugelData.position[1]}`;
  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${ugelData.position[0]},${ugelData.position[1]}`;

  return (
    <>
      <Card className="overflow-hidden rounded-3xl border-[#dcecf3] bg-white p-0 shadow-[0_18px_50px_-30px_rgba(19,57,79,0.35)]">
        <div className="grid lg:grid-cols-[0.9fr_1.1fr]">
          {/* Información de contacto */}
          <div className="flex flex-col gap-5 p-6 sm:p-8 lg:p-10">
            <div className="flex items-center gap-3">
              <span className="flex size-12 items-center justify-center rounded-2xl bg-[#e6f6fb] text-[#049DD9]">
                <MapPin className="size-5" />
              </span>
              <div>
                <h3 className="text-xl font-extrabold leading-tight text-[#223F59]">
                  {ugelData.name}
                </h3>
                <p className="text-sm text-muted-foreground">Unidad de Gestión Educativa Local</p>
              </div>
            </div>

            <div className="h-px bg-[#e5f0f5]" />
            <ul className="flex flex-col gap-3">
              {contactItems.map(({ icon: Icon, label, value, href }) => (
                <li key={label} className="flex items-start gap-3 rounded-2xl border border-[#e6f0f4] bg-[#f8fcfe] p-3.5">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#049DD9] shadow-sm">
                    <Icon className="size-[18px]" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                      {label}
                    </p>
                    {href ? (
                      <a
                        href={href}
                        className="break-words text-sm font-medium text-foreground transition-colors hover:text-primary"
                      >
                        {value}
                      </a>
                    ) : (
                      <p className="break-words text-sm font-medium text-foreground">{value}</p>
                    )}
                  </div>
                </li>
              ))}
            </ul>

            <div className="mt-auto flex flex-col gap-3 pt-2 sm:flex-row">
              <Button asChild className="h-11 flex-1 rounded-xl bg-[#087da9] hover:bg-[#05658a]">
                <a href={directionsUrl} target="_blank" rel="noopener noreferrer">
                  <Navigation className="size-4" />
                  Cómo llegar
                </a>
              </Button>
              <Button asChild variant="outline" className="h-11 flex-1 rounded-xl border-[#cde6f0] text-[#087da9] hover:bg-[#eaf7fc] hover:text-[#075f83]">
                <a href={gmapsUrl} target="_blank" rel="noopener noreferrer">
                  <ExternalLink className="size-4" />
                  Ver en Google Maps
                </a>
              </Button>
            </div>
          </div>

          {/* Mapa */}
          <div className="relative h-[360px] lg:h-auto lg:min-h-[500px]">
            <MapContainer
              center={ugelData.position}
              zoom={17}
              maxZoom={19}
              scrollWheelZoom={false}
              zoomControl={true}
              className="absolute inset-0 z-0 h-full w-full"
            >
              {/* Capa base: imágenes satelitales (muestra casas y terreno real).
                  Esri solo tiene imágenes hasta ~z17 en esta zona rural; para
                  más acercamiento se escala la última disponible (maxNativeZoom). */}
              <TileLayer
                attribution='&copy; <a href="https://www.esri.com">Esri</a>, Maxar, Earthstar Geographics'
                url="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"
                maxNativeZoom={17}
                maxZoom={19}
              />
              {/* Etiquetas OSM: calles + puntos de interés (colegios, iglesias, plazas, etc.) */}
              <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions">CARTO</a>'
                url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager_only_labels/{z}/{x}/{y}{r}.png"
                maxZoom={19}
              />
              <Marker position={ugelData.position} icon={brandIcon}>
                <Popup>
                  <div className="p-1 text-center">
                    <p className="text-sm font-bold text-foreground">{ugelData.name}</p>
                    <p className="mt-1 text-xs text-muted-foreground">{ugelData.address}</p>
                  </div>
                </Popup>
              </Marker>
            </MapContainer>

            {/* Tarjeta flotante sobre el mapa */}
            <div className="pointer-events-none absolute right-4 top-4 z-[400] flex items-center gap-2 rounded-xl border border-white/70 bg-white/95 px-3 py-2.5 shadow-lg backdrop-blur-sm">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#e6f6fb] text-[#049DD9]"><MapPin className="h-4 w-4" aria-hidden="true" /></span>
              <div><p className="text-xs font-bold text-[#223F59]">UGEL Ambo</p><p className="text-[11px] text-slate-500">Ayancocha, Ambo - Huánuco</p></div>
            </div>
          </div>
        </div>
      </Card>

      <style jsx global>{`
        .ugel-marker {
          background: transparent;
          border: none;
        }
        .ugel-marker__pin {
          position: absolute;
          left: 50%;
          top: 0;
          transform: translateX(-50%);
          width: 36px;
          height: 36px;
          display: block;
          filter: drop-shadow(0 4px 6px rgba(2, 73, 122, 0.35));
          animation: ugel-marker-drop 0.5s ease-out;
        }
        .ugel-marker__pulse {
          position: absolute;
          left: 50%;
          top: 28px;
          width: 14px;
          height: 14px;
          transform: translate(-50%, -50%);
          border-radius: 9999px;
          background: rgba(4, 157, 217, 0.45);
          animation: ugel-marker-pulse 1.8s ease-out infinite;
        }
        @keyframes ugel-marker-pulse {
          0% {
            transform: translate(-50%, -50%) scale(0.6);
            opacity: 0.8;
          }
          100% {
            transform: translate(-50%, -50%) scale(2.8);
            opacity: 0;
          }
        }
        @keyframes ugel-marker-drop {
          0% {
            transform: translateX(-50%) translateY(-10px);
            opacity: 0;
          }
          100% {
            transform: translateX(-50%) translateY(0);
            opacity: 1;
          }
        }
        .leaflet-popup-content-wrapper {
          border-radius: 12px;
        }
      `}</style>
    </>
  );
}
