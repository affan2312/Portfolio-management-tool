// Made-up logos for trying the branding page without a file.
const svg = (s) => 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(s);

export const SAMPLE_LOGOS = [
  {
    label: 'Harbor Ventures sample logo',
    firm: 'Harbor Ventures',
    src: svg(
      "<svg xmlns='http://www.w3.org/2000/svg' width='260' height='80' viewBox='0 0 260 80'><rect x='2' y='2' width='76' height='76' rx='16' fill='#14365C'/><path d='M16 50 q12 -14 24 0 t24 0' stroke='#22A39A' stroke-width='8' fill='none' stroke-linecap='round'/><text x='94' y='52' font-family='Arial,Helvetica,sans-serif' font-size='28' font-weight='700' fill='#14365C'>Harbor</text></svg>",
    ),
  },
  {
    label: 'Saffron Capital sample logo',
    firm: 'Saffron Capital',
    src: svg(
      "<svg xmlns='http://www.w3.org/2000/svg' width='260' height='80' viewBox='0 0 260 80'><circle cx='40' cy='40' r='36' fill='#D96A14'/><circle cx='40' cy='40' r='14' fill='#3B2A20'/><text x='92' y='52' font-family='Georgia,serif' font-size='28' font-weight='700' fill='#3B2A20'>Saffron</text></svg>",
    ),
  },
  {
    label: 'Fern Partners sample logo',
    firm: 'Fern Partners',
    src: svg(
      "<svg xmlns='http://www.w3.org/2000/svg' width='240' height='80' viewBox='0 0 240 80'><path d='M10 72 C10 30 40 8 70 8 C70 46 46 72 10 72Z' fill='#2F6B3A'/><path d='M26 60 C34 44 46 32 60 22' stroke='#A7D08C' stroke-width='5' fill='none' stroke-linecap='round'/><text x='86' y='52' font-family='Arial,Helvetica,sans-serif' font-size='28' font-weight='700' fill='#2F6B3A'>Fern</text></svg>",
    ),
  },
];
