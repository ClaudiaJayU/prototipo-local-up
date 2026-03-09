import { useNavigate } from "react-router-dom";
import { Home } from "lucide-react";

export default function NotFound() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center p-6 text-center">
      <div className="w-16 h-16 rounded-full bg-green-50 flex items-center justify-center mb-4">
        <Home className="w-8 h-8 text-green-600" />
      </div>
      <h1
        className="text-2xl font-extrabold mb-2"
        style={{
          background: "linear-gradient(135deg, #48BB78, #276749)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
        }}
      >
        Página no encontrada
      </h1>
      <p className="text-sm text-gray-500 mb-6">
        La página que buscas no existe o fue movida.
      </p>
      <button
        onClick={() => navigate("/")}
        className="px-6 py-2.5 bg-green-600 hover:bg-green-700 text-white text-sm font-semibold rounded-xl transition-colors shadow-md"
      >
        Volver al inicio
      </button>
    </div>
  );
}