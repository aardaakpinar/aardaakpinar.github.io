import type { APIContext } from "astro";
import { getCopy, getSite } from "@/lib/content";
import { getPosts, postHref } from "@/lib/posts";

const escapeXml = (value: string) =>
	value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;");

/** RSS 2.0 feed of every published post. */
export async function GET(context: APIContext) {
	const [site, copy, posts] = await Promise.all([getSite(), getCopy(), getPosts()]);
	const origin = context.site!;
	const absolute = (path: string) => new URL(path, origin).href;

	const items = posts
		.map((post) => {
			const link = absolute(postHref(post.slug));
			return [
				"\t\t<item>",
				`\t\t\t<title>${escapeXml(post.title)}</title>`,
				`\t\t\t<link>${link}</link>`,
				`\t\t\t<guid isPermaLink="true">${link}</guid>`,
				`\t\t\t<pubDate>${post.publishedAt.toUTCString()}</pubDate>`,
				`\t\t\t<description>${escapeXml(post.description)}</description>`,
				...post.tags.map((tag) => `\t\t\t<category>${escapeXml(tag)}</category>`),
				"\t\t</item>",
			].join("\n");
		})
		.join("\n");

	const lastBuild = posts[0]?.publishedAt ?? new Date();
	const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
	<channel>
		<title>${escapeXml(`${site.name} | ${copy.blog.title}`)}</title>
		<link>${absolute("/blog/")}</link>
		<description>${escapeXml(copy.blog.description)}</description>
		<language>${site.lang}</language>
		<lastBuildDate>${lastBuild.toUTCString()}</lastBuildDate>
		<atom:link href="${absolute("/rss.xml")}" rel="self" type="application/rss+xml" />
${items}
	</channel>
</rss>
`;

	return new Response(xml, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
