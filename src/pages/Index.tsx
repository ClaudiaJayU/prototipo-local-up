import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Radar, ChevronDown, X, Store as StoreIcon } from "lucide-react";
import SearchBar from "@/components/SearchBar";
import AdBanner from "@/components/AdBanner";
import { type Store } from "@/data/stores";
import { searchCities, type City } from "@/data/cities";

const MIN_RADIUS = 0.1;
const MAX_RADIUS = 50;
const STEP = 0.1;

// Default city where the user is located (Puerto Montt for demo)
const DEFAULT_CITY = "Puerto Montt";

export default function HomePage() {
  const navigate = useNavigate();
  const [radiusKm, setRadiusKm] = useState(5);

  // City selector state
  const [selectedCity, setSelectedCity] = useState<City | null>({
    name: "Puerto Montt",
    province: "Llanquihue",
    region: "Los Lagos",
    lat: -41.4693,
    lng: -72.9424,
  });
  const [cityQuery, setCityQuery] = useState("");
  const [showCityDropdown, setShowCityDropdown] = useState(false);
  const [citySuggestions, setCitySuggestions] = useState<City[]>([]);
  const cityInputRef = useRef<HTMLInputElement>(null);
  const cityDropdownRef = useRef<HTMLDivElement>(null);

  // Detect if user's current location matches selected city
  const [userCity, setUserCity] = useState<string>(DEFAULT_CITY);
  const isLocalCity = selectedCity ? selectedCity.name.toLowerCase() === userCity.toLowerCase() : false;

  // Try to detect user's actual city via geolocation
  useEffect(() => {
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          // Check proximity to known cities
          const allCities = searchCities("");
          let closestCity = DEFAULT_CITY;
          let minDist = Infinity;
          allCities.forEach((c) => {
            const d = Math.sqrt(
              Math.pow(c.lat - position.coords.latitude, 2) +
              Math.pow(c.lng - position.coords.longitude, 2)
            );
            if (d < minDist) {
              minDist = d;
              closestCity = c.name;
            }
          });
          setUserCity(closestCity);
        },
        () => {
          // Fallback: keep default
        },
        { enableHighAccuracy: false, timeout: 5000 }
      );
    }
  }, []);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        cityDropdownRef.current &&
        !cityDropdownRef.current.contains(e.target as Node) &&
        cityInputRef.current &&
        !cityInputRef.current.contains(e.target as Node)
      ) {
        setShowCityDropdown(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Search cities as user types - show all on empty query
  useEffect(() => {
    if (cityQuery.trim().length > 0) {
      const results = searchCities(cityQuery);
      setCitySuggestions(results.slice(0, 20));
    } else {
      const results = searchCities("");
      setCitySuggestions(results.slice(0, 20));
    }
  }, [cityQuery]);

  const handleCitySelect = (city: City) => {
    setSelectedCity(city);
    setCityQuery("");
    setShowCityDropdown(false);
  };

  const handleClearCity = (e: React.MouseEvent) => {
    e.stopPropagation();
    setSelectedCity(null);
    setCityQuery("");
    setShowCityDropdown(true);
    setTimeout(() => cityInputRef.current?.focus(), 50);
  };

  const handleSearch = (query: string) => {
    if (!selectedCity) return;
    navigate(`/results?q=${encodeURIComponent(query)}&city=${encodeURIComponent(selectedCity.name)}`);
  };

  const handleSelectStore = (store: Store) => {
    navigate(`/store/${store.id}`);
  };

  const handleRadar = () => {
    if (!isLocalCity || !selectedCity) return;
    navigate(
      `/radar?city=${encodeURIComponent(selectedCity.name)}&lat=${selectedCity.lat}&lng=${selectedCity.lng}&radius=${radiusKm}`
    );
  };

  const handleRadiusSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setRadiusKm(parseFloat(e.target.value));
  };

  const formatRadius = (km: number) => {
    if (km < 1) return `${Math.round(km * 1000)} m`;
    return km % 1 === 0 ? `${km} km` : `${km.toFixed(1)} km`;
  };

  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* Header - Big prominent logo + City selector */}
      <header className="bg-gradient-to-b from-green-50 to-white shadow-sm border-b border-green-100 px-4 py-4">
        <div className="max-w-lg mx-auto flex flex-col items-center justify-center">
          <div className="relative">
            <div className="absolute -inset-2 bg-gradient-to-br from-green-400/30 to-green-600/20 rounded-2xl blur-lg" />
            <img
              src="/assets/localup-logo.jpeg"
              alt="Local Up"
              className="relative w-20 h-20 rounded-2xl object-contain shadow-xl border-2 border-green-200"
            />
          </div>
          <p className="mt-2 text-xs font-semibold text-green-700 tracking-wider uppercase">
            Comercio Local
          </p>
          <p className="text-xs font-semibold text-green-600 tracking-wider uppercase">
            en:
          </p>

          {/* City Selector */}
          <div className="relative mt-1.5 w-full max-w-xs mx-auto">
            <div className="relative flex items-center justify-center">
              <input
                ref={cityInputRef}
                type="text"
                value={cityQuery}
                onChange={(e) => setCityQuery(e.target.value)}
                onFocus={() => {
                  setShowCityDropdown(true);
                }}
                placeholder={selectedCity ? selectedCity.name : "Selecciona tu ciudad"}
                className={`w-full px-10 py-2 text-sm text-center font-semibold bg-white border-2 rounded-xl focus:outline-none focus:border-green-500 focus:ring-2 focus:ring-green-200 transition-all ${
                  selectedCity
                    ? "text-green-800 border-green-300 placeholder:text-green-700 placeholder:font-semibold"
                    : "text-green-800 border-green-300 placeholder:text-gray-400 placeholder:font-normal"
                }`}
              />
              {/* Right side: X to clear selected city, or ChevronDown to toggle */}
              <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-1">
                {selectedCity && (
                  <button
                    onClick={handleClearCity}
                    className="w-6 h-6 rounded-full bg-gray-200 hover:bg-gray-300 flex items-center justify-center transition-colors"
                    aria-label="Borrar ciudad seleccionada"
                  >
                    <X className="w-3.5 h-3.5 text-gray-600" />
                  </button>
                )}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    if (showCityDropdown) {
                      setShowCityDropdown(false);
                    } else {
                      setShowCityDropdown(true);
                      cityInputRef.current?.focus();
                    }
                  }}
                  className="w-6 h-6 flex items-center justify-center transition-transform"
                  aria-label={showCityDropdown ? "Cerrar listado de ciudades" : "Abrir listado de ciudades"}
                >
                  <ChevronDown
                    className={`w-4 h-4 text-green-500 transition-transform duration-200 ${showCityDropdown ? "rotate-180" : ""}`}
                  />
                </button>
              </div>
            </div>

            {/* City Dropdown */}
            {showCityDropdown && citySuggestions.length > 0 && (
              <div
                ref={cityDropdownRef}
                className="absolute z-50 mt-1 w-full bg-white border border-green-200 rounded-xl shadow-xl max-h-60 overflow-y-auto"
              >
                {citySuggestions.map((city, idx) => (
                  <button
                    key={`${city.name}-${city.province}-${idx}`}
                    onClick={() => handleCitySelect(city)}
                    className="w-full text-left px-3 py-2.5 hover:bg-green-50 border-b border-gray-100 last:border-b-0 transition-colors"
                  >
                    <p className="text-sm font-semibold text-gray-800">{city.name}</p>
                    <p className="text-[10px] text-gray-500">
                      {city.province} · {city.region}
                    </p>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 pb-28">
        {/* Search Section */}
        <div
          className="relative px-4 pt-6 pb-6"
          style={{
            background: `linear-gradient(180deg, rgba(255,255,255,0.95) 0%, rgba(240,255,244,0.9) 100%), url('https://mgx-backend-cdn.metadl.com/generate/images/1001087/2026-03-03/5b939a3c-5932-472d-a9d5-27f8d0b37455.png')`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            minHeight: "25vh",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
          }}
        >
          <div className="text-center mb-5">
            <h2
              className="text-lg font-bold mb-1"
              style={{
                color: "#2F855A",
                textShadow: "0 1px 2px rgba(0,0,0,0.15)",
              }}
            >
              Encuentra comercio local cerca de ti
            </h2>
            <p className="text-sm text-gray-500">
              Busca por nombre o rubro en <span className="font-semibold text-green-600">{selectedCity ? selectedCity.name : "tu ciudad"}</span>
            </p>
          </div>

          <SearchBar
            onSearch={handleSearch}
            onSelectStore={handleSelectStore}
            selectedCity={selectedCity ? selectedCity.name : ""}
          />

          {/* Radar Section */}
          <div className="flex flex-col items-center mt-5 gap-3">
            {/* Radius Slider */}
            <div className={`w-full max-w-xs flex flex-col items-center gap-1.5 transition-opacity ${!isLocalCity ? "opacity-40" : ""}`}>
              <div className="flex items-center justify-between w-full">
                <span className="text-xs font-semibold text-green-700">Radio:</span>
                <span className="text-xs font-bold text-green-800 bg-green-100 px-2 py-0.5 rounded-full">
                  {formatRadius(radiusKm)}
                </span>
              </div>
              <input
                type="range"
                min={MIN_RADIUS}
                max={MAX_RADIUS}
                step={STEP}
                value={radiusKm}
                onChange={handleRadiusSliderChange}
                disabled={!isLocalCity}
                className="w-full h-2 bg-green-200 rounded-full appearance-none cursor-pointer accent-green-600 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:h-5 [&::-webkit-slider-thumb]:bg-green-600 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:shadow-md [&::-webkit-slider-thumb]:cursor-pointer [&::-moz-range-thumb]:w-5 [&::-moz-range-thumb]:h-5 [&::-moz-range-thumb]:bg-green-600 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:shadow-md [&::-moz-range-thumb]:cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
              />
              <div className="flex justify-between w-full text-[10px] text-gray-400">
                <span>100 m</span>
                <span>10 km</span>
                <span>25 km</span>
                <span>50 km</span>
              </div>
            </div>

            {/* Radar Button - green when local, gray when not */}
            <button
              onClick={handleRadar}
              disabled={!isLocalCity}
              className={`flex items-center gap-2 px-6 py-3 font-semibold rounded-full shadow-lg transition-all ${
                isLocalCity
                  ? "bg-green-600 hover:bg-green-700 text-white hover:scale-105 active:scale-95"
                  : "bg-gray-400 text-gray-200 cursor-not-allowed"
              }`}
            >
              <Radar className="w-5 h-5" />
              <span>Radar</span>
            </button>
            {!isLocalCity && (
              <p className="text-[10px] text-gray-400 text-center max-w-xs">
                El radar solo está disponible cuando te encuentras en la ciudad seleccionada
              </p>
            )}

            {/* Publica en Local Up Button - inverted colors */}
            <button
              onClick={() => navigate("/locatarios")}
              className="flex items-center gap-2 px-6 py-3 font-semibold rounded-full shadow-lg transition-all bg-white hover:bg-green-50 text-green-600 border-2 border-green-600 hover:scale-105 active:scale-95"
            >
              <StoreIcon className="w-5 h-5" />
              <span>Publica en Local Up</span>
            </button>
          </div>
        </div>
      </main>

      {/* Ad Banner - with offers only on homepage */}
      <AdBanner selectedCityName={selectedCity ? selectedCity.name : ""} showOffers={true} />
    </div>
  );
}