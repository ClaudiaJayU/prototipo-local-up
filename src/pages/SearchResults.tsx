import { useState, useEffect } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { ArrowLeft, MapPin, Phone, Store as StoreIcon } from "lucide-react";
import AdBanner from "@/components/AdBanner";
import { searchStores, getStoresByRubro, getDistance, type Store } from "@/data/stores";

const STORE_PHOTO = "https://mgx-backend-cdn.metadl.com/generate/images/1001087/2026-03-03/8fb4898a-84f8-432e-8835-d87e31332b5d.png";

export default function SearchResults() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const query = searchParams.get("q") || "";
  const rubro = searchParams.get("rubro") || "";
  const city = searchParams.get("city") || "";
  const [userLocation, setUserLocation] = useState<{ lat: number; lng: number } | null>(null);

  useEffect(() => {
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          setUserLocation({ lat: pos.coords.latitude, lng: pos.coords.longitude });
        },
        () => {
          setUserLocation({ lat: -41.4693, lng: -72.9424 });
        },
        { enableHighAccuracy: true, timeout: 5000 }
      );
    } else {
      setUserLocation({ lat: -41.4693, lng: -72.9424 });
    }
  }, []);

  let baseResults: Store[] = [];
  let title = "";

  if (rubro) {
    baseResults = getStoresByRubro(rubro, city || undefined);
    title = city ? `${rubro} en ${city}` : rubro;
  } else if (query) {
    baseResults = searchStores(query, city || undefined);
    title = city ? `"${query}" en ${city}` : `Resultados para "${query}"`;
  }

  const results = userLocation
    ? baseResults
        .map((s) => ({
          ...s,
          dist: getDistance(userLocation.lat, userLocation.lng, s.lat, s.lng),
        }))
        .sort((a, b) => a.dist - b.dist)
    : baseResults.map((s) => ({ ...s, dist: undefined as number | undefined }));

  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* Header - Mini logo (just icon, no name) */}
      <header className="bg-white shadow-sm border-b border-green-100 px-4 py-3">
        <div className="max-w-lg mx-auto flex items-center gap-3">
          <button
            onClick={() => navigate("/")}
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
          {city && (
            <span className="text-xs font-semibold text-green-600 ml-auto">
              📍 {city}
            </span>
          )}
        </div>
      </header>

      {/* Content */}
      <main className="flex-1 pb-16 px-4 pt-4">
        <div className="max-w-lg mx-auto">
          <h2
            className="text-base font-bold mb-4"
            style={{
              color: "#2F855A",
              textShadow: "0 1px 1px rgba(0,0,0,0.15)",
            }}
          >
            {title}
          </h2>

          {results.length === 0 ? (
            <div className="text-center py-12">
              <StoreIcon className="w-12 h-12 text-gray-300 mx-auto mb-3" />
              <p className="text-gray-500 text-sm">
                No se encontraron resultados{city ? ` en ${city}` : ""}
              </p>
              <button
                onClick={() => navigate("/")}
                className="mt-4 px-4 py-2 bg-green-600 text-white text-sm font-medium rounded-xl hover:bg-green-700 transition-colors"
              >
                Volver al inicio
              </button>
            </div>
          ) : (
            <div className="space-y-3">
              {results.map((store) => (
                <button
                  key={store.id}
                  onClick={() => navigate(`/store/${store.id}`)}
                  className="w-full text-left bg-white border border-green-100 rounded-2xl shadow-sm hover:shadow-md hover:border-green-300 transition-all overflow-hidden group"
                >
                  <div className="flex">
                    <div className="w-24 h-24 flex-shrink-0 overflow-hidden">
                      <img
                        src={store.photo || STORE_PHOTO}
                        alt={store.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                      />
                    </div>
                    <div className="flex-1 p-3 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="text-sm font-bold text-gray-800 truncate">
                          {store.name}
                        </h3>
                        {store.dist != null && (
                          <span className="text-[10px] font-semibold text-green-600 flex-shrink-0">
                            {store.dist < 1000
                              ? `${Math.round(store.dist)} m`
                              : `${(store.dist / 1000).toFixed(1)} km`}
                          </span>
                        )}
                      </div>
                      <span
                        className="inline-block text-[10px] font-semibold px-2 py-0.5 rounded-full mt-1"
                        style={{ backgroundColor: "#F0FFF4", color: "#2F855A" }}
                      >
                        {store.rubro}
                      </span>
                      <div className="flex items-center gap-1 mt-1.5 text-xs text-gray-500">
                        <MapPin className="w-3 h-3 flex-shrink-0" />
                        <span className="truncate">{store.address}</span>
                      </div>
                      <div className="flex items-center gap-1 mt-0.5 text-xs text-gray-500">
                        <Phone className="w-3 h-3 flex-shrink-0" />
                        <span>{store.phone}</span>
                      </div>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          )}

          <p className="text-center text-xs text-gray-400 mt-4">
            {results.length} {results.length === 1 ? "local encontrado" : "locales encontrados"}
            {city ? ` en ${city}` : ""}
            {userLocation && " · Ordenados por cercanía"}
          </p>
        </div>
      </main>

      {/* Ad Banner - ONLY apps, no offers */}
      <AdBanner showOffers={false} />
    </div>
  );
}