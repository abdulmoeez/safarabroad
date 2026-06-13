export type Article = {
  slug: string;
  title: string;
  excerpt: string;
  category: "Study Abroad" | "Visa" | "Immigration" | "Guides";
  author: string;
  date: string;
  read: string;
  cover?: string;
  // simple HTML-ish blocks
  body: { type: "p" | "h2" | "h3" | "ul" | "quote"; text?: string; items?: string[] }[];
};

export const articles: Article[] = [
  {
    slug: "study-canada-from-pakistan-2026",
    title: "How to Study in Canada from Pakistan: A Step-by-Step 2026 Guide",
    excerpt:
      "From choosing a DLI and proving funds to landing your study permit — a clear, no-fluff roadmap for Pakistani students applying to Canada in 2026.",
    category: "Study Abroad",
    author: "Safar Abroad Counsellors",
    date: "2026-05-22",
    read: "12 min read",
    body: [
      { type: "p", text: "Canada continues to be the most popular destination for Pakistani students in 2026, and for good reason: globally ranked universities, a 3-year Post-Graduation Work Permit, and one of the clearest pathways to permanent residency in the world." },
      { type: "h2", text: "Step 1 — Pick a DLI that fits your goals" },
      { type: "p", text: "Only Designated Learning Institutions (DLIs) can host international students. Beyond the brand name, look at PGWP eligibility, co-op programs, tuition vs. living costs in the city, and the post-graduation employment rate of the program you're considering." },
      { type: "h2", text: "Step 2 — Prepare for English proficiency" },
      { type: "p", text: "IELTS Academic remains the standard for most universities and the SDS stream requires a minimum overall band of 6.0 (no band below 6.0). PTE Academic is also accepted under SDS as of August 2023." },
      { type: "h2", text: "Step 3 — Show genuine funds" },
      { type: "ul", items: [
        "Tuition for one academic year (paid or proof of capacity to pay)",
        "A Guaranteed Investment Certificate (GIC) of CAD 20,635 for living expenses",
        "Proof of unencumbered funds in your sponsor's account for the last 4–6 months",
      ] },
      { type: "h2", text: "Step 4 — File a strong study permit application" },
      { type: "p", text: "A clear Statement of Purpose, complete financial documentation, and a study plan that matches your background are non-negotiable. Most refusals trace back to one of three things: weak ties to Pakistan, gaps not explained, or a program that doesn't fit the applicant's profile." },
      { type: "quote", text: "Your application is a story. Make the narrative consistent — your academic record, your funds, your career plan and your chosen program should all point in the same direction." },
      { type: "h2", text: "How Safar Abroad helps" },
      { type: "p", text: "We screen your profile against current IRCC trends, shortlist DLIs that match your budget and career goal, prepare a refusal-proof SOP, and file your study permit with full documentation — from GIC to medicals." },
    ],
  },
  {
    slug: "uk-graduate-route-explained",
    title: "The UK Graduate Route Explained for Pakistani Students",
    excerpt:
      "Two years of unrestricted work after graduation, no employer sponsorship needed — here's exactly how the UK Graduate Route works in 2026.",
    category: "Study Abroad",
    author: "Safar Abroad Counsellors",
    date: "2026-04-10",
    read: "7 min read",
    body: [
      { type: "p", text: "The UK Graduate Route lets international students stay in the UK for 2 years (3 years for PhD graduates) after completing an eligible course — without needing a job offer or employer sponsorship." },
      { type: "h2", text: "Who is eligible?" },
      { type: "ul", items: [
        "You completed a UK bachelor's, master's, or PhD at a track-record sponsor",
        "You held a valid Student visa when you finished the course",
        "You apply before your Student visa expires",
      ] },
      { type: "h2", text: "What you can do on the Graduate Route" },
      { type: "p", text: "Work in almost any role at any skill level, switch jobs freely, be self-employed, or take time to job-hunt. The only restrictions are no access to public funds and no professional sportsperson roles." },
      { type: "h2", text: "Converting to a Skilled Worker visa" },
      { type: "p", text: "Once you land a sponsored role above the salary threshold, you can switch from Graduate Route to Skilled Worker — which is the route that counts toward Indefinite Leave to Remain (ILR) after 5 years." },
    ],
  },
  {
    slug: "australia-student-visa-subclass-500-checklist",
    title: "Australia Student Visa (Subclass 500) — Complete 2026 Checklist",
    excerpt:
      "GTE statement, financial evidence, English-test scores and OSHC — the full document set Pakistani students need for an Australia Subclass 500 application.",
    category: "Visa",
    author: "Safar Abroad Counsellors",
    date: "2026-03-18",
    read: "10 min read",
    body: [
      { type: "p", text: "Australia's Subclass 500 student visa lets you study full-time at a registered course for up to 5 years. Approval depends heavily on the strength of your Genuine Student (GS) requirement and financial evidence." },
      { type: "h2", text: "Core documents" },
      { type: "ul", items: [
        "Valid passport (6+ months validity)",
        "Confirmation of Enrolment (CoE) from your CRICOS-registered provider",
        "Genuine Student (GS) statement — replaced the GTE in 2024",
        "English proficiency: IELTS 5.5 overall (6.0 for direct entry to most universities)",
        "Overseas Student Health Cover (OSHC) for the full visa duration",
        "Financial evidence: AUD 29,710/year living costs + tuition + travel",
      ] },
      { type: "h2", text: "What case officers actually look for" },
      { type: "p", text: "A clear career narrative that explains why this course, why Australia, and how it fits your plans after graduation. Generic statements get refused; specific, evidence-backed ones get approved." },
    ],
  },
  {
    slug: "canada-visit-visa-rejection-reasons",
    title: "Top 7 Reasons Canada Visitor Visas Get Refused (and How to Fix Them)",
    excerpt:
      "Weak ties to home country, insufficient funds, vague purpose — the most common Canada visitor visa refusal grounds and exactly how to address each one.",
    category: "Visa",
    author: "Safar Abroad Counsellors",
    date: "2026-02-09",
    read: "8 min read",
    body: [
      { type: "p", text: "Canada visitor visa refusal letters are short and rarely explain the real reason. Almost every refusal we see falls into one of seven categories — and each has a clear fix." },
      { type: "h2", text: "1. Weak ties to Pakistan" },
      { type: "p", text: "Show employment letters, property ownership, family responsibilities, and ongoing business interests. The officer needs to believe you have strong reasons to return." },
      { type: "h2", text: "2. Insufficient or unexplained funds" },
      { type: "p", text: "6 months of bank statements showing consistent activity beat a single large deposit. If a sponsor is funding the trip, include their affidavit, ITR and proof of relationship." },
      { type: "h2", text: "3. Vague purpose of visit" },
      { type: "p", text: "A day-by-day itinerary, hotel bookings, and a clear invitation letter (if visiting family) dramatically increase approval chances." },
      { type: "h2", text: "4–7. Travel history, documentation gaps, status in Canada, and immigration history" },
      { type: "p", text: "Build a travel history with easier visas first (Malaysia, Türkiye, GCC). Submit a complete document checklist. Disclose all previous refusals truthfully." },
    ],
  },
  {
    slug: "germany-job-search-visa-pakistan",
    title: "Germany's Job-Seeker Visa: A Practical Guide for Pakistani Professionals",
    excerpt:
      "Move to Germany for up to 12 months to find a job — eligibility, funds, recognition of qualifications and the smooth path to an EU Blue Card.",
    category: "Immigration",
    author: "Safar Abroad Counsellors",
    date: "2026-01-26",
    read: "11 min read",
    body: [
      { type: "p", text: "Germany's Job-Seeker Visa (Chancenkarte and the classic Arbeitsplatzsuche) lets qualified professionals from Pakistan move to Germany for up to 12 months specifically to find a job matching their qualifications." },
      { type: "h2", text: "Who can apply?" },
      { type: "ul", items: [
        "Bachelor's or master's degree (recognised in Germany — check Anabin database)",
        "At least 5 years of relevant professional experience (for Chancenkarte points)",
        "German A1 or English B2 language proof",
        "Proof of funds: ~EUR 12,324 for the year (blocked account or formal sponsorship)",
        "Health insurance covering the full stay",
      ] },
      { type: "h2", text: "Why Germany?" },
      { type: "p", text: "Acute shortage of skilled workers in IT, engineering, healthcare and skilled trades, no tuition for public universities if you decide to upskill, and a clear path from Job-Seeker → EU Blue Card → Permanent Residency in 21–33 months." },
      { type: "h2", text: "How Safar Abroad helps" },
      { type: "p", text: "We assess your eligibility under the new Chancenkarte points system, handle Anabin/ZAB qualification recognition, prepare a Germany-ready CV (Lebenslauf), and book your visa appointment at the German embassy in Islamabad." },
    ],
  },
];
