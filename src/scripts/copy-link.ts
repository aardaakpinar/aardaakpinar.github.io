/** "Copy link" button on the post page. */

export function initCopyLink() {
	const button = document.querySelector<HTMLButtonElement>("[data-copy-link]");
	if (!button) return;

	const label = button.querySelector<HTMLElement>("[data-copy-label]");
	const status = document.querySelector<HTMLElement>("[data-copy-status]");
	let timer: number | undefined;

	button.addEventListener("click", async () => {
		try {
			await navigator.clipboard.writeText(button.dataset.copyLink ?? window.location.href);
		} catch {
			return;
		}
		if (label) label.textContent = button.dataset.copied ?? "";
		if (status) status.textContent = button.dataset.copied ?? "";
		button.classList.add("is-done");
		window.clearTimeout(timer);
		timer = window.setTimeout(() => {
			if (label) label.textContent = button.dataset.label ?? "";
			if (status) status.textContent = "";
			button.classList.remove("is-done");
		}, 2200);
	});
}

initCopyLink();
