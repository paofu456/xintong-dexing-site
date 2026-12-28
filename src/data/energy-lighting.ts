export interface LightingApplication {
  title: string;
  body: string;
}

export interface LightingSpec {
  label: string;
  value: string;
}

export interface LightingPrincipleStep {
  step: string;
  title: string;
  body: string;
}

export const lightingApplications: LightingApplication[] = [
  {
    title: "Underground Parking Garages",
    body: "Long operating hours and changing occupancy make sensor control a practical whole-life cost question.",
  },
  {
    title: "Commercial Buildings",
    body: "Circulation, service and back-of-house areas where activity changes through the day.",
  },
  {
    title: "Shopping Malls",
    body: "Car parks and shared circulation areas that need dependable light when occupied and lower output when quiet.",
  },
  {
    title: "Warehouses",
    body: "Aisles and loading areas with intermittent movement and long daily operating hours.",
  },
  {
    title: "Residential Complexes",
    body: "Shared garages, lobbies and service spaces managed for operating cost and everyday reliability.",
  },
];

export const lightingSpecs: LightingSpec[] = [
  { label: "Product type", value: "Radar sensor T8 LED tube" },
  { label: "Working power", value: "To be confirmed" },
  { label: "Standby power", value: "To be confirmed" },
  { label: "Luminous flux and efficacy", value: "To be confirmed" },
  { label: "Colour temperature", value: "To be confirmed" },
  { label: "Input voltage and frequency", value: "To be confirmed" },
  { label: "Nominal length and base", value: "To be confirmed" },
  { label: "Sensing range and hold time", value: "To be confirmed" },
  { label: "Dimming level on standby", value: "To be confirmed" },
  { label: "Certifications and documentation", value: "To be confirmed after verification" },
];

export const lightingPrincipleSteps: LightingPrincipleStep[] = [
  {
    step: "01",
    title: "Standby",
    body: "When no movement is detected, the tube holds at its standby power level.",
  },
  {
    step: "02",
    title: "Detection",
    body: "A radar sensor detects movement in the area covered by the tube.",
  },
  {
    step: "03",
    title: "Working output",
    body: "The tube switches to its working power level for the required period.",
  },
  {
    step: "04",
    title: "Return to standby",
    body: "Once the area clears and the hold time passes, the tube returns to standby.",
  },
];

export const calculatorDefaults = {
  currency: "USD",
  oldW: 36,
  quantity: 100,
  hours: 24,
  price: 0.15,
  workingW: 18,
  standbyW: 4,
  onRatio: 30,
  retrofitCost: 6000,
};

export const calculatorCurrencies = [
  { code: "USD", label: "USD — US dollar" },
  { code: "CAD", label: "CAD — Canadian dollar" },
  { code: "AUD", label: "AUD — Australian dollar" },
  { code: "EUR", label: "EUR — Euro" },
  { code: "GBP", label: "GBP — British pound" },
  { code: "AED", label: "AED — UAE dirham" },
  { code: "ZAR", label: "ZAR — South African rand" },
  { code: "MYR", label: "MYR — Malaysian ringgit" },
  { code: "PHP", label: "PHP — Philippine peso" },
  { code: "CNY", label: "CNY — Chinese yuan" },
];
