import fs from "fs";
import path from "path";
import { unified } from "unified";
import parse from "uniorg-parse";
import uniorg2rehype from "uniorg-rehype";
import stringify from "rehype-stringify";
import extractKeywords from "uniorg-extract-keywords";

const postsDirectory = path.join(process.cwd(), "content/posts");
const projectsDirectory = path.join(process.cwd(), "content/projects");
const logsDirectory = path.join(process.cwd(), "content/logs");

type OrgMetadata = {
    title?: string;
    description?: string;
    date?: string;
    tags?: string | string[];
    url?: string;
};

function extractSummary(html: string) {
    const match = html.match(/<p[^>]*>([\s\S]*?)<\/p>/i);
    if (!match) return "";

    return match[1]
        .replace(/<[^>]+>/g, "")
        .replace(/&amp;/g, "&")
        .replace(/&lt;/g, "<")
        .replace(/&gt;/g, ">")
        .replace(/&quot;/g, '"')
        .replace(/&#39;/g, "'")
        .replace(/\s+/g, " ")
        .trim();
}

function getReadableDate(dateString: string) {
    let formattedDate = null;

    if (dateString) {
        // 1. Remove [ ] brackets
        // 2. Remove the day name (e.g., "Sat") because JS Date() hates it
        const cleaned = dateString
            .replace(/[\[\]]/g, "") // Remove brackets
            .replace(/[A-Z][a-z]{2}\s/, ""); // Remove "Sat ", "Sun ", etc.

        const dateObj = new Date(cleaned);

        // Check if it's a valid date
        if (!isNaN(dateObj.getTime())) {
            formattedDate = new Intl.DateTimeFormat("en-US", {
                month: "short",
                day: "numeric",
                year: "numeric",
            }).format(dateObj);
        } else {
            formattedDate = cleaned; // Fallback to cleaned string if parsing fails
        }
    }

    return formattedDate?.toLowerCase();
}

export async function getPostBySlug(slug: string) {
    try {
        const realSlug = slug.replace(/\.org$/, "");
        const fullPath = path.join(postsDirectory, `${realSlug}.org`);

        if (!fs.existsSync(fullPath)) {
            return null;
        }

        const fileContents = fs.readFileSync(fullPath, "utf8");

        // The unified processor
        const processor = unified()
            .use(parse)
            .use(extractKeywords)
            .use(uniorg2rehype)
            .use(stringify);

        const result = await processor.process(fileContents);
        const data = result.data as OrgMetadata;

        return {
            slug: realSlug,
            content: result.value.toString(),
            title: data.title || realSlug,
            description: data.description || "",
            date: getReadableDate(data.date || "") || null,
        };
    } catch (e) {
        console.error("Error parsing org file:", e);
        return null;
    }
}

export async function getAllPosts() {
    const filenames = fs.readdirSync(postsDirectory);

    const posts = await Promise.all(
        filenames
            .filter((file) => /\.org$/.test(file))
            .map(async (file) => {
                const slug = file.replace(/\.org$/, "");
                return await getPostBySlug(slug);
            }),
    );

    return posts
        .filter((post) => post !== null)
        .sort(
            (a, b) =>
                new Date(b.date || 0).getTime() -
                new Date(a.date || 0).getTime(),
        );
}

export async function getProjectBySlug(slug: string) {
    try {
        const realSlug = slug.replace(/\.org$/, "");
        const fullPath = path.join(projectsDirectory, `${realSlug}.org`);

        if (!fs.existsSync(fullPath)) {
            return null;
        }

        const fileContents = fs.readFileSync(fullPath, "utf8");

        // The unified processor
        const processor = unified()
            .use(parse)
            .use(extractKeywords)
            .use(uniorg2rehype)
            .use(stringify);

        const result = await processor.process(fileContents);
        const content = result.value.toString();
        const data = result.data as OrgMetadata;

        return {
            slug: realSlug,
            content,
            title: data.title || realSlug,
            tags: data.tags || null,
            url: data.url || null,
            summary: extractSummary(content),
        };
    } catch (e) {
        console.error("Error parsing org file:", e);
        return null;
    }
}

export async function getAllProjects() {
    const filenames = fs.readdirSync(projectsDirectory);

    const posts = await Promise.all(
        filenames
            .filter((file) => /\.org$/.test(file))
            .map(async (file) => {
                const slug = file.replace(/\.org$/, "");
                return await getProjectBySlug(slug);
            }),
    );

    return posts.filter((post) => post !== null);
}

export async function getLogBySlug(slug: string) {
    try {
        const realSlug = slug.replace(/\.org$/, "");
        const fullPath = path.join(logsDirectory, `${realSlug}.org`);

        if (!fs.existsSync(fullPath)) {
            return null;
        }

        const fileContents = fs.readFileSync(fullPath, "utf8");

        // The unified processor
        const processor = unified()
            .use(parse)
            .use(extractKeywords)
            .use(uniorg2rehype)
            .use(stringify);

        const result = await processor.process(fileContents);
        const data = result.data as OrgMetadata;

        return {
            slug: realSlug,
            content: result.value.toString(),
            title: data.title || realSlug,
            description: data.description || "",
            date: getReadableDate(data.date || "") || null,
        };
    } catch (e) {
        console.error("Error parsing org file:", e);
        return null;
    }
}

export async function getAllLogs() {
    const filenames = fs.readdirSync(logsDirectory);

    const logs = await Promise.all(
        filenames
            .filter((file) => /\.org$/.test(file))
            .map(async (file) => {
                const slug = file.replace(/\.org$/, "");
                return await getLogBySlug(slug);
            }),
    );

    return logs
        .filter((post) => post !== null)
        .sort(
            (a, b) =>
                new Date(b.date || 0).getTime() -
                new Date(a.date || 0).getTime(),
        );
}

export async function getAllEntries() {
    const [posts, logs] = await Promise.all([getAllPosts(), getAllLogs()]);

    return [
        ...posts.map((post) => ({ ...post, section: "posts" as const })),
        ...logs.map((log) => ({ ...log, section: "logs" as const })),
    ].sort(
        (a, b) =>
            new Date(b.date || 0).getTime() -
            new Date(a.date || 0).getTime(),
    );
}
