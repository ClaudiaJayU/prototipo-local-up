# Local Up - App Publicitaria de Comercio Local

## Design Guidelines

### Design References
- App de directorio comercial local con estilo limpio y moderno
- Inspiración: Google Maps local search, Yelp, Páginas Amarillas Chile

### Color Palette
- Primary Background: #FFFFFF (Blanco - 70%)
- Secondary Background: #F0FFF4 (Verde muy claro)
- Green Light: #48BB78 (Verde medio)
- Green Medium: #38A169 (Verde intenso)
- Green Dark: #276749 (Verde oscuro)
- Accent: #2F855A (Verde acento para CTAs)
- Text Primary: #1A202C (Negro para información)
- Text Titles: Gradiente de verde medio a intenso con borde/sombra negra
- Border/Divider: #E2E8F0

### Typography
- Títulos principales: font-weight 800, verde con text-shadow negro para contraste
- Subtítulos: font-weight 700, verde medio-intenso
- Texto informativo: font-weight 400-500, negro (#1A202C)
- Nombres de locales: font-weight 600, negro

### Key Component Styles
- Buscador: Fondo blanco, borde verde, bordes redondeados 12px
- Botón Radar: Circular, verde intenso, icono blanco
- Botón Filtro: Verde medio, texto blanco, redondeado
- Cards de locales: Fondo blanco, sombra suave, borde verde claro
- Barra publicitaria: Fondo verde oscuro, 25% inferior de pantalla

### Layout
- Mobile-first design
- Página principal: Buscador centrado + botón radar
- Barra publicitaria fija en la parte inferior (25%)
- Mapa: Leaflet con marcadores verdes

### Images to Generate
1. **localup-logo.png** - Logo de "Local Up" con flecha hacia arriba, colores verde y blanco, estilo moderno y limpio (Style: minimalist)
2. **localup-hero-bg.jpg** - Vista aérea de un barrio comercial chileno con tiendas coloridas, día soleado (Style: photorealistic)
3. **store-placeholder.jpg** - Fachada de una tienda local genérica con vitrina atractiva, estilo latinoamericano (Style: photorealistic)
4. **ad-banner-placeholder.jpg** - Banner publicitario genérico con tema de apps móviles chilenas, colores vibrantes (Style: minimalist)

---

## Development Tasks

### Files to Create (max 8):

1. **src/pages/Index.tsx** - Página principal con buscador, botón radar, filtro por rubro, mapa (Leaflet)
2. **src/pages/SearchResults.tsx** - Página de resultados por rubro (listado de locales)
3. **src/pages/StoreDetail.tsx** - Página de detalle del local con datos, logos de apps externas
4. **src/components/SearchBar.tsx** - Componente de barra de búsqueda con autocompletado, botón X, botón filtro
5. **src/components/AdBanner.tsx** - Barra publicitaria inferior (25% pantalla)
6. **src/components/AppLinks.tsx** - Componente con logos de apps externas (WhatsApp, Instagram, etc.)
7. **src/data/stores.ts** - Datos de demostración (10-15 locales con diferentes rubros)
8. **src/App.tsx** - Actualizar rutas

### Rubros de ejemplo:
- Restaurantes, Cafeterías, Farmacias, Tiendas de Ropa, Peluquerías, Ferreterías, Panaderías, Supermercados

### Apps externas a incluir:
- WhatsApp, Instagram, Facebook, LinkedIn, Uber, Didi, Waze, Google Maps, Moovit, Uber Eats, Rappi, PedidosYa