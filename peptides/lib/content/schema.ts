import { z } from "zod";

export const peptideFrontmatterSchema = z.object({
  title: z.string().min(1),
  slug: z.string().min(1),
  supplyWeeks: z.number().int().positive(),
  priceUsd: z.number().int().positive(),
  concentration: z.string().min(1),
  protocol: z.string().min(1),
  injectedPerDose: z.string().min(1),
  sideEffects: z.string().min(1),
  tags: z.array(z.string().min(1)).default([]),
  categories: z.array(z.string().min(1)).default([]),
  excerpt: z.string().min(1),
});

export type PeptideFrontmatter = z.infer<typeof peptideFrontmatterSchema>;

export const categoryFrontmatterSchema = z.object({
  title: z.string().min(1),
  slug: z.string().min(1),
  peptideSlugs: z.array(z.string().min(1)).min(1),
  excerpt: z.string().min(1),
});

export type CategoryFrontmatter = z.infer<typeof categoryFrontmatterSchema>;

export const stackFrontmatterSchema = z.object({
  title: z.string().min(1),
  slug: z.string().min(1),
  peptideSlugs: z.array(z.string().min(1)).min(1),
  excerpt: z.string().min(1),
});

export type StackFrontmatter = z.infer<typeof stackFrontmatterSchema>;

export const faqFrontmatterSchema = z.object({
  title: z.string().min(1),
  slug: z.string().min(1),
});

export type FaqFrontmatter = z.infer<typeof faqFrontmatterSchema>;

export const howItWorksFrontmatterSchema = z.object({
  title: z.string().min(1),
  slug: z.string().min(1),
  excerpt: z.string().min(1),
});

export type HowItWorksFrontmatter = z.infer<typeof howItWorksFrontmatterSchema>;
