/** Single source of truth. Rebrand the whole site by editing this file only, then run `npm run brand`. */
export type Doctor = { name: string; qualification: string; registrationNo: string; photo: string; bio: string };
export type Hours = { days: string; dow: number[]; open: string; close: string };

export const clinic = {
  isDemo: true, // true = noindex, "Concept design" note in the footer, sample labels on
  name: "Avenra Aesthetics", // demo name, replace per client
  shortName: "Avenra",
  tagline: "Skin and hair, treated with care",
  accent: "#B04A26", // buttons, links and focus. Keep at least 4.5:1 contrast on white
  logo: {
    useFile: false, // true = show the client's own files below, unchanged; false = drawn mark + name
    mark: "/brand/mark.svg",
    lockup: "/brand/lockup.svg",
    light: "/brand/lockup-light.svg",
  },
  phoneDisplay: "+91 XXXXX XXXXX", // only a placeholder; the real display is formatted from phoneE164
  phoneE164: "", // "+91" + 10 digits, no spaces
  whatsapp: "", // "91" + 10 digits, no plus
  email: "hello@example.com",
  address: {
    line1: "[Floor, building name]", // lines in [brackets] are treated as not supplied yet
    line2: "[Road, landmark or metro pillar no.]",
    area: "Edappally",
    city: "Kochi",
    district: "Ernakulam",
    state: "Kerala",
    pin: "682024",
    country: "IN",
  },
  nearestMetro: "Edappally",
  geo: { lat: null as number | null, lng: null as number | null },
  mapsUrl: "",
  hours: [
    { days: "Monday to Saturday", dow: [1, 2, 3, 4, 5, 6], open: "10:00", close: "18:30" },
    { days: "Sunday", dow: [0], open: "10:00", close: "17:00" }, // leave Sunday out if closed
  ] as Hours[],
  consultationFee: null as number | null, // rupees, e.g. 500
  reviewer: { name: "", qualification: "", date: "" }, // date as DD/MM/YYYY
  contentUpdated: "2026-12-29", // ISO date, shown as DD/MM/YYYY
  areasServed: ["Edappally", "Palarivattom", "Kaloor", "Kadavanthra", "Panampilly Nagar", "Vyttila",
    "Kakkanad", "Marine Drive", "Fort Kochi", "Thrippunithura", "Aluva"],
  social: { instagram: "", facebook: "", youtube: "" },
  doctors: [] as Doctor[],
  siteUrl: "https://example.com",
};
