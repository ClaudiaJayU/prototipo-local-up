export interface DailyOffer {
  title: string;
  discount: string;
  description: string;
  image?: string;
}

export interface Store {
  id: string;
  name: string;
  rubro: string;
  city: string;
  address: string;
  phone: string;
  email: string;
  description: string;
  lat: number;
  lng: number;
  logo?: string;
  photo?: string;
  whatsapp?: string;
  instagram?: string;
  facebook?: string;
  linkedin?: string;
  website?: string;
  dailyOffer?: DailyOffer;
}

export const RUBROS = [
  "Restaurantes",
  "Cafeterías",
  "Farmacias",
  "Tiendas de Ropa",
  "Peluquerías",
  "Ferreterías",
  "Panaderías",
  "Supermercados",
  "Librerías",
  "Floristerías",
] as const;

export type Rubro = (typeof RUBROS)[number];

// Demo stores centered around Puerto Montt, Chile (-41.4693, -72.9424)
// Some stores have missing social links to demonstrate gray-out feature
export const stores: Store[] = [
  {
    id: "1",
    name: "La Cocina de María",
    rubro: "Restaurantes",
    city: "Puerto Montt",
    address: "Av. Diego Portales 1234, Puerto Montt",
    phone: "+56 9 1234 5678",
    email: "contacto@lacocinademaria.cl",
    description: "Restaurante de comida casera chilena con los mejores sabores sureños.",
    lat: -41.4680,
    lng: -72.9380,
    whatsapp: "56912345678",
    instagram: "lacocinademaria",
    facebook: "lacocinademaria",
    linkedin: "",
    website: "https://lacocinademaria.cl",
    dailyOffer: { title: "Menú del Día", discount: "20% OFF", description: "Cazuela + bebida + postre", image: "https://mgx-backend-cdn.metadl.com/generate/images/1001087/2026-03-05/95891e86-db99-4411-b99c-bf5d5af872b7.png" },
  },
  {
    id: "2",
    name: "Café del Puerto",
    rubro: "Cafeterías",
    city: "Puerto Montt",
    address: "Calle Rancagua 456, Puerto Montt",
    phone: "+56 9 2345 6789",
    email: "hola@cafedelpuerto.cl",
    description: "Café artesanal con granos de origen sureño y pasteles caseros.",
    lat: -41.4710,
    lng: -72.9440,
    whatsapp: "56923456789",
    instagram: "cafedelpuerto",
    facebook: "",
    linkedin: "",
    website: "https://cafedelpuerto.cl",
    dailyOffer: { title: "Happy Hour", discount: "2x1", description: "Café americano de 15:00 a 18:00", image: "https://mgx-backend-cdn.metadl.com/generate/images/1001087/2026-03-05/b3b38019-b08f-4eff-abe2-602c6e00bac8.png" },
  },
  {
    id: "3",
    name: "Farmacia Salud Vital",
    rubro: "Farmacias",
    city: "Puerto Montt",
    address: "Av. Presidente Ibáñez 789, Puerto Montt",
    phone: "+56 9 3456 7890",
    email: "info@saludvital.cl",
    description: "Farmacia con atención personalizada y productos naturales.",
    lat: -41.4650,
    lng: -72.9350,
    whatsapp: "",
    instagram: "saludvitalfarmacia",
    facebook: "saludvital",
    linkedin: "",
    website: "https://saludvital.cl",
    dailyOffer: { title: "Vitaminas", discount: "30% OFF", description: "En toda la línea de vitaminas naturales", image: "https://mgx-backend-cdn.metadl.com/generate/images/1001087/2026-03-05/0a518886-da85-472f-a22d-635d12544ef4.png" },
  },
  {
    id: "4",
    name: "Moda Urbana Chile",
    rubro: "Tiendas de Ropa",
    city: "Puerto Montt",
    address: "Calle Benavente 321, Puerto Montt",
    phone: "+56 9 4567 8901",
    email: "ventas@modaurbana.cl",
    description: "Ropa urbana y casual con diseños exclusivos de marcas chilenas.",
    lat: -41.4700,
    lng: -72.9410,
    whatsapp: "56945678901",
    instagram: "modaurbanacl",
    facebook: "modaurbanachile",
    linkedin: "modaurbanachile",
    website: "https://modaurbana.cl",
    dailyOffer: { title: "Liquidación", discount: "50% OFF", description: "Segunda prenda a mitad de precio", image: "https://mgx-backend-cdn.metadl.com/generate/images/1001087/2026-03-05/121bc7c8-a013-42d4-a7b9-f630d3139eca.png" },
  },
  {
    id: "5",
    name: "Peluquería Estilo & Arte",
    rubro: "Peluquerías",
    city: "Puerto Montt",
    address: "Calle Guillermo Gallardo 567, Puerto Montt",
    phone: "+56 9 5678 9012",
    email: "citas@estiloyarte.cl",
    description: "Peluquería unisex con los mejores estilistas de la zona.",
    lat: -41.4725,
    lng: -72.9460,
    whatsapp: "56956789012",
    instagram: "",
    facebook: "estiloyarte",
    linkedin: "",
    website: "https://estiloyarte.cl",
  },
  {
    id: "6",
    name: "Ferretería El Maestro",
    rubro: "Ferreterías",
    city: "Puerto Montt",
    address: "Av. Ejército 890, Puerto Montt",
    phone: "+56 9 6789 0123",
    email: "ventas@elmaestro.cl",
    description: "Todo en herramientas y materiales de construcción para tu hogar.",
    lat: -41.4750,
    lng: -72.9500,
    whatsapp: "56967890123",
    instagram: "ferreteriaelmaestro",
    facebook: "",
    linkedin: "",
    website: "https://elmaestro.cl",
  },
  {
    id: "7",
    name: "Panadería Don Trigo",
    rubro: "Panaderías",
    city: "Puerto Montt",
    address: "Calle Urmeneta 234, Puerto Montt",
    phone: "+56 9 7890 1234",
    email: "pedidos@dontrigo.cl",
    description: "Pan artesanal horneado diariamente con recetas tradicionales sureñas.",
    lat: -41.4670,
    lng: -72.9400,
    whatsapp: "56978901234",
    instagram: "panaderiadontrigo",
    facebook: "dontrigo",
    linkedin: "",
    website: "https://dontrigo.cl",
    dailyOffer: { title: "Pan Caliente", discount: "15% OFF", description: "Lleva 2 kg de pan y el tercero gratis", image: "https://mgx-backend-cdn.metadl.com/generate/images/1001087/2026-03-05/f4bc6dd4-8f2e-4406-b6f9-ee23c1cb5547.png" },
  },
  {
    id: "8",
    name: "SuperFresh Market",
    rubro: "Supermercados",
    city: "Puerto Montt",
    address: "Av. Costanera 456, Puerto Montt",
    phone: "+56 9 8901 2345",
    email: "contacto@superfresh.cl",
    description: "Supermercado con productos frescos y orgánicos de productores locales del sur.",
    lat: -41.4630,
    lng: -72.9320,
    whatsapp: "56989012345",
    instagram: "superfreshcl",
    facebook: "superfreshmarket",
    linkedin: "superfreshmarket",
    website: "https://superfresh.cl",
    dailyOffer: { title: "Frutas Frescas", discount: "25% OFF", description: "Frutas y verduras orgánicas del día", image: "https://mgx-backend-cdn.metadl.com/generate/images/1001087/2026-03-05/73784f27-72ff-43fa-93d5-463b026472af.png" },
  },
  {
    id: "9",
    name: "Librería Letras Vivas",
    rubro: "Librerías",
    city: "Puerto Montt",
    address: "Calle Antonio Varas 123, Puerto Montt",
    phone: "+56 9 9012 3456",
    email: "info@letrasvivas.cl",
    description: "Librería independiente con literatura chilena y patagónica.",
    lat: -41.4695,
    lng: -72.9430,
    whatsapp: "",
    instagram: "letrasvivas",
    facebook: "",
    linkedin: "",
    website: "https://letrasvivas.cl",
  },
  {
    id: "10",
    name: "Flores del Sur",
    rubro: "Floristerías",
    city: "Puerto Montt",
    address: "Av. Juan Soler Manfredini 678, Puerto Montt",
    phone: "+56 9 0123 4567",
    email: "pedidos@floresdelsur.cl",
    description: "Arreglos florales para toda ocasión con flores frescas de la región de Los Lagos.",
    lat: -41.4660,
    lng: -72.9370,
    whatsapp: "56901234567",
    instagram: "floresdelsur_cl",
    facebook: "floresdelsur",
    linkedin: "",
    website: "https://floresdelsur.cl",
  },
  {
    id: "11",
    name: "Restaurante El Rincón Sureño",
    rubro: "Restaurantes",
    city: "Puerto Montt",
    address: "Calle Quillota 345, Puerto Montt",
    phone: "+56 9 1122 3344",
    email: "reservas@rinconsureno.cl",
    description: "Comida sureña chilena con mariscos frescos del Pacífico.",
    lat: -41.4715,
    lng: -72.9450,
    whatsapp: "56911223344",
    instagram: "",
    facebook: "elrinconsureno",
    linkedin: "",
    website: "https://rinconsureno.cl",
    dailyOffer: { title: "Curanto Especial", discount: "10% OFF", description: "Curanto en olla para 2 personas", image: "https://mgx-backend-cdn.metadl.com/generate/images/1001087/2026-03-05/24714eae-e633-439c-9ecd-2b3e7b70d3e8.png" },
  },
  {
    id: "12",
    name: "Café Aroma Perfecto",
    rubro: "Cafeterías",
    city: "Puerto Montt",
    address: "Calle Illapel 567, Puerto Montt",
    phone: "+56 9 2233 4455",
    email: "hola@aromaperfecto.cl",
    description: "Café de especialidad con métodos de preparación artesanal.",
    lat: -41.4740,
    lng: -72.9480,
    whatsapp: "",
    instagram: "aromaperfecto",
    facebook: "cafearomaperfecto",
    linkedin: "",
    website: "https://aromaperfecto.cl",
  },
  {
    id: "13",
    name: "Boutique La Elegante",
    rubro: "Tiendas de Ropa",
    city: "Puerto Montt",
    address: "Av. Angelmó 890, Puerto Montt",
    phone: "+56 9 3344 5566",
    email: "info@laelegante.cl",
    description: "Boutique de moda femenina con diseñadores chilenos emergentes.",
    lat: -41.4770,
    lng: -72.9520,
    whatsapp: "56933445566",
    instagram: "boutiquelaelegante",
    facebook: "laelegante",
    linkedin: "laelegante",
    website: "https://laelegante.cl",
  },
  {
    id: "14",
    name: "Panadería Masa Madre",
    rubro: "Panaderías",
    city: "Puerto Montt",
    address: "Calle Cauquenes 234, Puerto Montt",
    phone: "+56 9 4455 6677",
    email: "pedidos@masamadre.cl",
    description: "Pan de masa madre y repostería artesanal de alta calidad.",
    lat: -41.4685,
    lng: -72.9395,
    whatsapp: "56944556677",
    instagram: "",
    facebook: "masamadre",
    linkedin: "",
    website: "https://masamadre.cl",
    dailyOffer: { title: "Combo Desayuno", discount: "20% OFF", description: "Pan de masa madre + café artesanal", image: "https://mgx-backend-cdn.metadl.com/generate/images/1001087/2026-03-05/3a5aa054-6257-492f-b593-0f39e7ad2896.png" },
  },
  {
    id: "15",
    name: "Farmacia Natural Plus",
    rubro: "Farmacias",
    city: "Puerto Montt",
    address: "Av. Salvador Allende 456, Puerto Montt",
    phone: "+56 9 5566 7788",
    email: "contacto@naturalplus.cl",
    description: "Farmacia especializada en productos naturales y homeopáticos.",
    lat: -41.4705,
    lng: -72.9415,
    whatsapp: "56955667788",
    instagram: "naturalplus_cl",
    facebook: "",
    linkedin: "",
    website: "https://naturalplus.cl",
  },
  // Puerto Varas stores
  {
    id: "16",
    name: "Café Hausmann",
    rubro: "Cafeterías",
    city: "Puerto Varas",
    address: "Av. Vicente Pérez Rosales 640, Puerto Varas",
    phone: "+56 9 6677 8899",
    email: "info@cafehausmann.cl",
    description: "Café alemán con kuchen artesanal y vista al lago Llanquihue.",
    lat: -41.3190,
    lng: -72.9850,
    whatsapp: "56966778899",
    instagram: "cafehausmann",
    facebook: "cafehausmann",
    linkedin: "",
    website: "https://cafehausmann.cl",
    dailyOffer: { title: "Kuchen del Día", discount: "15% OFF", description: "Kuchen de frambuesa + café", image: "https://mgx-backend-cdn.metadl.com/generate/images/1001087/2026-03-05/b3b38019-b08f-4eff-abe2-602c6e00bac8.png" },
  },
  {
    id: "17",
    name: "Restaurante La Olla",
    rubro: "Restaurantes",
    city: "Puerto Varas",
    address: "Calle San José 210, Puerto Varas",
    phone: "+56 9 7788 9900",
    email: "reservas@laolla.cl",
    description: "Restaurante de cocina sureña con ingredientes de la zona.",
    lat: -41.3210,
    lng: -72.9870,
    whatsapp: "56977889900",
    instagram: "laollapv",
    facebook: "",
    linkedin: "",
    website: "https://laolla.cl",
  },
  {
    id: "18",
    name: "Farmacia del Lago",
    rubro: "Farmacias",
    city: "Puerto Varas",
    address: "Av. Gramado 123, Puerto Varas",
    phone: "+56 9 8899 0011",
    email: "contacto@farmaciadellago.cl",
    description: "Farmacia con productos naturales y atención personalizada.",
    lat: -41.3175,
    lng: -72.9830,
    whatsapp: "",
    instagram: "",
    facebook: "farmaciadellago",
    linkedin: "",
    website: "https://farmaciadellago.cl",
  },
];

export const AD_APPS = [
  { name: "Cornershop", icon: "🛒", url: "https://cornershopapp.com" },
  { name: "Fintual", icon: "💰", url: "https://fintual.cl" },
  { name: "NotCo", icon: "🌱", url: "https://notco.com" },
  { name: "Betterfly", icon: "🦋", url: "https://betterfly.com" },
  { name: "Bsale", icon: "📊", url: "https://bsale.cl" },
  { name: "Cumplo", icon: "🤝", url: "https://cumplo.cl" },
  { name: "Chileautos", icon: "🚗", url: "https://chileautos.cl" },
  { name: "Yapo", icon: "📦", url: "https://yapo.cl" },
];

export function searchStores(query: string, city?: string): Store[] {
  const q = query.toLowerCase().trim();
  if (!q) return [];
  const cityFiltered = city
    ? stores.filter((s) => s.city.toLowerCase() === city.toLowerCase())
    : stores;
  return cityFiltered.filter(
    (s) =>
      s.name.toLowerCase().includes(q) ||
      s.rubro.toLowerCase().includes(q) ||
      s.address.toLowerCase().includes(q)
  );
}

export function getStoresByRubro(rubro: string, city?: string): Store[] {
  const cityFiltered = city
    ? stores.filter((s) => s.city.toLowerCase() === city.toLowerCase())
    : stores;
  return cityFiltered.filter((s) => s.rubro === rubro);
}

export function getStoresByCity(city: string): Store[] {
  return stores.filter((s) => s.city.toLowerCase() === city.toLowerCase());
}

export function getStoreById(id: string): Store | undefined {
  return stores.find((s) => s.id === id);
}

export function getDistance(lat1: number, lng1: number, lat2: number, lng2: number): number {
  const R = 6371e3;
  const φ1 = (lat1 * Math.PI) / 180;
  const φ2 = (lat2 * Math.PI) / 180;
  const Δφ = ((lat2 - lat1) * Math.PI) / 180;
  const Δλ = ((lng2 - lng1) * Math.PI) / 180;
  const a =
    Math.sin(Δφ / 2) * Math.sin(Δφ / 2) +
    Math.cos(φ1) * Math.cos(φ2) * Math.sin(Δλ / 2) * Math.sin(Δλ / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

export function getNearbyStores(
  lat: number,
  lng: number,
  maxRadiusKm: number = 50
): (Store & { distance: number })[] {
  const maxRadiusM = maxRadiusKm * 1000;
  return stores
    .map((s) => ({ ...s, distance: getDistance(lat, lng, s.lat, s.lng) }))
    .filter((s) => s.distance <= maxRadiusM)
    .sort((a, b) => a.distance - b.distance);
}