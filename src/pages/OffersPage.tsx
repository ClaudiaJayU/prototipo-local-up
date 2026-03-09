import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Tag, MapPin } from "lucide-react";
import { stores, getDistance, type Store } from "@/data/stores";

export default function OffersPage() {
  const navigate = useNavigate();
  const [userLocation, setUserLocation] = useState<{ lat: number; lng: number } | null>(null);

  useEffect(() => {
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        (pos) => setUserLocation({ lat: pos.coords.latitude, lng: pos.coords.longitude }),
        () => setUserLocation({ lat: -41.4693, lng: -72.9424 }),
        { enableHighAccuracy: true, timeout: 5000 }
      );
    } else {
      setUserLocation({ lat: -41.4693, lng: -72.9424 });
    }
  }, []);

  // Filter stores with offers and sort by distance
  const storesWithOffers = stores.filter((s) => s.dailyOffer);

  const sortedOffers = userLocation
    ? storesWithOffers
        .map((s) => ({
          ...s,
          dist: getDistance(userLocation.lat, userLocation.lng, s.lat, s.lng),
        }))
        .sort((a, b) => a.dist - b.dist)
    : storesWithOffers.map((s) => ({ ...s, dist: undefined as number | undefined }));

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
        </div>
      </header>

      {/* Content */}
      <main className="flex-1 pb-20 px-4 pt-4">
        <div className="max-w-lg mx-auto">
          <div className="flex items-center gap-2 mb-4">
            <Tag className="w-5 h-5 text-orange-500" />
            <h2
              className="text-lg font-bold"
              style={{ color: "#2F855A", textShadow: "0 1px 1px rgba(0,0,0,0.15)" }}
            >
              Ofertas del Día
            </h2>
          </div>

          <p className="text-sm text-gray-500 mb-5">
            Las mejores ofertas de comercios locales, ordenadas por cercanía.
          </p>

          {sortedOffers.length === 0 ? (
            <div className="text-center py-12">
              <Tag className="w-12 h-12 text-gray-300 mx-auto mb-3" />
              <p className="text-gray-500 text-sm">No hay ofertas disponibles hoy</p>
            </div>
          ) : (
            <div className="space-y-3">
              {sortedOffers.map((store) => {
                const offer = store.dailyOffer!;
                return (
                  <button
                    key={store.id}
                    onClick={() => navigate(`/store/${store.id}`)}
                    className="w-full text-left bg-white border border-orange-100 rounded-2xl shadow-sm hover:shadow-md hover:border-orange-300 transition-all overflow-hidden group"
                  >
                    <div className="flex">
                      {/* Offer Image */}
                      {offer.image && (
                        <div className="w-28 h-28 flex-shrink-0 overflow-hidden">
                          <img
                            src={offer.image}
                            alt={offer.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                          />
                        </div>
                      )}

                      {/* Offer Info */}
                      <div className="flex-1 p-3 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="text-sm font-bold text-gray-800 truncate">
                            {store.name}
                          </h3>
                          <span className="bg-orange-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full flex-shrink-0">
                            {offer.discount}
                          </span>
                        </div>

                        <p className="text-xs font-semibold text-orange-600 mt-1">
                          {offer.title}
                        </p>
                        <p className="text-xs text-gray-500 mt-0.5 truncate">
                          {offer.description}
                        </p>

                        <div className="flex items-center gap-2 mt-2">
                          <div className="flex items-center gap-1 text-xs text-gray-400">
                            <MapPin className="w-3 h-3" />
                            <span className="truncate">{store.address}</span>
                          </div>
                          {store.dist != null && (
                            <span className="text-[10px] font-semibold text-green-600 flex-shrink-0">
                              {store.dist < 1000
                                ? `${Math.round(store.dist)} m`
                                : `${(store.dist / 1000).toFixed(1)} km`}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          )}

          <p className="text-center text-xs text-gray-400 mt-4">
            {sortedOffers.length} {sortedOffers.length === 1 ? "oferta disponible" : "ofertas disponibles"}
            {userLocation && " · Ordenadas por cercanía"}
          </p>
        </div>
      </main>
    </div>
  );
}