import { css } from '../lib/css.js';

// One fund: returns, reserves, terms, company table and checks.
export default function FundPage({ vm }) {
  return (
    <>
      <header style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-end', justifyContent: 'space-between', gap: '16px' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
          <span style={{ fontSize: '13px', color: '#5B6474' }}>Portfolio · Q1 FY 26-27 update · all figures INR Cr</span>
          <h1 style={{ margin: 0, fontFamily: vm.headFont, fontSize: '30px', fontWeight: 700 }}>{vm.fund.name}</h1>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
          <button onClick={vm.goLP} className="btn">
            {vm.fund.name} LP report
          </button>
          <button
            onClick={vm.openAdd}
            style={{
              minHeight: '44px',
              padding: '0 18px',
              border: 'none',
              borderRadius: '8px',
              background: vm.brand,
              color: vm.onBrand,
              font: 'inherit',
              fontSize: '14px',
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            + Add company
          </button>
        </div>
      </header>
      <section aria-label="Fund figures" style={{ display: 'grid', gridTemplateColumns: 'repeat(5,minmax(0,1fr))', gap: '12px' }}>
        <div className="panel" style={{ padding: '18px 20px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <span style={{ fontSize: '13px', color: '#5B6474' }}>Committed</span>
          <span className="num" style={{ fontSize: '26px' }}>
            {vm.fs.committed}
          </span>
          <span style={{ fontSize: '12px', color: '#5B6474' }}>{vm.fs.committedNote}</span>
        </div>
        <div className="panel" style={{ padding: '18px 20px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <span style={{ fontSize: '13px', color: '#5B6474' }}>Holding value</span>
          <span className="num" style={{ fontSize: '26px' }}>
            {vm.fs.holding}
          </span>
          <span style={{ fontSize: '12px', color: '#5B6474' }}>{vm.fs.holdingNote}</span>
        </div>
        <div className="panel" style={{ padding: '18px 20px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <span style={{ fontSize: '13px', color: '#5B6474' }}>Value appreciation</span>
          <span className="num" style={{ fontSize: '26px', color: '#0B7A4B' }}>
            {vm.fs.mult}
          </span>
          <span style={{ fontSize: '12px', color: '#5B6474' }}>holding ÷ committed</span>
        </div>
        <div className="panel" style={{ padding: '18px 20px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <span style={{ fontSize: '13px', color: '#5B6474' }}>Marked up</span>
          <span className="num" style={{ fontSize: '26px' }}>
            {vm.fs.up}
          </span>
          <span style={{ fontSize: '12px', color: '#5B6474' }}>{vm.fs.upNote}</span>
        </div>
        <div className="panel" style={{ padding: '18px 20px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <span style={{ fontSize: '13px', color: '#5B6474' }}>Open checks</span>
          <span className="num" style={{ fontSize: '26px', color: '#8A5300' }}>
            {vm.fs.flags}
          </span>
          <span style={{ fontSize: '12px', color: '#5B6474' }}>to review before LPs see it</span>
        </div>
      </section>
      <section aria-labelledby="ret" style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: '12px' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
            <h2 id="ret" style={{ margin: 0, fontFamily: vm.headFont, fontSize: '16px', fontWeight: 700 }}>
              Fund returns
            </h2>
            <span style={{ fontSize: '13px', color: '#5B6474' }}>{vm.fund.name} · gross, as of today</span>
          </div>
          <button onClick={vm.fr.openDates} className="btn">
            {vm.fr.datesBtn}
          </button>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,minmax(0,1fr))', gap: '12px' }}>
          <div className="panel" style={{ padding: '18px 20px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <span style={{ fontSize: '13px', color: '#5B6474' }}>TVPI</span>
            <span className="num" style={{ fontSize: '26px' }}>
              {vm.fr.tvpi}
            </span>
            <span style={{ fontSize: '12px', color: '#5B6474' }}>{vm.fr.tvpiNote}</span>
          </div>
          <div className="panel" style={{ padding: '18px 20px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <span style={{ fontSize: '13px', color: '#5B6474' }}>DPI</span>
            <span className="num" style={{ fontSize: '26px' }}>
              {vm.fr.dpi}
            </span>
            <span style={{ fontSize: '12px', color: '#5B6474' }}>{vm.fr.dpiNote}</span>
          </div>
          <div className="panel" style={{ padding: '18px 20px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <span style={{ fontSize: '13px', color: '#5B6474' }}>RVPI</span>
            <span className="num" style={{ fontSize: '26px' }}>
              {vm.fr.rvpi}
            </span>
            <span style={{ fontSize: '12px', color: '#5B6474' }}>{vm.fr.rvpiNote}</span>
          </div>
          <div className="panel" style={{ padding: '18px 20px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <span style={{ fontSize: '13px', color: '#5B6474' }}>IRR</span>
            <span className="num" style={css(vm.fr.irrStyle)}>
              {vm.fr.irr}
            </span>
            <span style={{ fontSize: '12px', color: '#5B6474' }}>{vm.fr.irrNote}</span>
          </div>
        </div>
        <span style={{ fontSize: '12px', color: '#5B6474', lineHeight: 1.5 }}>{vm.fr.note}</span>
      </section>
      <section aria-labelledby="res" className="panel" style={{ padding: '18px 24px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
            <h2 id="res" style={{ margin: 0, fontFamily: vm.headFont, fontSize: '16px', fontWeight: 700 }}>
              Reserves
            </h2>
            <span style={{ fontSize: '13px', color: '#5B6474' }}>How much of the fund is spoken for, and what is left for new bets</span>
          </div>
          <button onClick={vm.rs.toggle} aria-pressed={vm.rs.editing} className="btn">
            {vm.rs.editBtn}
          </button>
        </div>
        <div style={{ display: 'flex', alignItems: 'flex-end', gap: '36px', flexWrap: 'wrap' }}>
          <form onSubmit={vm.rs.saveSize} style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
            <label htmlFor="fsize" style={{ fontSize: '12px', color: '#5B6474' }}>
              Fund size (₹ Cr)
            </label>
            <div style={{ display: 'flex', gap: '6px' }}>
              <input
                id="fsize"
                className="fld num"
                type="number"
                min="0"
                step="0.01"
                value={vm.rs.sizeVal}
                onChange={vm.rs.setSize}
                placeholder="e.g. 120"
                style={{ width: '120px' }}
              />
              <button type="submit" className="btn">
                Save
              </button>
            </div>
          </form>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
            <span style={{ fontSize: '12px', color: '#5B6474' }}>Committed to companies</span>
            <span className="num" style={{ fontSize: '22px', fontWeight: 600 }}>
              {vm.rs.committed}
            </span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
            <span style={{ fontSize: '12px', color: '#5B6474' }}>Follow-on reserves</span>
            <span className="num" style={{ fontSize: '22px', fontWeight: 600, color: '#8C5A12' }}>
              {vm.rs.reserved}
            </span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
            <span style={{ fontSize: '12px', color: '#5B6474' }}>Left for new investments</span>
            <span className="num" style={css(vm.rs.leftStyle)}>
              {vm.rs.left}
            </span>
          </div>
        </div>
        {vm.rs.hasSize && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <div
              role="img"
              aria-label={`Fund size split: disbursed ${vm.rs.disb}, committed ${vm.rs.committed}, reserves ${vm.rs.reserved}, left ${vm.rs.left}`}
              style={{ display: 'flex', height: '12px', borderRadius: '6px', overflow: 'hidden', background: '#E9ECF0' }}
            >
              <div style={css(vm.rs.bDisb)} />
              <div style={css(vm.rs.bPend)} />
              <div style={css(vm.rs.bRes)} />
            </div>
            <div style={{ display: 'flex', gap: '18px', flexWrap: 'wrap', fontSize: '12px', color: '#3A4250' }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <span style={{ width: '10px', height: '10px', borderRadius: '2px', background: vm.brand }} />
                Disbursed {vm.rs.disb}
              </span>
              <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <span style={{ width: '10px', height: '10px', borderRadius: '2px', background: vm.brand, opacity: 0.45 }} />
                Committed, not yet paid
              </span>
              <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <span style={{ width: '10px', height: '10px', borderRadius: '2px', background: '#B7791F' }} />
                Reserves
              </span>
              <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <span style={{ width: '10px', height: '10px', borderRadius: '2px', background: '#E9ECF0', border: '1px solid #D5DAE1' }} />
                Left
              </span>
            </div>
          </div>
        )}
        <span style={{ fontSize: '12px', color: '#5B6474', lineHeight: 1.5 }}>{vm.rs.note}</span>
      </section>
      <section
        aria-label="Terms of investment across the fund"
        className="panel"
        style={{ padding: '18px 24px', display: 'flex', flexDirection: 'column', gap: '12px' }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '36px' }}>
          <span style={{ fontFamily: vm.headFont, fontSize: '16px', fontWeight: 700, flex: 'none' }}>Terms of investment</span>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
            <span style={{ fontSize: '12px', color: '#5B6474' }}>Committed</span>
            <span className="num" style={{ fontSize: '22px', fontWeight: 600 }}>
              {vm.ft.commit}
            </span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
            <span style={{ fontSize: '12px', color: '#5B6474' }}>Disbursed</span>
            <span className="num" style={{ fontSize: '22px', fontWeight: 600 }}>
              {vm.ft.disb}
            </span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
            <span style={{ fontSize: '12px', color: '#5B6474' }}>Pending</span>
            <span className="num" style={{ fontSize: '22px', fontWeight: 600, color: '#8A5300' }}>
              {vm.ft.pend}
            </span>
          </div>
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <div style={{ height: '8px', borderRadius: '4px', background: '#E9ECF0' }} role="img" aria-label={vm.ft.pct}>
              <div style={css(vm.ft.bar)} />
            </div>
            <span style={{ fontSize: '12px', color: '#5B6474' }}>{vm.ft.pct}</span>
          </div>
          <button onClick={vm.ft.filter} className="btn" style={{ flex: 'none' }}>
            See pending ({vm.ft.n})
          </button>
        </div>
        <span style={{ fontSize: '12px', color: '#5B6474' }}>{vm.ft.note}</span>
      </section>
      <section aria-labelledby="pf" className="panel" style={{ display: 'flex', flexDirection: 'column' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px', flexWrap: 'wrap', padding: '20px 24px' }}>
          <h2 id="pf" style={{ margin: 0, fontFamily: vm.headFont, fontSize: '18px', fontWeight: 700 }}>
            Companies
          </h2>
          <div role="group" aria-label="Filter" style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
            {vm.filters.map((f, i) => (
              <button key={i} onClick={f.pick} aria-pressed={f.on} style={css(f.style)}>
                {f.label}
              </button>
            ))}
          </div>
        </div>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '14px' }}>
          <thead>
            <tr style={{ color: '#5B6474', fontSize: '12px', borderTop: '1px solid #E3E6EB', borderBottom: '1px solid #E3E6EB' }}>
              <th className="th" style={{ paddingLeft: '24px' }}>
                Company
              </th>
              <th className="th">Status</th>
              <th className="th" style={{ textAlign: 'right' }}>
                Committed
              </th>
              <th className="th" style={{ textAlign: 'right' }}>
                Disbursed
              </th>
              <th className="th" style={{ textAlign: 'right' }}>
                Pending
              </th>
              <th className="th" style={{ textAlign: 'right' }}>
                Stake
              </th>
              <th className="th">Entry → current valuation</th>
              <th className="th" style={{ textAlign: 'right' }}>
                Holding
              </th>
              <th className="th" style={{ textAlign: 'right' }}>
                MOIC
              </th>
              <th className="th" style={{ textAlign: 'right' }}>
                Reserve
              </th>
              <th className="th" style={{ paddingRight: '24px' }}>
                Key signal
              </th>
            </tr>
          </thead>
          <tbody>
            {vm.rows.map((r, i) => (
              <tr key={i} className="row" style={{ borderBottom: '1px solid #EEF0F3' }}>
                <td style={{ padding: '12px 12px 12px 24px' }}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                    <button className="lk" onClick={r.open} style={{ fontWeight: 600, color: '#121722', minHeight: '24px' }}>
                      {r.name}
                    </button>
                    <span style={{ fontSize: '12px', color: '#5B6474' }}>{r.sectorLine}</span>
                  </div>
                </td>
                <td style={{ padding: '12px' }}>
                  <span style={css(r.pill)}>{r.status}</span>
                </td>
                <td className="num" style={{ padding: '12px', textAlign: 'right' }}>
                  {r.committedTxt}
                </td>
                <td className="num" style={{ padding: '12px', textAlign: 'right' }}>
                  {r.disbTxt}
                </td>
                <td className="num" style={css(r.pendStyle)}>
                  {r.pendTxt}
                </td>
                <td className="num" style={{ padding: '12px', textAlign: 'right' }}>
                  {r.stake}
                </td>
                <td className="num" style={{ padding: '12px', fontSize: '13px' }}>
                  {r.valLine}
                </td>
                <td className="num" style={{ padding: '12px', textAlign: 'right' }}>
                  {r.holdingTxt}
                </td>
                <td className="num" style={css(r.moicStyle)}>
                  {r.moic}
                </td>
                <td className="num" style={css(r.resStyle)}>
                  {vm.rs.editing && (
                    <input
                      className="fld num"
                      type="number"
                      min="0"
                      step="0.01"
                      aria-label={r.resLabel}
                      value={r.resVal}
                      onChange={r.setRes}
                      placeholder="0"
                      style={{ width: '84px', minHeight: '36px', textAlign: 'right' }}
                    />
                  )}
                  {vm.rs.notEditing && <span>{r.resTxt}</span>}
                </td>
                <td style={{ padding: '12px 24px 12px 12px', fontSize: '13px', maxWidth: '210px' }}>
                  <span style={css(r.signalStyle)}>{r.signal}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {vm.noRows && <p style={{ margin: 0, padding: '24px', color: '#5B6474', fontSize: '14px' }}>No companies match this filter.</p>}
      </section>
      <section aria-labelledby="chk" className="panel" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
        <h2 id="chk" style={{ margin: 0, fontFamily: vm.headFont, fontSize: '18px', fontWeight: 700 }}>
          Checks for {vm.fund.name}
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,minmax(0,1fr))', gap: '12px' }}>
          {vm.fundChecks.map((a, i) => (
            <button key={i} onClick={a.open} className="card" style={css(a.style)}>
              <span style={css(a.tagStyle)}>{a.tag}</span>
              <span style={{ fontSize: '14px', lineHeight: 1.5 }}>{a.text}</span>
              <span className="num" style={{ fontSize: '12px', color: '#5B6474' }}>
                {a.src}
              </span>
            </button>
          ))}
        </div>
      </section>
    </>
  );
}
