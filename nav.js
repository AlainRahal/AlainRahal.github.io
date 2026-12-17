// Pure first-party responsive navigation with built-in progressive fallback (zero external scripts)
const header = document.querySelector(".site-header");
const inner = header?.querySelector(".header-inner");
const menu = header?.querySelector(".site-menu");
const menuButton = header?.querySelector(".menu-button");
const hasNativePopover = Object.hasOwn(HTMLElement.prototype, "popover");

if (header && inner && menu) {
  if (!hasNativePopover && menuButton) {
    menuButton.addEventListener("click", () => {
      const open = menu.classList.toggle(":popover-open");
      menuButton.setAttribute("aria-expanded", String(open));
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && menu.classList.contains(":popover-open")) {
        menu.classList.remove(":popover-open");
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.focus();
      }
    });
  }

  let wasWide = false;
  let lastWidth = 0;

  const updateNavLayout = () => {
    const currentWidth = header.clientWidth;
    if (!wasWide && currentWidth <= lastWidth && lastWidth !== 0) {
      lastWidth = currentWidth;
      return;
    }
    lastWidth = currentWidth;

    const wasOpen =
      !wasWide &&
      (hasNativePopover ? menu.matches(":popover-open") : menu.classList.contains(":popover-open"));

    header.classList.add("is-measuring");
    header.classList.add("is-wide");
    menu.removeAttribute("popover");
    menu.classList.remove(":popover-open");

    const fitsInline = inner.scrollWidth <= inner.clientWidth;

    if (fitsInline) {
      wasWide = true;
    } else {
      wasWide = false;
      header.classList.remove("is-wide");
      menu.setAttribute("popover", "auto");
      if (wasOpen) {
        if (hasNativePopover && typeof menu.showPopover === "function") {
          menu.showPopover();
        } else {
          menu.classList.add(":popover-open");
        }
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
