// Pasting: formatted text arrives as Markdown, with a command for plain text.

import { EditorView, keymap } from "@codemirror/view";
import { readText } from "@tauri-apps/plugin-clipboard-manager";

import { cursorIsIn, markdownForPaste } from "./html-to-markdown.js";
import { latexSymbolsToText } from "./latex-symbols.js";
import { pastedTextForListItem } from "./list-editing.js";

/** Plain `text` as it should be pasted at the cursor: code is left exactly as copied. */
function plainTextForPaste(state, text) {
  return cursorIsIn(state, ["FencedCode", "CodeBlock", "InlineCode"]) ? text : latexSymbolsToText(text);
}

function insertPasted(view, text) {
  const joined = pastedTextForListItem(view.state, text) ?? text;
  view.dispatch(view.state.replaceSelection(joined), { userEvent: "input.paste", scrollIntoView: true });
}

export async function pasteAsPlainText(view) {
  insertPasted(view, plainTextForPaste(view.state, await readText()));
}

/** `onError` is told if the clipboard couldn't be read. */
export function richPaste(onError) {
  return [
    keymap.of([
      {
        key: "Mod-Shift-v",
        run(view) {
          pasteAsPlainText(view).catch(onError);
          return true;
        },
      },
    ]),
    EditorView.domEventHandlers({
      paste(event, view) {
        let text = markdownForPaste(view.state, event.clipboardData?.getData("text/html") ?? "");
        if (text === null) {
          const plain = event.clipboardData?.getData("text/plain") ?? "";
          text = plainTextForPaste(view.state, plain);
          if (text === plain) return false; // the list handler or CodeMirror pastes it
        }
        event.preventDefault();
        insertPasted(view, text);
        return true;
      },
    }),
  ];
}
