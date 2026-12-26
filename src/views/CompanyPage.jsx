import { css } from '../lib/css.js';

// One company: updates, milestones, terms, returns, cap table and purchases.
export default function CompanyPage({ vm }) {
  return (
    <>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap', fontSize: '13px', color: '#5B6474' }}>
          <button className="lk" onClick={vm.goPf} style={{ color: '#5B6474', minHeight: '32px' }}>
            Portfolio
          </button>
          <span>/</span>
          <button className="lk" onClick={vm.goPf} style={{ color: '#5B6474', minHeight: '32px' }}>
            {vm.fund.name}
          </button>
          <span>/</span>
          <span style={{ color: '#121722' }}>{vm.co.name}</span>
        </div>
        <div style={{ display: 'flex', gap: '10px' }}>
          <button onClick={vm.openAdd} className="btn">
            + Add company
          </button>
          <button
            onClick={vm.openUpdCo}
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
            Add update
          </button>
        </div>
      </div>
      <div style={{ display: 'flex', gap: '24px', alignItems: 'flex-start' }}>
        <div style={{ flex: '1 1 auto', minWidth: 0, display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <header style={{ display: 'flex', gap: '18px', alignItems: 'center' }}>
            <div
              style={{
                width: '72px',
                height: '72px',
                borderRadius: '14px',
                background: '#121722',
                color: '#FFFFFF',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 800,
                fontSize: '24px',
                flex: 'none',
              }}
            >
              {vm.co.initials}
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
                <h1 style={{ margin: 0, fontFamily: vm.headFont, fontSize: '34px', fontWeight: 800, letterSpacing: '-0.02em' }}>{vm.co.name}</h1>
                <span className="mono" style={{ padding: '4px 12px', border: '1px solid #9CCFB6', borderRadius: '14px', fontSize: '11px', color: '#0B7A4B' }}>
                  {vm.co.sector}
                </span>
                {vm.co.hasAlso && (
                  <span style={{ padding: '3px 10px', borderRadius: '12px', fontSize: '12px', border: '1px solid #D5DAE1', color: '#3A4250' }}>
                    {vm.co.also}
                  </span>
                )}
              </div>
              <span className="num" style={{ fontSize: '13px', color: '#5B6474' }}>
                {vm.co.site} · {vm.fund.name}
              </span>
            </div>
          </header>
          <p style={{ margin: 0, fontSize: '16px', lineHeight: 1.6, color: '#2A3140' }}>{vm.co.desc}</p>
          {vm.co.needsData && (
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '16px',
                border: '1px solid #EFD9B2',
                background: '#FFFBF3',
                borderRadius: '10px',
                padding: '14px 18px',
              }}
            >
              <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                <span style={{ fontSize: '14px', fontWeight: 700, color: '#8A5300' }}>Latest data not uploaded</span>
                <span style={{ fontSize: '13px', color: '#3A4250' }}>{vm.co.needsText}</span>
              </div>
              <button
                onClick={vm.openUpdCo}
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
                  flex: 'none',
                }}
              >
                Add update
              </button>
            </div>
          )}
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '10px' }}>
            <span style={{ fontSize: '13px', color: '#5B6474' }}>Tracked on</span>
            <div role="group" aria-label="Tracking profile" style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
              {vm.co.profileChips.map((pc, i) => (
                <button key={i} onClick={pc.pick} aria-pressed={pc.on} style={css(pc.style)}>
                  {pc.label}
                </button>
              ))}
            </div>
          </div>
          <section className="panel" style={{ padding: '20px 24px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <h2 style={{ margin: 0, fontFamily: vm.headFont, fontSize: '16px', fontWeight: 700 }}>Our read</h2>
            {vm.co.reads.map((rd, i) => (
              <p key={i} style={css(rd.style)}>
                {rd.text}
              </p>
            ))}
          </section>
          {vm.co.hasUpd && (
            <section aria-labelledby="latest" className="panel" style={{ padding: '20px 24px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '12px' }}>
                <h2 id="latest" style={{ margin: 0, fontFamily: vm.headFont, fontSize: '16px', fontWeight: 700 }}>
                  Latest numbers · {vm.co.updPeriod}
                </h2>
                <span style={{ fontSize: '12px', color: '#5B6474' }}>{vm.co.updSource}</span>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5,minmax(0,1fr))', gap: '10px' }}>
                {vm.co.updMetrics.map((m, i) => (
                  <div
                    key={i}
                    style={{ border: '1px solid #E3E6EB', borderRadius: '8px', padding: '12px 14px', display: 'flex', flexDirection: 'column', gap: '4px' }}
                  >
                    <span style={{ fontSize: '12px', color: '#5B6474' }}>{m.label}</span>
                    <span className="num" style={{ fontSize: '20px', fontWeight: 600 }}>
                      {m.value}
                    </span>
                    <span style={css(m.subStyle)}>{m.sub}</span>
                  </div>
                ))}
              </div>
              {vm.co.hasUpdNote && (
                <p style={{ margin: 0, fontSize: '13px', color: '#3A4250' }}>
                  <strong>Team note:</strong> {vm.co.updNote}
                </p>
              )}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', borderTop: '1px solid #EEF0F3', paddingTop: '10px' }}>
                <span style={{ fontSize: '12px', color: '#5B6474' }}>Update history</span>
                {vm.co.updHistory.map((h, i) => (
                  <span key={i} style={{ fontSize: '13px', color: '#2A3140' }}>
                    {h.text}
                  </span>
                ))}
              </div>
            </section>
          )}
          <section aria-label="Company update" style={{ display: 'grid', gridTemplateColumns: 'repeat(2,minmax(0,1fr))', gap: '12px' }}>
            {vm.co.cards.map((cd, i) => (
              <div key={i} style={css(cd.style)}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '10px' }}>
                  <span className="mono" style={{ fontSize: '12px', fontWeight: 600, color: '#121722' }}>
                    {cd.title}
                  </span>
                  <span className="num" style={css(cd.tagStyle)}>
                    {cd.tag}
                  </span>
                </div>
                <span style={{ fontSize: '14px', lineHeight: 1.55, color: '#2A3140' }}>{cd.text}</span>
              </div>
            ))}
          </section>
          {vm.co.isMile && (
            <section className="panel" style={{ padding: '20px 24px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '12px' }}>
                <h2 style={{ margin: 0, fontFamily: vm.headFont, fontSize: '16px', fontWeight: 700 }}>Milestones</h2>
                <span style={{ fontSize: '12px', color: '#5B6474' }}>From this quarter's update</span>
              </div>
              {vm.co.hasMiles && (
                <>
                  {vm.co.milestones.map((m, i) => (
                    <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '10px 0', borderBottom: '1px solid #EEF0F3' }}>
                      <span style={{ flex: 1, fontSize: '14px' }}>{m.name}</span>
                      <span style={css(m.pill)}>{m.state}</span>
                    </div>
                  ))}
                </>
              )}
              {vm.co.noMiles && (
                <p style={{ margin: 0, fontSize: '14px', color: '#5B6474' }}>
                  No milestones recorded yet. Add the ones agreed at investment so they can be tracked.
                </p>
              )}
            </section>
          )}
          <section aria-labelledby="terms" className="panel" style={{ padding: '20px 24px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                <h2 id="terms" style={{ margin: 0, fontFamily: vm.headFont, fontSize: '16px', fontWeight: 700 }}>
                  Terms of investment
                </h2>
                <span style={{ fontSize: '13px', color: '#5B6474' }}>{vm.fund.name} · how much is committed and how much has actually been paid in</span>
              </div>
              <button onClick={vm.toggleTerms} className="btn">
                {vm.termsBtn}
              </button>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,minmax(0,1fr))', gap: '12px' }}>
              <div style={{ border: '1px solid #E3E6EB', borderRadius: '10px', padding: '14px 16px', display: 'flex', flexDirection: 'column', gap: '4px' }}>
                <span style={{ fontSize: '13px', color: '#5B6474' }}>Commitment</span>
                <span className="num" style={{ fontSize: '24px', fontWeight: 600 }}>
                  {vm.co.tCommit}
                </span>
                <span style={{ fontSize: '12px', color: '#5B6474' }}>total agreed</span>
              </div>
              <div style={{ border: '1px solid #E3E6EB', borderRadius: '10px', padding: '14px 16px', display: 'flex', flexDirection: 'column', gap: '4px' }}>
                <span style={{ fontSize: '13px', color: '#5B6474' }}>Disbursed</span>
                <span className="num" style={{ fontSize: '24px', fontWeight: 600 }}>
                  {vm.co.tDisb}
                </span>
                <span style={{ fontSize: '12px', color: '#5B6474' }}>{vm.co.tDisbSub}</span>
              </div>
              <div style={{ border: '1px solid #E3E6EB', borderRadius: '10px', padding: '14px 16px', display: 'flex', flexDirection: 'column', gap: '4px' }}>
                <span style={{ fontSize: '13px', color: '#5B6474' }}>Pending</span>
                <span className="num" style={css(vm.co.tPendStyle)}>
                  {vm.co.tPending}
                </span>
                <span style={{ fontSize: '12px', color: '#5B6474' }}>{vm.co.tPendSub}</span>
              </div>
            </div>
            <div style={{ height: '8px', borderRadius: '4px', background: '#E9ECF0' }} role="img" aria-label={vm.co.tDisbSub}>
              <div style={css(vm.co.tBar)} />
            </div>
            {vm.co.hasTNote && <p style={{ margin: 0, fontSize: '13px', lineHeight: 1.55, color: '#3A4250' }}>{vm.co.tNote}</p>}
            {vm.termsEdit && (
              <form
                onSubmit={vm.saveTerms}
                aria-label="Edit terms"
                style={{ borderTop: '1px solid #E3E6EB', paddingTop: '14px', display: 'flex', flexDirection: 'column', gap: '12px' }}
              >
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,minmax(0,1fr))', gap: '16px', alignItems: 'end' }}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                    <label htmlFor="tCommit" style={{ fontSize: '13px', fontWeight: 600 }}>
                      Commitment (₹ Cr)
                    </label>
                    <input id="tCommit" className="fld num" type="number" min="0" step="0.01" value={vm.tf.commit} onChange={vm.setTCommit} />
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                    <label htmlFor="tDisb" style={{ fontSize: '13px', fontWeight: 600 }}>
                      Disbursed (₹ Cr)
                    </label>
                    <input id="tDisb" className="fld num" type="number" min="0" step="0.01" value={vm.tf.disb} onChange={vm.setTDisb} />
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                    <span style={{ fontSize: '13px', fontWeight: 600 }}>Pending</span>
                    <span className="num" style={{ minHeight: '44px', display: 'flex', alignItems: 'center', fontSize: '16px' }}>
                      {vm.tfPending}
                    </span>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '10px' }}>
                  <button
                    type="submit"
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
                    Save terms
                  </button>
                  <button type="button" onClick={vm.toggleTerms} className="btn">
                    Cancel
                  </button>
                </div>
              </form>
            )}
          </section>
          <section aria-labelledby="cret" className="panel" style={{ padding: '20px 24px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                <h2 id="cret" style={{ margin: 0, fontFamily: vm.headFont, fontSize: '16px', fontWeight: 700 }}>
                  Returns and reserve
                </h2>
                <span style={{ fontSize: '13px', color: '#5B6474' }}>{vm.fund.name} · gross, as of today</span>
              </div>
              <button onClick={vm.co.cret.toggleDist} className="btn">
                {vm.co.cret.distBtn}
              </button>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5,minmax(0,1fr))', gap: '12px' }}>
              <div style={{ border: '1px solid #E3E6EB', borderRadius: '10px', padding: '14px 16px', display: 'flex', flexDirection: 'column', gap: '4px' }}>
                <span style={{ fontSize: '13px', color: '#5B6474' }}>Paid in</span>
                <span className="num" style={{ fontSize: '22px', fontWeight: 600 }}>
                  {vm.co.cret.paid}
                </span>
              </div>
              <div style={{ border: '1px solid #E3E6EB', borderRadius: '10px', padding: '14px 16px', display: 'flex', flexDirection: 'column', gap: '4px' }}>
                <span style={{ fontSize: '13px', color: '#5B6474' }}>Returned</span>
                <span className="num" style={{ fontSize: '22px', fontWeight: 600 }}>
                  {vm.co.cret.dist}
                </span>
              </div>
              <div style={{ border: '1px solid #E3E6EB', borderRadius: '10px', padding: '14px 16px', display: 'flex', flexDirection: 'column', gap: '4px' }}>
                <span style={{ fontSize: '13px', color: '#5B6474' }}>Value now</span>
                <span className="num" style={{ fontSize: '22px', fontWeight: 600 }}>
                  {vm.co.cret.nav}
                </span>
              </div>
              <div style={{ border: '1px solid #E3E6EB', borderRadius: '10px', padding: '14px 16px', display: 'flex', flexDirection: 'column', gap: '4px' }}>
                <span style={{ fontSize: '13px', color: '#5B6474' }}>TVPI</span>
                <span className="num" style={{ fontSize: '22px', fontWeight: 600 }}>
                  {vm.co.cret.tvpi}
                </span>
              </div>
              <div style={{ border: '1px solid #E3E6EB', borderRadius: '10px', padding: '14px 16px', display: 'flex', flexDirection: 'column', gap: '4px' }}>
                <span style={{ fontSize: '13px', color: '#5B6474' }}>IRR</span>
                <span className="num" style={css(vm.co.cret.irrStyle)}>
                  {vm.co.cret.irr}
                </span>
                <span style={{ fontSize: '12px', color: '#5B6474' }}>{vm.co.cret.irrSub}</span>
              </div>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2,minmax(0,1fr))', gap: '16px' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <label htmlFor="cDate" style={{ fontSize: '13px', fontWeight: 600 }}>
                  First investment (month)
                </label>
                <input id="cDate" className="fld" type="month" value={vm.co.cret.dateVal} onChange={vm.co.cret.setDate} />
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <label htmlFor="cRes" style={{ fontSize: '13px', fontWeight: 600 }}>
                  Follow-on reserve (₹ Cr)
                </label>
                <input id="cRes" className="fld num" type="number" min="0" step="0.01" value={vm.co.cret.resVal} onChange={vm.co.cret.setRes} placeholder="0" />
              </div>
            </div>
            {vm.co.cret.hasDists && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                <span style={{ fontSize: '13px', fontWeight: 600 }}>Proceeds</span>
                {vm.co.cret.dists.map((d, i) => (
                  <span key={i} className="num" style={{ fontSize: '13px', color: '#0B6FA0' }}>
                    {d.text}
                  </span>
                ))}
              </div>
            )}
            {vm.co.cret.distOpen && (
              <form
                onSubmit={vm.co.cret.saveDist}
                aria-label="Record proceeds"
                style={{ borderTop: '1px solid #E3E6EB', paddingTop: '14px', display: 'flex', flexDirection: 'column', gap: '12px' }}
              >
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,minmax(0,1fr))', gap: '16px' }}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                    <label htmlFor="dAmt" style={{ fontSize: '13px', fontWeight: 600 }}>
                      Amount received (₹ Cr)
                    </label>
                    <input id="dAmt" className="fld num" type="number" min="0" step="0.01" value={vm.co.cret.df.amt} onChange={vm.co.cret.setDfAmt} />
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                    <label htmlFor="dDate" style={{ fontSize: '13px', fontWeight: 600 }}>
                      Month received
                    </label>
                    <input id="dDate" className="fld" type="month" value={vm.co.cret.df.date} onChange={vm.co.cret.setDfDate} />
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                    <label htmlFor="dLeft" style={{ fontSize: '13px', fontWeight: 600 }}>
                      Value of what’s left (₹ Cr)
                    </label>
                    <input id="dLeft" className="fld num" type="number" min="0" step="0.01" value={vm.co.cret.df.left} onChange={vm.co.cret.setDfLeft} />
                  </div>
                </div>
                <span style={{ fontSize: '12px', color: '#5B6474' }}>
                  Use 0 for what’s left if the whole stake was sold. This updates DPI, TVPI and IRR for the fund.
                </span>
                <div>
                  <button
                    type="submit"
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
                    Save proceeds
                  </button>
                </div>
              </form>
            )}
          </section>
          <section aria-labelledby="capt" className="panel" style={{ padding: '20px 24px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                <h2 id="capt" style={{ margin: 0, fontFamily: vm.headFont, fontSize: '16px', fontWeight: 700 }}>
                  Cap table
                </h2>
                <span style={{ fontSize: '13px', color: '#5B6474' }}>Who owns {vm.co.name}</span>
              </div>
              {vm.co.cap.notEditing && (
                <button onClick={vm.co.cap.open} className="btn">
                  {vm.co.cap.editBtn}
                </button>
              )}
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '36px' }}>
              <div role="img" aria-label={vm.co.cap.pieLabel} style={css(vm.co.cap.pie)}>
                <div
                  style={{
                    position: 'absolute',
                    inset: '44px',
                    borderRadius: '50%',
                    background: '#FFFFFF',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '2px',
                  }}
                >
                  <span className="num" style={{ fontSize: '24px', fontWeight: 700 }}>
                    {vm.co.cap.center}
                  </span>
                  <span style={{ fontSize: '12px', color: '#5B6474' }}>{vm.co.cap.centerSub}</span>
                </div>
              </div>
              <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '2px', minWidth: 0 }}>
                {vm.co.cap.legend.map((l, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '7px 0', borderBottom: '1px solid #EEF0F3' }}>
                    <span style={css(l.sw)} />
                    <span style={{ flex: 1, fontSize: '14px', fontWeight: 500 }}>
                      {l.h} <span style={{ fontSize: '12px', color: '#5B6474', fontWeight: 400 }}>{l.t}</span>
                    </span>
                    <span className="num" style={{ fontSize: '14px', fontWeight: 600 }}>
                      {l.p}
                    </span>
                  </div>
                ))}
                <span style={{ fontSize: '12px', color: '#5B6474', lineHeight: 1.5, paddingTop: '8px' }}>{vm.co.cap.note}</span>
              </div>
            </div>
            {vm.co.cap.editing && (
              <form
                onSubmit={vm.co.cap.save}
                aria-label="Edit cap table"
                style={{ borderTop: '1px solid #E3E6EB', paddingTop: '16px', display: 'flex', flexDirection: 'column', gap: '12px' }}
              >
                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  <label htmlFor="capAsof" style={{ fontSize: '13px', fontWeight: 600 }}>
                    As of (round or date)
                  </label>
                  <input
                    id="capAsof"
                    className="fld"
                    value={vm.co.cap.asof}
                    onChange={vm.co.cap.setAsof}
                    placeholder="e.g. Post Series A, Mar 2026"
                    style={{ maxWidth: '320px' }}
                  />
                </div>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'minmax(0,2fr) minmax(0,1fr) 120px 44px',
                    gap: '8px',
                    fontSize: '12px',
                    color: '#5B6474',
                    fontWeight: 600,
                  }}
                >
                  <span>Holder</span>
                  <span>Type</span>
                  <span>% fully diluted</span>
                  <span />
                </div>
                {vm.co.cap.rows.map((r, i) => (
                  <div key={i} style={{ display: 'grid', gridTemplateColumns: 'minmax(0,2fr) minmax(0,1fr) 120px 44px', gap: '8px', alignItems: 'center' }}>
                    <input className="fld" aria-label={`${r.rowLabel} holder`} value={r.h} onChange={r.setH} placeholder="e.g. Founder name" />
                    <select className="fld" aria-label={`${r.rowLabel} type`} value={r.t} onChange={r.setT}>
                      {r.opts.map((o, i) => (
                        <option key={i} value={o.v}>
                          {o.l}
                        </option>
                      ))}
                    </select>
                    <input className="fld num" type="number" min="0" max="100" step="0.01" aria-label={`${r.rowLabel} percent`} value={r.p} onChange={r.setP} />
                    <button type="button" onClick={r.del} className="btn" aria-label={`Remove ${r.rowLabel}`} style={{ padding: 0, minWidth: '44px' }}>
                      ✕
                    </button>
                  </div>
                ))}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px' }}>
                  <button type="button" onClick={vm.co.cap.addRow} className="btn">
                    + Add holder
                  </button>
                  <span style={css(vm.co.cap.draftSumStyle)}>{vm.co.cap.draftSum}</span>
                </div>
                <div
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '6px',
                    background: '#F8F9FB',
                    border: '1px solid #E3E6EB',
                    borderRadius: '10px',
                    padding: '12px 14px',
                  }}
                >
                  <label htmlFor="capPaste" style={{ fontSize: '13px', fontWeight: 600 }}>
                    Or paste from a sheet
                  </label>
                  <span style={{ fontSize: '12px', color: '#5B6474' }}>One holder per line: name, type (optional), %. This replaces the rows above.</span>
                  <textarea
                    id="capPaste"
                    value={vm.co.cap.paste}
                    onChange={vm.co.cap.setPaste}
                    placeholder={'Founder A, Founder, 32%\nESOP pool, 10%\nLarkspur Fund I, 0.69%'}
                    style={{
                      minHeight: '80px',
                      resize: 'vertical',
                      border: '1px solid #D5DAE1',
                      borderRadius: '8px',
                      padding: '10px',
                      font: 'inherit',
                      fontSize: '13px',
                    }}
                  ></textarea>
                  <div>
                    <button type="button" onClick={vm.co.cap.fillPaste} className="btn">
                      Read pasted rows
                    </button>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '10px' }}>
                  <button
                    type="submit"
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
                    Save cap table
                  </button>
                  <button type="button" onClick={vm.co.cap.cancel} className="btn">
                    Cancel
                  </button>
                </div>
              </form>
            )}
          </section>
          <section aria-labelledby="pos" className="panel" style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px', padding: '18px 24px' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                <h2 id="pos" style={{ margin: 0, fontFamily: vm.headFont, fontSize: '16px', fontWeight: 700 }}>
                  Position in {vm.fund.name}
                </h2>
                <span style={{ fontSize: '13px', color: '#5B6474' }}>Each purchase kept separately: primaries, follow-ons, secondaries and earmarks</span>
              </div>
              <button onClick={vm.togglePosForm} className="btn">
                {vm.posFormLabel}
              </button>
            </div>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '14px' }}>
              <thead>
                <tr style={{ color: '#5B6474', fontSize: '12px', borderTop: '1px solid #E3E6EB', borderBottom: '1px solid #E3E6EB' }}>
                  <th className="th" style={{ paddingLeft: '24px' }}>
                    Purchase
                  </th>
                  <th className="th">Valuation at entry</th>
                  <th className="th" style={{ textAlign: 'right' }}>
                    Amount
                  </th>
                  <th className="th">State</th>
                  <th className="th" style={{ paddingRight: '24px', textAlign: 'right' }}>
                    Valuation step-up
                  </th>
                </tr>
              </thead>
              <tbody>
                {vm.co.tranches.map((t, i) => (
                  <tr key={i} style={{ borderBottom: '1px solid #EEF0F3' }}>
                    <td style={{ padding: '12px 12px 12px 24px', fontWeight: 500 }}>{t.label}</td>
                    <td className="num" style={{ padding: '12px' }}>
                      {t.entry}
                    </td>
                    <td className="num" style={{ padding: '12px', textAlign: 'right' }}>
                      {t.amount}
                    </td>
                    <td style={{ padding: '12px' }}>
                      <span style={css(t.stateStyle)}>{t.state}</span>
                    </td>
                    <td className="num" style={css(t.stepStyle)}>
                      {t.step}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {vm.co.hasPosNote && <p style={{ margin: 0, padding: '12px 24px', fontSize: '13px', lineHeight: 1.55, color: '#3A4250' }}>{vm.co.posNote}</p>}
            {vm.posOpen && (
              <form
                onSubmit={vm.submitPos}
                aria-label="Add purchase"
                style={{ borderTop: '1px solid #E3E6EB', background: '#F8F9FB', padding: '18px 24px', display: 'flex', flexDirection: 'column', gap: '14px' }}
              >
                <div style={{ display: 'flex', gap: '24px', flexWrap: 'wrap' }}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <span style={{ fontSize: '13px', fontWeight: 600 }}>Type</span>
                    <div role="group" aria-label="Purchase type" style={{ display: 'flex', gap: '6px' }}>
                      {vm.pfTypes.map((o, i) => (
                        <button key={i} type="button" onClick={o.pick} aria-pressed={o.on} style={css(o.style)}>
                          {o.label}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <span style={{ fontSize: '13px', fontWeight: 600 }}>State</span>
                    <div role="group" aria-label="State" style={{ display: 'flex', gap: '6px' }}>
                      {vm.pfStates.map((o, i) => (
                        <button key={i} type="button" onClick={o.pick} aria-pressed={o.on} style={css(o.style)}>
                          {o.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,minmax(0,1fr))', gap: '16px' }}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                    <label htmlFor="pAmt" style={{ fontSize: '13px', fontWeight: 600 }}>
                      Amount (₹ Cr)
                    </label>
                    <input id="pAmt" className="fld num" type="number" min="0" step="0.01" value={vm.pf.amt} onChange={vm.setPfAmt} placeholder="1.00" />
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                    <label htmlFor="pVal" style={{ fontSize: '13px', fontWeight: 600 }}>
                      Valuation at this price (₹ Cr)
                    </label>
                    <input id="pVal" className="fld num" type="number" min="0" step="0.01" value={vm.pf.val} onChange={vm.setPfVal} placeholder="120" />
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                    <label htmlFor="pDate" style={{ fontSize: '13px', fontWeight: 600 }}>
                      Date
                    </label>
                    <input id="pDate" className="fld" type="date" value={vm.pf.date} onChange={vm.setPfDate} />
                  </div>
                </div>
                <span style={{ fontSize: '13px', color: '#3A4250' }}>{vm.pfPreview}</span>
                <div style={{ display: 'flex', gap: '10px' }}>
                  <button
                    type="submit"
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
                    Save purchase
                  </button>
                  <button type="button" onClick={vm.togglePosForm} className="btn">
                    Cancel
                  </button>
                </div>
              </form>
            )}
          </section>
          <section className="panel" style={{ padding: '20px 24px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '12px' }}>
              <label htmlFor="note" style={{ fontFamily: vm.headFont, fontSize: '16px', fontWeight: 700 }}>
                What we'd worry about
              </label>
              <span style={{ fontSize: '12px', color: '#5B6474' }}>Internal team note · not shown to LPs</span>
            </div>
            <textarea
              id="note"
              key={vm.co.id}
              placeholder="Add context from your last founder call"
              style={{
                minHeight: '90px',
                resize: 'vertical',
                border: '1px solid #D5DAE1',
                borderRadius: '8px',
                padding: '12px',
                font: 'inherit',
                fontSize: '14px',
                lineHeight: 1.5,
                color: '#121722',
              }}
            ></textarea>
            <div style={{ display: 'flex', gap: '10px' }}>
              <button
                onClick={vm.saveNote}
                style={{
                  minHeight: '44px',
                  padding: '0 16px',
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
                Save note
              </button>
            </div>
          </section>
        </div>
        <aside
          aria-label="Our investment"
          style={{
            flex: '0 0 330px',
            boxSizing: 'border-box',
            background: '#FAFAFA',
            border: '1px solid #E3E6EB',
            borderRadius: '16px',
            padding: '24px',
            display: 'flex',
            flexDirection: 'column',
            gap: '18px',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px' }}>
            <span className="mono" style={{ fontSize: '13px', fontWeight: 600, color: '#3A4250' }}>
              Our investment
            </span>
            <span className="mono" style={css(vm.co.pillMono)}>
              {vm.co.status}
            </span>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2,minmax(0,1fr))', gap: '12px' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
              <span className="mono" style={{ fontSize: '11px', color: '#5B6474' }}>
                Committed
              </span>
              <span style={{ fontSize: '22px', fontWeight: 700 }}>{vm.co.committedTxt}</span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
              <span className="mono" style={{ fontSize: '11px', color: '#5B6474' }}>
                Stake
              </span>
              <span style={{ fontSize: '22px', fontWeight: 700 }}>{vm.co.stake}</span>
            </div>
          </div>
          {vm.co.hasSplit && (
            <div
              style={{
                border: '1px solid #9CCFB6',
                background: '#F1FAF5',
                borderRadius: '10px',
                padding: '12px 14px',
                display: 'flex',
                justifyContent: 'space-between',
                gap: '10px',
              }}
            >
              <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                <span className="mono" style={{ fontSize: '10px', color: '#0B7A4B' }}>
                  Deployed
                </span>
                <span className="num" style={{ fontSize: '17px' }}>
                  {vm.co.deployedTxt}
                </span>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '2px', alignItems: 'flex-end' }}>
                <span className="mono" style={{ fontSize: '10px', color: '#8A5300' }}>
                  Earmarked
                </span>
                <span className="num" style={{ fontSize: '17px' }}>
                  {vm.co.earmarkTxt}
                </span>
              </div>
            </div>
          )}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', borderTop: '1px solid #E3E6EB', paddingTop: '14px' }}>
            <span className="mono" style={{ fontSize: '11px', color: '#5B6474' }}>
              Valuation journey
            </span>
            {vm.co.journey.map((j, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span
                  style={{
                    flex: 1,
                    border: '1px solid #E3E6EB',
                    background: '#FFFFFF',
                    borderRadius: '8px',
                    padding: '8px 10px',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '2px',
                  }}
                >
                  <span style={{ fontSize: '15px', fontWeight: 700 }}>{j.entry}</span>
                  <span className="mono" style={{ fontSize: '9px', color: '#5B6474' }}>
                    {j.label}
                  </span>
                </span>
                <span aria-hidden="true" style={{ color: '#9AA3B2' }}>
                  →
                </span>
                <span style={css(j.curStyle)}>
                  <span style={{ fontSize: '15px', fontWeight: 700 }}>{j.current}</span>
                  <span className="mono" style={{ fontSize: '9px' }}>
                    Current
                  </span>
                </span>
              </div>
            ))}
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', borderTop: '1px solid #E3E6EB', paddingTop: '14px' }}>
            <span className="mono" style={{ fontSize: '11px', color: '#5B6474' }}>
              Holding value
            </span>
            <span style={{ fontSize: '34px', fontWeight: 800, letterSpacing: '-0.02em' }}>{vm.co.holdingTxt}</span>
            <span className="num" style={css(vm.co.moicLineStyle)}>
              {vm.co.moicLine}
            </span>
          </div>
          {vm.co.hasNote && <p style={{ margin: 0, fontSize: '12px', lineHeight: 1.5, color: '#5B6474', fontStyle: 'italic' }}>{vm.co.note}</p>}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', borderTop: '1px solid #E3E6EB', paddingTop: '14px' }}>
            <span className="mono" style={{ fontSize: '11px', color: '#5B6474' }}>
              Status
            </span>
            <span style={css(vm.co.statusBig)}>{vm.co.status}</span>
          </div>
        </aside>
      </div>
    </>
  );
}
