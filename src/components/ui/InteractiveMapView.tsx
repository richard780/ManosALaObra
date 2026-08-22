'use client';

import React, { useMemo } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css'; // <-- Importante para el diseño del mapa
import { MapPin, MessageCircle, RefreshCw } from 'lucide-react';
import { UIButton, UILoadingBlock } from '@/components/ui';
import type { IncidentReport } from '@/types';

type InteractiveMapViewProps = {
  reports: IncidentReport[];
  loading: boolean;
  isMounted: boolean;
  mapCenter: [number, number];
  onRefresh: () => Promise<void>;
  getPhotoUrl: (report: IncidentReport) => string | undefined;
  getCleanPhone: (phone: string | null | undefined) => string;
  getWhatsappUrl: (report: IncidentReport) => string;
};

export default function InteractiveMapView({
  reports,
  loading,
  isMounted,
  mapCenter,
  onRefresh,
  getPhotoUrl,
  getCleanPhone,
  getWhatsappUrl,
}: InteractiveMapViewProps) {

  // Crear el icono dentro de useMemo previene fallos al compilar en el servidor
  const defaultIcon = useMemo(() => {
    if (typeof window === 'undefined') return undefined;
    return L.icon({
      iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
      iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
      shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
      iconSize: [25, 41],
      iconAnchor: [12, 41],
      popupAnchor: [1, -34],
      shadowSize: [41, 41],
    });
  }, []);

  if (!isMounted) {
    return <UILoadingBlock text="Cargando mapa interactivo..." className="h-[500px]" />;
  }

  return (
    <div className="w-full bg-white rounded-2xl shadow-lg border border-slate-200 overflow-hidden">
      <div className="p-4 bg-slate-900 text-white flex items-center justify-between">
        <div>
          <h2 className="font-bold text-lg flex items-center gap-2">
            <MapPin className="text-orange-500 w-5 h-5" />
            Mapa de Afectaciones Registradas
          </h2>
          <p className="text-xs text-slate-400">
            {reports.length} {reports.length === 1 ? 'reporte activo' : 'reportes activos'} en Colombia
          </p>
        </div>

        <UIButton
          onClick={onRefresh}
          disabled={loading}
          variant="ghost"
          size="sm"
          className="bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white"
          leftIcon={<RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin text-orange-400' : ''}`} />}
        >
          Actualizar
        </UIButton>
      </div>

      <div className="h-[500px] w-full relative z-0">
        <MapContainer center={mapCenter} zoom={6} scrollWheelZoom={true} className="h-full w-full">
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />

          {reports.map((report) => {
            const photoUrl = getPhotoUrl(report);
            const cleanPhone = getCleanPhone(report.reporter_phone);
            const whatsappUrl = getWhatsappUrl(report);

            return (
              <Marker key={report.id} position={[report.latitude, report.longitude]} icon={defaultIcon}>
                <Popup className="custom-popup">
                  <div className="max-w-xs p-1 space-y-2">
                    {photoUrl && (
                      <img
                        src={photoUrl}
                        alt={report.title}
                        className="w-full h-28 object-cover rounded-lg mb-2"
                      />
                    )}

                    <h3 className="font-bold text-slate-900 text-sm leading-snug">{report.title}</h3>

                    <p className="text-xs text-slate-600 line-clamp-2">
                      {report.description || 'Sin descripción adicional.'}
                    </p>

                    <div className="text-[11px] text-slate-500 border-t pt-2 space-y-1">
                      <p className="flex items-center gap-1">
                        <MapPin className="w-3 h-3 text-slate-400 shrink-0" />
                        <span>
                          {report.address}, {report.city}
                        </span>
                      </p>

                      <p className="font-semibold text-slate-800">Contacto: {report.reporter_name}</p>
                    </div>

                    {cleanPhone && (
                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-2 w-full py-2 px-3 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs rounded-xl flex items-center justify-center gap-2 shadow transition no-underline"
                      >
                        <MessageCircle className="w-3.5 h-3.5" />
                        Contactar por WhatsApp
                      </a>
                    )}
                  </div>
                </Popup>
              </Marker>
            );
          })}
        </MapContainer>
      </div>
    </div>
  );
}