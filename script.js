const menuToggle = document.querySelector(".menu-toggle");
const siteNavigation = document.querySelector("#site-navigation");
const weddingNavigationLink = siteNavigation?.querySelector('a[href="#wedding"]');

function showWeddingPage() {
  document.body.classList.add("wedding-page-active");
  weddingNavigationLink?.setAttribute("aria-current", "page");
  if (window.location.hash !== "#wedding") window.history.pushState({ page: "wedding" }, "", "#wedding");
  window.scrollTo(0, 0);
}

function showHomePage() {
  document.body.classList.remove("wedding-page-active");
  weddingNavigationLink?.removeAttribute("aria-current");
}

if (window.location.hash === "#wedding") {
  showWeddingPage();
}

document.addEventListener("click", (event) => {
  const link = event.target.closest('a[href^="#"]');
  if (!link) return;

  if (link.hash === "#wedding") {
    event.preventDefault();
    if (!document.body.classList.contains("wedding-page-active")) showWeddingPage();
    closeMenu();
    return;
  }

  if (document.body.classList.contains("wedding-page-active")) showHomePage();
});

window.addEventListener("popstate", () => {
  if (window.location.hash === "#wedding") showWeddingPage();
  else showHomePage();
});

function closeMenu() {
  menuToggle?.setAttribute("aria-expanded", "false");
  menuToggle?.setAttribute("aria-label", "Abrir menu");
  siteNavigation?.classList.remove("open");
}

menuToggle?.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Abrir menu" : "Fechar menu");
  siteNavigation?.classList.toggle("open", !isOpen);
});

siteNavigation?.addEventListener("click", (event) => {
  if (event.target.closest("a")) closeMenu();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeMenu();
});

window.matchMedia("(min-width: 981px)").addEventListener("change", (event) => {
  if (event.matches) closeMenu();
});
