import { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { ExternalLink, Tag, ShoppingBag } from "lucide-react";
import { AD_APPS, stores, type Store } from "@/data/stores";

interface AdBannerProps {
  selectedCityName?: string;
  showOffers?: boolean;
}

export default function AdBanner({ selectedCityName = "Puerto Montt", showOffers = false }: AdBannerProps) {
  const storesWithOffers = stores.filter((s) => s.dailyOffer);

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40">
      {/* Daily Offers Marquee - ONLY on homepage */}
      {showOffers && storesWithOffers.length > 0 && (
        <OffersMarquee stores={storesWithOffers} cityName={selectedCityName} />
      )}

      {/* Apps Marquee - on ALL pages */}
      <AppsMarquee />
    </div>
  );
}

// ─── Offers Marquee (10s per item, clickable → /offers) ──────────────────────
function OffersMarquee({ stores: offerStores, cityName }: { stores: Store[]; cityName: string }) {
  const navigate = useNavigate();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [animState, setAnimState] = useState<"enter" | "hold" | "exit">("enter");

  const totalOffers = offerStores.length;

  const advanceOffer = useCallback(() => {
    setAnimState("exit");
    setTimeout(() => {
      setCurrentIndex((prev) => (prev + 1) % totalOffers);
      setAnimState("enter");
      setTimeout(() => {
        setAnimState("hold");
      }, 600);
    }, 600);
  }, [totalOffers]);

  useEffect(() => {
    const enterTimer = setTimeout(() => {
      setAnimState("hold");
    }, 600);
    return () => clearTimeout(enterTimer);
  }, []);

  useEffect(() => {
    if (animState !== "hold") return;
    const holdTimer = setTimeout(() => {
      advanceOffer();
    }, 10000);
    return () => clearTimeout(holdTimer);
  }, [animState, advanceOffer]);

  const store = offerStores[currentIndex];
  const offer = store.dailyOffer;
  if (!offer) return null;

  const getTransformStyle = () => {
    switch (animState) {
      case "enter":
        return "translate-x-full opacity-0";
      case "hold":
        return "translate-x-0 opacity-100";
      case "exit":
        return "-translate-x-full opacity-0";
    }
  };

  return (
    <button
      onClick={() => navigate("/offers")}
      className="block w-full bg-gradient-to-r from-orange-500 via-amber-500 to-orange-500 overflow-hidden relative text-left"
    >
      <div className="flex items-center px-3 py-2.5">
        <div className="flex items-center gap-1.5 flex-shrink-0 mr-3">
          <Tag className="w-4 h-4 text-white" />
          <span className="text-[11px] font-bold text-white uppercase tracking-wider whitespace-nowrap">
            🔥 Ofertas · {cityName}
          </span>
        </div>
        <div className="flex-1 overflow-hidden relative h-9 flex items-center">
          <div
            className={`absolute inset-0 flex items-center transition-all duration-500 ease-in-out ${getTransformStyle()}`}
          >
            <div className="flex items-center gap-2.5 whitespace-nowrap">
              {offer.image && (
                <div className="flex-shrink-0 w-7 h-7 rounded-md overflow-hidden border border-white/30">
                  <img src={offer.image} alt={offer.title} className="w-full h-full object-cover" />
                </div>
              )}
              <span className="bg-white/30 text-white text-[10px] font-extrabold px-1.5 py-0.5 rounded flex-shrink-0">
                {offer.discount}
              </span>
              <span className="text-white text-sm font-bold truncate">{store.name}</span>
            </div>
          </div>
        </div>
        <div className="flex gap-1 flex-shrink-0 ml-2">
          {offerStores.map((_, idx) => (
            <div
              key={idx}
              className={`w-1.5 h-1.5 rounded-full transition-all ${
                idx === currentIndex ? "bg-white scale-125" : "bg-white/30"
              }`}
            />
          ))}
        </div>
      </div>
      <div className="h-[2px] bg-white/20">
        <div
          className="h-full bg-white/60 transition-all ease-linear"
          style={{
            width: animState === "hold" ? "100%" : "0%",
            transitionDuration: animState === "hold" ? "10000ms" : "0ms",
          }}
        />
      </div>
    </button>
  );
}

// ─── Apps Marquee (7s per item, clickable → /apps) ───────────────────────────
function AppsMarquee() {
  const navigate = useNavigate();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [animState, setAnimState] = useState<"enter" | "hold" | "exit">("enter");

  const totalApps = AD_APPS.length;

  const advanceApp = useCallback(() => {
    setAnimState("exit");
    setTimeout(() => {
      setCurrentIndex((prev) => (prev + 1) % totalApps);
      setAnimState("enter");
      setTimeout(() => {
        setAnimState("hold");
      }, 600);
    }, 600);
  }, [totalApps]);

  useEffect(() => {
    const enterTimer = setTimeout(() => {
      setAnimState("hold");
    }, 600);
    return () => clearTimeout(enterTimer);
  }, []);

  useEffect(() => {
    if (animState !== "hold") return;
    const holdTimer = setTimeout(() => {
      advanceApp();
    }, 7000);
    return () => clearTimeout(holdTimer);
  }, [animState, advanceApp]);

  const app = AD_APPS[currentIndex];

  const getTransformStyle = () => {
    switch (animState) {
      case "enter":
        return "translate-x-full opacity-0";
      case "hold":
        return "translate-x-0 opacity-100";
      case "exit":
        return "-translate-x-full opacity-0";
    }
  };

  return (
    <button
      onClick={() => navigate("/apps")}
      className="block w-full bg-gradient-to-r from-green-700 via-green-600 to-green-700 overflow-hidden relative text-left"
    >
      <div className="flex items-center px-3 py-2.5">
        <div className="flex items-center gap-1.5 flex-shrink-0 mr-3">
          <ShoppingBag className="w-4 h-4 text-white" />
          <span className="text-[11px] font-bold text-white uppercase tracking-wider whitespace-nowrap">
            📱 Apps Chilenas
          </span>
        </div>
        <div className="flex-1 overflow-hidden relative h-9 flex items-center">
          <div
            className={`absolute inset-0 flex items-center transition-all duration-500 ease-in-out ${getTransformStyle()}`}
          >
            <div className="flex items-center gap-2.5 whitespace-nowrap">
              <span className="text-2xl">{app.icon}</span>
              <span className="text-white text-base font-semibold">{app.name}</span>
              <ExternalLink className="w-3.5 h-3.5 text-white/70" />
            </div>
          </div>
        </div>
        <div className="flex gap-1 flex-shrink-0 ml-2">
          {AD_APPS.map((_, idx) => (
            <div
              key={idx}
              className={`w-1.5 h-1.5 rounded-full transition-all ${
                idx === currentIndex ? "bg-white scale-125" : "bg-white/30"
              }`}
            />
          ))}
        </div>
      </div>
      <div className="h-[2px] bg-white/20">
        <div
          className="h-full bg-white/60 transition-all ease-linear"
          style={{
            width: animState === "hold" ? "100%" : "0%",
            transitionDuration: animState === "hold" ? "7000ms" : "0ms",
          }}
        />
      </div>
    </button>
  );
}