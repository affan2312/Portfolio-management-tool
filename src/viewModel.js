// Everything the screens show, worked out from the app's state on each render.
// Views only read from the object returned here; they hold no logic of their own.
import { CHECKS, FUNDS } from './data/portfolio.js';
import { SAMPLE_LOGOS } from './data/sampleLogos.js';
import { blankForm, blankPf, blankUpd } from './lib/forms.js';
import { cr, fmtDate, initials, luminance, num, pctTxt, x2 } from './lib/format.js';
import { buildReportItems } from './lib/reports.js';
import { navOf, toDate, xirr } from './lib/returns.js';
import { structure } from './lib/slideText.js';

export function buildViewModel(app) {
  const S = app.state;
  const brand = S.color;
  const passes = 1.05 / (luminance(brand) + 0.05) >= 4.5;
  const onBrand = passes ? '#FFFFFF' : '#121722';
  const white = (1.05 / (luminance(brand) + 0.05)).toFixed(1);
  const dark = ((luminance(brand) + 0.05) / (luminance('#121722') + 0.05)).toFixed(1);
  const fontDefs = [
    ['news', 'Newsreader', "'Newsreader',Georgia,serif"],
    ['schibsted', 'Schibsted Grotesk', "'Schibsted Grotesk',system-ui,sans-serif"],
    ['serif', 'Source Serif', "'Source Serif 4',Georgia,serif"],
  ];
  const headFont = fontDefs.find((d) => d[0] === S.font)[2];
  const showPowered = S.plan === 'starter' ? true : S.powered;
  const chip = (on) =>
    `min-height:36px;padding:0 14px;border-radius:18px;font:inherit;font-size:13px;cursor:pointer;border:1px solid ${on ? brand : '#D5DAE1'};background:${on ? brand : '#FFFFFF'};color:${on ? onBrand : '#3A4250'}`;
  const go = (v) => () => app.setState({ view: v });
  const SC = {
    'Partly exited': ['#E6F4FB', '#0B6FA0'],
    Exited: ['#E6F4FB', '#0B6FA0'],
    'Marked up': ['#E3F5EC', '#0B7A4B'],
    'Held at cost': ['#EEF0F3', '#3A4250'],
    'Marked down': ['#FCE8EA', '#B4232F'],
    'Under review': ['#FCE8EA', '#B4232F'],
    Monitoring: ['#FDF1DC', '#8A5300'],
    'Pending deployment': ['#E6EDF7', '#1E3A5F'],
    'Written off': ['#E9EAEC', '#4A5363'],
    Closing: ['#E6EDF7', '#1E3A5F'],
    Active: ['#E3F5EC', '#0B7A4B'],
    'No report': ['#FDF1DC', '#8A5300'],
    'Held at cost ': ['#EEF0F3', '#3A4250'],
  };
  const pill = (s) =>
    `display:inline-block;white-space:nowrap;padding:3px 10px;border-radius:12px;font-size:12px;font-weight:600;background:${SC[s][0]};color:${SC[s][1]}`;
  const pillMono = (s, sm) =>
    `padding:${sm ? '3px 9px' : '4px 12px'};border-radius:14px;font-size:${sm ? 9 : 11}px;font-weight:600;background:${SC[s][0]};color:${SC[s][1]}`;
  const bigColor = (s) =>
    ({ 'Marked up': '#0B7A4B', Active: '#0B7A4B', 'Marked down': '#B4232F', 'Under review': '#B4232F', Monitoring: '#8A5300', 'No report': '#8A5300' })[s] ||
    '#3A3A3A';
  const tone = { g: '#12B76A', y: '#F5B800', r: '#F04462', b: '#1AA0E0' };
  const tagTone = { g: ['#E7F7EE', '#0B7A4B'], y: ['#FFF6E0', '#8A5300'], r: ['#FDEBEE', '#B4232F'], b: ['#E6F4FB', '#0B6FA0'] };

  const fundsAll = FUNDS;
  const reports = buildReportItems();
  const fund = fundsAll.find((f) => f.id === S.fund);
  const all = app.companies();
  const inFund = all.filter((c) => c.f === S.fund);

  // ---- returns (gross) and reserves
  const asOf = new Date();
  const distOf = (c) => ((S.dists || {})[c.id] || []).reduce((t, d) => t + d.amt, 0);
  const flowsOf = (c) => {
    const ex = ((S.extraTr || {})[c.id] || []).filter((x) => x[3] === 'Deployed');
    const base = (c.disb || 0) - ex.reduce((t, x) => t + x[4], 0);
    const d0 = (S.dates || {})[c.id];
    if (base > 0.0001 && !d0) return null;
    const fl = [];
    if (base > 0.0001) fl.push([toDate(d0), -base]);
    for (const x of ex) {
      if (!x[5]) return null;
      fl.push([toDate(x[5]), -x[4]]);
    }
    ((S.dists || {})[c.id] || []).forEach((d) => fl.push([toDate(d.date), d.amt]));
    fl.push([asOf, navOf(c)]);
    return fl;
  };
  const returnsFor = (fid) => {
    const cs = all.filter((c) => c.f === fid && c.disb != null && c.disb > 0.0001);
    const paid = cs.reduce((t, c) => t + c.disb, 0),
      dist = cs.reduce((t, c) => t + distOf(c), 0),
      nav = cs.reduce((t, c) => t + navOf(c), 0);
    const dated = cs.filter((c) => flowsOf(c));
    return {
      cs,
      paid,
      dist,
      nav,
      tvpi: paid ? (dist + nav) / paid : null,
      dpi: paid ? dist / paid : null,
      rvpi: paid ? nav / paid : null,
      irr: dated.length ? xirr([].concat(...dated.map(flowsOf))) : null,
      dated,
      datedPaid: dated.reduce((t, c) => t + c.disb, 0),
      undated: cs.filter((c) => !flowsOf(c)),
      skipped: all.filter((c) => c.f === fid && c.disb == null && c.committed),
    };
  };
  const resOf = (c) => (S.reserves || {})[c.id] || 0;
  const openCo = (id) => () => {
    const c = all.find((x) => x.id === id);
    app.setState({ view: 'co', co: id, fund: c ? c.f : S.fund, posOpen: false, termsEdit: false, capDraft: null, distOpen: false });
  };
  const sum = (xs, k) => xs.reduce((t, x) => t + (x[k] || 0), 0);
  const statsFor = (fid) => {
    const cs = all.filter((c) => c.f === fid);
    const fd = fundsAll.find((f) => f.id === fid);
    const reported = cs.filter((c) => !c.missing);
    const committed = sum(reported, 'committed'),
      holding = sum(reported, 'holding');
    const gap = Math.abs(committed - fd.reportCommitted) > 0.02 || Math.abs(holding - fd.reportHolding) > 0.02;
    const C = fd.reportCommitted,
      H = fd.reportHolding;
    return {
      committed: C,
      holding: H,
      mult: H / C,
      count: cs.length,
      up: cs.filter((c) => c.status === 'Marked up').length,
      wo: cs.filter((c) => c.status === 'Written off').length,
      gap,
      sumC: committed,
    };
  };
  const CUR = 'Q2 FY27';
  const needs = (c) => !!c.needsData && !(c.upd || []).length;
  const nz = (v) => v !== '' && v != null && !isNaN(parseFloat(v));
  const baseVal = (cc) => num(cc.current) || (cc.moic === 1 || cc.moic == null ? num((cc.tr.find((t) => t[1]) || [])[1]) : null);
  const fundName = (fid) => fundsAll.find((x) => x.id === fid).reportName;
  const allChecks = CHECKS;
  const sev = { risk: ['#F1C9C5', '#FFF8F7', '#A12117'], warn: ['#EFD9B2', '#FFFBF3', '#8A5300'], info: ['#C9DDEB', '#F5FAFD', '#0B5E8A'] };
  const mkCheck = (k, fid) => {
    const target = all.find((c) => c.f === fid && k.keys.includes(c.key));
    const [border, bg, ink] = sev[k.severity];
    return {
      tag: k.tag,
      text: k.text,
      src: k.source,
      open: openCo(target.id),
      style: `border:1px solid ${border};background:${bg};border-radius:8px;padding:16px;display:flex;flex-direction:column;gap:8px;align-items:flex-start`,
      tagStyle: `font-size:12px;font-weight:700;letter-spacing:0.04em;color:${ink}`,
    };
  };
  const attention = allChecks.map((k) => mkCheck(k, k.funds[0]));
  const fundChecksRaw = allChecks.filter((k) => k.funds.includes(S.fund));
  const fundChecks = fundChecksRaw.map((k) => mkCheck(k, S.fund));

  const onPf = S.view === 'pf' || S.view === 'co';
  const fundNav = fundsAll.map((f) => {
    const on = onPf && f.id === S.fund;
    return {
      name: f.name,
      meta: all.filter((c) => c.f === f.id).length + ' companies',
      cur: on ? 'page' : 'false',
      pick: () => app.setState({ view: 'pf', fund: f.id, filter: 'all' }),
      style: `display:flex;flex-direction:column;align-items:flex-start;justify-content:center;gap:1px;min-height:44px;padding:4px 10px;border-radius:8px;border:none;width:100%;cursor:pointer;font:inherit;text-align:left;background:${on ? '#EEF1F5' : 'transparent'};color:#121722;font-weight:${on ? 600 : 400}`,
    };
  });
  const fundChips = fundsAll.map((f) => ({
    name: f.name,
    on: f.id === S.fund ? 'true' : 'false',
    pick: () => app.setState({ fund: f.id, slide: 0, edSlide: null }),
    style: chip(f.id === S.fund),
  }));
  const inboxCount = new Set(all.filter(needs).map((x) => x.name)).size + reports.filter((i) => !S.done[i.id]).length;
  const navDefs = [
    ['dash', 'Overview'],
    ['pf', 'Portfolio'],
    ['inbox', 'Inbox'],
    ['lp', 'LP reports'],
    ['brand', 'Settings & branding'],
  ];
  const nav = navDefs.map(([v, label]) => {
    const on = S.view === v && v !== 'pf';
    return {
      label,
      cur: S.view === v || (v === 'pf' && S.view === 'co') ? 'true' : 'false',
      go: go(v),
      hasBadge: v === 'inbox' && inboxCount > 0,
      badge: String(inboxCount),
      style: `display:flex;align-items:center;justify-content:space-between;min-height:44px;padding:0 12px;border-radius:8px;border:none;width:100%;cursor:pointer;font:inherit;font-size:14px;text-align:left;background:${on ? '#EEF1F5' : 'transparent'};color:${on || (v === 'pf' && onPf) ? '#121722' : '#3A4250'};font-weight:${on || (v === 'pf' && onPf) ? 600 : 400}`,
    };
  });
  const roles = [
    ['gp', 'GP'],
    ['assoc', 'Associate'],
  ].map(([id, label]) => ({
    label,
    on: S.role === id ? 'true' : 'false',
    pick: () => app.setState({ role: id, view: id === 'assoc' ? 'inbox' : 'dash' }),
    style: `flex:1;min-height:36px;border:none;border-radius:6px;cursor:pointer;font:inherit;font-size:13px;background:${S.role === id ? '#FFFFFF' : 'transparent'};color:#121722;font-weight:${S.role === id ? 600 : 400};box-shadow:${S.role === id ? '0 1px 2px rgba(0,0,0,0.12)' : 'none'}`,
  }));

  // firm
  const st2 = statsFor('f1'),
    st3 = statsFor('f2');
  const firmC = st2.committed + st3.committed,
    firmH = st2.holding + st3.holding;
  const uniq = new Set(all.map((c) => c.name)).size;
  const fundCards = fundsAll.map((fd) => {
    const s = fd.id === 'f1' ? st2 : st3;
    const n = allChecks.filter((k) => k.funds.includes(fd.id)).length;
    return {
      name: fd.reportName,
      meta: s.count + ' companies · ' + s.up + ' marked up · ' + s.wo + ' written off · TVPI ' + x2(returnsFor(fd.id).tvpi),
      committed: cr(s.committed),
      holding: cr(s.holding),
      mult: s.mult.toFixed(2) + 'x',
      mix:
        'Biggest holdings: ' +
        all
          .filter((c) => c.f === fd.id && c.holding)
          .sort((a, b) => b.holding - a.holding)
          .slice(0, 3)
          .map((c) => c.name + ' ' + cr(c.holding))
          .join(', '),
      flags: n + ' checks to review',
      open: () => app.setState({ view: 'pf', fund: fd.id, filter: 'all' }),
    };
  });

  // fund page
  const fsRaw = fund.id === 'f1' ? st2 : st3;
  const fs = {
    committed: cr(fsRaw.committed),
    holding: cr(fsRaw.holding),
    mult: fsRaw.mult.toFixed(2) + 'x',
    count: String(fsRaw.count),
    up: String(fsRaw.up),
    upNote: fsRaw.wo + ' written off · ' + inFund.filter((c) => c.status === 'Held at cost' || c.status === 'Active').length + ' at cost or active',
    flags: String(fundChecksRaw.length),
    committedNote: fsRaw.gap ? 'per report; one-pagers add up to ' + cr(fsRaw.sumC) : 'reconciles with every one-pager',
    holdingNote: 'unaudited, GP marks',
  };
  const f = S.filter;
  const flagged = new Set(inFund.filter((c) => fundChecksRaw.some((k) => k.keys.includes(c.key))).map((c) => c.id));
  const pendOf = (r) => (r.committed != null && r.disb != null ? Math.max(0, r.committed - r.disb) : null);
  const rows = inFund
    .filter(
      (r) =>
        f === 'all' ||
        (f === 'need' && needs(r)) ||
        (f === 'pend' && pendOf(r) > 0.005) ||
        (f === 'up' && r.status === 'Marked up') ||
        (f === 'cost' && ['Held at cost', 'Active', 'Pending deployment', 'Closing'].includes(r.status)) ||
        (f === 'attn' && flagged.has(r.id)) ||
        (f === 'wo' && r.status === 'Written off') ||
        (f === 'rev' && r.profile === 'revenue' && r.status !== 'Written off') ||
        (f === 'mile' && r.profile === 'milestone'),
    )
    .map((r) => {
      const e = r.tr.find((t) => t[1]);
      return {
        ...r,
        open: openCo(r.id),
        pill: pill(r.status),
        sectorLine: r.sector + ' · ' + (r.profile === 'milestone' ? 'Milestones' : 'Revenue') + (r.also ? ' · ' + r.also : ''),
        committedTxt: cr(r.committed),
        holdingTxt: cr(r.holding),
        disbTxt: r.disb == null ? (r.committed == null ? 'n/a' : 'Not reported') : cr(r.disb),
        pendTxt: pendOf(r) == null ? (r.committed == null ? 'n/a' : 'Not reported') : pendOf(r) > 0.005 ? cr(pendOf(r)) : 'Nil',
        pendStyle: `padding:12px;text-align:right;${pendOf(r) > 0.005 ? 'color:#8A5300;font-weight:600' : 'color:#5B6474'}`,
        moic: r.moic == null ? 'N/A' : r.moic.toFixed(2) + 'x',
        moicStyle: `padding:12px;text-align:right;font-weight:600;color:${r.moic == null ? '#5B6474' : r.moic > 1 ? '#0B7A4B' : r.moic < 1 ? '#B4232F' : '#3A4250'}`,
        resTxt: resOf(r) ? cr(resOf(r)) : 'None',
        resStyle: `padding:12px;text-align:right;color:${resOf(r) ? '#8C5A12' : '#9AA3B2'}`,
        resVal: (S.reserves || {})[r.id] != null ? String((S.reserves || {})[r.id]) : '',
        resLabel: 'Follow-on reserve for ' + r.name + ' in ₹ Cr',
        setRes: (e) => {
          const v = parseFloat(e.target.value);
          const R2 = { ...app.state.reserves };
          if (v > 0) R2[r.id] = v;
          else delete R2[r.id];
          app.setState({ reserves: R2 });
        },
        valLine:
          (r.tr
            .filter((t) => t[1])
            .map((t) => t[1])
            .join(' / ') || 'n/a') + (r.current ? ' → ' + r.current : ''),
        signalStyle: flagged.has(r.id) ? 'color:#8A5300;font-weight:600' : 'color:#2A3140',
      };
    });
  const withC = inFund.filter((r) => r.committed != null);
  const known = withC.filter((r) => r.disb != null);
  const unknown = withC.filter((r) => r.disb == null);
  const ftC = withC.reduce((t, r) => t + r.committed, 0),
    ftD = known.reduce((t, r) => t + r.disb, 0),
    ftP = known.reduce((t, r) => t + pendOf(r), 0);
  const ftPct = ftC ? Math.round((ftD / ftC) * 100) : 0;
  const noTerms = inFund.filter((r) => r.committed == null);
  const ft = {
    commit: cr(ftC),
    disb: cr(ftD),
    pend: cr(ftP),
    pct: ftPct + '% of committed capital disbursed',
    bar: `height:8px;border-radius:4px;width:${ftPct}%;background:${brand}`,
    n: String(known.filter((r) => pendOf(r) > 0.005).length),
    filter: () => app.setState({ filter: 'pend' }),
    note:
      'Totals from each company’s terms.' +
      (unknown.length
        ? ' Disbursed not reported for ' +
          unknown.map((r) => r.name).join(' and ') +
          ' (' +
          cr(unknown.reduce((t, r) => t + r.committed, 0)) +
          ' committed), so they count in committed only.'
        : '') +
      (noTerms.length ? ' ' + noTerms.map((r) => r.name).join(', ') + ' has no terms in the update.' : ''),
  };
  const RF = returnsFor(fund.id);
  const frIrrOk = RF.irr != null;
  const fr = {
    tvpi: x2(RF.tvpi),
    dpi: x2(RF.dpi),
    rvpi: x2(RF.rvpi),
    irr: frIrrOk ? pctTxt(RF.irr) : 'Needs dates',
    irrStyle: `font-size:26px;color:${!frIrrOk ? '#8A5300' : RF.irr >= 0 ? '#0B7A4B' : '#B4232F'}`,
    irrSize: frIrrOk ? '' : 'font-size:18px',
    irrNote: !RF.dated.length
      ? 'add investment dates to compute'
      : RF.dated.length === RF.cs.length
        ? 'all ' + RF.cs.length + ' paid-in positions dated'
        : 'covers ' + RF.dated.length + ' of ' + RF.cs.length + ' companies (' + cr(RF.datedPaid) + ' of ' + cr(RF.paid) + ')',
    tvpiNote: '(distributed + value now) ÷ paid in',
    dpiNote: RF.dist ? cr(RF.dist) + ' returned' : 'no proceeds recorded yet',
    rvpiNote: cr(RF.nav) + ' value now ÷ paid in',
    note:
      'Gross, before fees and carry. Based on ' +
      cr(RF.paid) +
      ' actually paid into ' +
      RF.cs.length +
      ' companies; money not yet disbursed counts as zero, and positions held at cost count at what was paid.' +
      (RF.skipped.length ? ' Left out because disbursed isn’t reported: ' + RF.skipped.map((c) => c.name).join(', ') + '.' : ''),
    datesBtn: RF.undated.length ? 'Add investment dates (' + RF.undated.length + ' missing)' : 'Edit investment dates',
    openDates: () => app.setState({ datesOpen: true, fillDate: '' }),
  };
  const dateRows = RF.cs.map((c) => ({
    id: 'dt-' + c.id,
    name: c.name,
    paid: cr(c.disb),
    val: (S.dates || {})[c.id] || '',
    set: (e) => app.setState({ dates: { ...app.state.dates, [c.id]: e.target.value } }),
    extra: ((S.extraTr || {})[c.id] || []).filter((x) => x[3] === 'Deployed').length ? 'plus later purchases, dated when added' : '',
  }));
  const datesV = {
    open: !!S.datesOpen,
    rows: dateRows,
    close: () => app.setState({ datesOpen: false }),
    fill: S.fillDate || '',
    setFill: (e) => app.setState({ fillDate: e.target.value }),
    applyFill: () => {
      const v = app.state.fillDate;
      if (!v) {
        app.say('Pick a month first');
        return;
      }
      const d = { ...app.state.dates };
      let n = 0;
      RF.cs.forEach((c) => {
        if (!d[c.id]) {
          d[c.id] = v;
          n++;
        }
      });
      app.setState({ dates: d });
      app.say(n + ' empty rows filled');
    },
    count: RF.cs.filter((c) => (S.dates || {})[c.id]).length + ' of ' + RF.cs.length + ' dated',
    fundName: fund.reportName,
  };
  const resTot = inFund.reduce((t, c) => t + resOf(c), 0),
    resN = inFund.filter((c) => resOf(c) > 0).length;
  const fSize = (S.fundSize || {})[fund.id];
  const fLeft = fSize ? fSize - ftC - resTot : null;
  const wP = (v) => (fSize ? Math.max(0, Math.min(100, (v / fSize) * 100)).toFixed(2) + '%' : '0%');
  const rs = {
    size: fSize ? cr(fSize) : 'Not set',
    hasSize: !!fSize,
    noSize: !fSize,
    sizeVal: S.sizeDraft != null ? S.sizeDraft : fSize || '',
    setSize: (e) => app.setState({ sizeDraft: e.target.value }),
    saveSize: (e) => {
      e.preventDefault();
      const v = parseFloat(app.state.sizeDraft);
      if (!(v > 0)) {
        app.say('Enter the fund size in ₹ Cr');
        return;
      }
      app.setState({ fundSize: { ...app.state.fundSize, [fund.id]: v }, sizeDraft: null });
      app.say(fund.reportName + ' size set to ' + cr(v));
    },
    committed: cr(ftC),
    disb: cr(ftD),
    reserved: cr(resTot),
    left: fSize ? cr(fLeft) : 'Set fund size',
    leftStyle: `font-size:22px;font-weight:600;color:${fLeft != null && fLeft < 0 ? '#B4232F' : '#121722'}`,
    bDisb: `width:${wP(ftD)};background:${brand}`,
    bPend: `width:${wP(ftC - ftD)};background:${brand};opacity:0.45`,
    bRes: `width:${wP(resTot)};background:#B7791F`,
    note:
      (fLeft != null && fLeft < 0 ? 'Committed plus reserves are ' + cr(-fLeft) + ' more than the fund. ' : '') +
      (resN
        ? resN + ' of ' + inFund.length + ' companies have a follow-on reserve. '
        : 'No follow-on reserves yet. Use “Plan reserves” to set one per company. ') +
      'Reserves are money set aside for future rounds, on top of what is already committed or earmarked.',
    editBtn: S.resEdit ? 'Done planning' : 'Plan reserves',
    toggle: () => app.setState({ resEdit: !app.state.resEdit }),
    editing: !!S.resEdit,
    notEditing: !S.resEdit,
  };
  const filters = [
    ['all', 'All ' + inFund.length],
    ['need', 'Waiting on data'],
    ['pend', 'Money pending'],
    ['attn', 'Flagged'],
    ['up', 'Marked up'],
    ['cost', 'At cost'],
    ['wo', 'Written off'],
    ['rev', 'Revenue-stage'],
    ['mile', 'Milestones'],
  ].map(([id, label]) => ({ label, on: f === id ? 'true' : 'false', pick: () => app.setState({ filter: id }), style: chip(f === id) }));

  // company
  const c = inFund.find((x) => x.id === S.co) || inFund[0];
  const curN = num(c.current);
  const stateCol = {
    Deployed: ['#E7F7EE', '#0B7A4B'],
    Earmarked: ['#FFF6E0', '#8A5300'],
    'Not disbursed': ['#FFF6E0', '#8A5300'],
    Undisbursed: ['#FFF6E0', '#8A5300'],
    'Part undisbursed': ['#FFF6E0', '#8A5300'],
    'Part disbursed': ['#FFF6E0', '#8A5300'],
    Pending: ['#E6EDF7', '#1E3A5F'],
    Committed: ['#E6EDF7', '#1E3A5F'],
    'Written off': ['#E9EAEC', '#4A5363'],
  };
  const tranches = c.tr.map((t) => {
    const en = num(t[1]);
    const step = en && curN ? curN / en : null;
    const sc = stateCol[t[3]] || stateCol['Committed'];
    return {
      label: t[0],
      entry: t[1] || 'n/a',
      amount: t[2] || 'Not split in report',
      state: t[3],
      stateStyle: `display:inline-block;padding:2px 9px;border-radius:10px;font-size:12px;font-weight:600;background:${sc[0]};color:${sc[1]}`,
      step: step ? step.toFixed(2) + 'x' : t[1] && !curN ? 'No current valuation' : 'n/a',
      stepStyle: `padding:12px 24px 12px 12px;text-align:right;font-weight:600;color:${step == null ? '#5B6474' : step >= 1.005 ? '#0B7A4B' : step < 0.995 ? '#B4232F' : '#3A4250'}`,
    };
  });
  const journey = c.tr
    .filter((t) => t[1])
    .map((t) => ({
      label: t[0],
      entry: t[1],
      current: c.current || 'At cost',
      curStyle: `flex:1;border:1px solid ${c.current ? '#9CCFB6' : '#E3E6EB'};background:${c.current ? '#F1FAF5' : '#FFFFFF'};color:${c.current ? (num(c.current) < num(t[1]) ? '#B4232F' : '#0B7A4B') : '#3A4250'};border-radius:8px;padding:8px 10px;display:flex;flex-direction:column;align-items:center;gap:2px`,
      curStyleSm: `flex:1;border:1px solid ${c.current ? '#9CCFB6' : '#E7E7E7'};background:${c.current ? '#F1FAF5' : '#FFFFFF'};color:${c.current ? (num(c.current) < num(t[1]) ? '#B4232F' : '#0B7A4B') : '#3A4250'};border-radius:7px;padding:4px 6px;display:flex;flex-direction:column;align-items:center`,
    }));
  const coChecks = fundChecksRaw.filter((k) => k.keys.includes(c.key));
  const reads = coChecks.length
    ? coChecks.map((k) => ({
        text: k.text,
        style: `margin:0;font-size:15px;line-height:1.6;padding:10px 14px;border-radius:8px;background:${sev[k.severity][1]};border:1px solid ${sev[k.severity][0]}`,
      }))
    : [
        {
          text: c.missing ? c.cards[0][2] : 'Nothing in this update contradicts the numbers already on file for ' + c.name + '. ' + c.signal + '.',
          style: 'margin:0;font-size:15px;line-height:1.6;color:#2A3140',
        },
      ];
  const mState = {
    Done: 'g',
    Granted: 'g',
    Secured: 'g',
    Received: 'g',
    Signed: 'g',
    'In progress': 'b',
    'In development': 'b',
    Filed: 'b',
    Started: 'b',
    Closing: 'b',
    'Final negotiations': 'b',
    Planned: 'n',
    Next: 'n',
    'Behind plan': 'y',
  };
  const mCol = { g: ['#E7F7EE', '#0B7A4B'], b: ['#E6F4FB', '#0B6FA0'], n: ['#EEF0F3', '#4A5363'], y: ['#FFF6E0', '#8A5300'] };
  const ms = c.miles || [];
  const lastU = (c.upd || [])[c.upd ? c.upd.length - 1 : 0];
  const prevU = c.upd && c.upd.length > 1 ? c.upd[c.upd.length - 2] : null;
  const dPct = (a, b) => (prevU && nz(a) && nz(b) && parseFloat(b) > 0 ? Math.round((parseFloat(a) / parseFloat(b) - 1) * 100) : null);
  const updMetrics = lastU
    ? [
        ['Revenue in period', nz(lastU.rev) ? '₹' + lastU.rev + ' Cr' : 'Not given', dPct(lastU.rev, prevU && prevU.rev)],
        ['Monthly net burn', nz(lastU.burn) ? '₹' + lastU.burn + ' L' : 'Not given', dPct(lastU.burn, prevU && prevU.burn)],
        ['Cash in bank', nz(lastU.cash) ? '₹' + lastU.cash + ' Cr' : 'Not given', null],
        ['Runway', lastU.runway != null ? lastU.runway.toFixed(1) + ' mo' : 'Needs cash and burn', null],
        ['Headcount', nz(lastU.head) ? String(lastU.head) : 'Not given', null],
      ].map(([label, value, d], i) => ({
        label,
        value,
        sub: d == null ? (i === 3 && lastU.runway != null ? 'computed' : '') : (d >= 0 ? '▲ ' : '▼ ') + Math.abs(d) + '% vs last update',
        subStyle: `font-size:12px;color:${i === 3 && lastU.runway != null && lastU.runway < 6 ? '#B4232F' : d == null ? '#5B6474' : i === 1 ? (d > 0 ? '#8A5300' : '#0B7A4B') : d >= 0 ? '#0B7A4B' : '#B4232F'}`,
      }))
    : [];
  const tPend = c.committed != null && c.disb != null ? Math.max(0, c.committed - c.disb) : null;
  const tPct = c.committed && c.disb != null ? Math.min(100, Math.round((c.disb / c.committed) * 100)) : null;
  const cPaid = c.disb || 0,
    cDist = distOf(c),
    cNav = navOf(c),
    cFl = flowsOf(c),
    cIrr = cFl ? xirr(cFl) : null;
  const DF = S.df || { amt: '', date: '', left: '' };
  const cret = {
    paid: c.disb == null ? 'Not reported' : cr(cPaid),
    dist: cr(cDist),
    nav: cr(cNav),
    tvpi: cPaid ? x2((cDist + cNav) / cPaid) : 'n/a',
    irr: !cPaid ? 'n/a' : cFl ? (cIrr == null ? 'Too recent' : pctTxt(cIrr)) : 'Add date',
    irrStyle: `font-size:22px;font-weight:600;color:${cIrr == null ? '#8A5300' : cIrr >= 0 ? '#0B7A4B' : '#B4232F'}`,
    irrSub: cFl ? (cIrr == null ? 'under three weeks of history' : 'gross, since ' + fmtDate((S.dates || {})[c.id] || '')) : 'needs the investment date',
    dateVal: (S.dates || {})[c.id] || '',
    setDate: (e) => app.setState({ dates: { ...app.state.dates, [c.id]: e.target.value } }),
    resVal: (S.reserves || {})[c.id] != null ? String((S.reserves || {})[c.id]) : '',
    setRes: (e) => {
      const v = parseFloat(e.target.value);
      const R2 = { ...app.state.reserves };
      if (v > 0) R2[c.id] = v;
      else delete R2[c.id];
      app.setState({ reserves: R2 });
    },
    resTxt: resOf(c) ? cr(resOf(c)) + ' set aside for follow-ons' : 'No follow-on reserve set',
    dists: ((S.dists || {})[c.id] || []).map((d) => ({ text: cr(d.amt) + ' received · ' + fmtDate(d.date) })),
    hasDists: !!((S.dists || {})[c.id] || []).length,
    distOpen: !!S.distOpen,
    distBtn: S.distOpen ? 'Cancel' : 'Record proceeds',
    toggleDist: () =>
      app.setState({ distOpen: !app.state.distOpen, df: { amt: '', date: '', left: c.holding != null ? String(+Number(c.holding).toFixed(2)) : '' } }),
    df: DF,
    setDfAmt: (e) => app.setState({ df: { ...app.state.df, amt: e.target.value } }),
    setDfDate: (e) => app.setState({ df: { ...app.state.df, date: e.target.value } }),
    setDfLeft: (e) => app.setState({ df: { ...app.state.df, left: e.target.value } }),
    saveDist: (e) => {
      e.preventDefault();
      const d = app.state.df;
      const a = parseFloat(d.amt),
        left = parseFloat(d.left);
      if (!(a > 0)) {
        app.say('Add the amount received');
        return;
      }
      if (!d.date) {
        app.say('Add the month it was received');
        return;
      }
      if (!(left >= 0)) {
        app.say('Add what the rest of the position is worth (0 if fully sold)');
        return;
      }
      const list = [...((app.state.dists || {})[c.id] || []), { amt: a, date: d.date }];
      const tot = list.reduce((t, x) => t + x.amt, 0);
      app.setState({
        dists: { ...app.state.dists, [c.id]: list },
        fieldOv: {
          ...app.state.fieldOv,
          [c.id]: {
            ...((app.state.fieldOv || {})[c.id] || {}),
            holding: left,
            status: left > 0.0001 ? 'Partly exited' : 'Exited',
            moic: cPaid ? (left + tot) / cPaid : null,
          },
        },
        distOpen: false,
      });
      app.say('Recorded ' + cr(a) + ' from ' + c.name + '. DPI and TVPI are updated.');
    },
  };
  // cap table
  const capTypes = ['Founders', 'ESOP', 'Larkspur', 'Investors', 'Angels', 'Other'];
  const capCols = {
    Founders: ['#1E3A5F', '#3B6A99', '#6E97C2', '#9DB9D8'],
    ESOP: ['#4BA3D3', '#93C9E6'],
    Larkspur: ['#0B7A4B', '#52B788'],
    Investors: ['#B7791F', '#D69E2E', '#8C5A12', '#E3B95B', '#6B4A12'],
    Angels: ['#805AD5', '#B794F4'],
    Other: ['#718096', '#A0AEC0'],
  };
  const pctN = (v) => {
    const n = parseFloat(String(v == null ? '' : v).replace('%', ''));
    return isNaN(n) ? null : n;
  };
  const tsRows = () =>
    all
      .filter((x) => x.id === c.id || (c.key && x.key === c.key))
      .map((x) => ({ h: fundsAll.find((f) => f.id === x.f).reportName, t: 'Larkspur', p: pctN(x.stake) }))
      .filter((r) => r.p != null && r.p > 0);
  const capSaved = (S.capOv || {})[c.id];
  const capBase = capSaved ? capSaved.rows : tsRows();
  const capSum = capBase.reduce((t, r) => t + (pctN(r.p) || 0), 0);
  const seenT = {};
  const capList = capBase
    .filter((r) => pctN(r.p) > 0)
    .map((r) => {
      const k = capCols[r.t] ? r.t : 'Other';
      seenT[k] = (seenT[k] == null ? -1 : seenT[k]) + 1;
      return { h: r.h, t: r.t, p: pctN(r.p), col: capCols[k][seenT[k] % capCols[k].length] };
    });
  if (capSum < 99.95)
    capList.push({ h: capSaved ? 'Unallocated' : 'Rest of the cap table', t: capSaved ? '' : 'not on file yet', p: 100 - capSum, col: '#E3E6EB' });
  let capAcc = 0;
  const capStops = capList.map((r) => {
    const a = capAcc;
    capAcc += (r.p * 100) / Math.max(100, capSum);
    return `${r.col} ${a.toFixed(3)}% ${capAcc.toFixed(3)}%`;
  });
  const tsPct = capList.filter((r) => r.t === 'Larkspur').reduce((t, r) => t + r.p, 0);
  const D = S.capDraft;
  const capTypeOpts = capTypes.map((t) => ({ v: t, l: t }));
  const updDraft = (i, k, v) => {
    const d = app.state.capDraft;
    const rows = d.rows.map((r, j) => (j === i ? { ...r, [k]: v } : r));
    app.setState({ capDraft: { ...d, rows } });
  };
  const dSum = D ? D.rows.reduce((t, r) => t + (pctN(r.p) || 0), 0) : 0;
  const cap = {
    pie: `width:220px;height:220px;border-radius:50%;flex:none;position:relative;background:conic-gradient(${capStops.join(',')})`,
    pieLabel: 'Cap table: ' + capList.map((r) => r.h + ' ' + r.p.toFixed(2) + '%').join(', '),
    center: tsPct ? tsPct.toFixed(2) + '%' : capSaved ? capSum.toFixed(0) + '%' : 'n/a',
    centerSub: tsPct ? 'Larkspur' : 'on file',
    legend: capList.map((r) => ({ sw: `width:12px;height:12px;border-radius:3px;flex:none;background:${r.col}`, h: r.h, t: r.t, p: r.p.toFixed(2) + '%' })),
    note: capSaved
      ? (capSaved.asof ? 'As of ' + capSaved.asof + '. ' : '') +
        (capSum > 100.05
          ? 'Rows add up to ' + capSum.toFixed(2) + '%, over 100%. '
          : capSum < 99.95
            ? (100 - capSum).toFixed(2) + '% isn’t assigned to anyone yet. '
            : '') +
        'Fully diluted shareholding.'
      : 'The LP report only has Larkspur’s stake. Add founders, ESOP and other investors from the latest cap table.',
    editing: !!D,
    notEditing: !D,
    editBtn: capSaved ? 'Edit cap table' : 'Add cap table',
    open: () =>
      app.setState({
        capDraft: {
          asof: capSaved ? capSaved.asof : '',
          paste: '',
          rows: (capSaved ? capSaved.rows : tsRows().concat([{ h: '', t: 'Founders', p: '' }])).map((r) => ({ ...r, p: r.p == null ? '' : String(r.p) })),
        },
      }),
    cancel: () => app.setState({ capDraft: null }),
    asof: D ? D.asof : '',
    setAsof: (e) => app.setState({ capDraft: { ...app.state.capDraft, asof: e.target.value } }),
    paste: D ? D.paste : '',
    setPaste: (e) => app.setState({ capDraft: { ...app.state.capDraft, paste: e.target.value } }),
    fillPaste: () => {
      const d = app.state.capDraft;
      const rows = [];
      (d.paste || '').split(/\n+/).forEach((ln) => {
        const parts = ln
          .split(/\t|,|;|\|/)
          .map((x) => x.trim())
          .filter(Boolean);
        if (!parts.length) return;
        const pi = parts
          .map((x) => pctN(x))
          .lastIndexOf(
            parts
              .map((x) => pctN(x))
              .filter((x) => x != null)
              .slice(-1)[0],
          );
        const pIdx =
          parts.findIndex((x, i) => i > 0 && pctN(x) != null && i === parts.length - 1) >= 0
            ? parts.length - 1
            : parts.findIndex((x, i) => i > 0 && pctN(x) != null);
        if (pIdx < 1) return;
        const h = parts[0];
        const tx = parts.slice(1, pIdx).join(' ').toLowerCase() + ' ' + h.toLowerCase();
        const t = /larkspur/.test(tx)
          ? 'Larkspur'
          : /esop|pool|option/.test(tx)
            ? 'ESOP'
            : /founder|ceo|cto|promoter/.test(tx)
              ? 'Founders'
              : /angel/.test(tx)
                ? 'Angels'
                : /capital|ventures|fund|partners|vc|investor|llp/.test(tx)
                  ? 'Investors'
                  : 'Other';
        rows.push({ h, t, p: String(pctN(parts[pIdx])) });
      });
      if (!rows.length) {
        app.say('Couldn’t read rows. Use one line per holder: name, %');
        return;
      }
      app.setState({ capDraft: { ...d, rows, paste: '' } });
      app.say(rows.length + ' rows read');
    },
    rows: D
      ? D.rows.map((r, i) => ({
          hId: 'cph' + i,
          tId: 'cpt' + i,
          pId: 'cpp' + i,
          h: r.h,
          t: r.t,
          p: r.p,
          opts: capTypeOpts,
          rowLabel: 'Row ' + (i + 1),
          setH: (e) => updDraft(i, 'h', e.target.value),
          setT: (e) => updDraft(i, 't', e.target.value),
          setP: (e) => updDraft(i, 'p', e.target.value),
          del: () => {
            const d = app.state.capDraft;
            app.setState({ capDraft: { ...d, rows: d.rows.filter((_, j) => j !== i) } });
          },
        }))
      : [],
    addRow: () => {
      const d = app.state.capDraft;
      app.setState({ capDraft: { ...d, rows: [...d.rows, { h: '', t: 'Investors', p: '' }] } });
    },
    draftSum:
      'Adds up to ' +
      dSum.toFixed(2) +
      '%' +
      (dSum > 100.05 ? ', which is over 100%' : dSum < 99.95 ? ', ' + (100 - dSum).toFixed(2) + '% left unassigned' : ''),
    draftSumStyle: `font-size:13px;font-weight:600;color:${dSum > 100.05 ? '#B4232F' : '#3A4250'}`,
    save: (e) => {
      e.preventDefault();
      const d = app.state.capDraft;
      const rows = d.rows.filter((r) => r.h.trim() && pctN(r.p) > 0).map((r) => ({ h: r.h.trim(), t: r.t, p: pctN(r.p) }));
      const sm = rows.reduce((t, r) => t + r.p, 0);
      if (!rows.length) {
        app.say('Add at least one holder with a %');
        return;
      }
      if (sm > 100.05) {
        app.say('Rows add up to ' + sm.toFixed(2) + '%. Bring it to 100% or less.');
        return;
      }
      app.setState({ capOv: { ...app.state.capOv, [c.id]: { asof: d.asof, rows } }, capDraft: null });
      app.say('Cap table saved for ' + c.name);
    },
  };
  const co = {
    ...c,
    initials: initials(c.name),
    needsData: needs(c),
    cret,
    cap,
    tCommit: cr(c.committed),
    tDisb: c.disb == null ? 'Not in report' : cr(c.disb),
    tPending: tPend == null ? 'Unknown' : cr(tPend),
    tDisbSub: tPct == null ? 'split not reported' : tPct + '% of commitment',
    tPendSub: tPend == null ? '' : tPend > 0 ? (c.earmark ? 'earmarked, released on performance' : 'still to be paid in') : 'fully disbursed',
    tPendStyle: `font-size:24px;font-weight:600;color:${tPend > 0 ? '#8A5300' : '#121722'}`,
    tBar: `height:8px;border-radius:4px;width:${tPct == null ? 0 : tPct}%;background:${brand}`,
    tNote: c.termsNote || (c.earmark && tPend > 0 ? cr(tPend) + ' is earmarked and released based on company performance.' : ''),
    hasTNote: !!(c.termsNote || (c.earmark && tPend > 0)),
    needsText: 'The latest numbers haven’t been uploaded. This page still shows data from the Q1 FY27 LP update.',
    hasUpd: !!lastU,
    updPeriod: lastU ? lastU.period : '',
    updSource: lastU
      ? (lastU.files.length
          ? 'From ' + lastU.files[0].name + (lastU.files.length > 1 ? ' and ' + (lastU.files.length - 1) + ' more' : '')
          : 'Entered manually') +
        ' · ' +
        lastU.date
      : '',
    updMetrics,
    hasUpdNote: !!(lastU && lastU.note),
    updNote: lastU ? lastU.note : '',
    updHistory: (c.upd || [])
      .slice()
      .reverse()
      .map((u) => ({ text: u.period + ' · ' + u.date + ' · ' + (u.files.length ? u.files.map((f) => f.name).join(', ') : 'entered manually') })),
    hasAlso: !!c.also,
    also: c.also || '',
    pillMono: pillMono(c.status),
    committedTxt: cr(c.committed),
    holdingTxt: cr(c.holding),
    hasSplit: c.deployed != null,
    deployedTxt: cr(c.deployed),
    earmarkTxt: cr(c.earmark),
    moicLine:
      c.moic == null ? 'MOIC: N/A' : (c.moic > 1 ? '↑ ' : c.moic < 1 ? '↓ ' : '· ') + c.moic.toFixed(2) + 'x MOIC' + (c.moicBasis ? ' ' + c.moicBasis : ''),
    moicLineStyle: `font-size:13px;color:${c.moic == null ? '#5B6474' : c.moic > 1 ? '#0B7A4B' : c.moic < 1 ? '#B4232F' : '#5B6474'}`,
    statusBig: `font-size:26px;font-weight:800;letter-spacing:-0.02em;color:${bigColor(c.status)}`,
    hasNote: !!c.note,
    note: c.note || '',
    journey,
    tranches,
    hasPosNote: !!c.posNote,
    posNote: c.posNote || '',
    reads: (lastU && lastU.runway != null && lastU.runway < 12
      ? [
          {
            text:
              'From the ' +
              lastU.period +
              ' update: runway is about ' +
              lastU.runway.toFixed(1) +
              ' months (₹' +
              lastU.cash +
              ' Cr cash at ₹' +
              lastU.burn +
              ' L a month).' +
              (lastU.runway < 6 ? ' That is under six months, so it needs a plan now.' : ' Worth watching.'),
            style: `margin:0;font-size:15px;line-height:1.6;padding:10px 14px;border-radius:8px;background:${sev[lastU.runway < 6 ? 'risk' : 'warn'][1]};border:1px solid ${sev[lastU.runway < 6 ? 'risk' : 'warn'][0]}`,
          },
        ]
      : []
    ).concat(reads),
    cards: c.cards.map((k) => ({
      title: k[0],
      tag: k[1],
      text: k[2],
      style: `background:#FFFFFF;border:1px solid #E7E7E7;border-left:4px solid ${tone[k[3]]};border-radius:12px;padding:16px 18px;display:flex;flex-direction:column;gap:10px`,
      tagStyle: `font-size:11px;padding:3px 9px;border-radius:10px;white-space:nowrap;background:${tagTone[k[3]][0]};color:${tagTone[k[3]][1]}`,
    })),
    isMile: c.profile === 'milestone',
    hasMiles: ms.length > 0,
    noMiles: ms.length === 0,
    milestones: ms.map((m) => {
      const k = mCol[mState[m[1]] || 'n'];
      return {
        name: m[0],
        state: m[1],
        pill: `display:inline-block;padding:3px 10px;border-radius:12px;font-size:12px;font-weight:600;background:${k[0]};color:${k[1]}`,
      };
    }),
    profileChips: [
      ['revenue', 'Revenue and growth'],
      ['milestone', 'Milestones (pre-revenue)'],
    ].map(([id, label]) => ({
      label,
      on: c.profile === id ? 'true' : 'false',
      pick: () => app.setState({ profileOv: { ...app.state.profileOv, [c.id]: id } }),
      style: chip(c.profile === id),
    })),
  };

  // inbox
  const tones = { warn: ['#FDF1DC', '#8A5300'], ok: ['#E7F3EC', '#1F6B47'], grey: ['#EEF0F3', '#4A5363'], blue: ['#E6EDF7', '#1E3A5F'] };
  const fileItems = reports.filter((i) => !S.done[i.id]);
  const missingCos = all.filter(needs).filter((m, i, arr) => arr.findIndex((x) => x.name === m.name) === i);
  const fundsOf = (m) =>
    all
      .filter((x) => x.name === m.name)
      .map((x) => fundName(x.f))
      .join(' and ');
  const byFund = (fid) => S.inboxFund === 'all' || S.inboxFund === fid;
  const missItems = missingCos
    .filter((m) => byFund(m.f))
    .map((m) => ({
      kind: 'missing',
      id: 'm-' + m.id,
      coId: m.id,
      fund: m.f,
      co: m.name,
      what: fundsOf(m) + ' · last data: Q1 FY27 LP update',
      when: 'Not uploaded',
      tag: S.reminded[m.id] ? 'Reminder sent' : m.profile === 'milestone' ? 'Needs milestones and runway' : 'Needs revenue and burn',
      tone: S.reminded[m.id] ? 'blue' : 'warn',
      c: m,
    }));
  const fItems = fileItems.filter((i) => byFund(i.fund)).map((i) => ({ ...i, kind: 'file' }));
  const list = S.inboxTab === 'missing' ? missItems : fItems;
  const selItem = list.find((i) => i.id === S.sel) || list[0];
  const items = list.map((d) => ({
    co: d.co,
    what: d.what,
    when: d.when,
    tag: d.tag,
    on: selItem && d.id === selItem.id ? 'true' : 'false',
    pick: () => app.setState({ sel: d.id }),
    whenStyle: `font-size:12px;white-space:nowrap;color:${d.kind === 'missing' ? '#8A5300' : '#5B6474'}`,
    tagStyle: `align-self:flex-start;font-size:12px;font-weight:600;padding:2px 8px;border-radius:10px;background:${tones[d.tone][0]};color:${tones[d.tone][1]}`,
    style: `display:flex;flex-direction:column;align-items:flex-start;gap:6px;text-align:left;width:100%;min-height:44px;padding:14px 18px;border:none;border-bottom:1px solid #EEF0F3;background:${selItem && d.id === selItem.id ? '#EEF1F5' : '#FFFFFF'};font:inherit;color:#121722;cursor:pointer`,
  }));
  let sel = { rows: [], needs: [] };
  if (selItem && selItem.kind === 'missing') {
    const m = selItem.c;
    const mile = m.profile === 'milestone';
    sel = {
      id: selItem.id,
      co: m.name,
      source: fundsOf(m) + ' · ' + m.sector,
      isMissing: true,
      isFile: false,
      rows: [],
      summary:
        'We haven’t received ' +
        m.name +
        '’s latest numbers. The most recent data it holds is from the Q1 FY27 LP update. Add them yourself from what the founder sent, or ask the founder for them.',
      needs: (mile
        ? ['Cash in bank and monthly burn, to work out runway', 'Progress on each milestone', 'Headcount', 'Anything new for the LP one-pager']
        : ['Revenue for the latest period', 'Monthly net burn and cash in bank', 'Headcount', 'Anything new for the LP one-pager']
      ).map((t) => ({ text: t })),
      reminder:
        'Hi ' +
        m.name +
        ' team, could you share your latest update? ' +
        (mile
          ? 'We need cash in bank, monthly burn, headcount and where each milestone stands.'
          : 'We need revenue, monthly burn, cash in bank and headcount.') +
        ' A forward of your MIS or board pack works, plus a line or two on anything notable. Thanks',
      remindLabel: S.reminded[m.id] ? 'Send again' : 'Send reminder',
      remindNote: S.reminded[m.id] ? 'Reminder sent today' : '',
    };
  } else if (selItem) {
    sel = {
      id: selItem.id,
      co: selItem.co + ': ' + selItem.what,
      source: selItem.source,
      summary: selItem.summary,
      isMissing: false,
      isFile: true,
      needs: [],
      rows: selItem.rows.map((r) => ({ m: r[0], v: r[1], src: r[2], chk: r[3], chkStyle: r[4] })),
    };
  }
  const confirmSel = () => {
    if (!selItem || selItem.kind !== 'file') return;
    app.setState({ done: { ...S.done, [selItem.id]: true }, sel: null });
    app.say(selItem.done);
  };
  const inboxTabs = [
    ['missing', 'Waiting on data (' + missingCos.length + ')'],
    ['files', 'Files to review (' + fileItems.length + ')'],
  ].map(([id, label]) => ({
    label,
    on: S.inboxTab === id ? 'true' : 'false',
    pick: () => app.setState({ inboxTab: id, sel: null }),
    style: chip(S.inboxTab === id),
  }));
  const inboxFunds = [
    ['all', 'All funds'],
    ['f1', 'Fund I'],
    ['f2', 'Fund II'],
  ].map(([id, label]) => ({
    label,
    on: S.inboxFund === id ? 'true' : 'false',
    pick: () => app.setState({ inboxFund: id, sel: null }),
    style: chip(S.inboxFund === id),
  }));

  // update modal
  const U = S.uf;
  const uc = all.find((x) => x.id === S.updId);
  const setU = (k) => (e) => app.setState({ uf: { ...app.state.uf, [k]: e.target.value } });
  const runway = nz(U.cash) && nz(U.burn) && parseFloat(U.burn) > 0 ? (parseFloat(U.cash) * 100) / parseFloat(U.burn) : null;
  const prev = uc && uc.upd && uc.upd.length ? uc.upd[uc.upd.length - 1] : null;
  const ck = [];
  const sevS = (k) => `font-size:13px;line-height:1.5;padding:8px 10px;border-radius:6px;background:${sev[k][1]};border:1px solid ${sev[k][0]};color:#2A3140`;
  if (!uc) ck.push(['info', 'Choose a startup to see checks.']);
  else {
    if (runway != null && runway < 6)
      ck.push(['risk', 'Runway is about ' + runway.toFixed(1) + ' months at this burn. ' + uc.name + ' will be flagged as at risk.']);
    else if (runway != null && runway < 12) ck.push(['warn', 'Runway is about ' + runway.toFixed(1) + ' months. It will go on the watch list.']);
    else if (runway != null) ck.push(['ok', 'Runway is about ' + runway.toFixed(0) + ' months.']);
    if (prev && nz(prev.rev) && nz(U.rev) && parseFloat(U.rev) < parseFloat(prev.rev))
      ck.push([
        'warn',
        'Revenue is down ' + Math.round((1 - parseFloat(U.rev) / parseFloat(prev.rev)) * 100) + '% from the last update (₹' + prev.rev + ' Cr).',
      ]);
    if (nz(U.val)) {
      const base = baseVal(uc);
      if (base && uc.holding) {
        const nh = (uc.holding * parseFloat(U.val)) / base;
        ck.push([
          parseFloat(U.val) < base ? 'warn' : 'ok',
          'A ₹' + U.val + ' Cr round marks the position from ' + cr(uc.holding) + ' to ' + cr(nh) + (parseFloat(U.val) < base ? '. That is a markdown.' : '.'),
        ]);
      } else
        ck.push([
          'warn',
          uc.name +
            ' is already marked above cost but the update gave no current valuation, so it isn’t clear how far a ₹' +
            U.val +
            ' Cr round moves it. It records the round as the current valuation and leaves holding value for you to confirm.',
        ]);
    }
    if (!U.files.length) ck.push(['info', 'No source file attached. These numbers will show as entered manually.']);
    if (!nz(U.rev) && uc.profile === 'revenue') ck.push(['info', 'No revenue entered. The table will keep last quarter’s signal for revenue.']);
    if (!ck.length) ck.push(['ok', 'Nothing unusual. Ready to publish.']);
  }
  const okS = 'font-size:13px;line-height:1.5;padding:8px 10px;border-radius:6px;background:#E7F7EE;border:1px solid #BFDCCB;color:#2A3140';
  const updChecks = ck.map(([k, t]) => ({ text: t, style: k === 'ok' ? okS : sevS(k) }));
  const mStates = ['Done', 'In progress', 'Planned', 'Behind plan'];
  const updMiles =
    uc && uc.profile === 'milestone'
      ? (uc.miles || []).map((m, i) => {
          const cur = U.miles[i] || m[1];
          return {
            name: m[0],
            opts: mStates.map((st) => ({
              label: st,
              on:
                cur === st ||
                (st === 'In progress' && !mStates.includes(cur) && !['Done', 'Granted', 'Secured', 'Received', 'Signed'].includes(cur)) ||
                (st === 'Done' && ['Granted', 'Secured', 'Received', 'Signed'].includes(cur))
                  ? 'true'
                  : 'false',
              pick: () => app.setState({ uf: { ...app.state.uf, miles: { ...app.state.uf.miles, [i]: st } } }),
              style:
                chip(
                  cur === st ||
                    (st === 'Done' && ['Granted', 'Secured', 'Received', 'Signed'].includes(cur)) ||
                    (st === 'In progress' && !mStates.includes(cur) && !['Done', 'Granted', 'Secured', 'Received', 'Signed'].includes(cur)),
                ) + ';min-height:32px;padding:0 10px;font-size:12px',
            })),
          };
        })
      : [];
  const hlPh = [
    ['e.g. Revenue', 'e.g. ₹2.1 Cr in the quarter, up 18% on Q1'],
    ['e.g. Fundraise', 'e.g. Term sheet signed at ₹180 Cr'],
    ['e.g. Product', 'e.g. V2 shipped to 3 enterprise customers'],
    ['e.g. Team', 'e.g. CFO hired from a listed fintech'],
  ];
  const updHl = U.hl.map((h, i) => ({
    t: h[0],
    x: h[1],
    tPh: hlPh[i][0],
    xPh: hlPh[i][1],
    tLabel: 'Highlight ' + (i + 1) + ' title',
    xLabel: 'Highlight ' + (i + 1) + ' detail',
    setT: (e) => {
      const hl = app.state.uf.hl.map((r) => r.slice());
      hl[i][0] = e.target.value;
      app.setState({ uf: { ...app.state.uf, hl } });
    },
    setX: (e) => {
      const hl = app.state.uf.hl.map((r) => r.slice());
      hl[i][1] = e.target.value;
      app.setState({ uf: { ...app.state.uf, hl } });
    },
  }));
  const sharedIds = (id) => {
    const x = all.find((y) => y.id === id);
    return x && x.key ? all.filter((y) => y.key === x.key).map((y) => y.id) : [id];
  };
  const applyUpdate = (id, U2, quiet) => {
    const c0 = all.find((x) => x.id === id);
    const rw = nz(U2.cash) && nz(U2.burn) && parseFloat(U2.burn) > 0 ? (parseFloat(U2.cash) * 100) / parseFloat(U2.burn) : null;
    const milesOut =
      c0.profile === 'milestone'
        ? (c0.miles || []).map((m, i) => [m[0], U2.miles[i] || m[1]]).concat(U2.newMile.trim() ? [[U2.newMile.trim(), 'Planned']] : [])
        : null;
    const signal =
      [nz(U2.rev) ? '₹' + U2.rev + ' Cr revenue' : '', rw != null ? Math.round(rw) + '-month runway' : '', nz(U2.val) ? 'round at ₹' + U2.val + ' Cr' : '']
        .filter(Boolean)
        .join(' · ') ||
      (U2.hl.find((h) => h[0] || h[1]) || [])[1] ||
      'Updated ' + U2.period;
    const rec = { ...U2, files: U2.files.slice(), hl: U2.hl.map((h) => h.slice()), runway: rw, date: fmtDate(blankPf().date), milesOut, signal };
    const ids = sharedIds(id);
    const updates = { ...app.state.updates };
    const markOv = { ...app.state.markOv };
    ids.forEach((cid) => {
      updates[cid] = [...(updates[cid] || []), rec];
      if (nz(U2.val)) {
        const cc = all.find((x) => x.id === cid);
        const base = baseVal(cc);
        if (base && cc.holding) {
          const nh = (cc.holding * parseFloat(U2.val)) / base;
          const paid = cc.deployed != null ? cc.deployed : cc.committed;
          const v = parseFloat(U2.val);
          markOv[cid] = {
            current: '₹' + v + ' Cr',
            holding: nh,
            moic: paid ? nh / paid : cc.moic,
            status: v > base * 1.005 ? 'Marked up' : v < base * 0.995 ? 'Marked down' : cc.status,
          };
        } else markOv[cid] = { ...(markOv[cid] || {}), current: '₹' + parseFloat(U2.val) + ' Cr' };
      }
    });
    app.setState({ updates, markOv, updOpen: false, uf: blankUpd(), sel: null });
    const msg = c0.name + ' ' + U2.period + ' update published' + (ids.length > 1 ? ' to both funds that hold it' : '') + '.';
    if (!quiet) app.say(msg);
    return msg;
  };
  const publishUpd = (e) => {
    e.preventDefault();
    const U2 = app.state.uf;
    const id = app.state.updId;
    if (!id) {
      app.say('Choose a startup first');
      return;
    }
    const any =
      nz(U2.rev) ||
      nz(U2.burn) ||
      nz(U2.cash) ||
      nz(U2.head) ||
      nz(U2.val) ||
      U2.files.length ||
      U2.hl.some((h) => h[0] || h[1]) ||
      Object.keys(U2.miles).length ||
      U2.newMile.trim();
    if (!any) {
      app.say('Add at least one number, file, milestone or highlight');
      return;
    }
    applyUpdate(id, U2);
  };

  // LP report
  const cats = {};
  inFund.forEach((x) => {
    (cats[x.cat] = cats[x.cat] || []).push(x.name);
  });
  const sectorMix = Object.keys(cats).map((k) => ({
    name: k,
    n: String(cats[k].length),
    list: cats[k].join(' · '),
    bars: [0, 1, 2, 3, 4].map((i) => ({ style: `width:7px;height:12px;border-radius:2px;background:${i < cats[k].length ? '#12B76A' : '#E3E6EB'}` })),
  }));
  const up = inFund.filter((x) => x.status === 'Marked up').sort((a, b) => b.moic - a.moic);
  const atCost = inFund.filter((x) => ['Held at cost', 'Active', 'Closing', 'Pending deployment'].includes(x.status));
  const review = inFund.filter((x) => ['Under review', 'Marked down', 'Monitoring'].includes(x.status));
  const wo = inFund.filter((x) => x.status === 'Written off');
  const NOTICE_TXT =
    'Confidential. Prepared for investors in this fund and not for onward sharing. This is not an offer of any security. Values are unaudited estimates by the fund manager and may change.';
  const RP = S.rep[S.fund] || {};
  const setRep = (key, patch) => {
    const allR = app.state.rep;
    const fk = app.state.fund;
    const fr = allR[fk] || {};
    app.setState({ rep: { ...allR, [fk]: { ...fr, [key]: { ...(fr[key] || {}), ...patch } } } });
  };
  const resetRep = (key) => {
    const allR = app.state.rep;
    const fk = app.state.fund;
    const fr = { ...(allR[fk] || {}) };
    delete fr[key];
    app.setState({ rep: { ...allR, [fk]: fr } });
  };
  const slideCtl = (key, label) => ({
    label,
    edited: !!RP[key],
    editing: S.editMode && S.edSlide === key,
    btn: S.edSlide === key ? 'Close fields' : 'Edit slide fields',
    open: () => app.setState({ edSlide: app.state.edSlide === key ? null : key }),
    reset: () => resetRep(key),
  });
  const editCards = (key, cur) =>
    cur.map((k, i) => {
      const put = (j) => (e) => {
        const arr = cur.map((r) => [r[0], r[1], r[2]]);
        arr[i][j] = e.target.value;
        setRep(key, { cards: arr });
      };
      return {
        t: k[0],
        tag: k[1],
        x: k[2],
        setT: put(0),
        setTag: put(1),
        setX: put(2),
        lT: 'Card ' + (i + 1) + ' title',
        lTag: 'Card ' + (i + 1) + ' tag',
        lX: 'Card ' + (i + 1) + ' text',
      };
    });
  const covO = RP.cover || {};
  const cov = {
    ...slideCtl('cover', '01 · Cover'),
    title: covO.title != null ? covO.title : fund.reportName,
    sub: covO.sub != null ? covO.sub : 'Q1 FY 26-27 update',
    notice: covO.notice != null ? covO.notice : NOTICE_TXT,
    setTitle: (e) => setRep('cover', { title: e.target.value }),
    setSub: (e) => setRep('cover', { sub: e.target.value }),
    setNotice: (e) => setRep('cover', { notice: e.target.value }),
  };
  const snapBase = [
    ['Marked up', up.length + ' companies', up.map((x) => x.name + ' (' + x.moic.toFixed(2) + 'x)').join(', ') + '.', 'g'],
    ['Held at cost', atCost.length + ' positions', atCost.map((x) => x.name).join(', ') + ' are carried at 1.00x until a priced round gives a new mark.', 'b'],
    ['Under review', review.length + ' positions', review.map((x) => x.name + ' (' + x.status.toLowerCase() + ')').join(', ') + '.', 'r'],
    ['Written off', wo.length + ' companies', wo.length ? wo.map((x) => x.name).join(', ') + ' are carried at zero.' : 'No write-offs in this fund.', 'n'],
  ];
  const snapCur = snapBase.map((r, i) => {
    const o = RP.snap && RP.snap.cards && RP.snap.cards[i];
    return o ? [o[0], o[1], o[2], r[3]] : r;
  });
  const snp = { ...slideCtl('snap', '02 · Portfolio snapshot'), rows: editCards('snap', snapCur) };
  const snapCards = snapCur.map(([t, tag, text, k]) => ({
    title: t,
    tag,
    text,
    style: `background:#FFFFFF;border:1px solid #E7E7E7;border-left:4px solid ${k === 'n' ? '#9AA3B2' : tone[k]};border-radius:12px;padding:12px 14px;display:flex;flex-direction:column;gap:6px;overflow:hidden`,
    tagStyle: `font-size:10px;padding:2px 8px;border-radius:9px;white-space:nowrap;background:${k === 'n' ? '#EEF0F3' : tagTone[k][0]};color:${k === 'n' ? '#4A5363' : tagTone[k][1]}`,
  }));
  const reportCos = inFund.filter((x) => !x.missing);
  const onePagers = reportCos.map((x, i) => {
    const O = RP[x.id] || {};
    const pg = String(i + 3).padStart(2, '0');
    const curCards = x.cards.map((k, ci) => {
      const o = O.cards && O.cards[ci];
      return o ? [o[0], o[1], o[2], k[3]] : k;
    });
    const baseMoic =
      x.moic == null ? 'MOIC: N/A' : (x.moic > 1 ? '↑ ' : x.moic < 1 ? '↓ ' : '· ') + x.moic.toFixed(2) + 'x ' + (x.moic > 1 ? 'value appreciation' : 'MOIC');
    return {
      ...slideCtl(x.id, pg + ' · ' + x.name),
      key: x.id,
      cardsEd: editCards(x.id, curCards),
      setDesc: (e) => setRep(x.id, { desc: e.target.value }),
      setStatus: (e) => setRep(x.id, { status: e.target.value }),
      setStake: (e) => setRep(x.id, { stake: e.target.value }),
      setHolding: (e) => setRep(x.id, { holding: e.target.value }),
      setMoic: (e) => setRep(x.id, { moic: e.target.value }),
      name: x.name,
      initials: initials(x.name),
      sector: x.sector,
      site: x.site,
      desc: O.desc != null ? O.desc : x.desc,
      status: x.status,
      statusTxt: O.status != null ? O.status : x.status,
      pillMono: pillMono(x.status, true),
      committedTxt: cr(x.committed),
      stake: O.stake != null ? O.stake : x.stake,
      hasSplit: x.deployed != null,
      splitLine: 'Deployed ' + cr(x.deployed) + ' · ' + cr(x.earmark) + ' earmarked, not disbursed; excluded from holding value where noted.',
      journey: x.tr
        .filter((t) => t[1])
        .slice(0, 3)
        .map((t) => ({
          label: t[0],
          entry: t[1],
          current: x.current || 'At cost',
          curStyleSm: `flex:1;border:1px solid ${x.current ? '#9CCFB6' : '#E7E7E7'};background:${x.current ? '#F1FAF5' : '#FFFFFF'};color:${x.current ? (num(x.current) < num(t[1]) ? '#B4232F' : '#0B7A4B') : '#3A4250'};border-radius:7px;padding:4px 6px;display:flex;flex-direction:column;align-items:center`,
        })),
      holdingTxt: O.holding != null ? O.holding : cr(x.holding),
      moicLine: O.moic != null ? O.moic : baseMoic,
      moicLineStyle: `font-size:11px;color:${x.moic == null ? '#5B6474' : x.moic > 1 ? '#0B7A4B' : x.moic < 1 ? '#B4232F' : '#5B6474'}`,
      statusBigSm: `font-size:22px;font-weight:800;letter-spacing:-0.02em;color:${bigColor(x.status)}`,
      page: String(i + 3).padStart(2, '0'),
      cards: curCards.map((k) => ({
        title: k[0],
        tag: k[1],
        text: k[2],
        styleSm: `background:#FFFFFF;border:1px solid #E7E7E7;border-left:4px solid ${tone[k[3]]};border-radius:10px;padding:10px 12px;display:flex;flex-direction:column;gap:6px;overflow:hidden`,
        tagStyleSm: `font-size:9.5px;padding:2px 7px;border-radius:8px;white-space:nowrap;background:${tagTone[k[3]][0]};color:${tagTone[k[3]][1]}`,
      })),
    };
  });
  const slideTotal = onePagers.length + 2;
  const SI = Math.min(S.slide || 0, slideTotal - 1);
  cov.show = SI === 0;
  snp.show = SI === 1;
  onePagers.forEach((o, i) => {
    o.show = SI === i + 2;
  });
  const goSlide = (i) => () => app.setState({ slide: i, edSlide: null });
  const thumbBase = [
    ['01', 'Cover', fund.reportName, null, !!RP.cover],
    ['02', 'Portfolio snapshot', 'Highlights and sector mix', null, !!RP.snap],
  ].concat(onePagers.map((o, i) => [String(i + 3).padStart(2, '0'), o.name, o.statusTxt, o.status, o.edited]));
  const thumbs = thumbBase.map(([n, title, sub, st, ed], i) => ({
    n,
    title,
    sub,
    edited: ed,
    cur: i === SI ? 'true' : 'false',
    aria: 'Slide ' + n + ', ' + title,
    pick: goSlide(i),
    subStyle: `font-size:11px;font-weight:600;color:${st ? (SC[st] || SC['Held at cost'])[1] : '#5B6474'}`,
    style: `flex:none;width:150px;min-height:92px;box-sizing:border-box;display:flex;flex-direction:column;align-items:flex-start;justify-content:space-between;gap:6px;padding:10px 12px;border-radius:10px;cursor:pointer;font:inherit;color:#121722;text-align:left;background:${i === SI ? '#FFFFFF' : '#FAFAFA'};border:${i === SI ? '2px solid ' + brand : '1px solid #E3E6EB'};box-shadow:${i === SI ? '0 4px 12px rgba(18,23,34,0.10)' : 'none'}`,
  }));
  const navBtn = (off) =>
    `min-height:44px;padding:0 16px;display:flex;align-items:center;gap:6px;border:1px solid #D5DAE1;background:#FFFFFF;border-radius:8px;font:inherit;font-size:14px;color:${off ? '#A9B1BD' : '#121722'};cursor:${off ? 'default' : 'pointer'}`;
  const curKey = SI === 0 ? 'cover' : SI === 1 ? 'snap' : onePagers[SI - 2].key;
  const boxDims = {
    text: [600, 170, 300],
    heading: [56, 96, 560],
    bullets: [600, 150, 340],
    kpi: [640, 170, 200],
    callout: [600, 180, 340],
    quote: [600, 180, 340],
  };
  const updateBox = (key, id, patch) => {
    const fr = app.state.rep[app.state.fund] || {};
    const cur = (fr[key] && fr[key].boxes) || [];
    setRep(key, { boxes: cur.map((b) => (b.id === id ? { ...b, ...patch } : b)) });
  };
  const addBox = (key, box) => {
    const fr = app.state.rep[app.state.fund] || {};
    const cur = (fr[key] && fr[key].boxes) || [];
    const d = boxDims[box.type];
    const id = 'b' + Date.now() + Math.floor(Math.random() * 1000);
    const nb = { size: 'm', x: d[0], y: Math.min(560, d[1] + (cur.length % 6) * 46), w: d[2], text: '', items: [], label: '', value: '', note: '', ...box, id };
    setRep(key, { boxes: cur.concat([nb]) });
    app.setState({ selBox: id });
    return nb;
  };
  const delBox = (key, id) => {
    const fr = app.state.rep[app.state.fund] || {};
    const cur = (fr[key] && fr[key].boxes) || [];
    setRep(key, { boxes: cur.filter((b) => b.id !== id) });
  };
  const fs3 = { s: 0.8, m: 1, l: 1.3 };
  const boxView = (key) =>
    ((RP[key] && RP[key].boxes) || []).map((b) => {
      const k = fs3[b.size || 'm'];
      const sel = S.editMode && S.selBox === b.id;
      const shell =
        b.type === 'kpi'
          ? 'background:#FFFFFF;border:1px solid #E7E7E7;border-radius:10px;padding:10px 14px;'
          : b.type === 'callout'
            ? 'background:#FFFBEA;border:1px solid #F0D58A;border-left:4px solid #F5B800;border-radius:10px;padding:10px 14px;'
            : b.type === 'quote'
              ? 'border-left:3px solid #9AA3B2;padding:4px 12px;'
              : 'padding:4px 6px;';
      const outline = S.editMode ? (sel ? 'outline:2px solid ' + brand + ';outline-offset:3px;' : 'outline:1px dashed #8AA4C8;outline-offset:3px;') : '';
      return {
        ...b,
        isText: b.type === 'text',
        isHeading: b.type === 'heading',
        isBullets: b.type === 'bullets',
        isKpi: b.type === 'kpi',
        isCallout: b.type === 'callout',
        isQuote: b.type === 'quote',
        items: (b.items || []).map((t) => ({ t })),
        style: `position:absolute;left:${b.x}px;top:${b.y}px;width:${b.w}px;box-sizing:border-box;z-index:6;${shell}${outline}`,
        textStyle:
          b.type === 'heading'
            ? `display:block;font-size:${Math.round(30 * k)}px;font-weight:800;letter-spacing:-0.02em;line-height:1.15;color:#161616;white-space:pre-wrap`
            : b.type === 'quote'
              ? `display:block;font-family:'Newsreader',Georgia,serif;font-style:italic;font-size:${Math.round(17 * k)}px;line-height:1.45;color:#2A3140;white-space:pre-wrap`
              : b.type === 'callout'
                ? `display:block;font-size:${Math.round(13 * k)}px;line-height:1.5;color:#2A3140;font-weight:500;white-space:pre-wrap`
                : `display:block;font-size:${Math.round(15 * k)}px;line-height:1.5;color:#2A3140;white-space:pre-wrap`,
        listStyle: `margin:0;padding-left:18px;font-size:${Math.round(14 * k)}px;line-height:1.45;color:#2A3140`,
        valueStyle: `font-size:${Math.round(28 * k)}px;font-weight:800;letter-spacing:-0.02em;color:#161616`,
        showHandle: S.editMode,
        handleLabel: 'Move ' + b.type + ' box',
        sel: () => app.setState({ selBox: b.id }),
        handleStyle: `position:absolute;top:-16px;left:-16px;width:28px;height:28px;border-radius:14px;border:none;background:${sel ? brand : '#3A4250'};color:#FFFFFF;display:flex;align-items:center;justify-content:center;cursor:move;touch-action:none;padding:0;box-shadow:0 2px 6px rgba(0,0,0,0.25)`,
        down: (e) => {
          e.preventDefault();
          const art = e.currentTarget.closest('article');
          const r = art ? art.getBoundingClientRect() : { width: 1120 };
          app.drag = { key, id: b.id, sx: e.clientX, sy: e.clientY, ox: b.x, oy: b.y, sc: (r.width || 1120) / 1120 };
          try {
            e.currentTarget.setPointerCapture(e.pointerId);
          } catch (_) {}
          if (app.state.selBox !== b.id) app.setState({ selBox: b.id });
        },
        move: (e) => {
          const d = app.drag;
          if (!d || d.id !== b.id) return;
          const nx = Math.max(0, Math.min(1120 - 40, d.ox + (e.clientX - d.sx) / d.sc));
          const ny = Math.max(0, Math.min(630 - 24, d.oy + (e.clientY - d.sy) / d.sc));
          updateBox(d.key, d.id, { x: Math.round(nx), y: Math.round(ny) });
        },
        up: (e) => {
          app.drag = null;
          try {
            e.currentTarget.releasePointerCapture(e.pointerId);
          } catch (_) {}
        },
      };
    });
  cov.boxes = boxView('cover');
  snp.boxes = boxView('snap');
  onePagers.forEach((o) => {
    o.boxes = SI === onePagers.indexOf(o) + 2 ? boxView(o.key) : [];
  });
  const kindNames = { text: 'Text', heading: 'Heading', bullets: 'Bullet list', kpi: 'Key figure', callout: 'Callout', quote: 'Quote' };
  const defaults = {
    text: { text: 'New text' },
    heading: { text: 'New heading' },
    bullets: { items: ['First point', 'Second point', 'Third point'] },
    kpi: { label: 'Key figure', value: '₹0 Cr', note: '' },
    callout: { text: 'Something LPs should know' },
    quote: { text: 'A line from the founder' },
  };
  const addKinds = Object.keys(kindNames).map((t) => ({ label: '+ ' + kindNames[t], add: () => addBox(curKey, { type: t, ...defaults[t] }) }));
  const curBoxes = ((RP[curKey] && RP[curKey].boxes) || []).map((b) => ({
    ...b,
    kindLabel: kindNames[b.type],
    isKpi: b.type === 'kpi',
    isBullets: b.type === 'bullets',
    isPlain: !['kpi', 'bullets'].includes(b.type),
    itemsTxt: (b.items || []).join('\n'),
    rowStyle: `display:flex;flex-direction:column;gap:6px;padding:10px 12px;border-radius:10px;border:${S.selBox === b.id ? '2px solid ' + brand : '1px solid #E3E6EB'};background:#FFFFFF`,
    sel: () => app.setState({ selBox: b.id }),
    del: () => {
      delBox(curKey, b.id);
      app.say(kindNames[b.type] + ' removed');
    },
    setText: (e) => updateBox(curKey, b.id, { text: e.target.value }),
    setItems: (e) => updateBox(curKey, b.id, { items: e.target.value.split('\n') }),
    setLabel: (e) => updateBox(curKey, b.id, { label: e.target.value }),
    setValue: (e) => updateBox(curKey, b.id, { value: e.target.value }),
    setNote: (e) => updateBox(curKey, b.id, { note: e.target.value }),
    sizes: [
      ['s', 'S', 'Small'],
      ['m', 'M', 'Medium'],
      ['l', 'L', 'Large'],
    ].map(([v, label, aria]) => ({
      label,
      aria: aria + ' size',
      on: (b.size || 'm') === v ? 'true' : 'false',
      pick: () => updateBox(curKey, b.id, { size: v }),
      style: `min-width:32px;min-height:32px;border-radius:6px;font:inherit;font-size:12px;cursor:pointer;border:1px solid ${(b.size || 'm') === v ? brand : '#D5DAE1'};background:${(b.size || 'm') === v ? brand : '#FFFFFF'};color:${(b.size || 'm') === v ? onBrand : '#3A4250'}`,
    })),
  }));
  const chatLog = S.chat[S.fund] || [];
  const chatMsgs = chatLog.map((m) => ({
    text: m.text,
    meta: m.meta,
    style:
      m.who === 'you'
        ? 'align-self:flex-end;max-width:85%;background:#121722;color:#FFFFFF;border-radius:10px 10px 2px 10px;padding:8px 12px;display:flex;flex-direction:column;gap:2px'
        : 'align-self:flex-start;max-width:85%;background:#FFFFFF;border:1px solid #E3E6EB;border-radius:10px 10px 10px 2px;padding:8px 12px;display:flex;flex-direction:column;gap:2px',
  }));
  const sendText = (txt) => {
    const r = structure(txt || '');
    if (!r) return;
    const lbl = thumbBase[SI][1];
    const log = (app.state.chat[app.state.fund] || []).concat([{ who: 'you', text: txt, meta: 'Slide ' + (SI + 1) + ' · ' + lbl }]);
    let reply;
    if (r.undo) {
      const fr = app.state.rep[app.state.fund] || {};
      const cur = (fr[curKey] && fr[curKey].boxes) || [];
      if (cur.length) {
        delBox(curKey, cur[cur.length - 1].id);
        reply = 'Removed the last item on this slide.';
      } else reply = 'There is nothing on this slide to remove.';
    } else {
      addBox(curKey, r.box);
      reply = r.reply + ' It is on slide ' + (SI + 1) + '. Drag the round handle to move it, or edit it in the list on the left.';
    }
    app.setState({ chat: { ...app.state.chat, [app.state.fund]: log.concat([{ who: 'ai', text: reply, meta: 'Assistant' }]) }, chatIn: '' });
  };
  const chatIdeas = [
    '3 points: revenue up 40%; two new enterprise logos; CFO hired',
    'Key metric: ARR ₹17 Cr, up 3x YoY',
    'Callout: next round expected to close in Q4',
    'Heading: A strong quarter for the portfolio',
  ].map((t) => ({ label: t, pick: () => app.setState({ chatIn: t }) }));
  const missingN = inFund.filter((x) => x.missing).length;

  // branding
  const pal = S.palette.length ? S.palette : ['#161616', '#14365C', '#0B7A4B', '#C8A24A'];
  const swatches = pal.map((hex) => ({
    hex,
    on: hex === brand ? 'true' : 'false',
    pick: () => app.setState({ color: hex }),
    style: `width:44px;height:44px;border-radius:10px;cursor:pointer;background:${hex};border:1px solid rgba(0,0,0,0.08);box-shadow:${hex === brand ? '0 0 0 2px #FFFFFF, 0 0 0 4px #121722' : 'none'}`,
  }));
  const fonts = fontDefs.map(([id, label, stack]) => ({
    label,
    on: S.font === id ? 'true' : 'false',
    pick: () => app.setState({ font: id }),
    style: `min-height:44px;padding:0 16px;border-radius:8px;font-family:${stack};font-size:14px;cursor:pointer;border:1px solid ${S.font === id ? '#121722' : '#D5DAE1'};background:${S.font === id ? '#EEF1F5' : '#FFFFFF'};color:#121722`,
  }));
  const plans = [
    ['starter', 'Starter'],
    ['growth', 'Growth'],
  ].map(([id, label]) => ({ label, on: S.plan === id ? 'true' : 'false', pick: () => app.setState({ plan: id }), style: chip(S.plan === id) }));
  const doneLogo = !!S.logo && !S.reading;
  const stepDot = (on) =>
    `flex:none;width:24px;height:24px;border-radius:12px;display:flex;align-items:center;justify-content:center;background:${on ? '#E7F3EC' : '#EEF0F3'};color:${on ? '#1F6B47' : '#A9B1BD'}`;
  const contrastLine = passes
    ? `White text on ${brand} reads at ${white}:1, so buttons and headers use white text.`
    : `White text on ${brand} only reaches ${white}:1, so dark text is used instead (${dark}:1).`;
  const steps = [
    ['Logo placed', 'Sidebar, LP report cover and every one-pager header.'],
    [
      'Colours read from your logo',
      doneLogo ? `${S.palette.length} colours found. ${brand} becomes the brand colour.` : 'The most prominent colour becomes your brand colour.',
    ],
    ['Readability checked', doneLogo ? contrastLine : 'Text on the brand colour is checked against contrast rules.'],
    ['Report theme built', 'Status colours stay fixed (green up, red down) so LPs read them the same in every report.'],
    ['Applied everywhere', 'Dashboard, PDF reports and slide exports for every fund.'],
  ].map(([title, detail]) => ({ title, detail, dotStyle: stepDot(doneLogo) }));
  const samples = SAMPLE_LOGOS.map((s) => ({
    label: s.label,
    src: s.src,
    pick: () => {
      app.setState({ firm: s.firm });
      app.readLogo(s.src);
    },
  }));

  // forms
  const F = S.form;
  const setF = (k) => (e) => app.setState({ form: { ...app.state.form, [k]: e.target.value }, nameError: k === 'name' ? false : app.state.nameError });
  const pickF = (k, v) => () => app.setState({ form: { ...app.state.form, [k]: v } });
  const opt = (k, defs) => defs.map(([v, label]) => ({ label, on: F[k] === v ? 'true' : 'false', pick: pickF(k, v), style: chip(F[k] === v) }));
  const submitAdd = (e) => {
    e.preventDefault();
    const F2 = app.state.form;
    if (!F2.name.trim()) {
      app.setState({ nameError: true });
      return;
    }
    const id = 'new' + Date.now();
    const inv = parseFloat(F2.inv) || 0;
    const post = parseFloat(F2.post) || 0;
    const fn = fundsAll.find((x) => x.id === F2.fund).name;
    const nc = {
      id,
      f: F2.fund,
      name: F2.name.trim(),
      sector: F2.sector.trim() || 'Sector not set',
      cat: 'Added this quarter',
      site: F2.email || 'No founder email yet',
      desc: 'Added to ' + fn + ' on ' + fmtDate(F2.date) + '. Held at cost until a priced round gives it a new mark.',
      status: 'Held at cost',
      committed: inv,
      holding: inv,
      stake: post ? ((inv / post) * 100).toFixed(2) + '%' : 'n/a',
      moic: 1.0,
      profile: F2.profile,
      signal: 'New this quarter · first update pending',
      cards: [
        [
          'Onboarding',
          'New',
          F2.email ? 'A request for the latest numbers and a short update has gone to ' + F2.email + '.' : 'Add a founder email so updates can be requested.',
          'b',
        ],
      ],
      tr: [['Primary · ' + fmtDate(F2.date), post ? '₹' + post + ' Cr' : null, cr(inv), 'Deployed']],
      current: null,
      disb: F2.disb !== '' && !isNaN(parseFloat(F2.disb)) ? Math.min(parseFloat(F2.disb), inv) : inv,
    };
    app.setState({ added: [...app.state.added, nc], addOpen: false, view: 'co', fund: F2.fund, co: id, form: blankForm(F2.fund) });
    app.say(nc.name + ' added to ' + fn + '.');
  };
  const P = S.pf;
  const submitPos = (e) => {
    e.preventDefault();
    const amt = parseFloat(P.amt),
      val = parseFloat(P.val);
    if (!(amt > 0)) {
      app.say('Add an amount to save the purchase');
      return;
    }
    const row = [P.type + ' · ' + fmtDate(P.date), val > 0 ? '₹' + val + ' Cr' : null, cr(amt), P.state, amt, P.date];
    app.setState({ extraTr: { ...app.state.extraTr, [c.id]: [...(app.state.extraTr[c.id] || []), row] }, posOpen: false, pf: blankPf() });
    app.say(
      cr(amt) +
        ' ' +
        P.type.toLowerCase() +
        ' added to ' +
        c.name +
        (P.state === 'Deployed' ? ', held at cost until the next mark.' : ', earmarked and excluded from holding value.'),
    );
  };

  // ask bubble
  const findCo = (low, pf) => {
    const esc = (t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const wb = (t) => new RegExp('(^|[^a-z0-9])' + esc(t) + '($|[^a-z0-9])').test(low);
    let hits = all.filter((x) => wb(x.name.toLowerCase()));
    if (!hits.length)
      hits = all.filter((x) => {
        const w = x.name
          .toLowerCase()
          .split(/[\s/().]+/)
          .filter((t) => t.length > 3);
        return w.some((t) => new RegExp('\\b' + t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\b').test(low));
      });
    if (!hits.length) return null;
    hits.sort((a, b) => b.name.length - a.name.length);
    const named = hits.filter((x) => x.name === hits[0].name);
    return named.find((x) => x.f === (pf || S.fund)) || named[0];
  };
  const amt = (low, words, unit) => {
    const re = new RegExp('(?:' + words + ')[^\\d₹]{0,25}(?:₹|rs\\.?\\s?)?\\s*([\\d][\\d.,]*)\\s*(cr|crore|crores|l|lakh|lakhs|lac|k)?', 'i');
    const m = low.match(re);
    if (!m) return null;
    let v = parseFloat(m[1].replace(/,/g, ''));
    const u = (m[2] || '').toLowerCase();
    if (unit === 'cr') {
      if (/^l|lac/.test(u)) v = v / 100;
    } else if (unit === 'l') {
      if (/^cr/.test(u)) v = v * 100;
    }
    return v;
  };
  const fundIn = (low) => (/fund\s*(ii|2)\b/.test(low) ? 'f2' : /fund\s*(i|1)\b/.test(low) ? 'f1' : null);
  const filtMap = [
    ['marked up', 'up'],
    ['written off', 'wo'],
    ['write off', 'wo'],
    ['at cost', 'cost'],
    ['pending', 'pend'],
    ['undisbursed', 'pend'],
    ['flagged', 'attn'],
    ['checks', 'attn'],
    ['waiting on data', 'need'],
    ['missing data', 'need'],
    ['milestone', 'mile'],
    ['deeptech', 'mile'],
    ['revenue', 'rev'],
  ];
  const runCommand = (raw) => {
    const low = raw.toLowerCase().trim();
    const st = {};
    let out = '';
    if (!low) return '';
    if (/^(undo|revert|go back|undo that|undo last)/.test(low)) {
      const h = (app.state.botHist || []).slice();
      const last = h.pop();
      if (!last) return 'There is nothing to undo.';
      app.setState({ ...last.snap, botHist: h });
      return 'Undone: ' + last.what;
    }
    const snapNow = () => ({
      fieldOv: app.state.fieldOv,
      termsOv: app.state.termsOv,
      markOv: app.state.markOv,
      updates: app.state.updates,
      added: app.state.added,
      reminded: app.state.reminded,
    });
    const remember = (what) => {
      st.__hist = { snap: snapNow(), what };
    };
    if (/^(help|what can you do|\?|commands)/.test(low))
      return 'You can ask me to: change any field ("change the invested amount for Harvestgrid in Fund 1 to 3 Cr", "set Hushrotor stake to 3%", "set the reserve for Loomwright to 2 Cr", "set the investment date for Harvestgrid in Fund 1 to March 2021", "change status of Storyloom to marked down"), add numbers ("Hushrotor: revenue ₹2 Cr, burn 40 L, cash ₹5 Cr"), change terms ("set disbursed for Toyshelf to 1.2 Cr"), mark a round ("Bricolo raised at ₹200 Cr"), add a company ("add company Brightwave to Fund II, 2.5 Cr at 30 Cr"), filter ("show pending in Fund I"), open things ("open Harvestgrid", "go to inbox") send a reminder ("remind Parcelo"), or "undo" the last change.';
    const f = fundIn(low);
    // add company
    let m = raw.match(/(?:add|new)\s+(?:a\s+)?(?:company|startup)\s+(?:called\s+)?([A-Za-z0-9&.\- ]+?)(?:\s+(?:to|in|into)\s+fund|\s*,|\s+with|\s+for|$)/i);
    if (m) {
      const name = m[1].trim().replace(/\s+/g, ' ');
      const fid = f || S.fund;
      const nums = (low.replace(/fund\s*(ii|i|[12])\b/g, '').match(/[\d][\d.,]*\s*(?:cr|crore)?/g) || []).map((t) => parseFloat(t));
      const inv = amt(low, 'invest(?:ed|ing)?|cheque|ticket|amount|for', 'cr') || nums[0] || 0;
      const post = amt(low, '\\bat|valuation|post[- ]?money|post', 'cr') || nums[1] || 0;
      const fn = fundName(fid);
      const nc = {
        id: 'new' + Date.now(),
        f: fid,
        name,
        sector: 'Sector not set',
        cat: 'Added this quarter',
        site: 'Added from chat',
        desc: 'Added to ' + fn + ' from the assistant. Held at cost until a priced round gives it a new mark.',
        status: 'Held at cost',
        committed: inv,
        holding: inv,
        stake: post ? ((inv / post) * 100).toFixed(2) + '%' : 'n/a',
        moic: 1.0,
        profile: /deep ?tech|robot|hardware|biotech|milestone/.test(low) ? 'milestone' : 'revenue',
        signal: 'New · first update pending',
        cards: [['Onboarding', 'New', 'Added from the assistant. Add the founder email and first numbers from the company page.', 'b']],
        tr: [['Primary', post ? '₹' + post + ' Cr' : null, cr(inv), 'Deployed']],
        current: null,
        disb: inv,
      };
      app.setState({ added: [...app.state.added, nc], view: 'co', fund: fid, co: nc.id });
      return (
        'Added ' +
        name +
        ' to ' +
        fn +
        (inv ? ' with ' + cr(inv) : '') +
        (post ? ' at a ₹' + post + ' Cr valuation (' + nc.stake + ' stake)' : '') +
        '. It is held at cost and open now.'
      );
    }
    // navigation without company
    const co = findCo(low, f);
    if (!co) {
      const fl = filtMap.find((x) => low.includes(x[0]));
      if (fl && /(show|filter|list|which|what|see)/.test(low)) {
        const fid = f || S.fund;
        app.setState({ view: 'pf', fund: fid, filter: fl[1] });
        return 'Showing ' + fl[0] + ' companies in ' + fundName(fid) + '.';
      }
      if (/inbox|waiting/.test(low)) {
        app.setState({ view: 'inbox' });
        return 'Opened the inbox.';
      }
      if (/lp report|report|slides/.test(low)) {
        app.setState({ view: 'lp', fund: f || S.fund, slide: 0 });
        return 'Opened the ' + fundName(f || S.fund) + ' LP report.';
      }
      if (/setting|brand|logo/.test(low)) {
        app.setState({ view: 'brand' });
        return 'Opened settings and branding.';
      }
      if (f) {
        app.setState({ view: 'pf', fund: f, filter: 'all' });
        return 'Opened ' + fundName(f) + '.';
      }
      if (/overview|home|dashboard/.test(low)) {
        app.setState({ view: 'dash' });
        return 'Back on the overview.';
      }
      return 'I couldn’t match that to a company or a page. Try "help" to see what I can do.';
    }
    // generic field edits: "change the invested amount for Harvestgrid in Fund 1 to 3 Cr"
    const fieldDefs = [
      ['reserve', /(reserve|follow-on reserve|set aside)\b/],
      ['date', /(investment date|invested on|date of investment|first investment|\bdate\b)/],
      ['invested', /(invested|investment|amount invested|cheque|ticket|committed|commitment|commit)\b/],
      ['disbursed', /(disbursed|disbursement|paid in|deployed)\b/],
      ['earmark', /(earmark|earmarked)\b/],
      ['stake', /(stake|ownership|shareholding|equity %)\b/],
      ['holding', /(holding value|holding|fair value|nav)\b/],
      ['moic', /(moic|multiple)\b/],
      ['entry', /(entry valuation|entry val|entry price|entry)\b/],
      ['current', /(current valuation|latest valuation|valuation|current val)\b/],
      ['status', /\bstatus\b/],
      ['sector', /\bsector\b/],
      ['site', /(website|site|url)\b/],
      ['desc', /(description|desc|about)\b/],
      ['name', /\b(rename|name)\b/],
      ['signal', /(key signal|signal)\b/],
    ];
    const wantsEdit = /\b(change|set|update|make|edit|correct|fix|rename|put)\b/.test(low) && /\bto\b|=|\bas\b/.test(low);
    const woMatch = /\b(write off|write-off|writeoff)\b/.test(low);
    if (co && woMatch) {
      const old = co.status;
      app.setState({
        fieldOv: { ...app.state.fieldOv, [co.id]: { ...((app.state.fieldOv || {})[co.id] || {}), status: 'Written off', holding: 0, moic: 0 } },
        view: 'co',
        fund: co.f,
        co: co.id,
      });
      return 'Written off ' + co.name + ' in ' + fundName(co.f) + ': status ' + old + ' → Written off, holding value ' + cr(co.holding) + ' → ₹0.00 Cr.';
    }
    const fd = co && wantsEdit ? fieldDefs.find((d) => d[1].test(low.replace(co.name.toLowerCase(), ''))) : null;
    if (co && fd) {
      const key = fd[0];
      const m2 = raw.match(/(?:\bto\b|=|\bas\b)\s*(.+)$/i);
      const valRaw = m2 ? m2[1].trim().replace(/[.]$/, '') : '';
      if (!valRaw) return 'What should ' + co.name + '’s ' + key + ' be? Say it like "… to 3 Cr".';
      const numOf = (t) => {
        const mm = t.toLowerCase().match(/(?:₹|rs\.?\s?)?\s*([\d][\d.,]*)\s*(cr|crore|crores|l|lakh|lakhs|lac|%|x)?/);
        if (!mm) return null;
        let v = parseFloat(mm[1].replace(/,/g, ''));
        if (/^l|lac/.test(mm[2] || '')) v = v / 100;
        return v;
      };
      const fo = { ...((app.state.fieldOv || {})[co.id] || {}) };
      let msg = '';
      const paid = co.deployed != null ? co.deployed : co.committed;
      if (key === 'reserve') {
        const v = numOf(valRaw);
        if (v == null) return 'I need an amount, e.g. "to 2 Cr".';
        const R2 = { ...app.state.reserves };
        const old = R2[co.id];
        if (v > 0) R2[co.id] = v;
        else delete R2[co.id];
        app.setState({ reserves: R2, view: 'co', fund: co.f, co: co.id });
        return 'Changed ' + co.name + ' (' + fundName(co.f) + ') follow-on reserve: ' + (old ? cr(old) : 'none') + ' → ' + (v > 0 ? cr(v) : 'none') + '.';
      }
      if (key === 'date') {
        const mon = { jan: 1, feb: 2, mar: 3, apr: 4, may: 5, jun: 6, jul: 7, aug: 8, sep: 9, oct: 10, nov: 11, dec: 12 };
        const lv = valRaw.toLowerCase();
        let y = (lv.match(/(20\d\d)/) || [])[1];
        let mo = null;
        const mm3 = lv.match(/(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)/);
        if (mm3) mo = mon[mm3[1]];
        else {
          const nm = lv.match(/(?:^|\D)(\d{1,2})[\/-](20\d\d)|(20\d\d)-(\d{1,2})/);
          if (nm) mo = parseInt(nm[1] || nm[4], 10);
        }
        if (!y || !mo) return 'Say the month and year, e.g. "to March 2023".';
        const v = y + '-' + String(mo).padStart(2, '0');
        const old = (app.state.dates || {})[co.id];
        app.setState({ dates: { ...app.state.dates, [co.id]: v }, view: 'co', fund: co.f, co: co.id });
        return 'Changed ' + co.name + ' (' + fundName(co.f) + ') investment date: ' + (old ? fmtDate(old) : 'none') + ' → ' + fmtDate(v) + '. IRR is updated.';
      }
      if (['invested', 'disbursed', 'earmark', 'holding', 'moic'].includes(key)) {
        const v = numOf(valRaw);
        if (v == null) return 'I need a number for ' + key + ', e.g. "to 3 Cr".';
        if (key === 'invested') {
          const wasFull = co.disb != null && co.committed != null && Math.abs(co.disb - co.committed) < 0.005;
          const atCost = co.moic === 1 || co.moic == null;
          fo.committed = v;
          fo.disb = wasFull ? v : co.disb;
          if (co.deployed != null && wasFull) fo.deployed = v;
          if (atCost && co.holding != null && co.status !== 'Written off') {
            fo.holding = v;
            fo.moic = 1;
          } else if (co.holding) fo.moic = co.holding / v;
          msg =
            'Changed ' +
            co.name +
            ' (' +
            fundName(co.f) +
            ') invested amount: ' +
            cr(co.committed) +
            ' → ' +
            cr(v) +
            '.' +
            (wasFull
              ? ' Disbursed moves with it, so nothing is pending.'
              : ' Disbursed stays at ' + cr(co.disb) + ', so ' + cr(Math.max(0, v - (co.disb || 0))) + ' is pending.') +
            (atCost
              ? ' It is held at cost, so holding value is now ' + cr(v) + '.'
              : ' Holding value stays ' + cr(co.holding) + ', so MOIC is now ' + (co.holding / v).toFixed(2) + 'x.');
        } else if (key === 'disbursed') {
          if (co.committed != null && v > co.committed)
            return 'Disbursed (' + cr(v) + ') can’t be more than ' + co.name + '’s commitment (' + cr(co.committed) + ').';
          fo.disb = v;
          msg =
            'Changed ' +
            co.name +
            ' (' +
            fundName(co.f) +
            ') disbursed: ' +
            (co.disb == null ? 'not reported' : cr(co.disb)) +
            ' → ' +
            cr(v) +
            '. Pending is now ' +
            cr(Math.max(0, (co.committed || 0) - v)) +
            '.';
        } else if (key === 'earmark') {
          fo.earmark = v;
          msg = 'Changed ' + co.name + ' earmark: ' + cr(co.earmark) + ' → ' + cr(v) + '.';
        } else if (key === 'holding') {
          fo.holding = v;
          if (paid) fo.moic = v / paid;
          if (paid && co.status !== 'Written off')
            fo.status =
              v / paid > 1.005 ? 'Marked up' : v / paid < 0.995 ? 'Marked down' : ['Marked up', 'Marked down'].includes(co.status) ? 'Held at cost' : co.status;
          msg =
            'Changed ' +
            co.name +
            ' (' +
            fundName(co.f) +
            ') holding value: ' +
            cr(co.holding) +
            ' → ' +
            cr(v) +
            (paid ? '. MOIC is now ' + (v / paid).toFixed(2) + 'x and status is ' + (fo.status || co.status) + '.' : '.');
        } else if (key === 'moic') {
          fo.moic = v;
          if (paid) fo.holding = v * paid;
          msg =
            'Changed ' +
            co.name +
            ' MOIC: ' +
            (co.moic == null ? 'N/A' : co.moic.toFixed(2) + 'x') +
            ' → ' +
            v.toFixed(2) +
            'x' +
            (paid ? ', so holding value is now ' + cr(v * paid) + '.' : '.');
        }
      } else if (key === 'stake') {
        const v = numOf(valRaw);
        if (v == null) return 'I need a percentage for the stake, e.g. "to 4.5%".';
        fo.stake = v.toFixed(2) + '%';
        msg = 'Changed ' + co.name + ' (' + fundName(co.f) + ') stake: ' + co.stake + ' → ' + fo.stake + '.';
      } else if (key === 'entry') {
        const v = numOf(valRaw);
        if (v == null) return 'I need a valuation, e.g. "to 80 Cr".';
        const trs = co.tr.map((t) => t.slice());
        const i = trs.findIndex((t) => t[1]);
        const old = i >= 0 ? trs[i][1] : 'none';
        if (i >= 0) trs[i][1] = '₹' + v + ' Cr';
        else if (trs.length) trs[0][1] = '₹' + v + ' Cr';
        else trs.push(['Entry', '₹' + v + ' Cr', cr(co.committed), 'Deployed']);
        fo.tr = trs;
        msg = 'Changed ' + co.name + ' entry valuation: ' + old + ' → ₹' + v + ' Cr.';
      } else if (key === 'current') {
        const v = numOf(valRaw);
        if (v == null) return 'I need a valuation, e.g. "to 400 Cr".';
        fo.current = '₹' + v + ' Cr';
        msg =
          'Changed ' +
          co.name +
          ' current valuation: ' +
          (co.current || 'none') +
          ' → ₹' +
          v +
          ' Cr. Holding value is unchanged; say "change holding value for ' +
          co.name +
          ' to …" to re-mark it.';
      } else if (key === 'status') {
        const opts = [
          'Marked up',
          'Held at cost',
          'Marked down',
          'Under review',
          'Monitoring',
          'Written off',
          'Active',
          'Closing',
          'Pending deployment',
          'Partly exited',
          'Exited',
        ];
        const pick =
          opts.find((o) => valRaw.toLowerCase().includes(o.toLowerCase())) ||
          opts.find((o) => o.toLowerCase().split(' ')[0] === valRaw.toLowerCase().split(' ')[0]);
        if (!pick) return 'Status can be: ' + opts.join(', ') + '.';
        fo.status = pick;
        if (pick === 'Written off') {
          fo.holding = 0;
          fo.moic = 0;
        }
        msg = 'Changed ' + co.name + ' status: ' + co.status + ' → ' + pick + '.';
      } else {
        const v = valRaw.replace(/^["“]|["”]$/g, '');
        fo[key] = v;
        msg =
          'Changed ' +
          co.name +
          ' ' +
          { sector: 'sector', site: 'website', desc: 'description', name: 'name', signal: 'key signal' }[key] +
          ': "' +
          (co[key] || '') +
          '" → "' +
          v +
          '".';
      }
      app.setState({ fieldOv: { ...app.state.fieldOv, [co.id]: fo }, view: 'co', fund: co.f, co: co.id });
      return msg;
    }
    // terms
    if (/disburs|commit/.test(low) && /(set|change|update|make|disbursed|committed|commitment)/.test(low) && !/revenue|burn|cash/.test(low)) {
      const cur = (app.state.termsOv || {})[co.id] || { commit: co.committed, disb: co.disb };
      const nd = amt(low, 'disburs\\w*', 'cr');
      const ncm = amt(low, 'commit\\w*', 'cr');
      const commit = ncm != null ? ncm : cur.commit;
      let disb = nd != null ? nd : cur.disb;
      if (commit == null) return co.name + ' has no commitment on file yet. Say the commitment too, e.g. "commitment 4 Cr, disbursed 2 Cr".';
      if (disb != null && disb > commit) return 'Disbursed (' + cr(disb) + ') can’t be more than the commitment (' + cr(commit) + ').';
      if (disb == null) disb = 0;
      app.setState({ termsOv: { ...app.state.termsOv, [co.id]: { commit, disb } }, view: 'co', fund: co.f, co: co.id });
      return co.name + ' (' + fundName(co.f) + '): ' + cr(disb) + ' of ' + cr(commit) + ' disbursed, ' + cr(Math.max(0, commit - disb)) + ' pending.';
    }
    // reminder
    if (/remind|chase|nudge|follow up/.test(low)) {
      app.setState({ reminded: { ...app.state.reminded, [co.id]: true } });
      return 'Reminder sent to ' + co.name + ' asking for their latest numbers.';
    }
    // update with numbers
    const rev = amt(low, 'revenue|sales|arr', 'cr'),
      burn = amt(low, 'burn', 'l'),
      cash = amt(low, 'cash|bank|runway cash', 'cr');
    const hm = low.match(/(?:headcount|team(?: size)?|employees|people)[^\d]{0,12}(\d+)|(\d+)\s*(?:people|employees|fte)/);
    const head = hm ? hm[1] || hm[2] : null;
    const val = amt(low, 'valuation|valued|raised at|round at|round of|marked at|mark at|priced at|post-money|post money', 'cr');
    if (rev != null || burn != null || cash != null || head != null || val != null) {
      const per = /q1/.test(low) ? 'Q1 FY27' : /q3/.test(low) ? 'Q3 FY27' : 'Q2 FY27';
      const U2 = {
        ...blankUpd(),
        period: per,
        rev: rev != null ? String(+rev.toFixed(2)) : '',
        burn: burn != null ? String(+burn.toFixed(1)) : '',
        cash: cash != null ? String(+cash.toFixed(2)) : '',
        head: head || '',
        val: val != null ? String(val) : '',
        note: 'Entered from the assistant: "' + raw + '"',
      };
      applyUpdate(co.id, U2, true);
      app.setState({ view: 'co', fund: co.f, co: co.id });
      const bits = [
        rev != null ? 'revenue ₹' + U2.rev + ' Cr' : '',
        burn != null ? 'burn ₹' + U2.burn + ' L a month' : '',
        cash != null ? 'cash ₹' + U2.cash + ' Cr' : '',
        head ? 'headcount ' + head : '',
        val != null ? 'round at ₹' + val + ' Cr' : '',
      ].filter(Boolean);
      const rw = cash != null && burn ? (cash * 100) / burn : null;
      const askConfirm =
        val != null && !baseVal(co)
          ? ' ' +
            co.name +
            ' was already marked above cost with no current valuation on file, so the round is recorded and the holding value is left for you to confirm.'
          : '';
      return (
        'Logged ' +
        per +
        ' for ' +
        co.name +
        ': ' +
        bits.join(', ') +
        '.' +
        askConfirm +
        (rw != null ? ' Runway is about ' + rw.toFixed(1) + ' months' + (rw < 6 ? ', which is under six months, so it is now flagged.' : '.') : '') +
        ' The company page is open.'
      );
    }
    // open company
    app.setState({ view: 'co', fund: co.f, co: co.id });
    return 'Opened ' + co.name + ' in ' + fundName(co.f) + '.';
  };
  const botLog = S.botLog || [];
  const botMsgs = botLog.map((m) => ({
    text: m.text,
    style:
      m.who === 'you'
        ? 'align-self:flex-end;max-width:85%;background:#121722;color:#FFFFFF;border-radius:12px 12px 2px 12px;padding:8px 12px;font-size:13px;line-height:1.5'
        : 'align-self:flex-start;max-width:88%;background:#FFFFFF;border:1px solid #E3E6EB;border-radius:12px 12px 12px 2px;padding:8px 12px;font-size:13px;line-height:1.5;color:#2A3140',
  }));
  const botRun = (t) => {
    const before = {
      dates: app.state.dates,
      reserves: app.state.reserves,
      fieldOv: app.state.fieldOv,
      termsOv: app.state.termsOv,
      markOv: app.state.markOv,
      updates: app.state.updates,
      added: app.state.added,
      reminded: app.state.reminded,
    };
    let reply;
    try {
      reply = runCommand(t);
    } catch (err) {
      reply = 'Something went wrong reading that.';
    }
    if (/^(Changed|Logged|Added|Written off|Reminder)/.test(reply) || / disbursed, /.test(reply))
      app.setState({ botHist: (app.state.botHist || []).concat([{ snap: before, what: reply.split('. ')[0].replace(/\.$/, '') + '.' }]).slice(-20) });
    return reply;
  };
  const sendBot = (txt) => {
    const t = (txt || '').trim();
    if (!t) return;
    const lowT = t.toLowerCase();
    const isQ = /\?$|^(what|which|how|why|who|when|is|are|does|do|can|should|compare|summar|explain|tell me|list)\b/.test(lowT);
    const ruleOnly = /^(help|undo|revert|commands)\b/.test(lowT);
    if (!ruleOnly) {
      if (isQ) {
        app.askAI(t);
        return;
      }
      const r = botRun(t);
      const sure =
        /^(Changed|Logged|Added|Written off|Reminder|Undone|Showing|Opened the|Back on|.* disbursed, )/.test(r) ||
        (/^Opened /.test(r) && t.split(/\s+/).length <= 4);
      if (!sure && app.aiAvailable()) {
        app.askAI(t);
        return;
      }
      app.setState({
        botLog: (app.state.botLog || []).concat([
          { who: 'you', text: t },
          { who: 'bot', text: r },
        ]),
        botIn: '',
      });
      return;
    }
    let reply;
    const before = {
      dates: app.state.dates,
      reserves: app.state.reserves,
      fieldOv: app.state.fieldOv,
      termsOv: app.state.termsOv,
      markOv: app.state.markOv,
      updates: app.state.updates,
      added: app.state.added,
      reminded: app.state.reminded,
    };
    let changed = false;
    try {
      reply = runCommand(t);
      changed = /^(Changed|Logged|Added|Written off|Reminder|Set|.* disbursed,)/.test(reply) || / disbursed, /.test(reply);
    } catch (err) {
      reply = 'Something went wrong reading that. Try rephrasing, or type "help".';
    }
    if (changed && !/^Undone/.test(reply))
      app.setState({ botHist: (app.state.botHist || []).concat([{ snap: before, what: reply.split('. ')[0].replace(/\.$/, '') + '.' }]).slice(-20) });
    app.setState({
      botLog: (app.state.botLog || []).concat([
        { who: 'you', text: t },
        { who: 'bot', text: reply },
      ]),
      botIn: '',
    });
  };
  const botIdeas = [
    'Change the invested amount for Harvestgrid in Fund 1 to 3 Cr',
    'Hushrotor: revenue ₹2 Cr, burn 40 L, cash ₹5 Cr, 24 people',
    'Set disbursed for Toyshelf to 1.2 Cr',
    'Show pending in Fund I',
    'Remind Parcelo',
    'Help',
  ].map((t) => ({ label: t, pick: () => app.setState({ botIn: t }) }));

  return {
    fr,
    rs,
    datesV,
    botRun,
    botOpen: !!S.botOpen,
    botClosed: !S.botOpen,
    botLabel: S.botOpen ? 'Close the assistant' : 'Open the assistant',
    botExpanded: S.botOpen ? 'true' : 'false',
    toggleBot: () => app.setState({ botOpen: !app.state.botOpen }),
    botMsgs,
    noBot: botMsgs.length === 0,
    botIdeas,
    botIn: S.botIn || '',
    setBotIn: (e) => app.setState({ botIn: e.target.value }),
    sendBotForm: (e) => {
      e.preventDefault();
      sendBot(app.state.botIn);
    },
    botBtnStyle: `position:fixed;right:28px;bottom:28px;z-index:25;width:60px;height:60px;border-radius:30px;border:none;background:${brand};color:${onBrand};box-shadow:0 8px 24px rgba(18,23,34,0.28);display:flex;align-items:center;justify-content:center;cursor:pointer`,
    brand,
    onBrand,
    headFont,
    showPowered,
    navTop: nav.slice(0, 2),
    navBottom: nav.slice(2),
    fundNav,
    roles,
    fund,
    fundChips,
    toast: S.toast,
    hasToast: !!S.toast,
    firm: S.firm,
    logo: S.logo || '',
    hasLogo: !!S.logo,
    noLogo: !S.logo,
    isDash: S.view === 'dash',
    isPf: S.view === 'pf',
    isCo: S.view === 'co',
    isInbox: S.view === 'inbox',
    isLP: S.view === 'lp',
    isBrand: S.view === 'brand',
    greeting: S.role === 'gp' ? 'Larkspur Fund I and Fund II · Q1 FY 26-27 updates · all figures INR Cr' : 'Associate view · start with the inbox',
    goPf: go('pf'),
    goLP: go('lp'),
    goInbox: go('inbox'),
    firmCommitted: cr(firmC),
    firmHolding: cr(firmH),
    firmMult: (firmH / firmC).toFixed(2) + 'x',
    firmFundsNote: '2 funds · per LP updates',
    firmCos: String(uniq),
    firmCosNote: all.length - uniq + ' held by both funds (' + [...new Set(all.filter((c) => c.also).map((c) => c.name))].join(', ') + ')',
    fundCards,
    attention,
    fs,
    ft,
    fundChecks,
    rows,
    noRows: rows.length === 0,
    filters,
    co,
    addFund: () => app.say('Add a fund: name, corpus, vintage and its LP list. Each fund keeps its own report.'),
    saveNote: () => app.say('Note saved for the team. It stays internal.'),
    inboxCount: String(inboxCount),
    inboxEmpty: inboxCount === 0,
    inboxHas: inboxCount > 0,
    inboxEmail: S.firm.toLowerCase().replace(/[^a-z0-9]+/g, '') + '@portfolio',
    items,
    sel,
    confirmSel,
    openSelFund: () => selItem && app.setState({ view: 'pf', fund: selItem.fund, filter: 'all' }),
    snooze: () => app.say('Snoozed for 7 days'),
    inboxTabs,
    inboxFunds,
    curPeriod: CUR,
    queueHead: S.inboxTab === 'missing' ? list.length + ' startups whose data hasn’t been uploaded' : list.length + ' files waiting for review',
    inboxSub: 'All funds · ' + missingCos.length + ' startups waiting on data · ' + fileItems.length + ' files to review',
    emptyTitle: S.inboxTab === 'missing' ? 'All startup data is in' : 'No files waiting',
    emptyText: S.inboxTab === 'missing' ? 'Nothing is missing for this period.' : 'Uploaded files show up here for review.',
    remindAll: () => {
      const r = { ...S.reminded };
      missingCos.forEach((m) => {
        r[m.id] = true;
      });
      app.setState({ reminded: r });
      app.say('Reminders sent to ' + missingCos.length + ' startups');
    },
    sendRemind: () => {
      if (!selItem || selItem.kind !== 'missing') return;
      app.setState({ reminded: { ...S.reminded, [selItem.coId]: true } });
      app.say('Reminder sent to ' + selItem.co);
    },
    selAddUpd: () => selItem && app.setState({ updOpen: true, updId: selItem.coId, updPick: false, uf: blankUpd() }),
    selOpenCo: () => selItem && openCo(selItem.coId)(),
    termsEdit: S.termsEdit,
    tf: S.tf,
    termsBtn: S.termsEdit ? 'Close' : 'Edit terms',
    toggleTerms: () =>
      app.setState({
        termsEdit: !app.state.termsEdit,
        tf: { commit: c.committed == null ? '' : String(+c.committed.toFixed(2)), disb: c.disb == null ? '' : String(+c.disb.toFixed(2)) },
      }),
    setTCommit: (e) => app.setState({ tf: { ...app.state.tf, commit: e.target.value } }),
    setTDisb: (e) => app.setState({ tf: { ...app.state.tf, disb: e.target.value } }),
    tfPending:
      nz(S.tf.commit) && nz(S.tf.disb)
        ? parseFloat(S.tf.disb) > parseFloat(S.tf.commit)
          ? 'Disbursed is more than the commitment'
          : cr(parseFloat(S.tf.commit) - parseFloat(S.tf.disb))
        : 'Enter both amounts',
    saveTerms: (e) => {
      e.preventDefault();
      const T = app.state.tf;
      if (!(nz(T.commit) && nz(T.disb))) {
        app.say('Enter both the commitment and the disbursed amount');
        return;
      }
      const cm = parseFloat(T.commit),
        db = parseFloat(T.disb);
      if (db > cm) {
        app.say('Disbursed can’t be more than the commitment');
        return;
      }
      app.setState({ termsOv: { ...app.state.termsOv, [c.id]: { commit: cm, disb: db } }, termsEdit: false });
      app.say('Terms saved for ' + c.name + ': ' + cr(db) + ' of ' + cr(cm) + ' disbursed.');
    },
    openUpdCo: () => app.setState({ updOpen: true, updId: c.id, updPick: false, uf: blankUpd() }),
    openUpdAny: () => app.setState({ updOpen: true, updId: '', updPick: true, uf: blankUpd() }),
    closeUpd: () => app.setState({ updOpen: false }),
    updOpen: S.updOpen,
    updPick: S.updPick,
    updId: S.updId,
    uf: U,
    publishUpd,
    updTitle: uc ? 'Add update · ' + uc.name : 'Add update',
    setUpdCo: (e) => app.setState({ updId: e.target.value }),
    updOptions: all.filter((x) => x.status !== 'Written off').map((x) => ({ id: x.id, label: x.name + ' · ' + fundName(x.f) })),
    updPeriods: [
      ['Q1 FY27', 'Q1 FY27 · Apr-Jun'],
      ['Q2 FY27', 'Q2 FY27 · Jul-Sep'],
      ['Q3 FY27', 'Q3 FY27 · Oct-Dec'],
    ].map(([v, label]) => ({
      label,
      on: U.period === v ? 'true' : 'false',
      pick: () => app.setState({ uf: { ...app.state.uf, period: v } }),
      style: chip(U.period === v),
    })),
    updProfileTxt: uc ? (uc.profile === 'milestone' ? 'Milestones (pre-revenue)' : 'Revenue and growth') : 'Choose a startup',
    updIsMile: !!(uc && uc.profile === 'milestone'),
    updMiles,
    updHl,
    updChecks,
    updRevLabel: uc && uc.profile === 'milestone' ? 'Revenue, if any' : 'Revenue in period',
    updFilesTxt: U.files.length ? U.files.map((f) => f.name + ' (' + f.size + ')').join(', ') : 'No file yet. You can publish with typed numbers only.',
    setUpdFiles: (e) => {
      const fl = Array.from(e.target.files || []).map((f) => ({
        name: f.name,
        size: f.size > 1048576 ? (f.size / 1048576).toFixed(1) + ' MB' : Math.max(1, Math.round(f.size / 1024)) + ' KB',
      }));
      app.setState({ uf: { ...app.state.uf, files: app.state.uf.files.concat(fl) } });
    },
    setURev: setU('rev'),
    setUBurn: setU('burn'),
    setUCash: setU('cash'),
    setUHead: setU('head'),
    setUVal: setU('val'),
    setUNote: setU('note'),
    setUNewMile: setU('newMile'),
    updRunwayTxt: runway != null ? 'Runway: about ' + runway.toFixed(1) + ' months (cash ÷ monthly burn).' : 'Add cash and monthly burn to see runway.',
    updShareTxt: uc && sharedIds(uc.id).length > 1 ? 'Also held by the other fund. The update applies to both.' : '',
    firmRecv: String(missingCos.length),
    firmRecvNote: missingCos.map((m) => m.name).join(', ') || 'All data is in',
    reportPages: String(onePagers.length + 2),
    sectorMix,
    snapCards,
    onePagers,
    lpWarn: (missingN ? missingN + ' company left out: no figures in the update. ' : '') + fundChecksRaw.length + ' checks are still open for this fund.',
    exportPdf: () => app.say('PDF export is not connected in this prototype'),
    exportSlides: () => app.say('Slide export is not connected in this prototype'),
    addKinds,
    curBoxes,
    noBoxes: curBoxes.length === 0,
    chatMsgs,
    noChat: chatMsgs.length === 0,
    chatIdeas,
    chatIn: S.chatIn,
    setChatIn: (e) => app.setState({ chatIn: e.target.value }),
    sendChat: (e) => {
      e.preventDefault();
      sendText(app.state.chatIn);
    },
    cov,
    snp,
    thumbs,
    slideNo: String(SI + 1),
    slideTotal: String(slideTotal),
    slideTitle: thumbBase[SI][1],
    atFirst: SI === 0,
    atLast: SI === slideTotal - 1,
    prevStyle: navBtn(SI === 0),
    nextStyle: navBtn(SI === slideTotal - 1),
    prevSlide: () => SI > 0 && app.setState({ slide: SI - 1, edSlide: null }),
    nextSlide: () => SI < slideTotal - 1 && app.setState({ slide: SI + 1, edSlide: null }),
    editMode: S.editMode,
    editModeLabel: S.editMode ? 'Done editing' : 'Edit slides',
    editModeBtnStyle: S.editMode
      ? 'min-height:44px;padding:0 16px;border:2px solid ' +
        brand +
        ';background:#FFFFFF;border-radius:8px;font:inherit;font-size:14px;font-weight:600;color:#121722;cursor:pointer'
      : 'min-height:44px;padding:0 16px;border:1px solid #D5DAE1;background:#FFFFFF;border-radius:8px;font:inherit;font-size:14px;color:#121722;cursor:pointer',
    toggleEditMode: () => app.setState({ editMode: !app.state.editMode, edSlide: null }),
    closeEd: () => app.setState({ edSlide: null }),
    resetAllEd: () => {
      const allR = { ...app.state.rep };
      delete allR[app.state.fund];
      app.setState({ rep: allR, edSlide: null });
      app.say('All edits to the ' + fund.reportName + ' report were reset');
    },
    editedNote: Object.keys(RP).length ? Object.keys(RP).length + ' slide' + (Object.keys(RP).length > 1 ? 's' : '') + ' edited so far.' : 'No edits yet.',
    posOpen: S.posOpen,
    posFormLabel: S.posOpen ? 'Close' : '+ Add purchase',
    togglePosForm: () => app.setState({ posOpen: !app.state.posOpen, pf: blankPf() }),
    pf: P,
    submitPos,
    pfTypes: [
      ['Follow-on', 'Follow-on'],
      ['Secondary', 'Secondary'],
      ['Earmark', 'Earmark'],
    ].map(([v, label]) => ({
      label,
      on: P.type === v ? 'true' : 'false',
      pick: () => app.setState({ pf: { ...app.state.pf, type: v, state: v === 'Earmark' ? 'Earmarked' : 'Deployed' } }),
      style: chip(P.type === v),
    })),
    pfStates: [
      ['Deployed', 'Deployed'],
      ['Earmarked', 'Earmarked'],
    ].map(([v, label]) => ({
      label,
      on: P.state === v ? 'true' : 'false',
      pick: () => app.setState({ pf: { ...app.state.pf, state: v } }),
      style: chip(P.state === v),
    })),
    pfPreview:
      parseFloat(P.amt) > 0
        ? P.state === 'Deployed'
          ? 'Adds ' +
            cr(parseFloat(P.amt)) +
            ' to committed and holding value at cost' +
            (parseFloat(P.val) > 0 ? ', buying about ' + ((parseFloat(P.amt) / parseFloat(P.val)) * 100).toFixed(2) + '% at that price.' : '.') +
            (P.type === 'Secondary' ? ' Paid to sellers, so the company’s cash does not change.' : '')
          : 'Adds ' + cr(parseFloat(P.amt)) + ' to committed only. Earmarks carry no stake or holding value until deployed.'
        : 'Enter an amount to see how it changes the position.',
    setPfAmt: (e) => app.setState({ pf: { ...app.state.pf, amt: e.target.value } }),
    setPfVal: (e) => app.setState({ pf: { ...app.state.pf, val: e.target.value } }),
    setPfDate: (e) => app.setState({ pf: { ...app.state.pf, date: e.target.value } }),
    onFile: (e) => app.takeFile(e.target.files && e.target.files[0]),
    onDrop: (e) => {
      e.preventDefault();
      app.setState({ drag: false });
      app.takeFile(e.dataTransfer.files && e.dataTransfer.files[0]);
    },
    onDragOver: (e) => {
      e.preventDefault();
      if (!app.state.drag) app.setState({ drag: true });
    },
    onDragLeave: () => app.setState({ drag: false }),
    dropStyle: `position:relative;min-height:240px;box-sizing:border-box;border:2px dashed ${S.drag ? brand : '#C3CAD4'};border-radius:12px;background:${S.drag ? '#EEF1F5' : '#FFFFFF'};display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;padding:28px;text-align:center`,
    dropTitle: S.reading ? 'Reading your logo…' : S.logo ? 'Logo uploaded' : 'Drop your logo here',
    dropButton: S.logo ? 'Replace logo' : 'Choose a file',
    samples,
    setFirm: (e) => app.setState({ firm: e.target.value }),
    setupTitle: doneLogo ? 'Your brand is set up' : 'What happens with your logo',
    steps,
    hasPalette: S.palette.length > 0 && !S.reading,
    paletteChips: S.palette.map((hex) => ({
      hex,
      role: hex === brand ? 'Primary' : '',
      style: `width:40px;height:40px;border-radius:8px;background:${hex};border:1px solid rgba(0,0,0,0.08)`,
    })),
    swatches,
    fonts,
    plans,
    check: passes ? `White text passes contrast (${white}:1)` : `White text fails (${white}:1), so dark text is used instead (${dark}:1)`,
    checkStyle: `font-size:13px;font-weight:600;color:${passes ? '#1F6B47' : '#8A5300'}`,
    poweredLocked: S.plan === 'starter',
    togglePowered: () => app.setState({ powered: !S.powered }),
    poweredLabelStyle: `display:flex;align-items:center;gap:10px;min-height:44px;font-size:14px;color:${S.plan === 'starter' ? '#5B6474' : '#121722'}`,
    poweredHint: S.plan === 'starter' ? 'Locked on Starter. Switch to Growth to remove it.' : 'Growth plan: you can turn the footer off.',
    addOpen: S.addOpen,
    openAdd: () => app.setState({ addOpen: true, nameError: false, form: blankForm(S.fund) }),
    closeAdd: () => app.setState({ addOpen: false }),
    form: F,
    nameError: S.nameError,
    submitAdd,
    setName: setF('name'),
    setSector: setF('sector'),
    setInv: setF('inv'),
    setPost: setF('post'),
    setDate: setF('date'),
    setEmail: setF('email'),
    setDisb: setF('disb'),
    formFunds: opt(
      'fund',
      fundsAll.map((x) => [x.id, x.reportName]),
    ),
    formProfiles: opt('profile', [
      ['revenue', 'Revenue and growth'],
      ['milestone', 'Milestones (pre-revenue)'],
    ]),
    formProfileHint: F.profile === 'milestone' ? 'Tracks milestones and runway instead of revenue.' : 'Tracks revenue, growth and margins.',
    formOwnLine:
      parseFloat(F.inv) > 0 && parseFloat(F.post) > 0
        ? 'Stake at entry: ' +
          ((parseFloat(F.inv) / parseFloat(F.post)) * 100).toFixed(2) +
          '%. Follow-ons, secondaries and earmarks are added later from the company page.'
        : 'Follow-ons, secondaries and earmarks are added later from the company page.',
    formFundName: fundsAll.find((x) => x.id === F.fund).reportName,
  };
}
