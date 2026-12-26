export interface FaqItem {
  question: string;
  answer: string;
}

export const industries = [
  {
    slug: "hospitality",
    title: "Hospitality",
    summary:
      "Guestrooms, public areas and back-of-house. We source furniture, hardware, linen, guest supplies, operating supplies and appliances for hotels, resorts, serviced apartments and regional hospitality groups.",
    overview:
      "Hotels, resorts, serviced apartments and regional hospitality groups need furniture, bathroom hardware, linen, guest supplies, operating equipment and appliances to arrive with consistent specifications and clear approvals.",
    linkLabel: "Explore hospitality sourcing",
    href: "/industries/hospitality/",
    article: {
      label: "FF&E and OS&E: what hospitality buyers should coordinate",
      href: "/insights/hospitality-ffe-ose-consolidation/",
    },
  },
  {
    slug: "commercial-interiors",
    title: "Commercial Interiors",
    summary:
      "Furniture, architectural hardware and commercial fittings for offices, retail, food and beverage, and mixed-use projects — matched to drawings, finish schedules and samples.",
    overview:
      "Fit-out contractors, commercial furniture buyers and interior distributors need furniture, architectural hardware and fittings matched to drawings, finish schedules and sample approvals.",
    linkLabel: "Explore commercial interiors",
    href: "/industries/commercial-interiors/",
    article: {
      label: "Furniture hardware sourcing: a specification checklist",
      href: "/insights/furniture-hardware-sourcing-checklist/",
    },
  },
  {
    slug: "facility-management",
    title: "Facility Management",
    summary:
      "Cleaning equipment and parts, parking systems, common-area fixtures, maintenance tools, pumps and spares for property operators, contractors and facility-supply distributors.",
    overview:
      "Property operators, facility-service contractors and maintenance distributors need cleaning equipment, parking systems, common-area fixtures, tools, pumps and replacement parts — often on a repeat basis.",
    linkLabel: "Explore facility management",
    href: "/industries/facility-management/",
    article: {
      label: "Facility maintenance supplies: repeat orders and spare parts",
      href: "/insights/facility-maintenance-repeat-orders/",
    },
  },
];

export const scenarios = [
  {
    id: "hospitality",
    label: "Scenario 01",
    title: "Hospitality refurbishment and operating supplies",
    body:
      "A regional hotel operator is refurbishing guestrooms and public areas while restocking operating supplies. The list covers furniture, bathroom hardware, linen, guestroom appliances and public-area fittings.",
    linkLabel: "See the hospitality scenario",
    href: "/project-scenarios/#hospitality",
  },
  {
    id: "commercial-interiors",
    label: "Scenario 02",
    title: "Commercial fit-out hardware package",
    body:
      "A fit-out contractor needs handles, hinges, drawer slides, bathroom hardware and door fittings across several finish schedules, with sample approvals before production.",
    linkLabel: "See the commercial interiors scenario",
    href: "/project-scenarios/#commercial-interiors",
  },
  {
    id: "facility-management",
    label: "Scenario 03",
    title: "Facility maintenance replenishment",
    body:
      "A property operator or distributor needs cleaning equipment and spare parts, parking fixtures, maintenance tools and pumps from several suppliers.",
    linkLabel: "See the facility scenario",
    href: "/project-scenarios/#facility-management",
  },
];

export const buyers = [
  "Furniture and architectural hardware importers and distributors",
  "Hotel-supply importers and wholesalers",
  "Commercial fit-out contractors",
  "FF&E and OS&E purchasing teams",
  "Cleaning and facility-supply distributors",
  "Property maintenance and equipment suppliers",
  "Regional hotel groups and apartment operators",
];

export const markets = [
  "Southeast Asia",
  "The Middle East",
  "Africa",
  "Australia",
  "Canada",
  "Other English-speaking markets",
];

export const engagementModels = [
  {
    title: "Project sourcing",
    body: "For a defined purchasing list, tender, refurbishment or fit-out requirement. We manage supplier research, quotations, samples, follow-up and handover for the agreed scope.",
  },
  {
    title: "Recurring procurement",
    body: "For buyers with repeat categories or regular replenishment. We keep the specification and supplier record consistent and support the next order without starting from scratch.",
  },
  {
    title: "Supplier development",
    body: "For a specific category where you need alternatives, a second source or a clearer view of the market. We screen options and compare them against the same brief.",
  },
  {
    title: "Custom sourcing",
    body: "For a non-standard product, replacement part or design brief. We start from your image, drawing, model number or sample reference and confirm what is needed to evaluate it.",
  },
];

export const homeFaqs: FaqItem[] = [
  {
    question: "Is XTDX Global a factory?",
    answer:
      "No. XTDX Global is a sourcing and procurement partner. We coordinate suppliers on your behalf; manufacturing is carried out by the selected supplier.",
  },
  {
    question: "What information helps you quote?",
    answer:
      "Product photos or drawings, material and finish requirements, quantities, destination and any packaging, labelling or testing requirements. A purchasing list can be sent as a spreadsheet or PDF.",
  },
  {
    question: "Can you combine orders from different suppliers?",
    answer:
      "Yes. Consolidation is part of the service where the category, packing and shipping plan make it practical. We coordinate collection with your nominated forwarder.",
  },
  {
    question: "Do you publish prices?",
    answer:
      "No. We do not maintain a fixed catalogue. Quotations are built around your specification, quantity and delivery requirement.",
  },
];

export const faqSections: { id: string; title: string; items: FaqItem[] }[] = [
  {
    id: "working-with-xtdx",
    title: "Working with XTDX Global",
    items: [
      {
        question: "What does XTDX Global do?",
        answer:
          "XTDX Global is a China sourcing and procurement partner for overseas businesses. We help with supplier development, factory visits, like-for-like quotations, cost comparison, custom sourcing, samples, quality follow-up, production follow-up and multi-category consolidation.",
      },
      {
        question: "Is XTDX Global a factory or a trading company?",
        answer:
          "We are a sourcing and procurement partner, not a manufacturer. We coordinate suppliers on your behalf; manufacturing is carried out by the selected supplier.",
      },
      {
        question: "Who will I work with?",
        answer:
          "You work directly with founder Amanda Hou. Amanda stays involved from the first brief to final handover.",
      },
      {
        question: "Where is XTDX Global based?",
        answer:
          "The company is registered in Beijing and operates from Shenzhen, China. The Shenzhen base provides access to the Pearl River Delta supplier base and wider China.",
      },
    ],
  },
  {
    id: "products-and-sourcing",
    title: "Products and sourcing",
    items: [
      {
        question: "What products can you source?",
        answer:
          "We focus on furniture and architectural hardware, facility and maintenance supplies, hospitality and commercial supplies, appliances and smart equipment, and custom sourcing for other categories where the requirement is clear.",
      },
      {
        question: "Can you source custom products?",
        answer:
          "Yes. Send a photo, drawing, sample reference, model number or purchasing list. We will clarify the specification, check supplier feasibility and confirm what is needed before requesting a quotation or sample.",
      },
      {
        question: "Do you publish a catalogue or fixed prices?",
        answer:
          "No. We do not maintain a large online catalogue or fixed price list. Each quotation is built around the specification, quantity, destination and delivery requirement.",
      },
      {
        question: "Can you source from an existing supplier or replace a current source?",
        answer:
          "Yes. We can work with an existing specification to find alternatives, compare options or support a second-source requirement.",
      },
    ],
  },
  {
    id: "quotes-samples-orders",
    title: "Quotes, samples and orders",
    items: [
      {
        question: "How do you charge for sourcing work?",
        answer:
          "Scope, responsibilities and any service fee are agreed before work begins. The fee depends on the category, supplier research, sample needs, follow-up and project complexity; we do not publish a single fixed fee.",
      },
      {
        question: "What information do you need to quote?",
        answer:
          "Product photos or drawings, material and finish requirements, quantities, destination and any packaging, labelling, testing or compliance requirements. A purchasing list can be sent as a spreadsheet or PDF.",
      },
      {
        question: "Can you compare suppliers on the same specification?",
        answer:
          "Yes. We prepare a consistent quotation request and compare price, specification, exclusions, lead time and terms. Where there is a genuine opportunity to improve cost without changing the agreed specification, we show the options.",
      },
      {
        question: "Can you arrange samples?",
        answer:
          "Yes. We coordinate sample requests, record comments and keep revisions tied to the approved item before bulk production.",
      },
      {
        question: "How do you check quality?",
        answer:
          "We follow agreed production checkpoints and arrange inspection before shipment where required, using the approved specification and packing requirements as the reference. The exact check depends on the product and risk.",
      },
      {
        question: "Can you combine orders from different suppliers?",
        answer:
          "Yes. Consolidation is part of the service where the category, packing and shipping plan make it practical. We coordinate collection with your nominated forwarder.",
      },
      {
        question: "Do you handle shipping?",
        answer:
          "We coordinate consolidation, packing checks and collection with your nominated forwarder or the logistics arrangement you choose. We do not present ourselves as a freight forwarder.",
      },
    ],
  },
  {
    id: "markets-contact",
    title: "Markets and contact",
    items: [
      {
        question: "Do you work with buyers in Southeast Asia, the Middle East, Africa, Australia and Canada?",
        answer:
          "Yes. Our focus markets include Southeast Asia, the Middle East and Africa, with buyers also served in Australia, Canada and other English-speaking markets.",
      },
      {
        question: "Do you publish client cases or references?",
        answer:
          "We publish client case studies only with permission and verified details. The Project Scenarios on this site are illustrative examples of how we structure sourcing work, not completed client cases.",
      },
      {
        question: "How do you protect inquiry information?",
        answer:
          "We use inquiry details to respond and manage the sourcing work, do not sell the information, and handle it as described in our Privacy Policy.",
      },
      {
        question: "How do I start?",
        answer:
          "Send your purchasing list, photos, drawings or model numbers through the Request a Quote page, by email or on WhatsApp. We will review the details and ask for anything missing.",
      },
    ],
  },
];
