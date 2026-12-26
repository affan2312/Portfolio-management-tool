import { CHECKS, COMPANIES, FUNDS } from '../data/portfolio.js';
import { cr } from './format.js';

const OK = 'padding:11px 12px;font-size:13px;color:#1F6B47';
const WARN = 'padding:11px 12px;font-size:13px;color:#8A5300;font-weight:600';
const add = (rows, k) => rows.reduce((t, r) => t + (r[k] || 0), 0);

// One "file to review" per fund, with the totals reconciled against its companies.
export function buildReportItems() {
  return FUNDS.map((f) => {
    const cos = COMPANIES.filter((c) => c.f === f.id);
    const pages = cos.filter((c) => !c.missing);
    const missing = cos
      .filter((c) => c.missing)
      .map((c) => c.name)
      .join(', ');
    const checks = CHECKS.filter((k) => k.funds.includes(f.id)).length;
    const total = (label, reported, sum) => {
      const gap = reported - sum;
      const ok = Math.abs(gap) < 0.02;
      return [label, cr(sum), 'Sum of company pages', ok ? 'Matches snapshot' : cr(gap) + ' short of ' + cr(reported), ok ? OK : WARN];
    };
    const mult = (f.reportHolding / f.reportCommitted).toFixed(2) + 'x';
    return {
      id: 'report-' + f.id,
      fund: f.id,
      co: f.reportName,
      what: 'Q1 FY 26-27 LP update',
      when: 'Today',
      tone: 'warn',
      tag: missing ? '1 company missing' : 'Read · ' + checks + ' checks',
      source: 'Sample file · ' + (pages.length + 2) + ' pages',
      summary:
        pages.length +
        ' company pages and the portfolio snapshot. ' +
        (missing ? missing + ' is in the sector mix but has no page, so the totals come up short. ' : 'Every total reconciles to the snapshot. ') +
        checks +
        ' items need a look before this goes to LPs.',
      rows: [
        ['Companies found', pages.length + ' of ' + cos.length, 'Sector mix · p.2', missing ? missing + ' has no page' : 'Matches', missing ? WARN : OK],
        total('Committed', f.reportCommitted, add(pages, 'committed')),
        total('Holding value', f.reportHolding, add(pages, 'holding')),
        ['Value appreciation', mult, 'Snapshot · p.2', 'Holding ÷ committed', OK],
        ['Checks raised', String(checks), 'See fund page', 'Review', WARN],
      ],
      done: f.reportName + ' published to the dashboard',
    };
  });
}
