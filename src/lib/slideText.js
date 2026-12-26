// Turns a typed line such as "Key metric: ARR ₹17 Cr, up 3x" into a slide box.
// Rule-based: no AI call.
export function structure(raw) {
  const t = raw.trim();
  const low = t.toLowerCase();
  if (!t) return null;
  if (/^(undo|remove( the)? last|delete( the)? last)/.test(low)) return { undo: true };
  const clean = (x) => x.replace(/^[\s\-*•\d.)]+/, '').trim();
  const strip = (x) => x.replace(/^(please\s+)?(can you\s+)?(add|put|write|insert|create|make|show|include)\s+(a|an|the|some|in)?\s*/i, '').trim();
  const after = (x) => {
    const i = x.indexOf(':');
    return i >= 0 ? x.slice(i + 1).trim() : x;
  };
  const cap = (x) => (x ? x.charAt(0).toUpperCase() + x.slice(1) : x);
  const body = strip(t);
  const lowB = body.toLowerCase();
  const lines = t
    .split(/\n|;|•/)
    .map(clean)
    .filter(Boolean);
  if (/^(\d+\s+)?(bullet|bullets|point|points|list|key points)\b/.test(lowB) || lines.length > 2) {
    let src = after(body);
    let items = src
      .split(/\n|;|•/)
      .map(clean)
      .filter(Boolean);
    if (items.length < 2)
      items = src
        .split(/,\s*(?:and\s+)?|\s+and\s+/)
        .map(clean)
        .filter(Boolean);
    items = items.map(cap);
    return { box: { type: 'bullets', items }, reply: 'Added a ' + items.length + '-point list.' };
  }
  if (/^(title|heading|headline|header)\b/.test(lowB)) {
    const x = cap(after(body).replace(/^(title|heading|headline|header)\s*/i, ''));
    return { box: { type: 'heading', text: x }, reply: 'Added a heading.' };
  }
  if (/^(callout|important|note|highlight|warning|risk|flag)\b/.test(lowB)) {
    const x = cap(after(body).replace(/^(callout|important|note|highlight|warning|risk|flag)\s*/i, ''));
    return { box: { type: 'callout', text: x }, reply: 'Added a callout.' };
  }
  if (/^(quote)\b/.test(lowB) || /["“].+["”]/.test(body)) {
    const x = after(body)
      .replace(/^quote\s*/i, '')
      .replace(/^["“]|["”]$/g, '');
    return { box: { type: 'quote', text: x }, reply: 'Added a quote.' };
  }
  const kpiWord = /^(key\s+)?(metric|kpi|figure|number|stat|stats)\b/.test(lowB);
  const numRe = /((?:₹|rs\.?\s?|\$)\s?[\d.,]+\s*(?:cr|crore|l|lakh|k|mn|bn|m)?\b|[\d.,]+\s*(?:%|x|cr|crore|l|lakh)\b|[\d][\d.,]*)/i;
  if (kpiWord || (/^[^:]{2,30}:\s*\S/.test(body) && numRe.test(after(body)) && after(body).length < 60)) {
    let src = body.replace(/^(key\s+)?(metric|kpi|figure|number|stat|stats)\s*(of|for|:)?\s*/i, '');
    let label, rest;
    if (src.indexOf(':') >= 0) {
      label = src.slice(0, src.indexOf(':')).trim();
      rest = src.slice(src.indexOf(':') + 1).trim();
    } else {
      const m = src.match(numRe);
      label = m
        ? src
            .slice(0, m.index)
            .replace(/\b(is|of|at|was|=)\s*$/i, '')
            .trim()
        : src;
      rest = m ? src.slice(m.index) : '';
    }
    const m2 = rest.match(numRe);
    const value = m2 ? m2[0].trim() : rest;
    const note = m2
      ? rest
          .slice(m2.index + m2[0].length)
          .replace(/^[\s,.\-]+/, '')
          .trim()
      : '';
    return {
      box: { type: 'kpi', label: cap(label || 'Key figure'), value, note: cap(note) },
      reply: 'Added a key figure: ' + (label || 'Key figure') + ' ' + value + '.',
    };
  }
  return { box: { type: 'text', text: cap(after(body).replace(/^that\s+/i, '')) }, reply: 'Added a text box.' };
}
