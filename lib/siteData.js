export const siteData = {
  phone: "425-238-2699",
  phoneHref: "tel:+14252382699",
  email: "amy2919yael@gmail.com",
  emailHref: "mailto:amy2919yael@gmail.com",
  addressLine1: "16007 39th Ave SE",
  addressLine2: "Bothell, WA 98012",
  fullAddress: "16007 39th Ave SE, Bothell, WA 98012",
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=16007+39th+Ave+SE+Bothell+WA+98012",
  weekdayHours: "6:00am \u2013 5:30pm",
  social: {
    facebook: "https://www.facebook.com/",
    instagram: "https://www.instagram.com/",
    website: "https://www.abccare2.com/",
    yelp: "https://www.yelp.com/"
  }
};

// Order + route mapping for the main navigation and footer "Explore" columns.
export const navItems = [
  { key: "home", href: "/" },
  { key: "about", href: "/about" },
  { key: "gallery", href: "/gallery" },
  { key: "safety", href: "/safety" },
  { key: "services", href: "/services" },
  { key: "curriculum", href: "/curriculum" },
  { key: "subsidized", href: "/subsidized-child-care" },
  { key: "faq", href: "/faq" }
];

export const contactNav = { key: "contact", href: "/contact" };

export const footerExploreLeft = [
  { key: "home", href: "/" },
  { key: "gallery", href: "/gallery" },
  { key: "services", href: "/services" },
  { key: "subsidized", href: "/subsidized-child-care" },
  { key: "contact", href: "/contact" }
];

export const footerExploreRight = [
  { key: "about", href: "/about" },
  { key: "safety", href: "/safety" },
  { key: "curriculum", href: "/curriculum" },
  { key: "faq", href: "/faq" }
];
