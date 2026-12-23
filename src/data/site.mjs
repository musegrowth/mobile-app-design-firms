// Site-wide settings. Change the domain and email before going live.
export const site = {
  name: "Mobile App Design Firms",
  wordmark: "mobile app design firms",
  url: "https://www.mobileappdesignfirms.com",
  email: "hello@mobileappdesignfirms.com",
  year: 2027,
  reviewed: "December 2026",
  reviewedISO: "2026-12-23",
  description:
    "The ten best mobile app design firms for 2027, compared on the facts buyers need: where they are, what they charge, whether they build the app too, and what to watch for.",
};

// Main menu. Keys are route keys understood by the templates' href().
export const nav = [
  { label: "All firms", route: "agencies" },
  { label: "Categories", route: "disciplines" },
  { label: "Guides", route: "guides" },
  { label: "How we review", route: "method" },
  { label: "Contact", route: "contact" },
];
