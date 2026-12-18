// First-party accessible domain filter (zero network calls, zero external dependencies)
const filterGroups = document.querySelectorAll("[data-filter-group]");

for (const group of filterGroups) {
  const buttons = [...group.querySelectorAll("[data-filter]")];
  const targetId = group.getAttribute("data-filter-target");
  const list = targetId ? document.getElementById(targetId) : null;
  const status = group.querySelector("[data-filter-status]");
  const items = list ? [...list.querySelectorAll("[data-domain]")] : [];

  const applyFilter = (selected) => {
    let visible = 0;
    for (const item of items) {
      const domains = (item.getAttribute("data-domain") || "").split(/\s+/).filter(Boolean);
      const match = selected === "all" || domains.includes(selected);
      item.hidden = !match;
      if (match) visible += 1;
    }

    for (const btn of buttons) {
      const isSelected = btn.getAttribute("data-filter") === selected;
      btn.setAttribute("aria-pressed", String(isSelected));
    }

    if (status) {
      status.textContent = `Showing ${visible} of ${items.length} entries`;
    }
  };

  for (const btn of buttons) {
    btn.addEventListener("click", () => {
      applyFilter(btn.getAttribute("data-filter") || "all");
    });
  }

  applyFilter("all");
}
