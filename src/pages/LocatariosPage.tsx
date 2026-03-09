import { ArrowLeft, Store, PlusCircle, BarChart3, Megaphone } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function LocatariosPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* Header */}
      <header className="bg-gradient-to-b from-green-50 to-white shadow-sm border-b border-green-100 px-4 py-4">
        <div className="max-w-lg mx-auto flex items-center gap-3">
          <button
            onClick={() => navigate(-1)}
            className="w-9 h-9 rounded-full bg-green-100 hover:bg-green-200 flex items-center justify-center transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-green-700" />
          </button>
          <div className="flex items-center gap-2">
            <img
              src="/assets/localup-logo.jpeg"
              alt="Local Up"
              className="w-10 h-10 rounded-xl object-contain border border-green-200"
            />
            <div>
              <h1 className="text-lg font-bold text-green-800">Local Up Locatarios</h1>
              <p className="text-[10px] text-green-600 font-semibold tracking-wider uppercase">
                Panel de Comerciantes
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 px-4 py-8">
        <div className="max-w-lg mx-auto">
          {/* Hero */}
          <div className="text-center mb-8">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Store className="w-10 h-10 text-green-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-800 mb-2">
              ¡Publica tu negocio en Local Up!
            </h2>
            <p className="text-sm text-gray-500 max-w-sm mx-auto">
              Llega a miles de clientes en tu ciudad. Registra tu comercio y aumenta tu visibilidad local.
            </p>
          </div>

          {/* Features */}
          <div className="space-y-4 mb-8">
            <div className="flex items-start gap-4 p-4 bg-green-50 rounded-xl border border-green-100">
              <div className="w-10 h-10 bg-green-200 rounded-full flex items-center justify-center flex-shrink-0">
                <PlusCircle className="w-5 h-5 text-green-700" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-gray-800">Registra tu comercio</h3>
                <p className="text-xs text-gray-500 mt-0.5">
                  Agrega tu negocio con fotos, dirección, redes sociales y horarios de atención.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-4 bg-green-50 rounded-xl border border-green-100">
              <div className="w-10 h-10 bg-green-200 rounded-full flex items-center justify-center flex-shrink-0">
                <Megaphone className="w-5 h-5 text-green-700" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-gray-800">Publica ofertas</h3>
                <p className="text-xs text-gray-500 mt-0.5">
                  Crea promociones y ofertas especiales que aparecerán en el feed de tus clientes cercanos.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-4 bg-green-50 rounded-xl border border-green-100">
              <div className="w-10 h-10 bg-green-200 rounded-full flex items-center justify-center flex-shrink-0">
                <BarChart3 className="w-5 h-5 text-green-700" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-gray-800">Mide tu impacto</h3>
                <p className="text-xs text-gray-500 mt-0.5">
                  Accede a estadísticas de visitas, búsquedas y clics en tu perfil de negocio.
                </p>
              </div>
            </div>
          </div>

          {/* CTA */}
          <div className="text-center space-y-3">
            <button className="w-full max-w-xs mx-auto flex items-center justify-center gap-2 px-6 py-3.5 bg-green-600 hover:bg-green-700 text-white font-bold rounded-full shadow-lg hover:scale-105 active:scale-95 transition-all">
              <PlusCircle className="w-5 h-5" />
              <span>Registrar mi negocio</span>
            </button>
            <p className="text-[10px] text-gray-400">
              Próximamente disponible · Déjanos tus datos y te avisamos
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}