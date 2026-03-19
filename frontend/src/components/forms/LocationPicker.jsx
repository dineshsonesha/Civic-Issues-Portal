import { useState, useEffect } from "react";
import { MapPin } from "lucide-react";
import { MapPicker } from "../map/MapPicker";

export function LocationPicker({ latitude, longitude, address, onLocationSelect, error }) {
  const [addressInput, setAddressInput] = useState(address || "");
  const [isReverse, setIsReverse] = useState(false);

  useEffect(() => { setAddressInput(address || ""); }, [address]);

  /* Auto reverse geocode whenever pin moves */
  const handleLocationSelect = async (lat, lng) => {
    onLocationSelect(lat, lng);
    setIsReverse(true);
    try {
      const res = await fetch(
        `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}&zoom=18&addressdetails=1`
      );
      const data = await res.json();
      const addr = data.display_name || `${lat.toFixed(5)}, ${lng.toFixed(5)}`;
      setAddressInput(addr);
    } catch {
      setAddressInput(`${lat.toFixed(5)}, ${lng.toFixed(5)}`);
    } finally {
      setIsReverse(false);
    }
  };

  return (
    <div className="flex flex-col gap-4">
      {/* Full-width map — always visible */}
      <MapPicker
        lat={latitude}
        lng={longitude}
        onLocationSelect={handleLocationSelect}
      />

      {/* Reverse-geocoded address */}
      <div>
        <label className="gov-label">
          <MapPin size={13} className="inline mr-1 text-slate-400" />
          Detected Address
          {isReverse && <span className="ml-2 text-xs text-slate-400 font-normal">Fetching address…</span>}
        </label>
        <input
          type="text"
          className="gov-input"
          value={addressInput}
          onChange={(e) => setAddressInput(e.target.value)}
          placeholder="Address will auto-fill when you pin a location"
        />
        <p className="text-xs text-slate-400 mt-1">
          The address is auto-filled from the map pin. You can edit it if needed.
        </p>
      </div>

      {error && (
        <p className="gov-error text-xs text-red-600 bg-red-50 px-3 py-1.5 rounded-lg border border-red-200">
          ⚠ {error}
        </p>
      )}
    </div>
  );
}
