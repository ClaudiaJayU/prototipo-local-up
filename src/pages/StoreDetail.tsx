import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, MapPin, Phone, Mail, Globe, Tag, Truck } from "lucide-react";
import AppLinks from "@/components/AppLinks";
import AdBanner from "@/components/AdBanner";
import { getStoreById } from "@/data/stores";

const STORE_PHOTO = "https://mgx-backend-cdn.metadl.com/generate/images/1001087/2026-03-03/8fb4898a-84f8-432e-8835-d87e31332b5d.png";
const LOGO_PLACEHOLDER = "https://mgx-backend-cdn.metadl.com/generate/images/1001087/2026-03-04/83258341-e8bd-4aa5-8cf6-cdfc84a6a1e4.png";

export default function StoreDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const store = id ? getStoreById(id) : undefined;

  if (!store) {
    return (
      <div className="min-h-screen bg-white flex flex-col items-center justify-center p-6">
        <p className="text-gray-500 mb-4">Local no encontrado</p>
        <button
          onClick={() => navigate("/")}
          className="px-4 py-2 bg-green-600 text-white text-sm font-medium rounded-xl hover:bg-green-700 transition-colors"
        >
          Volver al inicio
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* Header - Mini logo (just icon, no name) */}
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
      <main className="flex-1 pb-20">
        <div className="max-w-lg mx-auto">
          {/* Store Photo */}
          <div className="relative w-full h-48 overflow-hidden">
            <img
              src={store.photo || STORE_PHOTO}
              alt={store.name}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
            <span
              className="absolute top-3 right-3 text-xs font-semibold px-3 py-1 rounded-full"
              style={{ backgroundColor: "rgba(255,255,255,0.9)", color: "#2F855A" }}
            >
              {store.rubro}
            </span>
          </div>

          {/* Store Info Card */}
          <div className="px-4 -mt-8 relative z-10">
            <div className="bg-white rounded-2xl shadow-lg border border-green-100 p-4">
              {/* Logo and Name */}
              <div className="flex items-center gap-3 mb-3">
                <div className="w-14 h-14 rounded-xl bg-green-50 border-2 border-green-200 flex items-center justify-center overflow-hidden flex-shrink-0">
                  <img
                    src={store.logo || LOGO_PLACEHOLDER}
                    alt={`Logo ${store.name}`}
                    className="w-10 h-10 object-contain"
                  />
                </div>
                <div className="min-w-0">
                  <h2
                    className="text-xl font-extrabold leading-tight"
                    style={{
                      background: "linear-gradient(135deg, #38A169, #276749)",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                      filter: "drop-shadow(0 1px 1px rgba(0,0,0,0.2))",
                    }}
                  >
                    {store.name}
                  </h2>
                  <p className="text-xs text-gray-500 mt-0.5">{store.description}</p>
                </div>
              </div>

              {/* Daily Offer Banner (if store has one) */}
              {store.dailyOffer && (
                <div className="mb-4 bg-gradient-to-r from-orange-50 to-amber-50 border border-orange-200 rounded-xl p-3">
                  <div className="flex items-center gap-2 mb-1.5">
                    <Tag className="w-4 h-4 text-orange-500" />
                    <span className="text-xs font-bold text-orange-600 uppercase tracking-wide">
                      Oferta del Día
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    {store.dailyOffer.image && (
                      <div className="w-14 h-14 rounded-lg overflow-hidden flex-shrink-0 border border-orange-200">
                        <img
                          src={store.dailyOffer.image}
                          alt={store.dailyOffer.title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    )}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="bg-orange-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                          {store.dailyOffer.discount}
                        </span>
                        <span className="text-sm font-semibold text-gray-800">
                          {store.dailyOffer.title}
                        </span>
                      </div>
                      <p className="text-xs text-gray-600 mt-0.5">
                        {store.dailyOffer.description}
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* Contact Info + Delivery Propio button */}
              <div className="space-y-2.5 mt-4">
                {store.website && (
                  <a
                    href={store.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 hover:bg-green-50 rounded-lg p-1 -m-1 transition-colors"
                  >
                    <div className="w-8 h-8 rounded-lg bg-green-50 flex items-center justify-center flex-shrink-0">
                      <Globe className="w-4 h-4 text-green-600" />
                    </div>
                    <span className="text-sm text-green-600 font-medium truncate">
                      {store.website}
                    </span>
                  </a>
                )}

                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-green-50 flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-4 h-4 text-green-600" />
                  </div>
                  <span className="text-sm text-gray-700 font-medium">{store.address}</span>
                </div>

                <a
                  href={`tel:${store.phone.replace(/\s/g, "")}`}
                  className="flex items-center gap-3 hover:bg-green-50 rounded-lg p-1 -m-1 transition-colors"
                >
                  <div className="w-8 h-8 rounded-lg bg-green-50 flex items-center justify-center flex-shrink-0">
                    <Phone className="w-4 h-4 text-green-600" />
                  </div>
                  <span className="text-sm text-gray-700 font-medium">{store.phone}</span>
                </a>

                <a
                  href={`mailto:${store.email}`}
                  className="flex items-center gap-3 hover:bg-green-50 rounded-lg p-1 -m-1 transition-colors"
                >
                  <div className="w-8 h-8 rounded-lg bg-green-50 flex items-center justify-center flex-shrink-0">
                    <Mail className="w-4 h-4 text-green-600" />
                  </div>
                  <span className="text-sm text-gray-700 font-medium">{store.email}</span>
                </a>

                {/* Delivery Propio Button - next to store contact info */}
                <button
                  onClick={() => {
                    if (store.whatsapp) {
                      window.open(
                        `https://wa.me/${store.whatsapp}?text=Hola%20${encodeURIComponent(store.name)}%2C%20quiero%20pedir%20delivery`,
                        "_blank"
                      );
                    }
                  }}
                  className="flex items-center gap-3 w-full bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white rounded-xl p-3 transition-all shadow-sm hover:shadow-md"
                >
                  <div className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center flex-shrink-0">
                    <Truck className="w-4 h-4 text-white" />
                  </div>
                  <div className="text-left">
                    <span className="text-sm font-semibold">Delivery Propio</span>
                    <p className="text-[10px] text-white/80">Pedir directamente al local</p>
                  </div>
                </button>
              </div>
            </div>
          </div>

          {/* App Links Section */}
          <div className="px-4 mt-4">
            <div className="bg-white rounded-2xl shadow-lg border border-green-100 p-4">
              <AppLinks store={store} />
            </div>
          </div>
        </div>
      </main>

      {/* Ad Banner - ONLY apps, no offers */}
      <AdBanner showOffers={false} />
    </div>
  );
}