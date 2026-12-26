import company from "../data/company.json";
import { siteConfig } from "../../site.config";

const productionOrigin = "https://www.xtdxglobal.com";

export const schemaOrigin = (siteConfig.siteUrl || productionOrigin).replace(/\/$/, "");

export function absoluteUrl(path: string) {
  return new URL(path, `${schemaOrigin}/`).toString();
}

const organizationId = `${schemaOrigin}/#organization`;
const personId = `${schemaOrigin}/about/#amanda-hou`;
const websiteId = `${schemaOrigin}/#website`;

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": organizationId,
    name: company.name,
    legalName: company.legalName,
    url: absoluteUrl("/"),
    description: company.description,
    email: company.email,
    founder: { "@id": personId },
    address: {
      "@type": "PostalAddress",
      addressLocality: "Shenzhen",
      addressCountry: "CN",
    },
    logo: absoluteUrl(company.logo),
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": websiteId,
    name: company.name,
    url: absoluteUrl("/"),
    publisher: { "@id": organizationId },
  };
}

export function personSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": personId,
    name: "Amanda Hou",
    jobTitle: "Founder",
    worksFor: { "@id": organizationId },
    description:
      "Founder of XTDX Global, based in Shenzhen, with a background in economic research and consulting and two years as executive director of a home-furnishings retail business in China.",
  };
}

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export function breadcrumbSchema(items: BreadcrumbItem[], currentPath: string) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.label,
      item: absoluteUrl(item.href ?? currentPath),
    })),
  };
}

export function serviceSchema({
  name,
  description,
  path,
}: {
  name: string;
  description: string;
  path: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    url: absoluteUrl(path),
    provider: { "@id": organizationId },
    areaServed: [
      "Southeast Asia",
      "The Middle East",
      "Africa",
      "Australia",
      "Canada",
    ],
  };
}

export function faqSchema(faqs: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map(({ question, answer }) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: { "@type": "Answer", text: answer },
    })),
  };
}

export function articleSchema({
  headline,
  description,
  path,
  datePublished,
  dateModified,
  author,
  section,
}: {
  headline: string;
  description: string;
  path: string;
  datePublished: string;
  dateModified: string;
  author: string;
  section: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline,
    description,
    datePublished,
    dateModified,
    articleSection: section,
    author: { "@type": "Person", name: author },
    publisher: { "@id": organizationId },
    mainEntityOfPage: absoluteUrl(path),
  };
}
