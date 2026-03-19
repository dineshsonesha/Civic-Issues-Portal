import { useEffect, useRef, useState } from "react";
import { MapContainer, TileLayer, Marker, useMapEvents, useMap, Circle } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

/* ── Fix leaflet default icons ── */
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png",
  iconUrl:       "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png",
  shadowUrl:     "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png",
});

/* Custom navy blue marker */
const govMarkerIcon = new L.DivIcon({
  className: "",
  html: `<div style="
    width:32px;height:32px;
    background:linear-gradient(135deg,#0B3D91,#1A5BB5);
    border:3px solid white;
    border-radius:50% 50% 50% 0;
    transform:rotate(-45deg);
    box-shadow:0 2px 10px rgba(11,61,145,0.45);
  "></div>`,
  iconSize: [32, 32],
  iconAnchor: [16, 32],
  popupAnchor: [0, -36],
});

/* GPS marker (pulsing green) */
const gpsMarkerIcon = new L.DivIcon({
  className: "",
  html: `<div style="
    width:18px;height:18px;
    background:#138808;
    border:3px solid white;
    border-radius:50%;
    box-shadow:0 0 0 6px rgba(19,136,8,0.2);
    animation:pulse 1.5s infinite;
  "></div>`,
  iconSize: [18, 18],
  iconAnchor: [9, 9],
});

/* Helper: fly map to a new position */
function FlyTo({ position, zoom = 16 }) {
  const map = useMap();
  useEffect(() => {
    if (position) map.flyTo(position, zoom, { animate: true, duration: 1.2 });
  }, [position, zoom, map]);
  return null;
}

/* Helper: handle click events */
function ClickHandler({ onLocationSelect }) {
  useMapEvents({
    click(e) {
      onLocationSelect(e.latlng.lat, e.latlng.lng);
    },
  });
  return null;
}

export function MapPicker({ lat, lng, onLocationSelect }) {
  const [gpsPos, setGpsPos]   = useState(null);
  const [gpsAcc, setGpsAcc]   = useState(null);
  const [flyTo, setFlyTo]     = useState(null);
  const [gpsLoading, setGpsLoading] = useState(false);
  const [gpsError, setGpsError]     = useState("");
  const watchRef = useRef(null);

  const defaultCenter = [20.5937, 78.9629]; // India center

  /* ── Real-time GPS watch ── */
  const startGps = () => {
    if (!navigator.geolocation) {
      setGpsError("Geolocation is not supported by your browser.");
      return;
    }
    setGpsLoading(true);
    setGpsError("");
    watchRef.current = navigator.geolocation.watchPosition(
      (pos) => {
        const { latitude, longitude, accuracy } = pos.coords;
        setGpsPos([latitude, longitude]);
        setGpsAcc(accuracy);
        setGpsLoading(false);
      },
      (err) => {
        const messages = {
          1: "Location access denied. Please allow location permission.",
          2: "Location unavailable. Try again.",
          3: "Location request timed out.",
        };
        setGpsError(messages[err.code] || "Location error.");
        setGpsLoading(false);
      },
      { enableHighAccuracy: true, timeout: 15000, maximumAge: 5000 }
    );
  };

  const stopGps = () => {
    if (watchRef.current) {
      navigator.geolocation.clearWatch(watchRef.current);
      watchRef.current = null;
    }
  };

  /* ── Use GPS position as report location ── */
  const useGpsAsLocation = () => {
    if (gpsPos) {
      onLocationSelect(gpsPos[0], gpsPos[1]);
      setFlyTo(gpsPos);
    }
  };

  /* ── Fly to selected marker ── */
  const handleMapClick = (la, lo) => {
    onLocationSelect(la, lo);
    setFlyTo([la, lo]);
  };

  /* Cleanup GPS watch on unmount */
  useEffect(() => () => stopGps(), []);

  return (
    <div className="flex flex-col gap-3">
      {/* GPS Controls */}
      <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 flex flex-col gap-2">
        <div className="flex items-center justify-between gap-3 flex-wrap">
          <div className="flex items-center gap-2 text-sm text-slate-700 font-medium">
            <span style={{ fontSize: "1.1rem" }}>📍</span>
            Real-time GPS Location
          </div>
          <div className="flex gap-2">
            {!watchRef.current ? (
              <button
                type="button"
                onClick={startGps}
                disabled={gpsLoading}
                className="btn-gov-primary text-xs flex items-center gap-1.5 px-3 py-1.5"
              >
                {gpsLoading ? (
                  <>
                    <span className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Locating…
                  </>
                ) : (
                  <>📡 Detect My Location</>
                )}
              </button>
            ) : (
              <button
                type="button"
                onClick={stopGps}
                className="px-3 py-1.5 rounded-lg text-xs font-semibold text-red-600 border border-red-200 hover:bg-red-50 transition-colors"
              >
                ■ Stop GPS
              </button>
            )}
            {gpsPos && (
              <button
                type="button"
                onClick={useGpsAsLocation}
                className="btn-gov-saffron text-xs px-3 py-1.5"
              >
                ✓ Use This Location
              </button>
            )}
          </div>
        </div>

        {/* GPS status */}
        {gpsPos && (
          <div className="flex items-center gap-2 text-xs">
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            <span className="text-green-700 font-medium">GPS Active</span>
            <span className="text-slate-500">
              · {gpsPos[0].toFixed(5)}, {gpsPos[1].toFixed(5)}
              {gpsAcc && ` · ±${Math.round(gpsAcc)}m accuracy`}
            </span>
          </div>
        )}
        {gpsError && (
          <p className="text-xs text-red-600 bg-red-50 rounded-lg px-3 py-1.5 border border-red-200">⚠ {gpsError}</p>
        )}
      </div>

      {/* Map instruction */}
      <p className="text-xs text-slate-500 flex items-center gap-1.5">
        <span>💡</span>
        <span>Click anywhere on the map to drop a pin at the exact issue location, or use GPS above.</span>
      </p>

      {/* Map */}
      <div className="overflow-hidden rounded-xl border border-slate-300 shadow-md" style={{ position: "relative" }}>
        <MapContainer
          center={lat && lng ? [lat, lng] : gpsPos || defaultCenter}
          zoom={lat && lng ? 16 : gpsPos ? 16 : 5}
          style={{ height: "380px", width: "100%" }}
          zoomControl={true}
        >
          <TileLayer
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          />
          <ClickHandler onLocationSelect={handleMapClick} />

          {/* Fly animation */}
          {flyTo && <FlyTo position={flyTo} zoom={16} />}

          {/* Issue pin (navy blue custom marker) */}
          {lat && lng && (
            <Marker position={[lat, lng]} icon={govMarkerIcon} />
          )}

          {/* Live GPS dot */}
          {gpsPos && (
            <>
              <Marker position={gpsPos} icon={gpsMarkerIcon} />
              {gpsAcc && (
                <Circle
                  center={gpsPos}
                  radius={gpsAcc}
                  pathOptions={{ color: "#138808", fillColor: "#138808", fillOpacity: 0.08, weight: 1.5 }}
                />
              )}
            </>
          )}
        </MapContainer>

        {/* Overlay legend */}
        <div className="absolute bottom-3 left-3 z-[500] bg-white/90 backdrop-blur-sm rounded-lg px-3 py-2 text-xs text-slate-600 border border-slate-200 shadow-sm flex flex-col gap-1">
          <div className="flex items-center gap-1.5">
            <div className="w-3 h-3 rounded-full" style={{ background: "linear-gradient(135deg,#0B3D91,#1A5BB5)" }} />
            <span>Issue Location</span>
          </div>
          {gpsPos && (
            <div className="flex items-center gap-1.5">
              <div className="w-3 h-3 rounded-full bg-green-500" />
              <span>Your GPS Position</span>
            </div>
          )}
        </div>
      </div>

      {/* Selected coords display */}
      {lat && lng && (
        <div className="rounded-xl border border-blue-200 bg-blue-50 px-4 py-2.5 text-sm flex items-center gap-2">
          <span style={{ color: "#0B3D91", fontSize: "1rem" }}>📌</span>
          <div>
            <span className="font-semibold text-blue-900">Issue Location Pinned</span>
            <span className="text-blue-700 ml-2 font-mono text-xs">
              {parseFloat(lat).toFixed(6)}, {parseFloat(lng).toFixed(6)}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
