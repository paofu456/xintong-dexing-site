export interface ExperienceFact {
  label: string;
  value: string;
}

export interface ExperienceDecisionPoint {
  title: string;
  body: string;
}

export interface ExperienceEvidenceSlot {
  type: "Photo" | "Video" | "Data chart";
  title: string;
  note: string;
}

export interface ProcurementExperience {
  slug: string;
  index: string;
  title: string;
  summary: string;
  keyScope: string;
  context: string;
  requirement: string;
  approach: string;
  outcome: string;
  status: string;
  facts: ExperienceFact[];
  scope: string[];
  decisionPoints: ExperienceDecisionPoint[];
  evidenceSlots: ExperienceEvidenceSlot[];
  seo: {
    title: string;
    description: string;
  };
}

export const procurementExperienceBoundary =
  "Founder experience: these are Amanda Hou's past in-house procurement projects in China. They are not XTDX Global's completed international trade orders or client case studies.";

export const procurementExperiences: ProcurementExperience[] = [
  {
    slug: "parking-management-automation",
    index: "01",
    title: "Parking Management Automation",
    summary:
      "A commercial car park automation project covering hundreds of parking spaces, three entrances and two exits. Multiple suppliers were compared before the system and selected hardware were upgraded. The system has been running for more than one year.",
    keyScope: "Hundreds of spaces · 3 entrances · 2 exits",
    context:
      "During her previous in-house procurement work in China, Amanda Hou was directly involved in a commercial parking management automation project. The site covered hundreds of parking spaces, three entrances and two exits, and the work moved the operation toward unattended entry and exit.",
    requirement:
      "The project was not a purchase of one isolated item. It required a parking management system and selected site hardware to work together, so supplier proposals had to be compared on the same operational scope.",
    approach:
      "Amanda compared multiple suppliers before selecting the system and the hardware upgrade. The assessment covered the system, the selected hardware and how the combined setup would operate across the entrances, exits and parking spaces.",
    outcome:
      "The system and selected hardware were upgraded, and the parking automation has now been running for more than one year.",
    status: "Running for more than one year",
    facts: [
      { label: "Project type", value: "Commercial car park automation" },
      { label: "Site scale", value: "Hundreds of spaces · 3 entrances · 2 exits" },
      { label: "Procurement", value: "Multiple suppliers compared" },
      { label: "Current status", value: "Running for more than one year" },
    ],
    scope: [
      "Parking management system",
      "Selected entry and exit hardware",
      "Hundreds of parking spaces",
      "Three entrances and two exits",
    ],
    decisionPoints: [
      {
        title: "System and hardware fit",
        body:
          "The value came from the combined system and hardware scope, not from a standalone device. The buying comparison had to reflect how the parts would work together.",
      },
      {
        title: "Operational fit",
        body:
          "A busy car park needs to keep moving. The proposal needed to be judged against daily operation and service needs, not only the initial purchase price.",
      },
      {
        title: "Long-term service",
        body:
          "The system has been running for more than a year, which makes ongoing reliability and support part of the long-term value case.",
      },
    ],
    evidenceSlots: [
      {
        type: "Photo",
        title: "Entrances, exits and installed equipment",
        note: "Reserved for verified site photographs once original image files and permission to publish are provided.",
      },
      {
        type: "Video",
        title: "Entry and exit operation",
        note: "Reserved for a short site video showing the operating setup without exposing sensitive data.",
      },
      {
        type: "Data chart",
        title: "Operating and service record",
        note: "Reserved for a verified chart if operating or maintenance data is supplied; no figures are claimed yet.",
      },
    ],
    seo: {
      title: "Parking Management Automation | XTDX Global",
      description:
        "Founder Amanda Hou's past in-house procurement experience on a commercial car park automation project in China with hundreds of spaces, three entrances and two exits.",
    },
  },
  {
    slug: "smart-metering-upgrade",
    index: "02",
    title: "Smart Metering Upgrade",
    summary:
      "An upgrade of approximately 200 smart electricity meters, enabling merchants to check balances, top up online and manage multiple meters from one account.",
    keyScope: "Approximately 200 smart meters",
    context:
      "Amanda Hou's previous in-house procurement work in China included a commercial property smart metering upgrade. The project covered approximately 200 smart meters and changed how merchants and property staff handled routine account tasks.",
    requirement:
      "The purchase needed to deliver more than meter readings. The operating requirement included merchant self-service balance checks, online top-up and a single account that could manage multiple meters.",
    approach:
      "Amanda considered the meter upgrade together with the merchant-facing account functions and ongoing property administration. The value of the purchase depended on how the meters, accounts and support would work in everyday use.",
    outcome:
      "Approximately 200 smart meters were upgraded. Merchants can check balances, top up online and manage multiple meters through one account.",
    status: "Upgrade completed",
    facts: [
      { label: "Project type", value: "Commercial property metering" },
      { label: "Scale", value: "Approximately 200 smart meters" },
      { label: "Merchant access", value: "Balance checks · Online top-up · Multi-meter account" },
      { label: "Current status", value: "Upgrade completed" },
    ],
    scope: [
      "Approximately 200 smart meters",
      "Merchant balance self-service",
      "Online top-up",
      "Single-account management for multiple meters",
    ],
    decisionPoints: [
      {
        title: "Hardware plus service",
        body:
          "The meter was only one part of the solution. The account functions determined whether the upgrade would be useful to merchants after installation.",
      },
      {
        title: "Operational load",
        body:
          "Moving routine balance checks and top-ups to self-service changes how property staff handle day-to-day account enquiries.",
      },
      {
        title: "Lifecycle value",
        body:
          "The buying case covered the full operating model: metering, account access, online payment and ongoing administration.",
      },
    ],
    evidenceSlots: [
      {
        type: "Photo",
        title: "Installed smart meters and meter-room context",
        note: "Reserved for verified site photographs once original image files and permission to publish are provided.",
      },
      {
        type: "Video",
        title: "Merchant account walkthrough",
        note: "Reserved for a screen walkthrough with personal and account data removed.",
      },
      {
        type: "Data chart",
        title: "Roll-out and account summary",
        note: "Reserved for verified project data; no distribution or performance claim is published yet.",
      },
    ],
    seo: {
      title: "Smart Metering Upgrade | XTDX Global",
      description:
        "Founder Amanda Hou's past in-house procurement experience upgrading about 200 smart meters for balance checks, online top-up and multi-meter account management.",
    },
  },
  {
    slug: "energy-efficient-parking-lighting-retrofit",
    index: "03",
    title: "Energy-Efficient Parking Lighting Retrofit",
    summary:
      "A two-level underground car park lighting retrofit using 300 radar-sensor T8 LED tubes. Sensor-controlled dimming is used to reduce energy consumption when areas are clear.",
    keyScope: "Two levels · 300 radar-sensor T8 tubes",
    context:
      "Amanda Hou handled this in-house lighting procurement while working in China. The project covered two underground parking levels and 300 radar-sensor T8 LED tubes.",
    requirement:
      "Parking lighting operates for long hours while occupancy changes throughout the day. The buying decision needed to evaluate the tube, the sensor behaviour and the operating environment together.",
    approach:
      "The retrofit was assessed around sensor-controlled dimming. That makes working power, standby power, how long the sensor stays active, total operating hours and electricity price central to the operating case.",
    outcome:
      "Three hundred radar-sensor T8 LED tubes were purchased for the two underground car park levels. Sensor-controlled dimming is used to reduce energy consumption when areas are clear. No verified saving percentage is published until measured project data is available.",
    status: "Measured savings pending",
    facts: [
      { label: "Project type", value: "Underground car park lighting" },
      { label: "Site scale", value: "Two underground levels" },
      { label: "Procurement", value: "300 radar-sensor T8 LED tubes" },
      { label: "Current status", value: "300 tubes procured; measured savings pending" },
    ],
    scope: [
      "Two underground parking levels",
      "300 radar-sensor T8 LED tubes",
      "Sensor-controlled dimming",
      "Whole-life running-cost assessment",
    ],
    decisionPoints: [
      {
        title: "Whole-life cost",
        body:
          "The purchase price alone does not show the operating case. Running hours, working and standby power, sensor behaviour and electricity price all affect long-term cost.",
      },
      {
        title: "Operational behaviour",
        body:
          "A lighting retrofit has to fit how the garage is used, including when each level is busy and when it is quiet.",
      },
      {
        title: "Evidence before claims",
        body:
          "Savings percentages and payback figures should be added only after measured baseline and post-retrofit data are available.",
      },
    ],
    evidenceSlots: [
      {
        type: "Photo",
        title: "Lighting across both parking levels",
        note: "Reserved for verified installation photographs once original files and permission to publish are provided.",
      },
      {
        type: "Video",
        title: "Radar sensing and dimming response",
        note: "Reserved for a field video showing movement detection and the dimmed state.",
      },
      {
        type: "Data chart",
        title: "Measured baseline and post-retrofit energy use",
        note: "Reserved for verified metered data; no saving percentage or payback figure is claimed yet.",
      },
    ],
    seo: {
      title: "Energy-Efficient Parking Lighting Retrofit | XTDX Global",
      description:
        "Founder Amanda Hou's past in-house procurement experience replacing lighting across two underground parking levels with 300 radar-sensor T8 LED tubes.",
    },
  },
];

export function getProcurementExperience(slug: string) {
  return procurementExperiences.find((experience) => experience.slug === slug);
}
