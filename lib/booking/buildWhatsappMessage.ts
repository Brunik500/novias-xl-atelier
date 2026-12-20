export const WHATSAPP_NUMBER = "56939549502";

export interface BookingRequestData {
  name: string;
  whatsapp: string;
  email: string;
  city: string;
  weddingDate: string;
  appointmentLocation: string;
  interest: string;
  discovery: string;
  story: string;
}

const interestLabels: Record<string, string> = {
  collection: "Conocer la colección",
  custom: "Crear un diseño personalizado",
  undecided: "Todavía no lo sé",
};

const appointmentLocationLabels: Record<string, string> = {
  "villarrica-lican-ray": "Villarrica · Lican Ray",
  "santiago-buin": "Santiago · Buin",
  online: "Cita online",
};

const discoveryLabels: Record<string, string> = {
  instagram: "Instagram",
  google: "Google",
  recomendación: "Recomendación",
  facebook: "Facebook",
  pinterest: "Pinterest",
  otro: "Otro",
};

function formatWeddingDate(date: string) {
  const [year, month, day] = date.split("-");
  return `${day}/${month}/${year}`;
}

export function buildWhatsappMessage(data: BookingRequestData) {
  const interest = interestLabels[data.interest] ?? data.interest;
  const appointmentLocation =
    appointmentLocationLabels[data.appointmentLocation] ?? data.appointmentLocation;
  const discovery = discoveryLabels[data.discovery] ?? data.discovery;

  return [
    "🌸 Hola Ross.",
    "",
    "Mi nombre es:",
    data.name,
    "",
    "Me caso el:",
    formatWeddingDate(data.weddingDate),
    "",
    "Ciudad:",
    data.city,
    "",
    `Lugar de la cita: ${appointmentLocation}`,
    "",
    "Me interesa:",
    interest,
    "",
    "¿Cómo conocí Novias XL Atelier?",
    discovery,
    "",
    "Mis datos de contacto:",
    `WhatsApp: ${data.whatsapp}`,
    `Correo: ${data.email}`,
    "",
    "Quiero contarte un poco sobre mi matrimonio:",
    data.story,
    "",
    "Espero poder vivir esta experiencia con ustedes.",
    "",
    "¡Muchas gracias!",
  ].join("\n");
}
