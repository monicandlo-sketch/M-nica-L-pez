export type SoapCategory = 'Todos' | 'Hidratantes' | 'Purificantes' | 'Calmantes';

export interface SoapProduct {
  id: string;
  name: string;
  category: Exclude<SoapCategory, 'Todos'>;
  image: string;
  ingredients: string;
  properties: string;
  weight: string;
  ritual: string;
  price: number;
  stock: number;
}

export interface CartItem {
  id: string;
  qty: number;
}

export interface BenefitPillar {
  id: string;
  icon: string;
  title: string;
  description: string;
}

export interface TestimonialItem {
  id: string;
  badgeLabel: string;
  quote: string;
  initials: string;
  author: string;
  productName: string;
  avatarColorClass: string;
}

export interface ContactChannels {
  whatsapp: string;
  instagram: string;
  email: string;
  location: string;
  hours: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  defaultOpen?: boolean;
}

export const HERO_IMAGE_URL =
  'https://lh3.googleusercontent.com/aida/ALJJyrA_SD_lShNQOqoHuYhgQ_mcSDwMrNw8AnAKKSN6vPM_Y-tos40YloZKv7-zrYUUujZyz4luGI8h_AkuMW09HHpr22yVGrB_PUOfPQ_JKN-KKDo8OnPrQWkkNFMfQ6CAqmDL1cu8MfgCKdSr7WbFxHHD3LEDud2EoZiL-2SGUe-ngUO1x51C8FgSvY20MI-KJyT-lIzRoSe5N06fqVBy4ScU6p6WrtNvr_g09W-_XceC7MjZNCk';

export const ECO_COMMITMENT_IMAGE_URL =
  'https://lh3.googleusercontent.com/aida/ALJJyrBOZifDZMbe-Xf1hbSS68VG68Poq2nB0Lzuermh0LHfgXs0BxDmjuU5tPCuslnuNccgTqSkdxLRfodBbEQtNlVB6f8A0oTtsBDc5KCFC1RtcIfmwxMQh4v34NVSlk2rVGHN-kJdc93G90G0PFeMTToaR7AK_V5UQUHFOUNxVoZ4qTYk4a1lu0TO3hT3sc9CS4IHvnqUGnJb-vjezMvUuN_nD1cybQLkVbC4jNX1ci86QFntsNNVwNKwgw';

export const SOAP_CATEGORIES: SoapCategory[] = [
  'Todos',
  'Hidratantes',
  'Purificantes',
  'Calmantes',
];

export const INITIAL_PRODUCTS: SoapProduct[] = [
  {
    id: 'avena-miel',
    name: 'Jabón de Avena y Miel',
    category: 'Hidratantes',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrCuzOzZn6J8vHuiUS3yNkFOrx8M2syTxxgJ1Ljf_Udtmf_Rmfd6NvdHPGxU7iW7v4LPYEuPtZt5Te3pRcanMEre7M3WmHzfFOFzyhTRVBlmhz9EdGqnJJQBZA_BuBgavgUoUD0QKkKFe7BQj3Xh9hsc5YxP3hgQil0VDk-7hFOlf3NqZwcXO2qoeXrwzMZZQhGnScnKdUwr5tuf9wz_bkRrP-SufEde_8nfte_sepyhauNj8tals54t',
    ingredients: 'Avena coloidal · Miel pura · Aceite de oliva',
    properties: 'Limpieza suave y nutrición cosmética para piel seca o delicada.',
    weight: '110 g · Curado artesanal 4 semanas',
    ritual: 'Humedecer con agua tibia y masajear con espuma cremosa sobre rostro o cuerpo.',
    price: 8.5,
    stock: 18,
  },
  {
    id: 'carbon-activado',
    name: 'Jabón de Carbón Activado',
    category: 'Purificantes',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrCDoiYD5xh7_btZ_aLiWwBy33gUVwjW5cLzmC1b6QPLxNHVRrI0QuOL10y22FmbaoLxxC_7f9Eof5x2Zli5MQfiim5YthmgR_zGpGpZjEWh0Fq-XMhOh4Cd5Kkp0LvZHKpPN6TmM3dx-5Y1Ht9z4_Xnj1hOaYrguJoVCPT8Q7v2siwZxGMiEf74UK4M9Kqy1y170F3EObJkughpFjj2HEWqN2D-yPiF_f--vzQb_Q-0RozdkOZyfU0',
    ingredients: 'Carbón activado vegetal · Árbol de té · Manteca de karité',
    properties: 'Limpieza profunda que ayuda a equilibrar el exceso de grasa.',
    weight: '110 g · Curado artesanal 4 semanas',
    ritual: 'Aplicar por la noche con movimientos circulares suaves y enjuagar con agua fresca.',
    price: 9.0,
    stock: 14,
  },
  {
    id: 'aloe-vera',
    name: 'Jabón de Aloe Vera',
    category: 'Hidratantes',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrC36qOlDo0i_wm6Faz-DN1cH4zqQ1Hb4lE_idSIu2JElXczNLsiFa7QVKR3YJiggOJD0IzcZ57I-kDBaLH2JNTRqZoTOTFEYo5S-Z2plt5Mu53ZRi4gm72s-Hqg3OmD3Gszz2RjG3ZBUfNfZQjNNJusMoCegEGhbDWnLNXzX1jqn4WmXa5PXOdNO1thzdU0_r_j6PqGZlasDVakOCiq4rpkAJMri7qVUyXJr7sX-AEGzDpv',
    ingredients: 'Gel de aloe vera · Almendras dulces · Glicerina vegetal',
    properties: 'Sensación refrescante e hidratación ligera para uso diario.',
    weight: '110 g · Curado artesanal 4 semanas',
    ritual: 'Ideal después de la exposición al sol o ducha matutina para una piel fresca.',
    price: 8.5,
    stock: 22,
  },
  {
    id: 'lavanda',
    name: 'Jabón de Lavanda',
    category: 'Calmantes',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrDj_vdrYus04YPkuxyswsSfGPsHGkC9rtCFMitcYdH5AnFV_2Z2W697vT1YcILGPZcwi-XlkINdBCmz1FxsdsMUYy9Yod4VUeO7nFYoNs7DwFX_GS6yNvl4L2Wvcm6yqBmPjAGVTbc3vCLBTfmvQYYKhe9csTKRqQn5OLiprvFdyF13X9wbGZ3uLw1Y8lAER8veIMKUjJUQ0pYTmxThjYk6RKDahva3RNVPdrT-32SMJvYmhECYVko',
    ingredients: 'Aceite esencial de lavanda · Flores secas · Aceite de coco',
    properties: 'Aroma relajante y suavidad para tu rutina de baño nocturna.',
    weight: '110 g · Curado artesanal 4 semanas',
    ritual: 'Disfrutar en ducha tibia antes de descansar para aprovechar su aroma botánico.',
    price: 9.5,
    stock: 16,
  },
  {
    id: 'calendula',
    name: 'Jabón de Caléndula',
    category: 'Calmantes',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrDMmWa0uTULUUxaNoot5WMJgPHM3GxaYpxNe5bu5ydqy-E1LFiscdXC8wJM_heultKySbprkJ3HsnHjBeDbhuyMTLq5-c06z8xmGAH2EhDDIMO2An7I8btF80Ubd-T71UtRnodtkmoWrI_BgI8ClGAFbQX6O-tMBOh82hCjZAphzMlkcIK4B2jOYqZ_AYVLmnV5r6xNFqUiJzW4-yT2kIDGGvrDNIxvhAmQgQltUQArUuJgb9bg1BQTCw',
    ingredients: 'Pétalos de caléndula · Oliva virgen · Cera vegetal',
    properties: 'Cuidado delicado pensado para pieles sensibles al tacto.',
    weight: '110 g · Curado artesanal 4 semanas',
    ritual: 'Frotar entre las manos húmedas y aplicar la espuma delicada sin fricción excesiva.',
    price: 9.0,
    stock: 12,
  },
  {
    id: 'coco',
    name: 'Jabón de Coco',
    category: 'Hidratantes',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrAuNZ2NZQE_KLB8Rj9hImzaqXh4kvu2Yga69nUP0UHRd1UD49PbiwBWyACukK9n_qozYzQ2PCWiaAx1goZ_cS2cSZMzvDBNYSOR3IuJTEcqNjv-ow_PpVXtA2WTwbNI0ndqvrPmVkR3xdydPXadbxUO-VYT8C7nlqSVm83Vxt3bP163wly4jbreY23OVORMxQoDZRFEo9gtiPwxzXUM8tfMN6KItteiR43uqaqmIu7gq48yYo9rBA',
    ingredients: 'Leche de coco · Aceite de coco prensado en frío · Vitamina E',
    properties: 'Espuma cremosa y tacto sedoso sin sensación de resequedad.',
    weight: '110 g · Curado artesanal 4 semanas',
    ritual: 'Uso diario en manos y cuerpo para mantener suavidad natural.',
    price: 8.0,
    stock: 20,
  },
];

export const BENEFIT_PILLARS: BenefitPillar[] = [
  {
    id: 'ingredientes',
    icon: 'eco',
    title: 'Ingredientes de origen natural',
    description:
      'Aceites vegetales prensados en frío, mantecas botánicas, flores secas y arcillas minerales sin fragancias sintéticas agresivas.',
  },
  {
    id: 'cuidado',
    icon: 'water_drop',
    title: 'Cuidado consciente de la piel',
    description:
      'Limpieza cosmética suave que respeta el equilibrio natural de la piel y aporta sensación de hidratación y frescura.',
  },
  {
    id: 'artesanal',
    icon: 'handyman',
    title: 'Elaboración artesanal',
    description:
      'Fabricados a mano en pequeños lotes con curado lento, cuidando cada corte, textura y aroma botánico de forma dedicada.',
  },
  {
    id: 'empaques',
    icon: 'package_2',
    title: 'Empaques responsables con el medio ambiente',
    description:
      'Envoltorios en papel kraft reciclado, cordel de yute y tintas vegetales, evitando plásticos de un solo uso en cada envío.',
  },
];

export const INITIAL_TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'demo-1',
    badgeLabel: 'Ejemplo #1',
    quote:
      '«Texto de ejemplo editable: El jabón de avena y miel deja una sensación muy suave en la piel y su aroma natural es delicado, nada invasivo.»',
    initials: 'CL',
    author: 'Camila L. (Demo)',
    productName: 'Jabón de Avena y Miel',
    avatarColorClass: 'bg-light-primary-container text-light-on-primary-container',
  },
  {
    id: 'demo-2',
    badgeLabel: 'Ejemplo #2',
    quote:
      '«Texto de ejemplo editable: Me encantó la presentación en papel reciclado sin plásticos. El jabón de lavanda es perfecto para relajarse al final del día.»',
    initials: 'DM',
    author: 'Diego M. (Demo)',
    productName: 'Jabón de Lavanda',
    avatarColorClass: 'bg-light-secondary-container text-light-on-secondary-container',
  },
  {
    id: 'demo-3',
    badgeLabel: 'Ejemplo #3',
    quote:
      '«Texto de ejemplo editable: El jabón de carbón activado hace una espuma ligera y deja el rostro fresco. Excelente atención al realizar el pedido.»',
    initials: 'SR',
    author: 'Sofía R. (Demo)',
    productName: 'Jabón de Carbón Activado',
    avatarColorClass: 'bg-light-tertiary-container text-light-on-tertiary-container',
  },
];

export const INITIAL_CHANNELS: ContactChannels = {
  whatsapp: '+00 000 000 0000 (clic para editar)',
  instagram: '@econatura.artesanal',
  email: 'hola@econatura.ejemplo',
  location: 'Taller artesanal — Agrega tu dirección real para activar mapa',
  hours: 'Lunes a Viernes 9:00 – 18:00 · Sábados 10:00 – 14:00',
};

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'pedidos',
    question: '¿Cómo funcionan los pedidos y entregas?',
    answer:
      'Puedes armar tu selección en el carrito y preparar el resumen del pedido. Una vez conectado a tu WhatsApp comercial o pasarela de pagos, coordinaremos el envío en empaques reciclados con tiempos estimados según tu zona.',
    defaultOpen: true,
  },
  {
    id: 'ingredientes',
    question: '¿Qué ingredientes utilizan en los jabones?',
    answer:
      'Trabajamos con aceites vegetales, mantecas naturales, extractos de plantas, miel, avena, carbón activado y aceites esenciales. Son productos cosméticos de uso diario; no reemplazan tratamientos médicos ni dermatológicos.',
  },
  {
    id: 'conservacion',
    question: '¿Cómo cuidar y conservar mejor cada jabón artesanal?',
    answer:
      'Coloca tu jabón sobre una jabonera ranurada que permita escurrir el agua después de cada uso y mantenlo alejado del chorro directo de la ducha. Así conservará su firmeza, espuma y aroma por más tiempo.',
  },
];
