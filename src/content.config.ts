import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const products = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/products" }),
  schema: z.object({
    slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
    title: z.string().min(1),
    category: z.string().default(""),
    summary: z.string().min(1),
    draft: z.boolean().default(false),
    featured: z.boolean().default(false),
    order: z.number().int().nonnegative().default(0),
    images: z.array(
      z.object({
        src: z.string().startsWith("/"),
        alt: z.string().min(1),
      }),
    ).default([]),
    models: z.array(z.string()).default([]),
    specifications: z.array(
      z.object({
        label: z.string().min(1),
        value: z.string().min(1),
      }),
    ).default([]),
    related: z
      .object({
        label: z.string().min(1),
        href: z.string().startsWith("/"),
      })
      .optional(),
    seo: z.object({
      title: z.string().min(10).max(70),
      description: z.string().min(40).max(170),
    }),
  }),
});

const insights = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/insights" }),
  schema: z.object({
    slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
    title: z.string().min(10).max(80),
    description: z.string().min(40).max(180),
    h1: z.string().min(1),
    summary: z.string().min(1),
    category: z.string().min(1),
    published: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
    publishedLabel: z.string().min(1),
    updated: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
    updatedLabel: z.string().min(1),
    author: z.string().default("Amanda Hou"),
    readingTime: z.string().min(1),
    featured: z.boolean().default(false),
    order: z.number().int().nonnegative().default(0),
    faqs: z
      .array(
        z.object({
          question: z.string().min(1),
          answer: z.string().min(1),
        }),
      )
      .default([]),
    nextStep: z.object({
      body: z.string().min(1),
      primaryLabel: z.string().min(1),
      primaryHref: z.string().startsWith("/"),
      secondaryLabel: z.string().min(1),
      secondaryHref: z.string().startsWith("/"),
    }),
  }),
});

export const collections = { products, insights };
