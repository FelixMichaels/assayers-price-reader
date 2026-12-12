import fs from "fs";
import path from "path";

export type Chapter = {
  number: number;
  title: string;
  slug: string;
  body: string;
};

export type ChapterLink = {
  href: string;
  kicker: string;
  title: string;
  label: string;
  number?: number;
};

const DIRECTORY = path.join(process.cwd(), "content", "chapters");

function readChapters(): Chapter[] {
  if (!fs.existsSync(DIRECTORY)) return [];

  const files = fs
    .readdirSync(DIRECTORY)
    .filter((name) => name.endsWith(".md"))
    .sort((left, right) => left.localeCompare(right, "en"));

  return files.map((file, index) => {
    const raw = fs
      .readFileSync(path.join(DIRECTORY, file), "utf8")
      .replace(/^\uFEFF/, "")
      .replace(/\r\n/g, "\n");
    const headingLine = raw.match(/^#\s+([^\n]+)\n?/);
    const heading = headingLine?.[1]?.trim() ?? file.replace(/\.md$/, "");
    const numbered = heading.match(/^Chapter\s+(\d+)\s*:\s*(.+)$/i);
    const number = numbered ? Number(numbered[1]) : index + 1;
    const title = (numbered ? numbered[2] : heading).trim();
    const slug = file.replace(/\.md$/, "").replace(/^\d+-/, "");
    const body = (headingLine ? raw.slice(headingLine[0].length) : raw).trim();
    return { number, title, slug, body };
  });
}

export function getChapters(): Chapter[] {
  return readChapters();
}

export function getChapter(slug: string): Chapter | undefined {
  return getChapters().find((chapter) => chapter.slug === slug);
}

export function chapterNeighbors(slug: string): {
  prev: ChapterLink | null;
  next: ChapterLink | null;
} {
  const chapters = getChapters();
  const index = chapters.findIndex((chapter) => chapter.slug === slug);
  const previous = index > 0 ? chapters[index - 1] : undefined;
  const following = index >= 0 && index < chapters.length - 1 ? chapters[index + 1] : undefined;

  return {
    prev: previous
      ? {
          href: `/chapter/${previous.slug}`,
          kicker: "Previous chapter",
          title: previous.title,
          label: `Previous chapter: ${previous.title}`,
          number: previous.number,
        }
      : null,
    next: following
      ? {
          href: `/chapter/${following.slug}`,
          kicker: "Next chapter",
          title: following.title,
          label: `Next chapter: ${following.title}`,
          number: following.number,
        }
      : {
          href: "/feedback",
          kicker: "After the draft",
          title: "A note for the author",
          label: "A note for the author",
        },
  };
}
