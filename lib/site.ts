// Central Code255 site content & config.
// Swap image paths under /public/assets/img for your own brand photography.

export const site = {
  name: "Code255",
  tagline: "We Simplify. We Innovate. We Transform. You Grow.",
  role: "Digital Transformation Partner",
  shortDesc:
    "Code255 is a Digital Transformation Partner helping organizations adopt technology to improve operations, enhance customer experiences, and achieve sustainable growth.",
  website: "code255.tech",
  websiteUrl: "https://code255.tech",
  email: "code255tech@gmail.com",
  phone: "0757 249 910",
  phoneRaw: "255757249910",
  whatsapp: "https://wa.me/255757249910",
  instagram: "https://instagram.com/code255.tech",
  instagramHandle: "code255.tech",
  location: "Tanzania — Serving Africa & Beyond",
  founded: "2024",
};

export type Project = {
  slug: string;
  name: string;
  category: string;
  description: string;
  longDescription: string;
  url: string;
  image: string | null; // null → branded placeholder tile
  gallery: string[]; // slider images (falls back to a branded tile if empty)
  tags: string[];
  services: string[];
  location: string;
  year: string;
  clientNeeds: string;
  approach: string;
  challenge: string;
  results: string[];
  testimonial: { quote: string; author: string };
};

export const projects: Project[] = [
  {
    slug: "first-pace-africa",
    name: "First Pace Africa",
    category: "Travel & Tourism",
    description:
      "A refined safari and travel platform showcasing bespoke journeys across Tanzania, built to turn browsers into booked adventures.",
    longDescription:
      "First Pace Africa needed a digital presence as memorable as the safaris they curate. We designed and built a refined, image-led website that showcases bespoke journeys across Tanzania — from the Serengeti to the great rift — and guides visitors smoothly from inspiration to enquiry. The result is a fast, mobile-first experience that builds trust and turns browsers into booked adventures.",
    url: "https://firstpaceafrica.com/",
    image: "/assets/img/code255/projects/firstpace.jpg",
    gallery: ["/assets/img/code255/projects/firstpace.jpg", "/assets/img/code255/projects/firstpace-2.jpg"],
    tags: ["Website", "Travel & Tourism"],
    services: ["Web Development", "UI/UX Design", "Digital Strategy"],
    location: "Tanzania",
    year: "2025",
    clientNeeds:
      "First Pace Africa needed a digital presence as memorable as the safaris they curate — one that showcases bespoke Tanzanian journeys and guides visitors smoothly from inspiration to enquiry.",
    approach:
      "We designed a refined, image-led website with clear journeys, strong storytelling and prominent enquiry paths — built mobile-first so it performs beautifully on every device.",
    challenge:
      "The challenge was turning breathtaking imagery and rich itineraries into a fast, easy-to-navigate experience that builds booking confidence in a competitive travel market.",
    results: [
      "A polished, trust-building brand presence",
      "Clear journeys from inspiration to enquiry",
      "Fast, mobile-first performance across devices",
      "Stronger booking confidence for visitors",
    ],
    testimonial: {
      quote:
        "Code255 turned our safari experiences into a digital platform that genuinely converts visitors into bookings. Professional, fast and a pleasure to work with.",
      author: "First Pace Africa",
    },
  },
  {
    slug: "milamark",
    name: "Milamark",
    category: "Education & Branding",
    description:
      "A bold digital identity and website for an educational marketing agency shaping Tanzania's educational future.",
    longDescription:
      "Milamark set out to shape Tanzania's educational future, and needed a brand and website to match that ambition. We crafted a bold digital identity and a polished, conversion-focused website that communicates their services to schools, academies and institutions — pairing strong visual design with clear messaging and a structure built for growth.",
    url: "https://milamark.com/",
    image: "/assets/img/code255/projects/milamark.jpg",
    gallery: ["/assets/img/code255/projects/milamark.jpg", "/assets/img/code255/projects/milamark-2.jpg"],
    tags: ["Website", "Branding", "Education"],
    services: ["Branding & Creative Design", "Web Development", "UI/UX Design"],
    location: "Tanzania",
    year: "2025",
    clientNeeds:
      "Milamark set out to shape Tanzania's educational future and needed a brand and website to match that ambition — communicating clearly to schools, academies and institutions.",
    approach:
      "We crafted a bold visual identity and a polished, conversion-focused website, pairing strong design with clear messaging and a structure built for growth.",
    challenge:
      "The challenge was expressing an ambitious educational vision through a distinctive brand while keeping the site simple, credible and easy to navigate.",
    results: [
      "A distinctive, memorable brand identity",
      "A polished, conversion-focused website",
      "Clear messaging for schools & institutions",
      "A foundation built to scale",
    ],
    testimonial: {
      quote:
        "From identity to a polished website, Code255 understood our vision for shaping education in Tanzania and delivered beyond expectations.",
      author: "Milamark",
    },
  },
  {
    slug: "edubridge-africa",
    name: "EduBridge Africa",
    category: "Education",
    description:
      "A study-abroad platform empowering African students to reach their academic and personal aspirations overseas.",
    longDescription:
      "EduBridge Africa helps African students reach their academic and personal aspirations abroad. We built a clear, welcoming platform that presents programs, scholarships and application journeys in a way students and parents can navigate with confidence — reflecting the quality and care behind the service.",
    url: "https://edubridge.africa/",
    image: "/assets/img/code255/projects/edubridge.jpg",
    gallery: ["/assets/img/code255/projects/edubridge.jpg"],
    tags: ["Website", "Education"],
    services: ["Web Development", "UI/UX Design", "Digital Strategy"],
    location: "Africa",
    year: "2025",
    clientNeeds:
      "EduBridge Africa helps students reach their aspirations abroad and needed a clear, welcoming platform to present programs, scholarships and application journeys.",
    approach:
      "We built an approachable, well-structured site that lets students and parents explore everything with confidence — reflecting the quality and care behind the service.",
    challenge:
      "The challenge was organizing a lot of information — programs, scholarships and application steps — into a journey that feels simple and reassuring.",
    results: [
      "A clear, welcoming study-abroad platform",
      "Easy exploration for students & parents",
      "Confident, credible presentation",
      "A structure ready to grow",
    ],
    testimonial: {
      quote:
        "Our study-abroad platform finally reflects the quality of what we offer. Students and parents can now explore everything with confidence.",
      author: "EduBridge Africa",
    },
  },
  {
    slug: "elite-auto-seattle",
    name: "Elite Auto Seattle",
    category: "Automotive",
    description:
      "A sleek, conversion-focused website for Seattle's premier auto repair destination, driving service bookings online.",
    longDescription:
      "Elite Auto is Seattle's premier auto repair destination, and their website needed to convey that quality while making it effortless to book. We delivered a sleek, conversion-focused site with clear services, trust signals and streamlined appointment booking — turning online visitors into scheduled customers.",
    url: "https://www.eliteautoseattle.com/",
    image: "/assets/img/code255/projects/elite-auto.jpg",
    gallery: ["/assets/img/code255/projects/elite-auto.jpg"],
    tags: ["Website", "Automotive"],
    services: ["Web Development", "UI/UX Design"],
    location: "Seattle, USA",
    year: "2025",
    clientNeeds:
      "Elite Auto is Seattle's premier auto repair destination and needed a website that conveys that quality while making it effortless to book a service.",
    approach:
      "We delivered a sleek, conversion-focused site with clear services, trust signals and streamlined appointment booking — turning visitors into scheduled customers.",
    challenge:
      "The challenge was standing out in a competitive local market while making booking so simple that visitors take action right away.",
    results: [
      "A sleek, premium brand presence",
      "Effortless online service booking",
      "Clear services and trust signals",
      "More scheduled appointments",
    ],
    testimonial: {
      quote:
        "A sleek, conversion-focused site that made booking our services effortless. Code255 delivered exactly what our business needed.",
      author: "Elite Auto Seattle",
    },
  },
  {
    slug: "cartech-seattle",
    name: "CarTech Seattle",
    category: "Automotive",
    description:
      "A modern web presence for a Seattle auto-tech and repair business, built to earn trust and generate enquiries.",
    longDescription:
      "CarTech Seattle wanted a modern web presence that earns trust and generates enquiries. We built a clean, professional website that presents their auto-tech and repair services clearly and makes it simple for customers to get in touch.",
    url: "https://cartechseattle.com/",
    image: null,
    gallery: [],
    tags: ["Website", "Automotive"],
    services: ["Web Development", "UI/UX Design"],
    location: "Seattle, USA",
    year: "2025",
    clientNeeds:
      "CarTech Seattle wanted a modern web presence that earns trust and generates enquiries for its auto-tech and repair services.",
    approach:
      "We built a clean, professional website that presents their services clearly and makes it simple for customers to get in touch.",
    challenge:
      "The challenge was building instant credibility for a growing auto-tech business and turning visits into enquiries.",
    results: [
      "A clean, professional web presence",
      "Clear presentation of services",
      "Simple, prominent contact paths",
      "A credible foundation for growth",
    ],
    testimonial: {
      quote:
        "Code255 gave our business a modern, trustworthy website that makes it easy for customers to reach us.",
      author: "CarTech Seattle",
    },
  },
  {
    slug: "lang-towing",
    name: "Lang Towing",
    category: "Local Services",
    description:
      "A fast, reassuring website for a 24/7 towing service across King & Snohomish Counties — one call solves it all.",
    longDescription:
      "Lang Towing provides 24/7 towing across King & Snohomish Counties, and needed a website that reassures stranded customers and drives that one crucial call. We built a fast, trust-first site with prominent contact actions, clear services and social proof — designed so help is always one tap away.",
    url: "https://langtowing.com/",
    image: "/assets/img/code255/projects/langtowing.jpg",
    gallery: ["/assets/img/code255/projects/langtowing.jpg", "/assets/img/code255/projects/langtowing-2.jpg"],
    tags: ["Website", "Local Services"],
    services: ["Web Development", "UI/UX Design"],
    location: "Seattle, USA",
    year: "2025",
    clientNeeds:
      "Lang Towing provides 24/7 towing across King & Snohomish Counties and needed a website that reassures stranded customers and drives that one crucial call.",
    approach:
      "We built a fast, trust-first site with prominent contact actions, clear services and social proof — designed so help is always one tap away.",
    challenge:
      "The challenge was designing for urgency — making it effortless for a stressed customer to call for help immediately, on any device.",
    results: [
      "A fast, reassuring web experience",
      "Prominent, one-tap contact actions",
      "Clear services and social proof",
      "Help that's always one call away",
    ],
    testimonial: {
      quote:
        "Code255 built us a site that gets stranded customers to call fast. Clear, quick and exactly what a 24/7 service needs.",
      author: "Lang Towing",
    },
  },
  {
    slug: "asma-africa",
    name: "ASMA Africa",
    category: "Marketing",
    description:
      "A results-driven site for a travel marketing agency, designed to grow travel bookings and communicate strategy.",
    longDescription:
      "ASMA Africa is a travel marketing agency focused on growing bookings for its clients. We built a results-driven website that communicates their strategy and impact clearly, with a structure and messaging designed to convert visitors and reflect their expertise.",
    url: "https://asma.africa/",
    image: "/assets/img/code255/projects/asma.jpg",
    gallery: ["/assets/img/code255/projects/asma.jpg", "/assets/img/code255/projects/asma-2.jpg"],
    tags: ["Website", "Marketing"],
    services: ["Web Development", "Digital Marketing", "UI/UX Design"],
    location: "USA / Africa",
    year: "2025",
    clientNeeds:
      "ASMA Africa is a travel marketing agency focused on growing bookings for its clients and needed a results-driven site that communicates its strategy and impact.",
    approach:
      "We built a clear, persuasive website with a structure and messaging designed to convert visitors and reflect the agency's expertise.",
    challenge:
      "The challenge was translating a strategic, results-focused offering into a website that itself demonstrates marketing excellence.",
    results: [
      "A results-driven, persuasive website",
      "Clear communication of strategy",
      "A structure built to convert",
      "A presence that reflects expertise",
    ],
    testimonial: {
      quote:
        "Code255 built a site that communicates our strategy and converts — it reflects exactly the results-driven agency we are.",
      author: "ASMA Africa",
    },
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}

export type Service = {
  slug: string;
  title: string;
  icon: string;
  short: string;
  description: string;
  overview: string;
  tags: string[];
  items: string[];
};

export const services: Service[] = [
  {
    slug: "digital-transformation-consulting",
    title: "Digital Transformation Consulting",
    icon: "◎",
    short: "Creating a clear path towards digital growth before technology is introduced.",
    description:
      "Before technology is introduced, organizations need a clear understanding of their challenges and opportunities. Our consulting helps you identify where digital transformation can create the greatest impact — turning ambition into a practical, prioritized roadmap.",
    overview:
      "We start with your business, not the technology. By understanding your operations, customers and goals first, we recommend the right combination of tools and strategy to create meaningful, measurable results.",
    tags: ["Strategy", "Assessment", "Roadmap", "Advisory"],
    items: ["Digital assessment", "Technology strategy & roadmap", "Business process analysis", "Digital growth planning"],
  },
  {
    slug: "custom-software-development",
    title: "Custom Software Development",
    icon: "⚙",
    short: "Solutions designed around how your organization actually works.",
    description:
      "Off-the-shelf software rarely fits the way your organization actually works. We build custom systems — from management platforms to internal tools — designed around your specific processes, so technology supports your operations instead of constraining them.",
    overview:
      "Whether it's a management system, a customer portal or an internal tool, we build secure, scalable software that fits your workflows exactly — and keeps growing with you as your needs evolve.",
    tags: ["ERP & CRM", "Portals", "Internal Tools", "Custom"],
    items: ["ERP, CRM & inventory systems", "HR & financial management", "Industry-specific platforms", "Customer portals & internal tools"],
  },
  {
    slug: "web-development",
    title: "Website & Web Application Development",
    icon: "◈",
    short: "Modern digital experiences that are mobile-first, fast, secure and built for conversion.",
    description:
      "Your website is often the first interaction a customer has with your organization. We create modern digital experiences that are mobile-first, fast, secure, scalable and built for conversion — from corporate websites to complex web applications.",
    overview:
      "From corporate sites to complex web applications, we craft fast, mobile-first experiences with clean design and clear messaging — built to earn trust and turn visitors into customers.",
    tags: ["Websites", "Web Apps", "E-commerce", "Responsive"],
    items: ["Corporate & business websites", "E-commerce platforms", "Web applications & dashboards", "Booking & online platforms"],
  },
  {
    slug: "mobile-app-development",
    title: "Mobile Application Development",
    icon: "▤",
    short: "Convenient, accessible and engaging experiences that bring solutions closer to users.",
    description:
      "Mobile is how people interact with technology today. We develop mobile applications that are simple, reliable and fast — bringing your services closer to customers and employees with experiences built for real-world usage.",
    overview:
      "We design and build mobile apps that are simple, reliable and enjoyable to use — bringing your services closer to customers and teams with experiences built for the real world.",
    tags: ["iOS", "Android", "Cross-platform", "Mobile-first"],
    items: ["Business & customer apps", "Employee apps", "Booking & service platforms", "Industry-specific solutions"],
  },
  {
    slug: "artificial-intelligence",
    title: "Artificial Intelligence Solutions",
    icon: "✦",
    short: "Practical AI that improves efficiency, productivity and customer experiences.",
    description:
      "Artificial intelligence is transforming how organizations operate. We help you explore practical AI opportunities — assistants, intelligent automation and data-driven insights — that improve efficiency and customer experiences without the complexity.",
    overview:
      "We help you move from curiosity to practical results with AI — deploying assistants, intelligent workflows and data insights that improve productivity and customer experiences.",
    tags: ["AI Assistants", "Automation", "Insights", "Integration"],
    items: ["AI assistants", "AI-powered workflows", "Intelligent business insights", "AI integration with existing systems"],
  },
  {
    slug: "business-automation",
    title: "Business Automation",
    icon: "↻",
    short: "Helping organizations work smarter by reducing repetitive tasks.",
    description:
      "Many organizations spend valuable time on repetitive tasks. Automation lets your team focus on higher-value work while improving accuracy and efficiency. We digitize workflows and connect your systems so information flows smoothly.",
    overview:
      "We digitize repetitive processes and connect your systems so information flows smoothly — freeing your team to focus on higher-value work while improving accuracy and speed.",
    tags: ["Workflows", "Integration", "Efficiency", "Automation"],
    items: ["Workflow automation", "Customer communication automation", "Data automation", "System integrations"],
  },
  {
    slug: "branding-creative-design",
    title: "Branding & Creative Design",
    icon: "◇",
    short: "Building strong digital identities that communicate trust, value and uniqueness.",
    description:
      "Technology needs a strong identity behind it. We help organizations create professional brands that communicate trust, value and uniqueness — from strategy and logo design to complete visual identities and marketing materials.",
    overview:
      "We craft brands that communicate trust and uniqueness — from strategy and logo design to complete visual identities and marketing assets that make you memorable.",
    tags: ["Branding", "Logo", "Identity", "Guidelines"],
    items: ["Brand strategy & logo design", "Visual identity & guidelines", "Marketing materials", "Company profiles & assets"],
  },
  {
    slug: "ui-ux-design",
    title: "UI/UX Design",
    icon: "◐",
    short: "Designing experiences people love to use — simple, intuitive and enjoyable.",
    description:
      "Great technology is not only about functionality — it's about how people experience it. Our UI/UX process focuses on understanding users and designing digital products that are simple, intuitive, accessible and enjoyable to use.",
    overview:
      "We design digital products people love to use — grounded in real user research, refined through usability, and delivered as simple, intuitive, accessible experiences.",
    tags: ["UX Research", "UI Design", "Usability", "Accessibility"],
    items: ["User research & journeys", "Interface design", "Usability & accessibility", "Mobile-first experiences"],
  },
  {
    slug: "digital-marketing",
    title: "Digital Marketing & Growth",
    icon: "↗",
    short: "Helping brands attract, engage and retain their audience.",
    description:
      "Digital transformation doesn't end with building technology — organizations also need effective strategies to reach and engage customers. We help brands attract, engage and retain their audience through data-driven digital growth.",
    overview:
      "We help brands reach and retain their audience with data-driven marketing — combining social, advertising, SEO and analytics into a strategy that grows with your goals.",
    tags: ["SEO", "Social", "Advertising", "Growth"],
    items: ["Social media management", "Digital advertising", "Search engine optimization (SEO)", "Digital growth strategy"],
  },
  {
    slug: "cloud-integration",
    title: "Cloud Solutions & System Integration",
    icon: "☁",
    short: "Building connected digital ecosystems with reliable infrastructure.",
    description:
      "Modern organizations require systems that communicate effectively. We help you adopt reliable cloud infrastructure and connect your platforms through APIs and integrations — creating a connected digital ecosystem that scales with you.",
    overview:
      "We help you adopt reliable cloud infrastructure and connect your platforms through clean APIs and integrations — building a connected ecosystem that scales with your organization.",
    tags: ["Cloud", "APIs", "Integration", "Infrastructure"],
    items: ["Cloud-based solutions", "API integrations", "System connections", "Digital infrastructure planning"],
  },
  {
    slug: "support-maintenance",
    title: "Support & Continuous Improvement",
    icon: "∞",
    short: "Technology that evolves with your organization, long after delivery.",
    description:
      "Our relationship doesn't end at delivery. We provide ongoing support to keep your solutions secure, updated and aligned with your growth — improving performance and adding new capabilities over time.",
    overview:
      "Our partnership continues after launch — with proactive maintenance, security updates, performance improvements and new features that keep your solution aligned with your growth.",
    tags: ["Support", "Maintenance", "Security", "Updates"],
    items: ["Maintenance & security updates", "Performance improvements", "Technical assistance", "Feature enhancements"],
  },
];

// Shared "Why Choose Us" reasons for service detail pages.
export const serviceWhyChoose = [
  "Strategic Thinking",
  "Customized Solutions",
  "Complete Transformation",
  "Innovation-Driven Approach",
  "Business-Focused Outcomes",
  "Long-Term Partnership",
  "On-Time Delivery",
];

export function getService(slug: string) {
  return services.find((s) => s.slug === slug);
}

// Founder quote shown in the "From Idea to Impact" section.
// Update `name` to the real founder's name if you'd prefer.
export const founder = {
  quote:
    "We don't believe technology should make businesses more complicated. We believe technology should make businesses better — that belief drives everything we build.",
  name: "Ally Abdallah",
  role: "Founder & CEO, Code255",
};

// Sample testimonials attributed to real client projects.
// Replace the quotes with real client words when you have them.
export type Testimonial = {
  name: string;
  role: string;
  title: string;
  quote: string;
  url: string;
};

export const testimonials: Testimonial[] = [
  {
    name: "First Pace Africa",
    role: "Travel & Tourism",
    title: "A site that sells the journey!",
    quote:
      "Code255 turned our safari experiences into a digital platform that genuinely converts visitors into bookings. Professional, fast and a pleasure to work with.",
    url: "https://firstpaceafrica.com/",
  },
  {
    name: "Milamark",
    role: "Education & Branding",
    title: "Brand and website, nailed.",
    quote:
      "From identity to a polished website, Code255 understood our vision for shaping education in Tanzania and delivered beyond expectations.",
    url: "https://milamark.com/",
  },
  {
    name: "EduBridge Africa",
    role: "Education",
    title: "Empowering our students online.",
    quote:
      "Our study-abroad platform finally reflects the quality of what we offer. Students and parents can now explore everything with confidence.",
    url: "https://edubridge.africa/",
  },
  {
    name: "Elite Auto Seattle",
    role: "Automotive",
    title: "Bookings up, hassle down.",
    quote:
      "A sleek, conversion-focused site that made booking our services effortless. Code255 delivered exactly what our business needed.",
    url: "https://www.eliteautoseattle.com/",
  },
];

// Placeholder articles — swap titles/links for your real blog when ready.
export type ArticleBlock =
  | { type: "h2"; text: string }
  | { type: "p"; text: string }
  | { type: "quote"; text: string; author: string; role: string }
  | { type: "list"; items: string[] }
  | { type: "imgGrid"; images: [string, string] };

export type Article = {
  slug: string;
  title: string;
  category: string;
  date: string;
  isoDate: string; // for SEO structured data
  image: string;
  author: string;
  authorRole: string;
  excerpt: string;
  keywords: string[];
  liveUrl?: string;
  liveLabel?: string;
  body: ArticleBlock[];
};

export const articles: Article[] = [
  {
    slug: "soulmeats-skani-digital-dining-experience",
    title: "How SoulMeats Turned One QR Code Into a Complete Digital Dining Experience",
    category: "SKANI",
    date: "10 July, 2026",
    isoDate: "2026-07-10",
    image: "/assets/img/innerpages/about-page-gallery-img3.jpg",
    author: "Code255 Team",
    authorRole: "Digital Transformation Partner",
    excerpt:
      "See how SoulMeats used SKANI to bring their menu, WiFi, reviews, ordering and table booking together into one scannable link — no app to download.",
    keywords: [
      "SKANI",
      "QR code menu",
      "digital restaurant",
      "restaurant QR code",
      "SoulMeats",
      "digital business profile",
      "QR menu Tanzania",
      "restaurant digital transformation",
    ],
    liveUrl: "https://www.skani.space/soulmeats",
    liveLabel: "See the live SoulMeats SKANI",
    body: [
      { type: "h2", text: "A Great Restaurant With Scattered Information" },
      {
        type: "p",
        text: "SoulMeats is an open-air restaurant built on great food and great vibes. But like most restaurants, its digital presence was spread thin — a menu on one platform, the WiFi password on a printed card, reviews on another app, directions somewhere else, and no simple way to order or book a table. Every one of those touchpoints was an extra step for a hungry guest, and every extra step is a chance to lose them.",
      },
      {
        type: "p",
        text: "The team didn't need another app or a complicated website. They needed one place where a customer could do everything — and they needed it to work the moment someone scanned a code at the table.",
      },
      { type: "h2", text: "One Smart Link With SKANI" },
      {
        type: "p",
        text: "SKANI brings a business's entire digital experience together into a single mobile-first profile, reached through a QR code, a direct link or a quick share. For SoulMeats, that meant everything a guest could want, one scan away — and everything the restaurant needed to update, controlled from one place.",
      },
      {
        type: "list",
        items: [
          "A live digital menu guests can browse instantly at the table",
          "One-tap WiFi access — no more asking staff for the password",
          "Reviews and ratings front and centre to build trust",
          "Find Us with directions straight to the restaurant",
          "Order Now to build an order in seconds",
          "Book a Table to reserve a spot without a phone call",
        ],
      },
      {
        type: "quote",
        text: "Everything a customer needs is one scan away — the menu, WiFi, reviews, ordering and booking, all in a single, beautifully branded link.",
        author: "Code255 Team",
        role: "Digital Transformation Partner",
      },
      { type: "imgGrid", images: ["/assets/img/innerpages/news-insight-details-img1.jpg", "/assets/img/innerpages/news-insight-details-img2.jpg"] },
      { type: "h2", text: "The Results: A Smoother Guest Experience" },
      {
        type: "p",
        text: "With SKANI, SoulMeats replaced a dozen scattered touchpoints with one polished, branded profile. Guests spend less time hunting for information and more time enjoying their meal, staff field fewer repetitive questions, and the restaurant projects a modern, professional identity that matches the quality of its food.",
      },
      {
        type: "p",
        text: "Because SKANI is mobile-first and requires no app download, it works for every customer instantly — whether they're a regular or a first-time visitor who just scanned the code on the wall.",
      },
      { type: "h2", text: "Bring Your Business Into One Experience" },
      {
        type: "p",
        text: "SKANI works for restaurants, hotels, schools, retailers and any organization that wants to connect with customers in a simpler, smarter way. If your information lives in ten different places, SKANI brings it into one.",
      },
    ],
  },
  {
    slug: "havana-properties-255-virtual-tours",
    title: "How Havana Properties Turns Apartment Viewings Into 360° Tours With 255 Virtual Tours",
    category: "255 Virtual Tours",
    date: "03 July, 2026",
    isoDate: "2026-07-03",
    image: "/assets/img/innerpages/about-page-gallery-img2.jpg",
    author: "Code255 Team",
    authorRole: "Digital Transformation Partner",
    excerpt:
      "See how Havana Properties lets guests walk through its furnished Dar es Salaam apartments in immersive 360° — so travelers book their Tanzanian home-away-from-home with total confidence.",
    keywords: [
      "255 Virtual Tours",
      "360 virtual tour",
      "Airbnb virtual tour",
      "furnished apartments Dar es Salaam",
      "apartment virtual tour",
      "short stay Tanzania",
      "Havana Properties",
      "virtual tour Tanzania",
    ],
    liveUrl: "https://255virtualtours.skani.space/Havana_FrenchEmbassy.html",
    liveLabel: "Explore a live 360° tour",
    body: [
      { type: "h2", text: "The Challenge: Booking a Home You Can't Visit First" },
      {
        type: "p",
        text: "Havana Properties offers cozy, safe and family-friendly furnished apartments across Dar es Salaam — from Sinza to Mbezi Beach — a genuine “Tanzanian home, away from home.” But many of their guests book from another city or another country entirely: diaspora travelers coming home, business visitors, and families planning a longer stay.",
      },
      {
        type: "p",
        text: "For those guests, a handful of photos rarely captures what an apartment is really like — the space, the light, the layout, the neighborhood feel. And that uncertainty is often the difference between confidently booking and quietly hesitating.",
      },
      { type: "h2", text: "Immersive 360° Tours of Every Apartment" },
      {
        type: "p",
        text: "255 Virtual Tours turns each apartment into an interactive 360° experience. Instead of scrolling through pictures, guests move through the home naturally — the living room, the bedrooms, the kitchen — looking around in full 360° as if they were standing inside, from any phone or laptop.",
      },
      {
        type: "list",
        items: [
          "Interactive 360° walkthrough of every room in the apartment",
          "Hotspots that highlight amenities, details and each space",
          "One-tap WhatsApp and booking actions right inside the tour",
          "Works on any device — no app or special hardware needed",
        ],
      },
      {
        type: "quote",
        text: "Instead of only seeing photos, guests can experience the apartment virtually — and the confidence that builds before arrival turns interest into a booking.",
        author: "Code255 Team",
        role: "Digital Transformation Partner",
      },
      { type: "imgGrid", images: ["/assets/img/innerpages/news-insight-details-img2.jpg", "/assets/img/innerpages/news-insight-details-img1.jpg"] },
      { type: "h2", text: "The Results: Confident Bookings, Happier Arrivals" },
      {
        type: "p",
        text: "By letting guests walk through an apartment before they book, Havana Properties removes the guesswork. People arrive already knowing exactly what to expect, which means fewer surprises, fewer cancellations, and reviews that reflect a stay that matched the listing.",
      },
      {
        type: "p",
        text: "A virtual tour also markets each apartment far beyond the people who can visit in person — reaching remote and international travelers who would otherwise only ever see a thumbnail.",
      },
      { type: "h2", text: "Show Every Guest the Space Before They Arrive" },
      {
        type: "p",
        text: "255 Virtual Tours is a natural fit for short-stay rentals, hotels, guesthouses and any hospitality business where the space itself is the product. If a place is what you're selling, let people experience it — from anywhere in the world.",
      },
    ],
  },
];

export function getArticle(slug: string) {
  return articles.find((a) => a.slug === slug);
}

export type Industry = {
  slug: string;
  name: string;
  icon: string;
  short: string;
  description: string;
  solutions: string[];
  opportunities: string[];
};

export const industries: Industry[] = [
  {
    slug: "education",
    name: "Education",
    icon: "🎓",
    short: "Empowering institutions through digital transformation — reducing admin workload and improving communication.",
    description:
      "Education is evolving beyond traditional classrooms. Schools, colleges and training institutions need modern solutions to improve administration, communication, learning experiences and engagement. Code255 helps institutions digitize their operations and connect better with students and parents.",
    solutions: ["School & student information systems", "Learning management & portals", "Parent communication & fee management", "Online registration & attendance", "Institution websites & digital marketing"],
    opportunities: ["Reduce administrative workload", "Improve school–parent communication", "Organize student information", "Enhance learning experiences", "Create stronger digital visibility"],
  },
  {
    slug: "healthcare",
    name: "Healthcare",
    icon: "🏥",
    short: "Reliable, secure and efficient systems that improve operations and patient experiences.",
    description:
      "Healthcare organizations require reliable, secure and efficient systems that improve both operational processes and patient experiences. Code255 builds digital solutions that streamline operations and make services more accessible.",
    solutions: ["Hospital management systems", "Patient management platforms", "Appointment & digital health portals", "Internal management tools", "Healthcare websites & data solutions"],
    opportunities: ["Improve patient experiences", "Streamline operations", "Reduce manual processes", "Organize healthcare information", "Improve accessibility of services"],
  },
  {
    slug: "hospitality-tourism",
    name: "Hospitality & Tourism",
    icon: "🏨",
    short: "Creating better guest experiences and stronger online presence.",
    description:
      "Hospitality is built around experiences. Hotels, resorts, apartments and tourism businesses need digital solutions that attract guests, improve communication and deliver memorable experiences. Code255 helps hospitality brands showcase their properties and increase booking confidence.",
    solutions: ["Hospitality websites", "Booking platforms", "Guest experience systems", "Virtual tours", "Customer engagement & digital marketing"],
    opportunities: ["Showcase properties digitally", "Increase booking confidence", "Improve guest communication", "Create personalized experiences", "Strengthen online presence"],
  },
  {
    slug: "restaurants-food",
    name: "Restaurants & Food",
    icon: "🍽️",
    short: "Transforming how restaurants connect with customers.",
    description:
      "The restaurant industry is becoming increasingly digital. Customers expect easy access to menus, ordering, locations, promotions and reviews. Code255 helps restaurants modernize their customer experience and build stronger digital brands.",
    solutions: ["Digital menus", "Restaurant websites", "Ordering platforms", "Loyalty & customer engagement", "Marketing automation"],
    opportunities: ["Improve customer convenience", "Reduce dependency on printed materials", "Promote offers effectively", "Improve customer engagement", "Build stronger digital brands"],
  },
  {
    slug: "real-estate",
    name: "Real Estate",
    icon: "🏡",
    short: "Digitizing property experiences and generating better leads.",
    description:
      "Property decisions are increasingly influenced by digital experiences. Code255 helps real estate companies present properties better and manage operations more effectively — from listings to virtual tours.",
    solutions: ["Property listing platforms", "Real estate websites", "Virtual property tours", "Customer & lead management", "Digital marketing solutions"],
    opportunities: ["Showcase properties remotely", "Generate better leads", "Improve customer trust", "Manage property information efficiently"],
  },
  {
    slug: "retail-ecommerce",
    name: "Retail & E-commerce",
    icon: "🛍️",
    short: "Helping businesses sell smarter with connected digital commerce.",
    description:
      "Customers increasingly expect convenient digital shopping experiences. Code255 helps retailers move from traditional selling to connected digital commerce, reaching more customers and increasing sales.",
    solutions: ["E-commerce platforms", "Inventory systems", "Customer management", "Digital catalogues", "Payment integrations & analytics"],
    opportunities: ["Reach more customers", "Manage inventory better", "Improve customer experience", "Increase sales opportunities"],
  },
  {
    slug: "construction-engineering",
    name: "Construction & Engineering",
    icon: "🏗️",
    short: "Building smarter operations for complex projects and teams.",
    description:
      "Construction and engineering organizations manage complex projects, teams and information. Digital solutions improve coordination and efficiency. Code255 helps these organizations organize information and enhance communication.",
    solutions: ["Project management systems", "Document management platforms", "Client portals", "Internal management tools", "Business websites"],
    opportunities: ["Improve project visibility", "Organize information", "Enhance communication", "Reduce operational inefficiencies"],
  },
  {
    slug: "government-institutions",
    name: "Government & Institutions",
    icon: "🏛️",
    short: "Supporting digital public services with accessibility and transparency.",
    description:
      "Organizations serving communities require reliable technology that improves accessibility, transparency and efficiency. Code255 supports institutions with digital platforms that improve service delivery.",
    solutions: ["Digital platforms", "Information systems", "Citizen portals", "Internal management systems", "Communication platforms"],
    opportunities: ["Improve service delivery", "Digitize processes", "Increase accessibility", "Create better user experiences"],
  },
  {
    slug: "startups-smes",
    name: "Startups & SMEs",
    icon: "🚀",
    short: "Helping growing businesses build strong, scalable digital foundations.",
    description:
      "Small and medium businesses need technology that is practical, affordable and scalable. Code255 helps startups and SMEs establish strong digital foundations and compete digitally.",
    solutions: ["Business websites", "Digital branding", "Custom software & automation", "Customer platforms", "Digital marketing & growth systems"],
    opportunities: ["Establish credibility", "Improve operations", "Automate tasks", "Scale efficiently", "Compete digitally"],
  },
];

export function getIndustry(slug: string) {
  return industries.find((i) => i.slug === slug);
}

export type Product = {
  slug: string;
  name: string;
  tagline: string;
  eyebrow: string;
  intro: string;
  description: string;
  features: string[];
  benefits: { t: string; d: string }[];
  cta: string;
  /** Theme product-details fields */
  category: string;
  tags: string[];
  gallery: string[];
  detailParagraphs: string[];
  secondaryCta: string;
  /** Live product demo (real deployed example). */
  liveUrl: string;
  liveLabel: string;
};

export const products: Product[] = [
  {
    slug: "skani",
    name: "SKANI",
    tagline: "Your Digital Business Experience",
    eyebrow: "Digital Business Experience",
    intro: "Connect businesses with their customers through one smart experience.",
    description:
      "Businesses often have their information scattered across websites, social media, maps, menus and brochures. SKANI solves this by bringing everything together into one mobile-first digital experience — accessed by a QR code, a direct link or digital sharing. It's a simple gateway between organizations and their customers.",
    features: [
      "Business info, services, products, hours & locations",
      "Call, WhatsApp, directions, social & enquiries in one tap",
      "Images, videos, menus, catalogues, promotions & events",
      "Industry experiences for restaurants, hotels, schools & more",
    ],
    benefits: [
      { t: "Improve Customer Experience", d: "Everything customers need in one simple place." },
      { t: "Strengthen Digital Presence", d: "A professional, organized digital identity." },
      { t: "Increase Accessibility", d: "Business information available anytime, anywhere." },
      { t: "Connect Physical & Digital", d: "QR technology bridges real-world and digital experiences." },
    ],
    cta: "Get SKANI",
    category: "Digital Business Experience",
    tags: ["QR Technology", "Mobile-First", "Business Profile"],
    gallery: [
      "/assets/img/innerpages/product-details-img1.jpg",
      "/assets/img/innerpages/product-details-img2.jpg",
      "/assets/img/innerpages/product-details-img3.jpg",
    ],
    detailParagraphs: [
      "SKANI brings a business's entire digital presence together into one smart, mobile-first experience. Instead of sending customers chasing information across a website, social pages, maps and printed menus, everything lives in a single place they reach through a QR code, a direct link or a quick digital share — the gateway between an organization and its customers.",
      "From services, products, hours and locations to one-tap calling, WhatsApp, directions and enquiries, SKANI is built around how customers actually behave. Rich media like images, videos, menus, catalogues and promotions keep the experience alive, while tailored industry layouts help restaurants, hotels, schools and more present themselves at their best.",
    ],
    secondaryCta: "Talk to Us",
    liveUrl: "https://www.skani.space/soulmeats",
    liveLabel: "See a live SKANI",
  },
  {
    slug: "255-virtual-tours",
    name: "255 Virtual Tours",
    tagline: "Experience Places Before You Visit",
    eyebrow: "Immersive Experiences",
    intro: "Immersive 360° experiences that showcase physical spaces from anywhere.",
    description:
      "255 Virtual Tours transforms physical locations into interactive digital experiences. Visitors can navigate through spaces, explore different areas and discover information using any device. Instead of only seeing photos, customers can experience a location virtually — building confidence before they visit.",
    features: [
      "Interactive 360° navigation of real spaces",
      "Information hotspots with details & contact actions",
      "Multimedia integration — images, video, audio & links",
      "Mobile-friendly access on any device",
    ],
    benefits: [
      { t: "Increase Customer Confidence", d: "Let customers understand a location before visiting." },
      { t: "Improve Marketing", d: "More engaging than traditional images." },
      { t: "Reach More People", d: "Anyone, anywhere can explore the space." },
      { t: "Stand Out", d: "Offer a modern, competitive digital experience." },
    ],
    cta: "Request a Tour",
    category: "Immersive Experiences",
    tags: ["360° Tours", "Interactive", "Virtual Reality"],
    gallery: [
      "/assets/img/innerpages/product-details-img2.jpg",
      "/assets/img/innerpages/product-details-img1.jpg",
      "/assets/img/innerpages/product-details-img3.jpg",
    ],
    detailParagraphs: [
      "255 Virtual Tours turns real, physical locations into interactive digital experiences. Rather than scrolling through a handful of photos, visitors can move through a space, look around in full 360°, and explore different areas naturally on any device — building genuine familiarity and confidence before they ever arrive.",
      "Interactive hotspots layer in the details that matter: descriptions, images, video, audio, links and direct contact actions, all placed exactly where they make sense inside the tour. For hotels, venues, campuses, showrooms and attractions, it's a modern, memorable way to market a place and reach an audience far beyond the people who can visit in person.",
    ],
    secondaryCta: "Talk to Us",
    liveUrl: "https://255virtualtours.skani.space/Havana_FrenchEmbassy.html",
    liveLabel: "Explore a live tour",
  },
];

export function getProduct(slug: string) {
  return products.find((p) => p.slug === slug);
}

export type NavItem = {
  label: string;
  href: string;
  children?: { label: string; href: string }[];
};

export const nav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  {
    label: "Services",
    href: "/services",
    children: [
      { label: "All Services", href: "/services" },
      ...services.map((s) => ({ label: s.title, href: `/services/${s.slug}` })),
    ],
  },
  { label: "Industries", href: "/industries" },
  { label: "Products", href: "/products" },
  {
    label: "Projects",
    href: "/projects",
    children: [
      { label: "All Projects", href: "/projects" },
      ...projects.map((p) => ({ label: p.name, href: `/projects/${p.slug}` })),
    ],
  },
  { label: "Contact", href: "/contact" },
];
