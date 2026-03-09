import { useState, useRef, useEffect } from "react";
import { Search, X, SlidersHorizontal } from "lucide-react";
import { stores, RUBROS, type Store } from "@/data/stores";

interface SearchBarProps {
  onSearch: (query: string) => void;
  onSelectStore: (store: Store) => void;
  selectedCity?: string;
}

export default function SearchBar({ onSearch, onSelectStore, selectedCity }: SearchBarProps) {
  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState<Store[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [showFilter, setShowFilter] = useState(false);
  const [pendingStore, setPendingStore] = useState<Store | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        setShowSuggestions(false);
        setShowFilter(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Filter stores by selected city
  const cityStores = selectedCity
    ? stores.filter((s) => s.city.toLowerCase() === selectedCity.toLowerCase())
    : stores;

  const handleInputChange = (value: string) => {
    setQuery(value);
    setPendingStore(null);
    if (value.trim().length > 0) {
      const q = value.toLowerCase();
      const filtered = cityStores
        .filter(
          (s) =>
            s.name.toLowerCase().includes(q) ||
            s.rubro.toLowerCase().includes(q)
        )
        .slice(0, 6);
      setSuggestions(filtered);
      setShowSuggestions(true);
    } else {
      setSuggestions([]);
      setShowSuggestions(false);
    }
  };

  const handleClear = () => {
    setQuery("");
    setPendingStore(null);
    setSuggestions([]);
    setShowSuggestions(false);
    inputRef.current?.focus();
  };

  const handleSelectSuggestion = (store: Store) => {
    setQuery(store.name);
    setPendingStore(store);
    setShowSuggestions(false);
    // Only fill the search bar name, do NOT navigate yet
  };

  const handleSearch = () => {
    setShowSuggestions(false);
    // If user selected a specific store from suggestions, navigate to that store
    if (pendingStore && query.trim().toLowerCase() === pendingStore.name.toLowerCase()) {
      onSelectStore(pendingStore);
      setPendingStore(null);
      return;
    }
    // Otherwise do a general text search
    setPendingStore(null);
    if (query.trim()) {
      onSearch(query.trim());
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };

  // When selecting a rubro from the filter, search within city
  const handleFilterSelect = (rubro: string) => {
    setShowFilter(false);
    setQuery(rubro);
    // Show filtered results immediately
    const filtered = cityStores
      .filter((s) => s.rubro.toLowerCase() === rubro.toLowerCase())
      .slice(0, 6);
    setSuggestions(filtered);
    setShowSuggestions(true);
    inputRef.current?.focus();
  };

  // Count stores per rubro in the selected city
  const rubroCounts: Record<string, number> = {};
  RUBROS.forEach((r) => {
    rubroCounts[r] = cityStores.filter((s) => s.rubro === r).length;
  });

  return (
    <div ref={wrapperRef} className="w-full max-w-md mx-auto relative">
      <div className="flex items-center gap-2">
        {/* Filter Button */}
        <button
          onClick={() => {
            setShowFilter(!showFilter);
            setShowSuggestions(false);
          }}
          className="flex-shrink-0 w-11 h-11 rounded-xl bg-green-600 hover:bg-green-700 text-white flex items-center justify-center transition-colors shadow-md"
          aria-label="Filtrar por rubro"
        >
          <SlidersHorizontal className="w-5 h-5" />
        </button>

        {/* Search Input */}
        <div className="flex-1 relative flex items-center bg-white border-2 border-green-400 rounded-xl shadow-md focus-within:border-green-600 transition-colors">
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => handleInputChange(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={selectedCity ? `Buscar en ${selectedCity}...` : "Buscar local o rubro..."}
            className="flex-1 px-4 py-2.5 bg-transparent outline-none text-gray-800 placeholder:text-gray-400 text-sm"
          />
          {query && (
            <button
              onClick={handleClear}
              className="p-1.5 mr-1 text-gray-400 hover:text-gray-600 transition-colors"
              aria-label="Limpiar búsqueda"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <button
            onClick={handleSearch}
            className="flex-shrink-0 px-4 py-2.5 bg-green-600 hover:bg-green-700 text-white rounded-r-xl transition-colors"
            aria-label="Buscar"
          >
            <Search className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Suggestions Dropdown */}
      {showSuggestions && suggestions.length > 0 && (
        <div className="absolute left-14 right-0 top-full mt-1 bg-white border border-green-200 rounded-xl shadow-lg z-50 overflow-hidden">
          {suggestions.map((store) => (
            <button
              key={store.id}
              onClick={() => handleSelectSuggestion(store)}
              className="w-full text-left px-4 py-3 hover:bg-green-50 border-b border-gray-100 last:border-b-0 transition-colors"
            >
              <p className="text-sm font-semibold text-gray-800">{store.name}</p>
              <p className="text-xs text-green-600">
                {store.rubro} · {store.address}
              </p>
            </button>
          ))}
        </div>
      )}

      {/* Filter Dropdown - shows rubro counts for selected city */}
      {showFilter && (
        <div className="absolute left-0 right-0 top-full mt-1 bg-white border border-green-200 rounded-xl shadow-lg z-50 overflow-hidden">
          <div className="px-4 py-2 bg-green-50 border-b border-green-200">
            <p className="text-sm font-bold text-green-800">
              Filtrar por Rubro {selectedCity ? `en ${selectedCity}` : ""}
            </p>
          </div>
          <div className="max-h-64 overflow-y-auto">
            {RUBROS.map((rubro) => {
              const count = rubroCounts[rubro] || 0;
              return (
                <button
                  key={rubro}
                  onClick={() => handleFilterSelect(rubro)}
                  className={`w-full text-left px-4 py-3 border-b border-gray-100 last:border-b-0 transition-colors flex items-center justify-between ${
                    count > 0 ? "hover:bg-green-50" : "opacity-50 cursor-not-allowed"
                  }`}
                  disabled={count === 0}
                >
                  <p className="text-sm text-gray-800 font-medium">{rubro}</p>
                  <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${
                    count > 0 ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-400"
                  }`}>
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}