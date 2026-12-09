import { getCollection, type CollectionEntry } from "astro:content";

export type BlogEntry = CollectionEntry<"blog">;

export interface Post {
	slug: string;
	title: string;
	description: string;
	publishedAt: Date;
	/** Only set when the post was revised after it was published. */
	updatedAt?: Date;
	tags: string[];
	minutes: number;
	entry: BlogEntry;
}

const WORDS_PER_MINUTE = 200;

export const readingMinutes = (body = "") => Math.max(1, Math.ceil(body.split(/\s+/).filter(Boolean).length / WORDS_PER_MINUTE));

/** Fill a `{key}` template from content/copy.json: fill("{n} min read", { n: 4 }). */
export const fill = (template: string, values: Record<string, string | number>) =>
	template.replace(/\{(\w+)\}/g, (match, key: string) => (key in values ? String(values[key]) : match));

export const slugify = (value: string) =>
	value
		.toLowerCase()
		.trim()
		.replace(/[^\p{L}\p{N}]+/gu, "-")
		.replace(/^-+|-+$/g, "");

export const postSlug = (entry: BlogEntry) => entry.data.slug ?? entry.id;

export const postHref = (slug: string) => `/blog/${slug}/`;

/** Every tag has its own static page. */
export const tagHref = (tag: string) => `/blog/tag/${slugify(tag)}/`;

const toPost = (entry: BlogEntry): Post => {
	const { publishedAt, updatedAt } = entry.data;
	return {
		slug: postSlug(entry),
		title: entry.data.title,
		description: entry.data.description,
		publishedAt,
		updatedAt: updatedAt && updatedAt.valueOf() > publishedAt.valueOf() ? updatedAt : undefined,
		tags: entry.data.tags.map((tag) => tag.toLowerCase()),
		minutes: readingMinutes(entry.body),
		entry,
	};
};

/** All published posts, newest first. Drafts only show up in `astro dev`. */
export async function getPosts(): Promise<Post[]> {
	const entries = await getCollection("blog", ({ data }) => !import.meta.env.PROD || !data.draft);
	return entries.map(toPost).sort((a, b) => b.publishedAt.valueOf() - a.publishedAt.valueOf());
}

/** Tags with post counts, most used first. */
export function countTags(posts: Post[]): [string, number][] {
	const counts = new Map<string, number>();
	for (const post of posts) {
		for (const tag of new Set(post.tags)) counts.set(tag, (counts.get(tag) ?? 0) + 1);
	}
	return [...counts.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
}

/** Posts that share the most tags with `post`; newest posts fill any remaining slots. */
export function relatedPosts(post: Post, posts: Post[], limit = 2): Post[] {
	const others = posts.filter((candidate) => candidate.slug !== post.slug);
	const shared = (candidate: Post) => candidate.tags.filter((tag) => post.tags.includes(tag)).length;
	// `posts` is already newest first and sort is stable, so ties stay in date order.
	return [...others].sort((a, b) => shared(b) - shared(a)).slice(0, limit);
}

/** Text the client-side search matches against. */
export const searchText = (post: Post) => [post.title, post.description, ...post.tags].join(" ").toLowerCase();
