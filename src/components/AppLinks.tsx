import type { Store } from "@/data/stores";

// Detect if user is on iOS or Android
function getMobilePlatform(): "ios" | "android" | "desktop" {
  const ua = navigator.userAgent || navigator.vendor;
  if (/iPad|iPhone|iPod/.test(ua)) return "ios";
  if (/android/i.test(ua)) return "android";
  return "desktop";
}

// App store links for each app
const APP_STORE_LINKS: Record<string, { ios: string; android: string }> = {
  WhatsApp: {
    ios: "https://apps.apple.com/app/whatsapp-messenger/id310633997",
    android: "https://play.google.com/store/apps/details?id=com.whatsapp",
  },
  Instagram: {
    ios: "https://apps.apple.com/app/instagram/id389801252",
    android: "https://play.google.com/store/apps/details?id=com.instagram.android",
  },
  Facebook: {
    ios: "https://apps.apple.com/app/facebook/id284882215",
    android: "https://play.google.com/store/apps/details?id=com.facebook.katana",
  },
  Moovit: {
    ios: "https://apps.apple.com/app/moovit-transit-navigation/id498477945",
    android: "https://play.google.com/store/apps/details?id=com.tranzmate",
  },
  Waze: {
    ios: "https://apps.apple.com/app/waze-navigation-live-traffic/id323229106",
    android: "https://play.google.com/store/apps/details?id=com.waze",
  },
  Uber: {
    ios: "https://apps.apple.com/app/uber-request-a-ride/id368677368",
    android: "https://play.google.com/store/apps/details?id=com.ubercab",
  },
  Didi: {
    ios: "https://apps.apple.com/app/didi-rider/id554440185",
    android: "https://play.google.com/store/apps/details?id=com.xiaojukeji.didi.global.customer",
  },
  Cabify: {
    ios: "https://apps.apple.com/app/cabify/id476087442",
    android: "https://play.google.com/store/apps/details?id=com.cabify.rider",
  },
  InDrive: {
    ios: "https://apps.apple.com/app/indrive-rides-with-fair-price/id1050126498",
    android: "https://play.google.com/store/apps/details?id=sinet.startup.inDriver",
  },
  PedidosYa: {
    ios: "https://apps.apple.com/app/pedidosya-delivery-de-comida/id490099807",
    android: "https://play.google.com/store/apps/details?id=com.pedidosya",
  },
  "Uber Eats": {
    ios: "https://apps.apple.com/app/uber-eats-food-delivery/id1058959277",
    android: "https://play.google.com/store/apps/details?id=com.ubercab.eats",
  },
  Rappi: {
    ios: "https://apps.apple.com/app/rappi-food-groceries/id1117242498",
    android: "https://play.google.com/store/apps/details?id=com.grability.rappi",
  },
};

// Smart open: tries deep link first, falls back to app store
function smartOpen(appName: string, webUrl: string) {
  const platform = getMobilePlatform();

  if (platform === "desktop") {
    // On desktop, just open the web URL
    window.open(webUrl, "_blank");
    return;
  }

  // On mobile, try to open the web URL (which may trigger the app)
  // If the app isn't installed, the web URL will load in browser
  // We use a timeout to detect if the app didn't open
  const storeLinks = APP_STORE_LINKS[appName];
  if (!storeLinks) {
    window.open(webUrl, "_blank");
    return;
  }

  const storeUrl = platform === "ios" ? storeLinks.ios : storeLinks.android;

  // Try opening the web URL first
  const start = Date.now();
  const newWindow = window.open(webUrl, "_blank");

  // If the page is still visible after 2.5s, the app likely isn't installed
  setTimeout(() => {
    if (document.hidden) return; // App opened successfully
    const elapsed = Date.now() - start;
    if (elapsed < 3000 && newWindow) {
      // App didn't open, redirect to store
      newWindow.location.href = storeUrl;
    }
  }, 2500);
}

interface AppLink {
  name: string;
  icon: string;
  getUrl: (store: Store) => string;
  isActive: (store: Store) => boolean;
  color: string;
}

const SOCIAL_LINKS: AppLink[] = [
  {
    name: "WhatsApp",
    icon: "/images/WhatsApp.jpg",
    getUrl: (store) =>
      store.whatsapp
        ? `https://wa.me/${store.whatsapp}?text=Hola%20${encodeURIComponent(store.name)}%2C%20me%20contacto%20desde%20Local%20Up`
        : "#",
    isActive: (store) => !!store.whatsapp,
    color: "#25D366",
  },
  {
    name: "Instagram",
    icon: "/images/Instagram.jpg",
    getUrl: (store) =>
      store.instagram ? `https://instagram.com/${store.instagram}` : "#",
    isActive: (store) => !!store.instagram,
    color: "#E4405F",
  },
  {
    name: "Facebook",
    icon: "/images/Facebook.jpg",
    getUrl: (store) =>
      store.facebook ? `https://facebook.com/${store.facebook}` : "#",
    isActive: (store) => !!store.facebook,
    color: "#1877F2",
  },
];

const TRANSPORT_LINKS: AppLink[] = [
  {
    name: "Moovit",
    icon: "/images/PublicTransport.jpg",
    getUrl: (store) =>
      `https://moovitapp.com/index/es/transporte_p%C3%BAblico-Santiago-142?to=${encodeURIComponent(store.address)}&tll=${store.lat}_${store.lng}`,
    isActive: () => true,
    color: "#FF6F00",
  },
  {
    name: "Waze",
    icon: "/images/Navigation.jpg",
    getUrl: (store) =>
      `https://waze.com/ul?ll=${store.lat},${store.lng}&navigate=yes&z=17`,
    isActive: () => true,
    color: "#33CCFF",
  },
  {
    name: "Uber",
    icon: "/images/Uber.jpg",
    getUrl: (store) =>
      `https://m.uber.com/ul/?action=setPickup&dropoff[latitude]=${store.lat}&dropoff[longitude]=${store.lng}&dropoff[nickname]=${encodeURIComponent(store.name)}`,
    isActive: () => true,
    color: "#000000",
  },
  {
    name: "Didi",
    icon: "/images/Didi.jpg",
    getUrl: () => `https://d.didiglobal.com/`,
    isActive: () => true,
    color: "#FF6611",
  },
  {
    name: "Cabify",
    icon: "/images/Cabify.jpg",
    getUrl: (store) =>
      `https://cabify.com/es?destination_lat=${store.lat}&destination_lng=${store.lng}`,
    isActive: () => true,
    color: "#7B4FFF",
  },
  {
    name: "InDrive",
    icon: "/images/InDrive.jpg",
    getUrl: () => `https://indrive.com/`,
    isActive: () => true,
    color: "#C5F82A",
  },
];

const DELIVERY_LINKS: AppLink[] = [
  {
    name: "PedidosYa",
    icon: "/images/FoodDelivery.jpg",
    getUrl: (store) =>
      `https://www.pedidosya.cl/restaurantes?search=${encodeURIComponent(store.name)}`,
    isActive: () => true,
    color: "#D6006E",
  },
  {
    name: "Uber Eats",
    icon: "/images/UberEats.jpg",
    getUrl: (store) =>
      `https://www.ubereats.com/search?q=${encodeURIComponent(store.name)}`,
    isActive: () => true,
    color: "#06C167",
  },
  {
    name: "Rappi",
    icon: "/images/Rappi.jpg",
    getUrl: (store) =>
      `https://www.rappi.cl/search?term=${encodeURIComponent(store.name)}`,
    isActive: () => true,
    color: "#FF441F",
  },
];

interface AppLinksProps {
  store: Store;
}

function LinkGrid({ links, store }: { links: AppLink[]; store: Store }) {
  return (
    <div className="grid grid-cols-3 gap-3">
      {links.map((link) => {
        const active = link.isActive(store);
        const url = link.getUrl(store);

        if (active) {
          return (
            <button
              key={link.name}
              onClick={() => smartOpen(link.name, url)}
              className="flex flex-col items-center gap-1.5 p-2 rounded-xl hover:bg-green-50 transition-colors group"
            >
              <div className="w-10 h-10 rounded-xl bg-white shadow-sm border border-gray-100 flex items-center justify-center overflow-hidden group-hover:shadow-md transition-shadow">
                <img
                  src={link.icon}
                  alt={link.name}
                  className="w-7 h-7 object-contain"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.style.display = "none";
                    const parent = target.parentElement;
                    if (parent) {
                      const span = document.createElement("span");
                      span.className = "text-xs font-bold";
                      span.style.color = link.color;
                      span.textContent = link.name.charAt(0);
                      parent.appendChild(span);
                    }
                  }}
                />
              </div>
              <span className="text-[10px] text-gray-600 font-medium text-center leading-tight">
                {link.name}
              </span>
            </button>
          );
        }

        // Inactive: show grayed out
        return (
          <div
            key={link.name}
            className="flex flex-col items-center gap-1.5 p-2 rounded-xl opacity-40 cursor-not-allowed"
            title={`${store.name} no tiene ${link.name} activo`}
          >
            <div className="w-10 h-10 rounded-xl bg-gray-100 shadow-sm border border-gray-200 flex items-center justify-center overflow-hidden">
              <img
                src={link.icon}
                alt={link.name}
                className="w-7 h-7 object-contain grayscale"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.style.display = "none";
                  const parent = target.parentElement;
                  if (parent) {
                    const span = document.createElement("span");
                    span.className = "text-xs font-bold text-gray-400";
                    span.textContent = link.name.charAt(0);
                    parent.appendChild(span);
                  }
                }}
              />
            </div>
            <span className="text-[10px] text-gray-400 font-medium text-center leading-tight">
              {link.name}
            </span>
          </div>
        );
      })}
    </div>
  );
}

export default function AppLinks({ store }: AppLinksProps) {
  return (
    <div className="w-full space-y-5">
      {/* Redes Sociales */}
      <div>
        <h3
          className="text-sm font-bold mb-2"
          style={{ color: "#276749", textShadow: "0 0 1px rgba(0,0,0,0.4)" }}
        >
          📱 Redes Sociales
        </h3>
        <LinkGrid links={SOCIAL_LINKS} store={store} />
      </div>

      {/* Cómo Llegar */}
      <div>
        <h3
          className="text-sm font-bold mb-2"
          style={{ color: "#276749", textShadow: "0 0 1px rgba(0,0,0,0.4)" }}
        >
          🗺️ Cómo Llegar
        </h3>
        <LinkGrid links={TRANSPORT_LINKS} store={store} />
      </div>

      {/* Delivery */}
      <div>
        <h3
          className="text-sm font-bold mb-2"
          style={{ color: "#276749", textShadow: "0 0 1px rgba(0,0,0,0.4)" }}
        >
          🛵 Delivery
        </h3>
        <LinkGrid links={DELIVERY_LINKS} store={store} />
      </div>
    </div>
  );
}