const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

export const cr = (n) => (n == null ? 'n/a' : '₹' + Number(n).toFixed(2) + ' Cr');
export const x2 = (v) => (v == null || !isFinite(v) ? 'n/a' : v.toFixed(2) + 'x');
export const pctTxt = (v) => (v == null || !isFinite(v) ? 'n/a' : (v >= 0 ? '' : '−') + Math.abs(v * 100).toFixed(1) + '%');

// First number in a string: "₹1,250 Cr" gives 1250.
export const num = (s) => {
  const m =
    s &&
    String(s)
      .replace(/,/g, '')
      .match(/[\d.]+/);
  return m ? parseFloat(m[0]) : null;
};

export const initials = (name) =>
  name
    .replace(/[^A-Za-z0-9 ]/g, ' ')
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join('');

// "2026-12" or "2026-12-07" gives "Dec 2026".
export const fmtDate = (d) => {
  if (!d) return '';
  const [y, mo] = d.split('-');
  return MONTHS[parseInt(mo, 10) - 1] + ' ' + y;
};

export const toHex = (r, g, b) =>
  '#' +
  [r, g, b]
    .map((v) => Math.round(v).toString(16).padStart(2, '0'))
    .join('')
    .toUpperCase();

// WCAG relative luminance, used to pick readable text on the brand colour.
export const luminance = (hex) => {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
