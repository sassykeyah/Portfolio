const PROJECTS = [
  {
    id: "canberra-blind-society",
    type: "graphic",
    title: "Canberra Blind Society — Social Media & Marketing",
    summary: "Social media and marketing for the Canberra Blind Society and Eyes for Life Canberra, two connected brands with their own clear look.",
    thumbnail: "assets/cbs-1.webp",
    thumbnailAlt: "Four social media posts in navy and burgundy for the Canberra Blind Society and Eyes for Life Canberra",
    year: "2024–Now",
    featured: true,
    href: "project7.html"
  },
  {
    id: "consultant-cafe-cards",
    type: "graphic",
    title: "Consultant Cafe — Card Deck & Packaging",
    summary: "A deck of 50+ double-sided cards, and the box they come in, that helps consultants practise real workplace scenarios.",
    thumbnail: "assets/cards-1.webp",
    thumbnailAlt: "Illustrated Consultant Cafe card box standing beside the front and back of a scenario card on a purple background",
    year: "2026",
    featured: true,
    href: "project8.html"
  },
  {
    id: "bmw-car-wrap",
    type: "graphic",
    title: "Red Dirt, Blue Skies — BMW Car Wrap",
    summary: "An illustrated typography car wrap capturing the flora and fauna of the Australian desert, shortlisted in the BMW & University of Canberra competition.",
    thumbnail: "assets/wrap-1.webp",
    thumbnailAlt: "Side view of a BMW wrapped in blue sky and red dirt artwork, with a bilby and a thorny devil, parked on illustrated red dirt",
    year: "2024",
    featured: true,
    href: "project6.html"
  },
  {
    id: "gambado-kinetic-type",
    type: "graphic",
    title: "Gambado Sans — Kinetic Typography",
    summary: "A 30-second kinetic typography video that shows off a playful font by making its words act out what they say.",
    thumbnail: "assets/gambado-thumb.webp",
    thumbnailAlt: "The words \"From the norm\" in large, tilted green, orange and red letters on a pale blue background",
    year: "2025",
    featured: true,
    href: "project9.html"
  },
  {
    id: "tactile-maps",
    type: "graphic",
    title: "House of Representatives & Senate — Tactile Maps",
    summary: "Tactile chamber maps commissioned by the Parliamentary Education Office for students and visitors who are vision impaired.",
    thumbnail: "assets/tactile-maps.webp",
    thumbnailAlt: "Tactile maps of the House of Representatives and Senate chambers with raised textures and braille labels",
    year: "2025",
    featured: true,
    href: "project3.html"
  },
  {
    id: "consultant-cafe",
    type: "web",
    title: "Consultant Cafe — Landing Page Redesign",
    summary: "End-to-end redesign of Consultant Cafe's landing page — from journey maps to high-fidelity Figma prototypes to a custom Ghost CMS build.",
    thumbnail: "assets/consultant-cafe-hero.webp",
    thumbnailAlt: "Preview of the redesigned Consultant Cafe landing pages, showing the business owner and individual variants side by side",
    year: "2026",
    featured: true,
    href: "project4.html"
  },
  {
    id: "404-not-found",
    type: "web",
    title: "24hr Design Challenge — 404: Page Not Found",
    summary: "An interactive narrative built in 24 hours, exploring digital disconnection through the metaphor of 404 errors.",
    thumbnail: "assets/404-not-found.webp",
    thumbnailAlt: "Collation of screenshots from the 404: Page Not Found project showing a dark console-style interactive interface",
    year: "2025",
    featured: true,
    href: "project1.html"
  },
  {
    id: "spotify-rewind",
    type: "web",
    title: "Spotify Rewind",
    summary: "An interactive timeline pairing Australia's historical moments with the most popular ARIA songs of each year.",
    thumbnail: "assets/spotify-rewind.webp",
    thumbnailAlt: "Screenshot of the Spotify Rewind home page showing a retro 80s-style interactive timeline",
    year: "2025",
    featured: true,
    href: "project2.html"
  },
  {
    id: "urbeez",
    type: "web",
    title: "Urbeez: Urban Gardening Community Platform",
    summary: "A coded high-fidelity prototype for an urban farming community, pairing reliable horticultural information with an active forum.",
    thumbnail: "assets/urbeez-hero.webp",
    thumbnailAlt: "Preview of the Urbeez urban gardening platform, showing the home page with community forum, library, and events together",
    year: "2024",
    featured: true,
    href: "project5.html"
  }
];

function validateProjects(projects) {
  const seenIds = new Set();
  const required = ["id", "type", "title", "summary", "thumbnail", "thumbnailAlt", "year", "featured", "href"];
  const allowedTypes = ["web", "graphic"];

  projects.forEach((p, i) => {
    required.forEach(key => {
      if (p[key] === undefined || p[key] === null || p[key] === "") {
        console.error(`[projects] Project at index ${i} (${p.id || "no id"}) is missing required field: ${key}`);
      }
    });

    if (!allowedTypes.includes(p.type)) {
      console.error(`[projects] Project ${p.id} has invalid type: ${p.type}. Must be "web" or "graphic".`);
    }

    if (seenIds.has(p.id)) {
      console.error(`[projects] Duplicate project id: ${p.id}`);
    }
    seenIds.add(p.id);

    if (typeof p.summary === "string" && p.summary.length > 200) {
      console.warn(`[projects] Summary for ${p.id} is longer than 200 chars — keep to one sentence.`);
    }
  });
}

validateProjects(PROJECTS);
