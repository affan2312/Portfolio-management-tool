// Turns "color:red;font-size:12px" into the object React expects.
// Used for styles the view model builds as strings.
const cache = new Map();

export function css(text) {
  if (!text) return undefined;
  if (cache.has(text)) return cache.get(text);
  const out = {};
  for (const part of text.split(/;(?![^(]*\))/)) {
    const i = part.indexOf(':');
    if (i < 0) continue;
    const name = part
      .slice(0, i)
      .trim()
      .replace(/-([a-z])/g, (_, c) => c.toUpperCase());
    out[name] = part.slice(i + 1).trim();
  }
  if (cache.size > 2000) cache.clear();
  cache.set(text, out);
  return out;
}
