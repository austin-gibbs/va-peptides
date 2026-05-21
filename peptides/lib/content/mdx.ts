import { promises as fs } from "node:fs";
import path from "node:path";
import { compileMDX } from "next-mdx-remote/rsc";
import {
  categoryFrontmatterSchema,
  faqFrontmatterSchema,
  howItWorksFrontmatterSchema,
  stackFrontmatterSchema,
  type CategoryFrontmatter,
  type FaqFrontmatter,
  type HowItWorksFrontmatter,
  type StackFrontmatter,
} from "@/lib/content/schema";

type ContentDir = "categories" | "stacks" | "faqs" | "how-it-works";

type EntryMap = {
  categories: CategoryFrontmatter;
  stacks: StackFrontmatter;
  faqs: FaqFrontmatter;
  "how-it-works": HowItWorksFrontmatter;
};

type FrontmatterFor<T extends ContentDir> = EntryMap[T];

const SCHEMAS = {
  categories: categoryFrontmatterSchema,
  stacks: stackFrontmatterSchema,
  faqs: faqFrontmatterSchema,
  "how-it-works": howItWorksFrontmatterSchema,
};

function getDirectory(dir: ContentDir): string {
  return path.join(process.cwd(), "content", dir);
}

export async function getContentSlugs<T extends ContentDir>(
  dir: T,
): Promise<string[]> {
  const entries = await fs.readdir(getDirectory(dir), { withFileTypes: true });
  return entries
    .filter((entry) => entry.isFile() && entry.name.endsWith(".mdx"))
    .map((entry) => entry.name.replace(/\.mdx$/u, ""));
}

export async function getFrontmatterBySlug<T extends ContentDir>(
  dir: T,
  slug: string,
): Promise<FrontmatterFor<T> | null> {
  const filePath = path.join(getDirectory(dir), `${slug}.mdx`);

  try {
    const source = await fs.readFile(filePath, "utf8");
    const { frontmatter } = await compileMDX<FrontmatterFor<T>>({
      source,
      options: { parseFrontmatter: true },
    });
    return SCHEMAS[dir].parse(frontmatter) as FrontmatterFor<T>;
  } catch {
    return null;
  }
}

export async function getContentBySlug<T extends ContentDir>(
  dir: T,
  slug: string,
): Promise<{ frontmatter: FrontmatterFor<T>; content: React.ReactNode } | null> {
  const filePath = path.join(getDirectory(dir), `${slug}.mdx`);

  try {
    const source = await fs.readFile(filePath, "utf8");
    const { frontmatter, content } = await compileMDX<FrontmatterFor<T>>({
      source,
      options: { parseFrontmatter: true },
    });

    return {
      frontmatter: SCHEMAS[dir].parse(frontmatter) as FrontmatterFor<T>,
      content,
    };
  } catch {
    return null;
  }
}

export async function getAllFrontmatter<T extends ContentDir>(
  dir: T,
): Promise<FrontmatterFor<T>[]> {
  const slugs = await getContentSlugs(dir);
  const items = await Promise.all(
    slugs.map((slug) => getFrontmatterBySlug(dir, slug)),
  );

  const validItems: FrontmatterFor<T>[] = [];
  for (const item of items) {
    if (item) {
      validItems.push(item);
    }
  }

  return validItems;
}
