/** Filters the posts on the blog index as the reader types. Reads and writes ?q= so a search can be shared. */

export function initBlogSearch() {
	const form = document.querySelector<HTMLFormElement>("[data-blog-search]");
	const input = form?.querySelector<HTMLInputElement>("input");
	if (!form || !input) return;

	const posts = [...document.querySelectorAll<HTMLElement>("[data-post]")];
	const list = document.querySelector<HTMLElement>("[data-post-list]");
	const empty = document.querySelector<HTMLElement>(".blog-search-empty");

	const apply = () => {
		const terms = input.value.toLowerCase().split(/\s+/).filter(Boolean);
		let visible = 0;

		for (const post of posts) {
			const haystack = post.dataset.search ?? "";
			const matches = terms.every((term) => haystack.includes(term));
			post.hidden = !matches;
			if (matches) visible += 1;
		}

		// Hide the "All posts" heading when only the latest post is left (or nothing is).
		const listVisible = posts.some((post) => !post.hidden && list?.contains(post));
		if (list) list.hidden = !listVisible;
		if (empty) empty.hidden = visible > 0;

		const url = new URL(window.location.href);
		if (terms.length > 0) url.searchParams.set("q", input.value.trim());
		else url.searchParams.delete("q");
		history.replaceState(null, "", url);
	};

	form.addEventListener("submit", (event) => event.preventDefault());
	input.addEventListener("input", apply);

	// "/" jumps to the search box, like most blogs and docs sites.
	document.addEventListener("keydown", (event) => {
		const target = event.target as HTMLElement | null;
		const typing = target?.matches("input, textarea, select, [contenteditable]");
		if (event.key === "/" && !typing && !event.metaKey && !event.ctrlKey && !event.altKey) {
			event.preventDefault();
			input.focus();
		}
	});

	const initial = new URLSearchParams(window.location.search).get("q");
	if (initial) {
		input.value = initial;
		apply();
	}
}

initBlogSearch();
