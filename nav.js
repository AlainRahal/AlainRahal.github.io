// Conditional polyfill only when native Popover API is unavailable
if (!Object.hasOwn(HTMLElement.prototype, "popover")) {
  import("https://unpkg.com/@oddbird/popover-polyfill@latest/dist/popover.min.js").catch(() => {});
}

const header = document.querySelector(".site-header");
const inner = header?.querySelector(".header-inner");
const menu = header?.querySelector(".site-menu");

if (header && inner && menu) {
  let wasWide = false;
  let lastWidth = 0;

  const updateNavLayout = () => {
    const currentWidth = header.clientWidth;
    if (!wasWide && currentWidth <= lastWidth && lastWidth !== 0) {
      lastWidth = currentWidth;
      return;
    }
    lastWidth = currentWidth;

    const wasOpen = !wasWide && menu.matches(":popover-open");

    header.classList.add("is-measuring");
    header.classList.add("is-wide");
    menu.removeAttribute("popover");

    const fitsInline = inner.scrollWidth <= inner.clientWidth;

    if (fitsInline) {
      wasWide = true;
    } else {
      wasWide = false;
      header.classList.remove("is-wide");
      menu.setAttribute("popover", "auto");
      if (wasOpen && typeof menu.showPopover === "function") {
        menu.showPopover();
      }
    }

    requestAnimationFrame(() => {
      header.classList.remove("is-measuring");
    });
  };

  const ro = new ResizeObserver(updateNavLayout);
  ro.observe(header);
  ro.observe(menu);
  updateNavLayout();
}
