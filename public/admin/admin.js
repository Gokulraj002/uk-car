// Small helpers for the admin panel. Every form also works without them, except adding and moving questions.
const menu = document.querySelector("[data-menu]");
menu?.addEventListener("click", () => menu.setAttribute("aria-expanded", String(menu.getAttribute("aria-expanded") !== "true")));

// Questions: add, remove, move.
document.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) return;
  if (button.matches("[data-add]")) {
    const rows = button.previousElementSibling;
    const template = rows.querySelector("template");
    template.before(template.content.cloneNode(true));
    template.previousElementSibling.querySelector("input").focus();
  } else if (button.matches("[data-remove]")) {
    button.closest("[data-row]").remove();
    changed = true;
  } else if (button.matches("[data-move]")) {
    const row = button.closest("[data-row]");
    const other = button.dataset.move === "1" ? row.nextElementSibling : row.previousElementSibling;
    if (other?.matches("[data-row]")) other[button.dataset.move === "1" ? "after" : "before"](row);
    button.focus();
    changed = true;
  }
});

// A new photo shows straight away, before it is saved.
document.addEventListener("change", (event) => {
  const file = event.target.type === "file" && event.target.files[0];
  const preview = file && event.target.closest(".card").querySelector("[data-preview]");
  if (preview) preview.src = URL.createObjectURL(file);
});

// A new service shows only the boxes its type needs.
const kind = document.querySelector("[data-kind]");
const showKind = () => {
  for (const el of document.querySelectorAll("[data-package]")) el.hidden = kind.value !== "package";
  for (const el of document.querySelectorAll("[data-specialist]")) el.hidden = kind.value !== "specialist";
};
if (kind) {
  kind.addEventListener("change", showKind);
  showKind();
}

// Warn before leaving a long form with unsaved changes.
let changed = false;
document.querySelector(".editor")?.addEventListener("input", () => { changed = true; });
addEventListener("submit", () => { changed = false; });
addEventListener("beforeunload", (event) => { if (changed) event.preventDefault(); });
