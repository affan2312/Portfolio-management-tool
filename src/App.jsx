import { Component } from 'react';
import { COMPANIES, FIRM, FUNDS } from './data/portfolio.js';
import { getAiClient } from './lib/aiClient.js';
import { blankForm, blankPf, blankUpd } from './lib/forms.js';
import { toHex } from './lib/format.js';
import { buildViewModel } from './viewModel.js';
import AddCompanyDialog from './views/AddCompanyDialog.jsx';
import Assistant from './views/Assistant.jsx';
import Branding from './views/Branding.jsx';
import CompanyPage from './views/CompanyPage.jsx';
import DatesDialog from './views/DatesDialog.jsx';
import FundPage from './views/FundPage.jsx';
import Inbox from './views/Inbox.jsx';
import LpReport from './views/LpReport.jsx';
import Overview from './views/Overview.jsx';
import Sidebar from './views/Sidebar.jsx';
import Toast from './views/Toast.jsx';
import UpdateDialog from './views/UpdateDialog.jsx';

const SHELL = {
  minHeight: '100vh',
  minWidth: '1440px',
  display: 'flex',
  fontFamily: "'Schibsted Grotesk',system-ui,sans-serif",
  color: '#121722',
  background: '#F5F6F8',
  position: 'relative',
};
const MAIN = {
  flex: '1 1 auto',
  minWidth: 0,
  boxSizing: 'border-box',
  padding: '32px 40px 48px',
  display: 'flex',
  flexDirection: 'column',
  gap: '24px',
  maxWidth: '1280px',
};

// Holds all state. Edits are kept as overrides (fieldOv, termsOv, markOv, updates...)
// on top of the source data, which is never changed, so every edit can be undone.
export default class App extends Component {
  constructor(p) {
    super(p);
    this.state = {
      view: 'dash',
      fund: 'f1',
      co: 'harvestgrid',
      filter: 'all',
      role: 'gp',
      sel: null,
      done: {},
      color: '#161616',
      font: 'news',
      plan: 'starter',
      powered: true,
      toast: null,
      firm: FIRM,
      logo: null,
      palette: [],
      reading: false,
      drag: false,
      added: [],
      addOpen: false,
      form: blankForm('f1'),
      nameError: false,
      profileOv: {},
      extraTr: {},
      posOpen: false,
      pf: blankPf(),
      editMode: false,
      edSlide: null,
      rep: {},
      slide: 0,
      selBox: null,
      chat: {},
      chatIn: '',
      botOpen: false,
      botLog: [],
      botIn: '',
      fieldOv: {},
      botHist: [],
      dates: Object.fromEntries(COMPANIES.filter((c) => c.invested).map((c) => [c.id, c.invested])),
      dists: {},
      reserves: {},
      fundSize: {},
      sizeDraft: null,
      resEdit: false,
      datesOpen: false,
      fillDate: '',
      distOpen: false,
      df: { amt: '', date: '', left: '' },
      capOv: {},
      capEdit: false,
      capDraft: null,
      termsOv: {},
      termsEdit: false,
      tf: { commit: '', disb: '' },
      updates: {},
      markOv: {},
      updOpen: false,
      updId: '',
      updPick: false,
      uf: blankUpd(),
      inboxTab: 'missing',
      inboxFund: 'all',
      reminded: {},
    };
  }

  // Source data with the user's edits applied.
  companies() {
    const ov = this.state.profileOv || {},
      extra = this.state.extraTr || {};
    return COMPANIES.concat(this.state.added).map((c) => {
      const add = extra[c.id] || [];
      const addAmt = add.reduce((t, x) => t + x[4], 0);
      const addDep = add.filter((x) => x[3] === 'Deployed').reduce((t, x) => t + x[4], 0);
      const mo = (this.state.markOv || {})[c.id] || {};
      const ups = (this.state.updates || {})[c.id] || [];
      const last = ups[ups.length - 1];
      const tn = ['g', 'y', 'r', 'b'];
      const hl = last ? last.hl.filter((h) => h[0] || h[1]) : [];
      const out = {
        ...c,
        ...mo,
        tr: c.tr.concat(add.map((x) => x.slice(0, 4))),
        committed: c.committed == null ? null : c.committed + addAmt,
        profile: ov[c.id] || c.profile,
        upd: ups,
      };
      out.holding = mo.holding != null ? mo.holding + addDep : c.holding == null ? null : c.holding + addDep;
      let disb = c.disb !== undefined ? c.disb : c.deployed != null ? c.deployed : c.committed;
      if (disb != null) disb += addDep;
      const tOv = (this.state.termsOv || {})[c.id];
      if (tOv) {
        out.committed = tOv.commit;
        disb = tOv.disb;
      }
      out.disb = disb;
      const fo = (this.state.fieldOv || {})[c.id];
      if (fo) Object.assign(out, fo);
      if (hl.length) out.cards = hl.map((h, i) => [h[0] || 'Update', last.period, h[1], tn[i % 4]]);
      if (last && last.milesOut) out.miles = last.milesOut;
      if (last) out.signal = last.signal;
      return out;
    });
  }

  portfolioRows() {
    return this.companies().map((c) => ({
      id: c.id,
      fund: FUNDS.find((f) => f.id === c.f).reportName,
      name: c.name,
      sector: c.sector,
      status: c.status,
      invested_cr: c.committed,
      disbursed_cr: c.disb,
      pending_cr: c.committed != null && c.disb != null ? +(c.committed - c.disb).toFixed(2) : null,
      holding_cr: c.holding,
      moic: c.moic,
      stake: c.stake,
      current_valuation: c.current || null,
      tracking: c.profile,
      key_signal: c.signal,
    }));
  }

  async askAI(t) {
    const log0 = (this.state.botLog || []).concat([
      { who: 'you', text: t },
      { who: 'bot', text: 'Working on it…', busy: true },
    ]);
    this.setState({ botLog: log0, botIn: '', botBusy: true });
    const setLast = (text, done) => {
      const L = (this.state.botLog || []).slice();
      L[L.length - 1] = { who: 'bot', text, busy: !done };
      this.setState({ botLog: L, botBusy: !done });
    };
    const sample = await getAiClient();
    const fallback = () => {
      const r = buildViewModel(this).botRun(t);
      setLast(r, true);
    };
    if (!sample) {
      this.aiOff = true;
      fallback();
      return;
    }
    const done = [];
    const history = (this.state.botLog || [])
      .slice(-10, -2)
      .map((m) => (m.who === 'you' ? 'User: ' : 'Assistant: ') + m.text)
      .join('\n');
    const prompt =
      'You are the in-app assistant inside Larkspur’s portfolio tool (Larkspur Fund I and Larkspur Fund II). The user is an investments associate. Amounts are in ₹ Cr unless said otherwise; 1 Cr = 100 L. ' +
      'You can read the portfolio with get_portfolio and change it with run_command. To make a change, call run_command once per change using one of these exact phrasings:\n' +
      '- "change the invested amount for <Company> in Fund <1|2> to <n> Cr" (field can be: invested amount, disbursed, earmark, follow-on reserve, investment date (month and year), stake, holding value, moic, entry valuation, current valuation, status, sector, website, description, key signal)\n' +
      '- "rename <Company> in Fund <1|2> to <New name>"\n' +
      '- "write off <Company> in Fund <1|2>"\n' +
      '- "<Company> in Fund <1|2>: revenue <n> Cr, burn <n> L, cash <n> Cr, <n> people, raised at <n> Cr" (logs a quarterly update; include only the numbers given)\n' +
      '- "add company <Name> to Fund <1|2>, <n> Cr at <n> Cr" (invested, then post-money valuation)\n' +
      '- "remind <Company>", "show pending in Fund I", "open <Company> in Fund <1|2>", "go to inbox", "open LP report for Fund II", "undo"\n' +
      'Always say the fund when a company sits in both funds (Parcelo). Check names against get_portfolio first if unsure. Never invent numbers the user did not give. If the request is ambiguous (which fund, which field), ask one short question instead of changing anything. ' +
      'After changes, reply in one or two short sentences listing each change as old → new. For questions, answer from get_portfolio data in at most four short sentences. Plain text, no markdown, never use em dashes.\n\n' +
      (history ? 'Earlier in this chat:\n' + history + '\n\n' : '') +
      'User: ' +
      t;
    const tools = [
      {
        name: 'get_portfolio',
        description: 'Every position in both funds with invested, disbursed, pending, holding value, MOIC, stake, status and valuation. Amounts in ₹ Cr.',
        inputSchema: { type: 'object', properties: {} },
        execute: async () => JSON.stringify(this.portfolioRows()),
      },
      {
        name: 'run_command',
        description:
          'Apply one change or navigation in the app, written as one of the phrasings in the instructions. Returns what changed (old → new) or why it could not.',
        inputSchema: { type: 'object', properties: { command: { type: 'string' } }, required: ['command'] },
        execute: async ({ command }) => {
          const r = buildViewModel(this).botRun(String(command || ''));
          done.push(r);
          return r;
        },
      },
    ];
    try {
      let streamed = '';
      const res = await sample(prompt, {
        tools,
        cache: false,
        onText: (d) => {
          streamed += d;
          setLast(streamed, false);
        },
      });
      const txt = (res && res.text ? res.text : streamed).replace(/—/g, ', ').trim();
      setLast(txt || (done.length ? done.join(' ') : 'Done.'), true);
    } catch (e) {
      const code = e && e.code;
      if (code === 'not_granted') this.aiOff = true;
      const r = buildViewModel(this).botRun(t);
      setLast(
        (code === 'not_granted'
          ? 'AI help is off for this page, so I used the built-in commands. '
          : code === 'rate_limited'
            ? 'The AI is busy right now, so I used the built-in commands. '
            : '') + r,
        true,
      );
    }
  }

  aiAvailable() {
    return !this.aiOff;
  }

  // Open each page, company and fund at the top rather than at the last scroll position.
  componentDidUpdate(_, prev) {
    const { view, co, fund } = this.state;
    if (view !== prev.view || (view === 'co' && co !== prev.co) || (view === 'pf' && fund !== prev.fund)) window.scrollTo(0, 0);
  }

  componentWillUnmount() {
    clearTimeout(this.t);
  }
  say(msg) {
    clearTimeout(this.t);
    this.setState({ toast: msg });
    this.t = setTimeout(() => this.setState({ toast: null }), 3000);
  }

  readLogo(src) {
    this.setState({ reading: true, logo: src });
    const img = new Image();
    img.onload = () => {
      const w = 96,
        h = Math.max(1, Math.round((96 * (img.naturalHeight || 96)) / (img.naturalWidth || 96)));
      const cv = document.createElement('canvas');
      cv.width = w;
      cv.height = h;
      const cx = cv.getContext('2d');
      cx.drawImage(img, 0, 0, w, h);
      let d;
      try {
        d = cx.getImageData(0, 0, w, h).data;
      } catch (e) {
        this.setState({ reading: false });
        this.say('Could not read colours from that file. Pick one under Fine-tune.');
        return;
      }
      const bins = {};
      for (let i = 0; i < d.length; i += 4) {
        if (d[i + 3] < 128) continue;
        const r = d[i],
          g = d[i + 1],
          b = d[i + 2],
          mx = Math.max(r, g, b),
          mn = Math.min(r, g, b),
          l = (mx + mn) / 510;
        if (l > 0.93 || (l > 0.85 && mx - mn < 25)) continue;
        const k = (r >> 5) + '-' + (g >> 5) + '-' + (b >> 5);
        const o = bins[k] || (bins[k] = { n: 0, r: 0, g: 0, b: 0 });
        o.n++;
        o.r += r;
        o.g += g;
        o.b += b;
      }
      const cands = Object.values(bins)
        .sort((a, b) => b.n - a.n)
        .map((o) => ({ r: o.r / o.n, g: o.g / o.n, b: o.b / o.n }));
      const pal = [];
      for (const c of cands) {
        if (pal.every((p) => Math.abs(p.r - c.r) + Math.abs(p.g - c.g) + Math.abs(p.b - c.b) > 80)) pal.push(c);
        if (pal.length === 5) break;
      }
      const sat = (c) => Math.max(c.r, c.g, c.b) - Math.min(c.r, c.g, c.b);
      const primary = pal.filter((c) => sat(c) > 40)[0] || pal[0];
      const palette = pal.map((c) => toHex(c.r, c.g, c.b));
      this.setState({ reading: false, palette, color: primary ? toHex(primary.r, primary.g, primary.b) : '#161616' });
      this.say('Logo read. ' + palette.length + ' colours found and applied across the app.');
    };
    img.onerror = () => {
      this.setState({ reading: false, logo: null });
      this.say('That file could not be opened as an image');
    };
    img.src = src;
  }
  takeFile(file) {
    if (!file) return;
    const fr = new FileReader();
    fr.onload = () => this.readLogo(fr.result);
    fr.readAsDataURL(file);
  }

  render() {
    const vm = buildViewModel(this);
    return (
      <>
        <div style={SHELL}>
          <Sidebar vm={vm} />
          <main style={MAIN}>
            {vm.isDash && <Overview vm={vm} />}
            {vm.isPf && <FundPage vm={vm} />}
            {vm.isCo && <CompanyPage vm={vm} />}
            {vm.isInbox && <Inbox vm={vm} />}
            {vm.isLP && <LpReport vm={vm} />}
            {vm.isBrand && <Branding vm={vm} />}
          </main>
          {vm.addOpen && <AddCompanyDialog vm={vm} />}
          {vm.updOpen && <UpdateDialog vm={vm} />}
          <Assistant vm={vm} />
          {vm.hasToast && <Toast vm={vm} />}
        </div>
        {vm.datesV.open && <DatesDialog vm={vm} />}
      </>
    );
  }
}
