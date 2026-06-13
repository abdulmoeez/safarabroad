export type StudyCountry = {
  slug: string;
  name: string;
  flag: string;
  tagline: string;
  intro: string;
  benefits: string[];
  universities: string[];
  tuition: string;
  scholarships: string[];
  workRights: string;
  prPathway: string;
};

export const studyCountries: StudyCountry[] = [
  {
    slug: "canada",
    name: "Canada",
    flag: "🇨🇦",
    tagline: "World-class education with a clear PR pathway.",
    intro: "Canada remains the top choice for Pakistani students thanks to its globally ranked universities, post-graduation work permits (PGWP), and a transparent path to permanent residency.",
    benefits: ["3-year post-study work permit", "Affordable tuition vs UK/US", "Multicultural & safe", "Strong job market for graduates"],
    universities: ["University of Toronto", "University of British Columbia", "McGill University", "University of Waterloo", "University of Alberta"],
    tuition: "CAD 15,000 – 35,000 per year",
    scholarships: ["Vanier Canada Graduate Scholarship", "Lester B. Pearson Award", "University-specific entrance scholarships"],
    workRights: "20 hrs/week during studies, full-time during breaks",
    prPathway: "PGWP → Canadian Experience Class → Permanent Residency",
  },
  {
    slug: "australia",
    name: "Australia",
    flag: "🇦🇺",
    tagline: "Globally respected degrees and a sunny lifestyle.",
    intro: "Australia hosts 7 of the world's top 100 universities and offers generous post-study work rights of 2–4 years depending on the qualification.",
    benefits: ["Up to 4 years post-study work rights", "High graduate employability", "Quality of life", "Skilled migration pathways"],
    universities: ["University of Melbourne", "ANU", "University of Sydney", "UNSW", "Monash University"],
    tuition: "AUD 20,000 – 45,000 per year",
    scholarships: ["Australia Awards", "Destination Australia", "University merit scholarships"],
    workRights: "48 hrs/fortnight during studies, unlimited during breaks",
    prPathway: "Temporary Graduate Visa (485) → Skilled Migration",
  },
  {
    slug: "uk",
    name: "United Kingdom",
    flag: "🇬🇧",
    tagline: "Heritage, prestige and a 2-year Graduate Route.",
    intro: "Study at institutions that shaped modern thought. The UK's Graduate Route lets you stay and work for 2 years (3 for PhDs) after graduation.",
    benefits: ["1-year master's programs", "Graduate Route stay-back", "English-speaking environment", "Gateway to Europe"],
    universities: ["University of Oxford", "University of Cambridge", "Imperial College London", "UCL", "University of Edinburgh"],
    tuition: "GBP 12,000 – 30,000 per year",
    scholarships: ["Chevening Scholarship", "Commonwealth Scholarships", "GREAT Scholarships"],
    workRights: "20 hrs/week during term, full-time in vacations",
    prPathway: "Graduate Route → Skilled Worker Visa → Settlement (5 yrs)",
  },
  {
    slug: "usa",
    name: "United States",
    flag: "🇺🇸",
    tagline: "Innovation, scale and the world's best research universities.",
    intro: "The US is home to 7 of the top 10 universities globally and the OPT program lets STEM graduates work for up to 3 years post-study.",
    benefits: ["12-month OPT (36 months for STEM)", "Cutting-edge research", "Massive alumni networks", "Diverse program choices"],
    universities: ["MIT", "Stanford", "Harvard", "UC Berkeley", "Carnegie Mellon"],
    tuition: "USD 25,000 – 60,000 per year",
    scholarships: ["Fulbright Program", "University assistantships", "Need & merit-based aid"],
    workRights: "20 hrs/week on-campus during studies",
    prPathway: "OPT → H-1B → Green Card",
  },
  {
    slug: "germany",
    name: "Germany",
    flag: "🇩🇪",
    tagline: "Tuition-free public universities and an industrial powerhouse.",
    intro: "Most public universities in Germany charge no tuition fees — even for international students. Combine this with a strong economy and 18-month job-search visa post-graduation.",
    benefits: ["Tuition-free public universities", "18-month job-search visa", "Strong engineering & research", "Affordable cost of living"],
    universities: ["TU Munich", "LMU Munich", "Heidelberg University", "RWTH Aachen", "Humboldt University Berlin"],
    tuition: "EUR 0 – 1,500 per year (public)",
    scholarships: ["DAAD Scholarships", "Erasmus+", "Deutschlandstipendium"],
    workRights: "120 full or 240 half days per year",
    prPathway: "Job-Search Visa → EU Blue Card → Settlement",
  },
];

export type VisitCountry = {
  slug: string;
  name: string;
  flag: string;
  purpose: string[];
  documents: string[];
  processing: string;
  fee: string;
};

export const visitCountries: VisitCountry[] = [
  {
    slug: "canada",
    name: "Canada",
    flag: "🇨🇦",
    purpose: ["Tourism & sightseeing", "Family / friends visit", "Business meetings", "Conferences & events", "Weddings"],
    documents: ["Valid passport (6+ months)", "Bank statements (6 months)", "Invitation letter (if applicable)", "Travel itinerary", "Proof of ties to home country"],
    processing: "4 – 8 weeks",
    fee: "CAD 100 (visa) + CAD 85 (biometrics)",
  },
  {
    slug: "australia",
    name: "Australia",
    flag: "🇦🇺",
    purpose: ["Tourism", "Family visit", "Short business trips", "Medical treatment"],
    documents: ["Valid passport", "Bank statements", "Employment letter", "Travel insurance", "Return flight booking"],
    processing: "3 – 6 weeks",
    fee: "AUD 190",
  },
  {
    slug: "uk",
    name: "United Kingdom",
    flag: "🇬🇧",
    purpose: ["Tourism", "Family / friends visit", "Business meetings", "Short courses (under 6 months)"],
    documents: ["Valid passport", "Bank statements (6 months)", "Employment / business proof", "Accommodation details", "Travel plan"],
    processing: "3 weeks (standard)",
    fee: "GBP 115",
  },
  {
    slug: "usa",
    name: "United States",
    flag: "🇺🇸",
    purpose: ["Tourism (B2)", "Business (B1)", "Family visit", "Medical treatment"],
    documents: ["Valid passport", "DS-160 form", "Bank statements", "Proof of income / employment", "Travel insurance"],
    processing: "Depends on appointment availability",
    fee: "USD 185",
  },
];

export const umrahPackages = [
  {
    name: "Economy",
    price: "from PKR 285,000",
    hotelMakkah: "3-star · 800–1200m from Haram",
    hotelMadinah: "3-star · 500m from Masjid an-Nabawi",
    transport: "Shared coach",
    flights: "Group flights, economy",
    nights: "10 nights",
    highlights: ["Group transfers", "Ziyarat tours", "Visa & insurance"],
  },
  {
    name: "Standard",
    price: "from PKR 425,000",
    hotelMakkah: "4-star · 400–600m from Haram",
    hotelMadinah: "4-star · 250m from Masjid an-Nabawi",
    transport: "Private AC coach",
    flights: "Direct flights",
    nights: "12 nights",
    highlights: ["Buffet breakfast", "Guided ziyarat", "24/7 in-city support"],
  },
  {
    name: "Premium",
    price: "from PKR 695,000",
    hotelMakkah: "5-star · Haram-view rooms",
    hotelMadinah: "5-star · adjacent to Masjid an-Nabawi",
    transport: "Private vehicle",
    flights: "Direct premium economy",
    nights: "14 nights",
    highlights: ["Full board", "Dedicated mu'allim", "Concierge service"],
  },
];
