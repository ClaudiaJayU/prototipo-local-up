import { useNavigate } from "react-router-dom";
import { ArrowLeft, ExternalLink, Smartphone } from "lucide-react";
import { AD_APPS } from "@/data/stores";

// Extended app data with store links
const APPS_WITH_LINKS = AD_APPS.map((app) => ({
  ...app,
  description: getAppDescription(app.name),
  androidUrl: getAndroidUrl(app.name),
  iosUrl: getIosUrl(app.name),
}));

function getAppDescription(name: string): string {
  const descriptions: Record<string, string> = {
    Cornershop: "Supermercado a domicilio. Compra en tus tiendas favoritas.",
    Fintual: "Inversiones simples y transparentes para todos.",
    NotCo: "Alimentos del futuro basados en plantas con IA.",
    Betterfly: "Bienestar, protección y donaciones sociales.",
    Bsale: "Sistema de ventas y facturación electrónica.",
    Cumplo: "Financiamiento colaborativo para empresas.",
    Chileautos: "Compra y vende autos nuevos y usados en Chile.",
    Yapo: "Compra y vende de todo cerca de ti.",
  };
  return descriptions[name] || "App chilena destacada.";
}

function getAndroidUrl(name: string): string {
  const urls: Record<string, string> = {
    Cornershop: "https://play.google.com/store/apps/details?id=com.cornershopapp.cornershop",
    Fintual: "https://play.google.com/store/apps/details?id=com.fintual.fintual",
    NotCo: "https://play.google.com/store/search?q=notco&c=apps",
    Betterfly: "https://play.google.com/store/apps/details?id=com.betterfly",
    Bsale: "https://play.google.com/store/apps/details?id=cl.bsale.mobile",
    Cumplo: "https://play.google.com/store/search?q=cumplo&c=apps",
    Chileautos: "https://play.google.com/store/apps/details?id=com.chileautos.app",
    Yapo: "https://play.google.com/store/apps/details?id=cl.yapo.android",
  };
  return urls[name] || "https://play.google.com/store";
}

function getIosUrl(name: string): string {
  const urls: Record<string, string> = {
    Cornershop: "https://apps.apple.com/cl/app/cornershop/id975461804",
    Fintual: "https://apps.apple.com/cl/app/fintual/id1441741793",
    NotCo: "https://apps.apple.com/cl/app/not-company/id1500000000",
    Betterfly: "https://apps.apple.com/cl/app/betterfly/id1459717207",
    Bsale: "https://apps.apple.com/cl/app/bsale/id1234567890",
    Cumplo: "https://apps.apple.com/cl/app/cumplo/id1234567891",
    Chileautos: "https://apps.apple.com/cl/app/chileautos/id1234567892",
    Yapo: "https://apps.apple.com/cl/app/yapo-cl/id664740498",
  };
  return urls[name] || "https://apps.apple.com";
}

export default function AppsPage() {
  const navigate = useNavigate();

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
            <Smartphone className="w-5 h-5 text-green-600" />
            <h2
              className="text-lg font-bold"
              style={{ color: "#2F855A", textShadow: "0 1px 1px rgba(0,0,0,0.15)" }}
            >
              Apps Chilenas en Local Up
            </h2>
          </div>

          <p className="text-sm text-gray-500 mb-5">
            Descarga las mejores aplicaciones chilenas directamente desde tu tienda de apps.
          </p>

          <div className="space-y-3">
            {APPS_WITH_LINKS.map((app) => (
              <div
                key={app.name}
                className="bg-white border border-green-100 rounded-2xl shadow-sm p-4"
              >
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-3xl">{app.icon}</span>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-sm font-bold text-gray-800">{app.name}</h3>
                    <p className="text-xs text-gray-500 mt-0.5">{app.description}</p>
                  </div>
                  <a
                    href={app.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-shrink-0"
                  >
                    <ExternalLink className="w-4 h-4 text-green-500" />
                  </a>
                </div>

                {/* Download buttons */}
                <div className="flex gap-2">
                  <a
                    href={app.androidUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-1.5 py-2 bg-green-600 hover:bg-green-700 text-white text-xs font-semibold rounded-xl transition-colors"
                  >
                    <span>🤖</span>
                    <span>Android</span>
                  </a>
                  <a
                    href={app.iosUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-1.5 py-2 bg-gray-800 hover:bg-gray-900 text-white text-xs font-semibold rounded-xl transition-colors"
                  >
                    <span>🍎</span>
                    <span>iOS</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}