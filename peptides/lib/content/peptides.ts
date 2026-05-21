import { promises as fs } from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { compileMDX } from "next-mdx-remote/rsc";
import {
  peptideFrontmatterSchema,
  type PeptideFrontmatter,
} from "@/lib/content/schema";

const PEPTIDES_DIR = path.join(process.cwd(), "content", "peptides");

type PeptideEntry = {
  frontmatter: PeptideFrontmatter;
  content: React.ReactNode;
};

function compareByTitle(a: PeptideFrontmatter, b: PeptideFrontmatter): number {
  return a.title.localeCompare(b.title);
}

export async function getPeptideSlugs(): Promise<string[]> {
  const entries = await fs.readdir(PEPTIDES_DIR, { withFileTypes: true });
  return entries
    .filter((entry) => entry.isFile() && entry.name.endsWith(".mdx"))
    .map((entry) => entry.name.replace(/\.mdx$/u, ""));
}

export async function getAllPeptideFrontmatter(): Promise<PeptideFrontmatter[]> {
  const slugs = await getPeptideSlugs();
  const peptides = await Promise.all(
    slugs.map(async (slug) => {
      const filePath = path.join(PEPTIDES_DIR, `${slug}.mdx`);
      const source = await fs.readFile(filePath, "utf8");
      const { data } = matter(source);
      return peptideFrontmatterSchema.parse(data);
    }),
  );

  return peptides.sort(compareByTitle);
}

export async function getPeptideBySlug(
  slug: string,
): Promise<PeptideEntry | null> {
  const filePath = path.join(PEPTIDES_DIR, `${slug}.mdx`);

  try {
    const source = await fs.readFile(filePath, "utf8");
    const { content, frontmatter } = await compileMDX<PeptideFrontmatter>({
      source,
      options: { parseFrontmatter: true },
    });

    return {
      frontmatter: peptideFrontmatterSchema.parse(frontmatter),
      content,
    };
  } catch {
    return null;
  }
}
