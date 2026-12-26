import { getCollection } from "astro:content";

export async function getPublishedInsights() {
  const insights = await getCollection("insights");
  return insights.sort((a, b) => a.data.order - b.data.order);
}

export async function getFeaturedInsights() {
  return (await getPublishedInsights()).filter(({ data }) => data.featured);
}
