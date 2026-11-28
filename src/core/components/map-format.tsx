import { useEffect, useMemo, useState, useRef } from 'react';
import { renderToString } from 'react-dom/server';
import { MapContainer, TileLayer, Marker, CircleMarker } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { AppIcon } from '../theme/app_icon';
import styles from './map-format.module.css';

export interface MapFormatProps {
  latitude?: number;
  longitude?: number;
  name?: string;
  zoom?: number;
}

// Icono del depósito con AppIcon.deposit
const createDepositIcon = (name: string) => L.divIcon({
  className: styles.markerContainer,
  html: `<div class="${styles.markerWrapper}"><div class="${styles.markerBadge}">${name}</div><div class="${styles.markerPin}">${renderToString(<AppIcon.deposit />)}</div></div>`,
  iconSize: [120, 56], iconAnchor: [60, 56],
});

export function MapFormat({ latitude = 19.42847, longitude = -99.12766, name = 'Depósito', zoom = 15 }: MapFormatProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const position: [number, number] = [latitude, longitude];
  const [userPos, setUserPos] = useState<[number, number] | null>(null);
  const [map, setMap] = useState<L.Map | null>(null);

  // Alterna pantalla completa nativa
  const toggleFullscreen = () => !document.fullscreenElement ? cardRef.current?.requestFullscreen() : document.exitFullscreen();

  // Obtiene ubicación GPS del usuario solo si la preferencia está activa
  useEffect(() => {
    if (localStorage.getItem('pref_location') === 'false' || !navigator.geolocation) return;
    navigator.geolocation.getCurrentPosition(
      (pos) => setUserPos([pos.coords.latitude, pos.coords.longitude]),
      () => { },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  }, []);

  // Notifica a Leaflet para ajustar el tamaño al entrar o salir de pantalla completa
  useEffect(() => {
    const onFs = () => window.dispatchEvent(new Event('resize'));
    document.addEventListener('fullscreenchange', onFs);
    return () => document.removeEventListener('fullscreenchange', onFs);
  }, []);

  const depositIcon = useMemo(() => createDepositIcon(name), [name]);

  return (
    <div ref={cardRef} className={styles.mapCard}>
      {/* Botón flotante para expandir */}
      <button type="button" onClick={toggleFullscreen} className={styles.expandButton} aria-label="Pantalla completa">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" /></svg>
      </button>

      {/* Botón flotante para centrar en mi ubicación */}
      {userPos && (
        <button type="button" onClick={() => map?.flyTo(userPos, 16)} className={styles.locateButton} aria-label="Mi ubicación">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><circle cx="12" cy="12" r="7" /><path d="M12 1v4M12 19v4M1 12h4M19 12h4" /></svg>
        </button>
      )}

      <MapContainer ref={setMap} key={`${latitude}-${longitude}`} center={position} zoom={zoom} scrollWheelZoom={false} className={styles.mapViewport}>
        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
        <Marker position={position} icon={depositIcon} />
        {userPos && <CircleMarker center={userPos} radius={7} pathOptions={{ color: '#ffffff', fillColor: '#2563eb', fillOpacity: 1, weight: 2.5 }} />}
      </MapContainer>
      <div className={styles.coordinatesFooter}>{latitude.toFixed(4)}, {longitude.toFixed(4)}</div>
    </div>
  );
}

export default MapFormat;
