const stage = document.querySelector(".page-stage");
const track = document.querySelector(".page-track");
const pages = [...track.querySelectorAll("[data-page]")];
const pageLinks = [...document.querySelectorAll(".page-nav a")];
const controls = document.querySelector(".page-controls");
const steps = [...controls.querySelectorAll("button")];

let currentPage = -1;
let navigationCount = 0;

const pageSize = new ResizeObserver(() => {
  stage.style.blockSize = `${pages[currentPage].offsetHeight}px`;
});

function showPage(hash, { animate = false, focus = false, scroll = true } = {}) {
  const target = document.getElementById(hash.slice(1));
  const index = Math.max(0, pages.indexOf(target?.closest("[data-page]")));
  const page = pages[index];
  const changing = index !== currentPage;
  const focusWasInside = pages[currentPage]?.contains(document.activeElement);
  const request = ++navigationCount;

  if (changing) {
    currentPage = index;
    pageSize.disconnect();
    track.classList.toggle("is-sliding", animate);
    track.style.transform = `translateX(${-100 * index}%)`;
    stage.style.blockSize = `${page.offsetHeight}px`;
    pageSize.observe(page);
  }

  for (const link of pageLinks) {
    if (link.hash === `#${page.id}`) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  }

  const focusedStep = steps.find(button => button === document.activeElement);
  for (const button of steps) {
    button.disabled = !pages[index + Number(button.dataset.step)];
  }

  page.inert = false;
  if (focus || (changing && focusWasInside) || focusedStep?.disabled) {
    const focusTarget = target?.closest(".project-list") ? target.querySelector(".project") : page;
    focusTarget.focus({ preventScroll: true });
  }
  for (const otherPage of pages) {
    otherPage.inert = otherPage !== page;
  }

  if (!scroll) return;
  if (changing) window.scrollTo(0, 0);

  if (target && target !== page) {
    requestAnimationFrame(async () => {
      await Promise.allSettled(track.getAnimations().map(animation => animation.finished));
      if (request === navigationCount) target.scrollIntoView({ block: "start" });
    });
  }
}

function navigate(hash, event) {
  if (location.hash !== hash) history.pushState(null, "", hash);
  showPage(hash, { animate: event.detail > 0, focus: event.detail === 0 });
}

stage.dataset.carousel = "";
controls.hidden = false;
showPage(location.hash, { scroll: Boolean(location.hash) });

document.addEventListener("click", event => {
  const link = event.target.closest('a[href^="#"]');
  if (!link || event.defaultPrevented || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
  if (!document.getElementById(link.hash.slice(1))?.closest("[data-page]")) return;
  event.preventDefault();
  navigate(link.hash, event);
});

for (const button of steps) {
  button.addEventListener("click", event => {
    const next = pages[currentPage + Number(button.dataset.step)];
    navigate(`#${next.id}`, event);
  });
}

window.addEventListener("hashchange", () => showPage(location.hash));

const featuredShelf = document.querySelector(".featured-shelf");
const featuredControls = document.querySelector(".featured-controls");
const featuredButtons = [...featuredControls.querySelectorAll("button")];
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

function updateFeaturedControls() {
  const end = featuredShelf.scrollWidth - featuredShelf.clientWidth;
  featuredButtons[0].disabled = featuredShelf.scrollLeft <= 1;
  featuredButtons[1].disabled = featuredShelf.scrollLeft >= end - 1;
}

for (const button of featuredButtons) {
  button.addEventListener("click", event => {
    const [first, second] = featuredShelf.children;
    featuredShelf.scrollBy({
      left: (second.offsetLeft - first.offsetLeft) * Number(button.dataset.featured),
      behavior: reducedMotion.matches || event.detail === 0 ? "instant" : "smooth"
    });
  });
}

featuredControls.hidden = false;
featuredShelf.addEventListener("scroll", updateFeaturedControls, { passive: true });
new ResizeObserver(updateFeaturedControls).observe(featuredShelf);
updateFeaturedControls();
