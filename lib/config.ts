// Site configuration and constants

export const siteConfig = {
  name: "Persefon 🇬🇷",
  tagline: "Authentic Greek Souvlaki in Antwerp",
  description:
    "Experience the taste of Greece at Persefon. Authentic souvlaki, gyros, and Mediterranean cuisine in the heart of Antwerp, Belgium.",
  url: "https://persefon.be",
  email: "info@persefon.be",
  phone: "+32 3 200 00 00",
  address: {
    street: "Groenplaats 12",
    city: "Antwerp",
    postalCode: "2000",
    country: "Belgium",
  },
  openingHours: {
    monday: { open: "11:00", close: "22:00" },
    tuesday: { open: "11:00", close: "22:00" },
    wednesday: { open: "11:00", close: "22:00" },
    thursday: { open: "11:00", close: "22:00" },
    friday: { open: "11:00", close: "23:00" },
    saturday: { open: "11:00", close: "23:00" },
    sunday: { open: "12:00", close: "21:00" },
  },
  social: {
    instagram: "https://instagram.com/persefon.antwerp",
    facebook: "https://facebook.com/persefon.antwerp",
    tripadvisor: "https://tripadvisor.com/persefon",
  },
};

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/menu", label: "Menu" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export const colors = {
  mediterranean: "#1a3a5c",
  warmwhite: "#faf8f3",
  terracotta: "#c9623f",
  olive: "#b8a55a",
};
