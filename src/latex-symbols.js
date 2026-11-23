// Text from AI chats and other documents often writes a symbol as inline LaTeX
// math, such as $\rightarrow$, which Markdown without math support shows as is.

const SYMBOLS = {
  rightarrow: "→",
  to: "→",
  leftarrow: "←",
  gets: "←",
  leftrightarrow: "↔",
  uparrow: "↑",
  downarrow: "↓",
  Rightarrow: "⇒",
  implies: "⇒",
  Leftarrow: "⇐",
  Leftrightarrow: "⇔",
  iff: "⇔",
  longrightarrow: "⟶",
  longleftarrow: "⟵",
  mapsto: "↦",
  times: "×",
  div: "÷",
  pm: "±",
  cdot: "·",
  approx: "≈",
  neq: "≠",
  ne: "≠",
  leq: "≤",
  le: "≤",
  geq: "≥",
  ge: "≥",
  infty: "∞",
  checkmark: "✓",
  degree: "°",
  circ: "°",
};

// A whole math span holding just one symbol: $\rightarrow$ or \(\rightarrow\).
const SYMBOL_MATH = /\$\s*\\([a-zA-Z]+)\s*\$|\\\(\s*\\([a-zA-Z]+)\s*\\\)/g;

/** `text` with math spans that are a single known symbol replaced by the character. */
export function latexSymbolsToText(text) {
  return text.replace(SYMBOL_MATH, (math, dollar, paren) => SYMBOLS[dollar ?? paren] ?? math);
}
