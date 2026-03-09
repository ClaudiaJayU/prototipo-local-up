// Ciudades de Chile organizadas por región y provincia
export interface City {
  name: string;
  province: string;
  region: string;
  lat: number;
  lng: number;
}

export const CITIES_BY_REGION: { region: string; provinces: { province: string; cities: City[] }[] }[] = [
  {
    region: "Arica y Parinacota",
    provinces: [
      {
        province: "Arica",
        cities: [
          { name: "Arica", province: "Arica", region: "Arica y Parinacota", lat: -18.4783, lng: -70.3126 },
          { name: "Camarones", province: "Arica", region: "Arica y Parinacota", lat: -19.0097, lng: -69.8569 },
        ],
      },
      {
        province: "Parinacota",
        cities: [
          { name: "Putre", province: "Parinacota", region: "Arica y Parinacota", lat: -18.1953, lng: -69.5586 },
          { name: "General Lagos", province: "Parinacota", region: "Arica y Parinacota", lat: -17.7667, lng: -69.5000 },
        ],
      },
    ],
  },
  {
    region: "Tarapacá",
    provinces: [
      {
        province: "Iquique",
        cities: [
          { name: "Iquique", province: "Iquique", region: "Tarapacá", lat: -20.2141, lng: -70.1524 },
          { name: "Alto Hospicio", province: "Iquique", region: "Tarapacá", lat: -20.2690, lng: -70.1006 },
        ],
      },
      {
        province: "Tamarugal",
        cities: [
          { name: "Pozo Almonte", province: "Tamarugal", region: "Tarapacá", lat: -20.2597, lng: -69.7856 },
          { name: "Pica", province: "Tamarugal", region: "Tarapacá", lat: -20.4889, lng: -69.3286 },
          { name: "Huara", province: "Tamarugal", region: "Tarapacá", lat: -19.9961, lng: -69.7714 },
        ],
      },
    ],
  },
  {
    region: "Antofagasta",
    provinces: [
      {
        province: "Antofagasta",
        cities: [
          { name: "Antofagasta", province: "Antofagasta", region: "Antofagasta", lat: -23.6509, lng: -70.3975 },
          { name: "Mejillones", province: "Antofagasta", region: "Antofagasta", lat: -23.0978, lng: -70.4528 },
          { name: "Taltal", province: "Antofagasta", region: "Antofagasta", lat: -25.4053, lng: -70.4836 },
        ],
      },
      {
        province: "El Loa",
        cities: [
          { name: "Calama", province: "El Loa", region: "Antofagasta", lat: -22.4560, lng: -68.9293 },
          { name: "San Pedro de Atacama", province: "El Loa", region: "Antofagasta", lat: -22.9087, lng: -68.1997 },
        ],
      },
      {
        province: "Tocopilla",
        cities: [
          { name: "Tocopilla", province: "Tocopilla", region: "Antofagasta", lat: -22.0922, lng: -70.1981 },
          { name: "María Elena", province: "Tocopilla", region: "Antofagasta", lat: -22.3486, lng: -69.6656 },
        ],
      },
    ],
  },
  {
    region: "Atacama",
    provinces: [
      {
        province: "Copiapó",
        cities: [
          { name: "Copiapó", province: "Copiapó", region: "Atacama", lat: -27.3668, lng: -70.3322 },
          { name: "Tierra Amarilla", province: "Copiapó", region: "Atacama", lat: -27.4833, lng: -70.2667 },
          { name: "Caldera", province: "Copiapó", region: "Atacama", lat: -27.0667, lng: -70.8167 },
        ],
      },
      {
        province: "Chañaral",
        cities: [
          { name: "Chañaral", province: "Chañaral", region: "Atacama", lat: -26.3489, lng: -70.6208 },
          { name: "Diego de Almagro", province: "Chañaral", region: "Atacama", lat: -26.3747, lng: -70.0506 },
        ],
      },
      {
        province: "Huasco",
        cities: [
          { name: "Vallenar", province: "Huasco", region: "Atacama", lat: -28.5708, lng: -70.7581 },
          { name: "Huasco", province: "Huasco", region: "Atacama", lat: -28.4672, lng: -71.2200 },
          { name: "Freirina", province: "Huasco", region: "Atacama", lat: -28.5042, lng: -71.0750 },
        ],
      },
    ],
  },
  {
    region: "Coquimbo",
    provinces: [
      {
        province: "Elqui",
        cities: [
          { name: "La Serena", province: "Elqui", region: "Coquimbo", lat: -29.9027, lng: -71.2519 },
          { name: "Coquimbo", province: "Elqui", region: "Coquimbo", lat: -29.9533, lng: -71.3436 },
          { name: "Vicuña", province: "Elqui", region: "Coquimbo", lat: -30.0328, lng: -70.7128 },
          { name: "Andacollo", province: "Elqui", region: "Coquimbo", lat: -30.2328, lng: -71.0836 },
        ],
      },
      {
        province: "Limarí",
        cities: [
          { name: "Ovalle", province: "Limarí", region: "Coquimbo", lat: -30.6011, lng: -71.1997 },
          { name: "Monte Patria", province: "Limarí", region: "Coquimbo", lat: -30.6942, lng: -70.9578 },
          { name: "Combarbalá", province: "Limarí", region: "Coquimbo", lat: -31.1786, lng: -71.0000 },
        ],
      },
      {
        province: "Choapa",
        cities: [
          { name: "Illapel", province: "Choapa", region: "Coquimbo", lat: -31.6336, lng: -71.1686 },
          { name: "Salamanca", province: "Choapa", region: "Coquimbo", lat: -31.7750, lng: -70.9694 },
          { name: "Los Vilos", province: "Choapa", region: "Coquimbo", lat: -31.9114, lng: -71.5117 },
        ],
      },
    ],
  },
  {
    region: "Valparaíso",
    provinces: [
      {
        province: "Valparaíso",
        cities: [
          { name: "Valparaíso", province: "Valparaíso", region: "Valparaíso", lat: -33.0472, lng: -71.6127 },
          { name: "Viña del Mar", province: "Valparaíso", region: "Valparaíso", lat: -33.0153, lng: -71.5500 },
          { name: "Quilpué", province: "Valparaíso", region: "Valparaíso", lat: -33.0472, lng: -71.4417 },
          { name: "Villa Alemana", province: "Valparaíso", region: "Valparaíso", lat: -33.0422, lng: -71.3714 },
          { name: "Concón", province: "Valparaíso", region: "Valparaíso", lat: -32.9167, lng: -71.5167 },
        ],
      },
      {
        province: "San Antonio",
        cities: [
          { name: "San Antonio", province: "San Antonio", region: "Valparaíso", lat: -33.5933, lng: -71.6217 },
          { name: "Cartagena", province: "San Antonio", region: "Valparaíso", lat: -33.5500, lng: -71.6000 },
          { name: "El Tabo", province: "San Antonio", region: "Valparaíso", lat: -33.4556, lng: -71.6667 },
        ],
      },
      {
        province: "Quillota",
        cities: [
          { name: "Quillota", province: "Quillota", region: "Valparaíso", lat: -32.8833, lng: -71.2500 },
          { name: "La Calera", province: "Quillota", region: "Valparaíso", lat: -32.7833, lng: -71.2000 },
          { name: "La Cruz", province: "Quillota", region: "Valparaíso", lat: -32.8250, lng: -71.2333 },
        ],
      },
      {
        province: "Petorca",
        cities: [
          { name: "La Ligua", province: "Petorca", region: "Valparaíso", lat: -32.4500, lng: -71.2333 },
          { name: "Cabildo", province: "Petorca", region: "Valparaíso", lat: -32.4167, lng: -71.0667 },
          { name: "Petorca", province: "Petorca", region: "Valparaíso", lat: -32.2500, lng: -70.9333 },
        ],
      },
      {
        province: "San Felipe de Aconcagua",
        cities: [
          { name: "San Felipe", province: "San Felipe de Aconcagua", region: "Valparaíso", lat: -32.7500, lng: -70.7250 },
          { name: "Los Andes", province: "San Felipe de Aconcagua", region: "Valparaíso", lat: -32.8333, lng: -70.5972 },
        ],
      },
      {
        province: "Marga Marga",
        cities: [
          { name: "Limache", province: "Marga Marga", region: "Valparaíso", lat: -33.0000, lng: -71.2667 },
          { name: "Olmué", province: "Marga Marga", region: "Valparaíso", lat: -32.9944, lng: -71.1833 },
        ],
      },
      {
        province: "Isla de Pascua",
        cities: [
          { name: "Isla de Pascua", province: "Isla de Pascua", region: "Valparaíso", lat: -27.1127, lng: -109.3497 },
        ],
      },
    ],
  },
  {
    region: "Metropolitana de Santiago",
    provinces: [
      {
        province: "Santiago",
        cities: [
          { name: "Santiago", province: "Santiago", region: "Metropolitana de Santiago", lat: -33.4489, lng: -70.6693 },
          { name: "Providencia", province: "Santiago", region: "Metropolitana de Santiago", lat: -33.4264, lng: -70.6103 },
          { name: "Las Condes", province: "Santiago", region: "Metropolitana de Santiago", lat: -33.4072, lng: -70.5675 },
          { name: "Ñuñoa", province: "Santiago", region: "Metropolitana de Santiago", lat: -33.4569, lng: -70.5975 },
          { name: "Maipú", province: "Santiago", region: "Metropolitana de Santiago", lat: -33.5167, lng: -70.7583 },
          { name: "La Florida", province: "Santiago", region: "Metropolitana de Santiago", lat: -33.5167, lng: -70.5917 },
          { name: "Puente Alto", province: "Santiago", region: "Metropolitana de Santiago", lat: -33.6117, lng: -70.5758 },
          { name: "San Bernardo", province: "Santiago", region: "Metropolitana de Santiago", lat: -33.5917, lng: -70.6997 },
        ],
      },
      {
        province: "Cordillera",
        cities: [
          { name: "Pirque", province: "Cordillera", region: "Metropolitana de Santiago", lat: -33.6667, lng: -70.5833 },
          { name: "San José de Maipo", province: "Cordillera", region: "Metropolitana de Santiago", lat: -33.6389, lng: -70.3528 },
        ],
      },
      {
        province: "Chacabuco",
        cities: [
          { name: "Colina", province: "Chacabuco", region: "Metropolitana de Santiago", lat: -33.2000, lng: -70.6667 },
          { name: "Lampa", province: "Chacabuco", region: "Metropolitana de Santiago", lat: -33.2833, lng: -70.8833 },
          { name: "Tiltil", province: "Chacabuco", region: "Metropolitana de Santiago", lat: -33.0833, lng: -70.9333 },
        ],
      },
      {
        province: "Maipo",
        cities: [
          { name: "Buin", province: "Maipo", region: "Metropolitana de Santiago", lat: -33.7333, lng: -70.7500 },
          { name: "Paine", province: "Maipo", region: "Metropolitana de Santiago", lat: -33.8167, lng: -70.7333 },
        ],
      },
      {
        province: "Melipilla",
        cities: [
          { name: "Melipilla", province: "Melipilla", region: "Metropolitana de Santiago", lat: -33.6833, lng: -71.2167 },
        ],
      },
      {
        province: "Talagante",
        cities: [
          { name: "Talagante", province: "Talagante", region: "Metropolitana de Santiago", lat: -33.6667, lng: -70.9333 },
          { name: "Peñaflor", province: "Talagante", region: "Metropolitana de Santiago", lat: -33.6167, lng: -70.8833 },
          { name: "El Monte", province: "Talagante", region: "Metropolitana de Santiago", lat: -33.6833, lng: -71.0167 },
        ],
      },
    ],
  },
  {
    region: "O'Higgins",
    provinces: [
      {
        province: "Cachapoal",
        cities: [
          { name: "Rancagua", province: "Cachapoal", region: "O'Higgins", lat: -34.1708, lng: -70.7394 },
          { name: "Machalí", province: "Cachapoal", region: "O'Higgins", lat: -34.1833, lng: -70.6500 },
          { name: "Rengo", province: "Cachapoal", region: "O'Higgins", lat: -34.4000, lng: -70.8667 },
          { name: "San Fernando", province: "Cachapoal", region: "O'Higgins", lat: -34.5833, lng: -71.0000 },
        ],
      },
      {
        province: "Colchagua",
        cities: [
          { name: "Santa Cruz", province: "Colchagua", region: "O'Higgins", lat: -34.6333, lng: -71.3667 },
        ],
      },
      {
        province: "Cardenal Caro",
        cities: [
          { name: "Pichilemu", province: "Cardenal Caro", region: "O'Higgins", lat: -34.3833, lng: -72.0000 },
        ],
      },
    ],
  },
  {
    region: "Maule",
    provinces: [
      {
        province: "Talca",
        cities: [
          { name: "Talca", province: "Talca", region: "Maule", lat: -35.4264, lng: -71.6553 },
          { name: "Constitución", province: "Talca", region: "Maule", lat: -35.3333, lng: -72.4167 },
          { name: "San Clemente", province: "Talca", region: "Maule", lat: -35.5333, lng: -71.4833 },
        ],
      },
      {
        province: "Curicó",
        cities: [
          { name: "Curicó", province: "Curicó", region: "Maule", lat: -34.9833, lng: -71.2333 },
          { name: "Molina", province: "Curicó", region: "Maule", lat: -35.1167, lng: -71.2833 },
        ],
      },
      {
        province: "Linares",
        cities: [
          { name: "Linares", province: "Linares", region: "Maule", lat: -35.8500, lng: -71.6000 },
          { name: "Parral", province: "Linares", region: "Maule", lat: -36.1333, lng: -71.8333 },
        ],
      },
      {
        province: "Cauquenes",
        cities: [
          { name: "Cauquenes", province: "Cauquenes", region: "Maule", lat: -35.9667, lng: -72.3167 },
        ],
      },
    ],
  },
  {
    region: "Ñuble",
    provinces: [
      {
        province: "Diguillín",
        cities: [
          { name: "Chillán", province: "Diguillín", region: "Ñuble", lat: -36.6066, lng: -72.1034 },
          { name: "Chillán Viejo", province: "Diguillín", region: "Ñuble", lat: -36.6333, lng: -72.1333 },
          { name: "Bulnes", province: "Diguillín", region: "Ñuble", lat: -36.7333, lng: -72.3000 },
        ],
      },
      {
        province: "Itata",
        cities: [
          { name: "Quirihue", province: "Itata", region: "Ñuble", lat: -36.2833, lng: -72.5333 },
        ],
      },
      {
        province: "Punilla",
        cities: [
          { name: "San Carlos", province: "Punilla", region: "Ñuble", lat: -36.4167, lng: -71.9500 },
        ],
      },
    ],
  },
  {
    region: "Biobío",
    provinces: [
      {
        province: "Concepción",
        cities: [
          { name: "Concepción", province: "Concepción", region: "Biobío", lat: -36.8270, lng: -73.0503 },
          { name: "Talcahuano", province: "Concepción", region: "Biobío", lat: -36.7167, lng: -73.1167 },
          { name: "Hualpén", province: "Concepción", region: "Biobío", lat: -36.7833, lng: -73.1000 },
          { name: "Chiguayante", province: "Concepción", region: "Biobío", lat: -36.9167, lng: -73.0167 },
          { name: "San Pedro de la Paz", province: "Concepción", region: "Biobío", lat: -36.8500, lng: -73.1000 },
          { name: "Coronel", province: "Concepción", region: "Biobío", lat: -37.0167, lng: -73.1500 },
          { name: "Lota", province: "Concepción", region: "Biobío", lat: -37.0833, lng: -73.1667 },
          { name: "Penco", province: "Concepción", region: "Biobío", lat: -36.7333, lng: -72.9833 },
          { name: "Tomé", province: "Concepción", region: "Biobío", lat: -36.6167, lng: -72.9500 },
        ],
      },
      {
        province: "Biobío",
        cities: [
          { name: "Los Ángeles", province: "Biobío", region: "Biobío", lat: -37.4667, lng: -72.3500 },
          { name: "Nacimiento", province: "Biobío", region: "Biobío", lat: -37.5000, lng: -72.6667 },
          { name: "Mulchén", province: "Biobío", region: "Biobío", lat: -37.7167, lng: -72.2333 },
        ],
      },
      {
        province: "Arauco",
        cities: [
          { name: "Arauco", province: "Arauco", region: "Biobío", lat: -37.2500, lng: -73.3167 },
          { name: "Lebu", province: "Arauco", region: "Biobío", lat: -37.6000, lng: -73.6500 },
          { name: "Cañete", province: "Arauco", region: "Biobío", lat: -37.8000, lng: -73.4000 },
        ],
      },
    ],
  },
  {
    region: "La Araucanía",
    provinces: [
      {
        province: "Cautín",
        cities: [
          { name: "Temuco", province: "Cautín", region: "La Araucanía", lat: -38.7359, lng: -72.5904 },
          { name: "Padre Las Casas", province: "Cautín", region: "La Araucanía", lat: -38.7667, lng: -72.6000 },
          { name: "Villarrica", province: "Cautín", region: "La Araucanía", lat: -39.2833, lng: -72.2167 },
          { name: "Pucón", province: "Cautín", region: "La Araucanía", lat: -39.2833, lng: -71.9667 },
          { name: "Lautaro", province: "Cautín", region: "La Araucanía", lat: -38.5333, lng: -72.4333 },
          { name: "Nueva Imperial", province: "Cautín", region: "La Araucanía", lat: -38.7333, lng: -72.9500 },
          { name: "Pitrufquén", province: "Cautín", region: "La Araucanía", lat: -38.9833, lng: -72.6333 },
          { name: "Freire", province: "Cautín", region: "La Araucanía", lat: -38.9500, lng: -72.6167 },
        ],
      },
      {
        province: "Malleco",
        cities: [
          { name: "Angol", province: "Malleco", region: "La Araucanía", lat: -37.7833, lng: -72.7167 },
          { name: "Victoria", province: "Malleco", region: "La Araucanía", lat: -38.2333, lng: -72.3333 },
          { name: "Collipulli", province: "Malleco", region: "La Araucanía", lat: -37.9500, lng: -72.4333 },
          { name: "Traiguén", province: "Malleco", region: "La Araucanía", lat: -38.2500, lng: -72.6667 },
        ],
      },
    ],
  },
  {
    region: "Los Ríos",
    provinces: [
      {
        province: "Valdivia",
        cities: [
          { name: "Valdivia", province: "Valdivia", region: "Los Ríos", lat: -39.8196, lng: -73.2452 },
          { name: "Corral", province: "Valdivia", region: "Los Ríos", lat: -39.8833, lng: -73.4333 },
          { name: "Panguipulli", province: "Valdivia", region: "Los Ríos", lat: -39.6333, lng: -72.3333 },
          { name: "Mariquina", province: "Valdivia", region: "Los Ríos", lat: -39.5167, lng: -72.9667 },
        ],
      },
      {
        province: "Ranco",
        cities: [
          { name: "La Unión", province: "Ranco", region: "Los Ríos", lat: -40.2833, lng: -73.0833 },
          { name: "Río Bueno", province: "Ranco", region: "Los Ríos", lat: -40.3333, lng: -72.9500 },
          { name: "Lago Ranco", province: "Ranco", region: "Los Ríos", lat: -40.3167, lng: -72.4833 },
          { name: "Futrono", province: "Ranco", region: "Los Ríos", lat: -40.1333, lng: -72.3833 },
        ],
      },
    ],
  },
  {
    region: "Los Lagos",
    provinces: [
      {
        province: "Llanquihue",
        cities: [
          { name: "Puerto Montt", province: "Llanquihue", region: "Los Lagos", lat: -41.4693, lng: -72.9424 },
          { name: "Puerto Varas", province: "Llanquihue", region: "Los Lagos", lat: -41.3167, lng: -72.9833 },
          { name: "Frutillar", province: "Llanquihue", region: "Los Lagos", lat: -41.1167, lng: -73.0500 },
          { name: "Llanquihue", province: "Llanquihue", region: "Los Lagos", lat: -41.2500, lng: -73.0000 },
          { name: "Calbuco", province: "Llanquihue", region: "Los Lagos", lat: -41.7667, lng: -73.1333 },
          { name: "Maullín", province: "Llanquihue", region: "Los Lagos", lat: -41.6167, lng: -73.6000 },
        ],
      },
      {
        province: "Osorno",
        cities: [
          { name: "Osorno", province: "Osorno", region: "Los Lagos", lat: -40.5731, lng: -73.1353 },
          { name: "Purranque", province: "Osorno", region: "Los Lagos", lat: -40.9167, lng: -73.1667 },
          { name: "Río Negro", province: "Osorno", region: "Los Lagos", lat: -40.7833, lng: -73.2167 },
        ],
      },
      {
        province: "Chiloé",
        cities: [
          { name: "Castro", province: "Chiloé", region: "Los Lagos", lat: -42.4833, lng: -73.7667 },
          { name: "Ancud", province: "Chiloé", region: "Los Lagos", lat: -41.8667, lng: -73.8333 },
          { name: "Quellón", province: "Chiloé", region: "Los Lagos", lat: -43.1167, lng: -73.6167 },
          { name: "Dalcahue", province: "Chiloé", region: "Los Lagos", lat: -42.3833, lng: -73.6500 },
        ],
      },
      {
        province: "Palena",
        cities: [
          { name: "Chaitén", province: "Palena", region: "Los Lagos", lat: -42.9167, lng: -72.7167 },
          { name: "Futaleufú", province: "Palena", region: "Los Lagos", lat: -43.1833, lng: -71.8667 },
          { name: "Palena", province: "Palena", region: "Los Lagos", lat: -43.6167, lng: -71.8000 },
        ],
      },
    ],
  },
  {
    region: "Aysén",
    provinces: [
      {
        province: "Coyhaique",
        cities: [
          { name: "Coyhaique", province: "Coyhaique", region: "Aysén", lat: -45.5712, lng: -72.0685 },
        ],
      },
      {
        province: "Aysén",
        cities: [
          { name: "Puerto Aysén", province: "Aysén", region: "Aysén", lat: -45.4000, lng: -72.7000 },
          { name: "Puerto Chacabuco", province: "Aysén", region: "Aysén", lat: -45.4667, lng: -72.8167 },
        ],
      },
      {
        province: "General Carrera",
        cities: [
          { name: "Chile Chico", province: "General Carrera", region: "Aysén", lat: -46.5333, lng: -71.7333 },
        ],
      },
      {
        province: "Capitán Prat",
        cities: [
          { name: "Cochrane", province: "Capitán Prat", region: "Aysén", lat: -47.2500, lng: -72.5667 },
        ],
      },
    ],
  },
  {
    region: "Magallanes y la Antártica Chilena",
    provinces: [
      {
        province: "Magallanes",
        cities: [
          { name: "Punta Arenas", province: "Magallanes", region: "Magallanes y la Antártica Chilena", lat: -53.1548, lng: -70.9113 },
        ],
      },
      {
        province: "Última Esperanza",
        cities: [
          { name: "Puerto Natales", province: "Última Esperanza", region: "Magallanes y la Antártica Chilena", lat: -51.7333, lng: -72.5000 },
        ],
      },
      {
        province: "Tierra del Fuego",
        cities: [
          { name: "Porvenir", province: "Tierra del Fuego", region: "Magallanes y la Antártica Chilena", lat: -53.2833, lng: -70.3667 },
        ],
      },
      {
        province: "Antártica Chilena",
        cities: [
          { name: "Puerto Williams", province: "Antártica Chilena", region: "Magallanes y la Antártica Chilena", lat: -54.9333, lng: -67.6167 },
        ],
      },
    ],
  },
];

// Flatten all cities for search
export function getAllCities(): City[] {
  const cities: City[] = [];
  CITIES_BY_REGION.forEach((r) => {
    r.provinces.forEach((p) => {
      p.cities.forEach((c) => cities.push(c));
    });
  });
  return cities;
}

// Search cities by name (case-insensitive, accent-insensitive)
// Returns all cities when query is empty (for dropdown on focus)
export function searchCities(query: string): City[] {
  const normalize = (s: string) =>
    s
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");
  const allCities = getAllCities();
  if (!query.trim()) return allCities;
  const q = normalize(query);
  return allCities.filter((c) => normalize(c.name).includes(q));
}