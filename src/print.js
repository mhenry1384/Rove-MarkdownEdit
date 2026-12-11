// ---------- Print ----------
// The editor only draws the lines on screen, so printing it directly would
// print a fragment. Instead the document is rendered to HTML in a #print
// element that only the print stylesheet shows, and the webview is printed.

import { invoke } from "@tauri-apps/api/core";
import { marked } from "marked";

const DROP_ELEMENTS = "script, iframe, object, embed, link, meta, base, form, style";

/** Strips anything that could run code from rendered HTML (the file may contain raw HTML). */
function sanitize(root) {
  for (const el of root.querySelectorAll(DROP_ELEMENTS)) el.remove();
  for (const el of root.querySelectorAll("*")) {
    for (const { name, value } of [...el.attributes]) {
      if (/^on/i.test(name) || (/^(href|src|xlink:href|action|formaction)$/i.test(name) && /^\s*(javascript|data):/i.test(value))) {
        el.removeAttribute(name);
      }
    }
  }
}

export async function printDocument(markdown, title) {
  let container = document.getElementById("print");
  if (!container) {
    container = document.createElement("div");
    container.id = "print";
    document.body.append(container);
  }
  const template = document.createElement("template");
  template.innerHTML = marked.parse(markdown, { gfm: true, async: false });
  sanitize(template.content);
  container.replaceChildren(template.content);

  // The print dialog's default file name (for Print to PDF) comes from the title.
  const oldTitle = document.title;
  document.title = title;
  const cleanUp = () => {
    container.replaceChildren();
    document.title = oldTitle;
  };
  window.addEventListener("afterprint", cleanUp, { once: true });
  try {
    await invoke("print_page");
  } catch (err) {
    window.removeEventListener("afterprint", cleanUp);
    cleanUp();
    throw err;
  }
}
