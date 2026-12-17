import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import matter from "gray-matter";

export interface WritingPost {
  body: string;
  date: string;
  description: string;
  minutes: number;
  slug: string;
  title: string;
}

const WORDS_PER_MINUTE = 200;
const writingDirectory = path.join(process.cwd(), "content/writing");
const datePattern = /^\d{4}-\d{2}-\d{2}$/u;
const wordPattern = /\s+/u;

const writingDate = new Intl.DateTimeFormat("en-US", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

const textField = (value: unknown, file: string, key: string) => {
  if (typeof value !== "string" || value.trim().length === 0) {
    throw new Error(`${file} is missing ${key}`);
  }
  return value.trim();
};

const dateField = (value: unknown, file: string) => {
  if (typeof value === "string" && datePattern.test(value)) {
    return value;
  }
  if (value instanceof Date && !Number.isNaN(value.getTime())) {
    return value.toISOString().slice(0, 10);
  }
  throw new Error(`${file} is missing a YYYY-MM-DD date`);
};

const readPost = (file: string): WritingPost => {
  const source = readFileSync(path.join(writingDirectory, file), "utf8");
  const { content, data } = matter(source);
  const body = content.trim();
  const words = body.length === 0 ? 0 : body.split(wordPattern).length;

  return {
    body,
    date: dateField(data.date, file),
    description: textField(data.description, file, "description"),
    minutes: Math.max(1, Math.round(words / WORDS_PER_MINUTE)),
    slug: path.basename(file, ".md"),
    title: textField(data.title, file, "title"),
  };
};

export const getWritings = () =>
  readdirSync(writingDirectory)
    .filter((file) => file.endsWith(".md"))
    .map((file) => readPost(file))
    .sort((left, right) => right.date.localeCompare(left.date));

export const getWriting = (slug: string) =>
  getWritings().find((writing) => writing.slug === slug);

export const formatWritingDate = (date: string) =>
  writingDate.format(new Date(`${date}T00:00:00Z`));
