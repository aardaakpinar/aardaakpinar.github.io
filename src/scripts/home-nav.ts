const nav = document.querySelector<HTMLElement>(".blog-nav--reveal-on-scroll");

const updateVisibility = () => {
	nav?.classList.toggle("is-visible", window.scrollY > 0);
};

window.addEventListener("scroll", updateVisibility, { passive: true });
updateVisibility();

export {};
