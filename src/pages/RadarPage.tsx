import { useState, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { ArrowLeft, MapPin, Radar, Loader2 } from "lucide-react";
import AdBanner from "@/components/AdBanner";
import { getNearbyStores, type Store } from "@/data/stores";

const MIN_RADIUS = 0.1;
const MAX_RADIUS = 50;
const STEP = 0.1;

export default function RadarPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const cityName = searchParams.get("city") || "Puerto Montt";
  const cityLat = parseFloat(searchParams.get("lat") || "-41.4693");
  const cityLng = parseFloat(searchParams.get("lng") || "-72.9424");
  const initialRadius = parseFloat(searchParams.get("radius") || "5");

  const [radiusKm, setRadiusKm] = useState(initialRadius);
  const [loading, setLoading] = useState(true);
  const [userLocation, setUserLocation] = useState<{ lat: number; lng: number } | null>(null);
  const [nearbyStores, setNearbyStores] = useState<(Store & { distance: number })[]>([]);
  const [mapError, setMapError] = useState("");

  const doRadarSearch = (lat: number, lng: number, radius: number) => {
    const nearby = getNearbyStores(lat, lng, radius);
    setNearbyStores(nearby);
  };

  // Auto-search on mount
  useEffect(() => {
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const loc = {
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          };
          setUserLocation(loc);
          doRadarSearch(loc.lat, loc.lng, initialRadius);
          setLoading(false);
        },
        () => {
          const fallback = { lat: cityLat, lng: cityLng };
          setUserLocation(fallback);
          doRadarSearch(fallback.lat, fallback.lng, initialRadius);
          setLoading(false);
          setMapError(
            `No se pudo obtener tu ubicación. Mostrando desde ${cityName} Centro.`
          );
        },
        { enableHighAccuracy: true, timeout: 10000 }
      );
    } else {
      const fallback = { lat: cityLat, lng: cityLng };
      setUserLocation(fallback);
      doRadarSearch(fallback.lat, fallback.lng, initialRadius);
      setLoading(false);
      setMapError(
        `Geolocalización no disponible. Mostrando desde ${cityName} Centro.`
      );
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleRadiusChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newRadius = parseFloat(e.target.value);
    setRadiusKm(newRadius);
    if (userLocation) {
      doRadarSearch(userLocation.lat, userLocation.lng, newRadius);
    }
  };

  // Group nearby stores by rubro
  const storesByRubro: Record<string, (Store & { distance: number })[]> = {};
  nearbyStores.forEach((store) => {
    if (!storesByRubro[store.rubro]) {
      storesByRubro[store.rubro] = [];
    }
    storesByRubro[store.rubro].push(store);
  });
  const sortedRubros = Object.keys(storesByRubro).sort();

  const formatRadius = (km: number) => {
    if (km < 1) return `${Math.round(km * 1000)} m`;
    return km % 1 === 0 ? `${km} km` : `${km.toFixed(1)} km`;
  };

  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* Header with mini logo */}
      <header className="bg-white shadow-sm border-b border-green-100 px-4 py-3">
        <div className="max-w-lg mx-auto flex items-center gap-3">
          <button
            onClick={() => navigate(-1)}
            className="w-9 h-9 rounded-xl bg-green-50 hover:bg-green-100 flex items-center justify-center transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-green-700" />
          </button>
          <div className="w-10 h-10 rounded-lg overflow-hidden flex-shrink-0">
            <img
              src="/assets/localup-logo-icon.png"
              alt="Local Up"
              className="w-10 h-10 object-contain"
            />
          </div>
          <div className="flex items-center gap-2 ml-auto">
            <Radar className="w-4 h-4 text-green-600" />
            <span className="text-sm font-bold text-green-700">Radar · {cityName}</span>
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="flex-1 pb-16">
        <div className="max-w-lg mx-auto">
          {/* Radius Slider */}
          <div className="px-4 pt-4 pb-2">
            <div className="bg-green-50 rounded-xl p-3 border border-green-100">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-semibold text-green-700">Radio de búsqueda:</span>
                <span className="text-xs font-bold text-green-800 bg-green-200 px-2 py-0.5 rounded-full">
                  {formatRadius(radiusKm)}
                </span>
              </div>
              <input
                type="range"
                min={MIN_RADIUS}
                max={MAX_RADIUS}
                step={STEP}
                value={radiusKm}
                onChange={handleRadiusChange}
                className="w-full h-2 bg-green-200 rounded-full appearance-none cursor-pointer accent-green-600 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:h-5 [&::-webkit-slider-thumb]:bg-green-600 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:shadow-md [&::-webkit-slider-thumb]:cursor-pointer [&::-moz-range-thumb]:w-5 [&::-moz-range-thumb]:h-5 [&::-moz-range-thumb]:bg-green-600 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:shadow-md [&::-moz-range-thumb]:cursor-pointer"
              />
              <div className="flex justify-between w-full text-[10px] text-gray-400 mt-1">
                <span>100 m</span>
                <span>10 km</span>
                <span>25 km</span>
                <span>50 km</span>
              </div>
            </div>
          </div>

          {/* Loading State */}
          {loading && (
            <div className="flex flex-col items-center justify-center py-16">
              <Loader2 className="w-10 h-10 text-green-500 animate-spin mb-3" />
              <p className="text-sm text-gray-500">Buscando locales cercanos...</p>
            </div>
          )}

          {/* Error Message */}
          {mapError && !loading && (
            <div className="mx-4 mb-3 p-3 bg-yellow-50 border border-yellow-200 rounded-xl text-sm text-yellow-800">
              {mapError}
            </div>
          )}

          {/* Map */}
          {!loading && userLocation && (
            <>
              <div className="px-4 mb-3">
                <MapView
                  center={userLocation}
                  stores={nearbyStores}
                  radiusKm={radiusKm}
                  onSelectStore={(store) => navigate(`/store/${store.id}`)}
                />
              </div>

              {/* Results Summary */}
              <div className="px-4 mb-2">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-green-600" />
                  <span className="text-sm font-semibold text-green-800">
                    {nearbyStores.length} {nearbyStores.length === 1 ? "local" : "locales"} en {formatRadius(radiusKm)}
                  </span>
                </div>
              </div>

              {/* Store List by Rubro */}
              <div className="px-4">
                {sortedRubros.length === 0 ? (
                  <div className="text-center py-12">
                    <Radar className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                    <p className="text-gray-500 text-sm">
                      No se encontraron locales en un radio de {formatRadius(radiusKm)}
                    </p>
                    <p className="text-gray-400 text-xs mt-1">
                      Intenta aumentar el radio de búsqueda
                    </p>
                  </div>
                ) : (
                  <div className="bg-white rounded-2xl shadow-lg border border-green-100 overflow-hidden">
                    {sortedRubros.map((rubro) => (
                      <div key={rubro}>
                        <div className="px-4 py-2 bg-green-50 border-b border-green-100 sticky top-0 z-10">
                          <p className="text-xs font-bold text-green-800 uppercase tracking-wide">
                            {rubro} ({storesByRubro[rubro].length})
                          </p>
                        </div>
                        {storesByRubro[rubro].map((store) => (
                          <button
                            key={store.id}
                            onClick={() => navigate(`/store/${store.id}`)}
                            className="w-full text-left px-4 py-3 hover:bg-green-50 border-b border-gray-100 last:border-b-0 transition-colors flex items-center justify-between"
                          >
                            <div className="min-w-0 flex-1">
                              <p className="text-sm font-semibold text-gray-800 truncate">
                                {store.name}
                              </p>
                              <p className="text-xs text-gray-500 truncate">{store.address}</p>
                            </div>
                            <span className="text-xs text-green-600 font-medium ml-2 flex-shrink-0">
                              {store.distance < 1000
                                ? `${Math.round(store.distance)} m`
                                : `${(store.distance / 1000).toFixed(1)} km`}
                            </span>
                          </button>
                        ))}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </>
          )}
        </div>
      </main>

      {/* Ad Banner - ONLY apps, no offers */}
      <AdBanner showOffers={false} />
    </div>
  );
}

// Simple Map Component using OpenStreetMap iframe
function MapView({
  center,
  stores,
  radiusKm,
  onSelectStore,
}: {
  center: { lat: number; lng: number };
  stores: (Store & { distance: number })[];
  radiusKm: number;
  onSelectStore: (store: Store) => void;
}) {
  const bboxScale = Math.max(0.005, radiusKm * 0.005);
  const mapUrl = `https://www.openstreetmap.org/export/embed.html?bbox=${center.lng - bboxScale},${center.lat - bboxScale * 0.75},${center.lng + bboxScale},${center.lat + bboxScale * 0.75}&layer=mapnik&marker=${center.lat},${center.lng}`;

  return (
    <div className="relative rounded-2xl overflow-hidden shadow-lg border border-green-100">
      <iframe
        src={mapUrl}
        className="w-full h-52 border-0"
        title="Mapa de locales cercanos"
        loading="lazy"
      />
      {/* Overlay with store pins */}
      <div className="absolute bottom-2 left-2 right-2 flex gap-1 overflow-x-auto pb-1">
        {stores.slice(0, 5).map((store) => (
          <button
            key={store.id}
            onClick={() => onSelectStore(store)}
            className="flex-shrink-0 bg-white/95 backdrop-blur-sm px-2.5 py-1.5 rounded-lg shadow-md text-xs font-medium text-green-700 border border-green-200 hover:bg-green-50 transition-colors"
          >
            📍 {store.name}
          </button>
        ))}
      </div>
    </div>
  );
}