import { Fragment } from 'react';
import { css } from '../lib/css.js';

// The LP report, slide by slide, with edit mode.
export default function LpReport({ vm }) {
  return (
    <>
      <header style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-end', gap: '16px' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
          <span style={{ fontSize: '13px', color: '#5B6474' }}>Built from confirmed data, in your firm's LP update format · {vm.reportPages} pages</span>
          <h1 style={{ margin: 0, fontFamily: vm.headFont, fontSize: '30px', fontWeight: 700 }}>{vm.fund.name} LP report · Q1 FY 26-27</h1>
        </div>
        <div style={{ display: 'flex', gap: '10px' }}>
          <button onClick={vm.toggleEditMode} style={css(vm.editModeBtnStyle)}>
            {vm.editModeLabel}
          </button>
          <button onClick={vm.exportSlides} className="btn">
            Export slides
          </button>
          <button
            onClick={vm.exportPdf}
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
            Export PDF
          </button>
        </div>
      </header>
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
        <div role="group" aria-label="Report for fund" style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
          <span style={{ fontSize: '13px', color: '#5B6474' }}>Report for</span>
          {vm.fundChips.map((fc, i) => (
            <button key={i} onClick={fc.pick} aria-pressed={fc.on} style={css(fc.style)}>
              {fc.name}
            </button>
          ))}
        </div>
        <span style={{ fontSize: '13px', color: '#8A5300' }}>{vm.lpWarn}</span>
      </div>
      {vm.editMode && (
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '12px',
            border: '1px solid #C9D6E8',
            background: '#F6F9FD',
            borderRadius: '10px',
            padding: '12px 16px',
          }}
        >
          <span style={{ fontSize: '14px', color: '#1E3A5F' }}>
            Editing {vm.fund.reportName} slides. Click "Edit slide" above the slide you're viewing. Changes stay in this report and don't change the portfolio
            data. {vm.editedNote}
          </span>
          <button onClick={vm.resetAllEd} className="btn" style={{ flex: 'none' }}>
            Reset all edits
          </button>
        </div>
      )}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', alignItems: 'center' }}>
        <div style={{ width: '1120px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px' }}>
          <button onClick={vm.prevSlide} disabled={vm.atFirst} aria-label="Previous slide" style={css(vm.prevStyle)}>
            <svg
              aria-hidden="true"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M15 18l-6-6 6-6" />
            </svg>
            Previous
          </button>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '2px' }}>
            <span style={{ fontSize: '15px', fontWeight: 700 }}>{vm.slideTitle}</span>
            <span className="num" style={{ fontSize: '12px', color: '#5B6474' }}>
              Slide {vm.slideNo} of {vm.slideTotal}
            </span>
          </div>
          <button onClick={vm.nextSlide} disabled={vm.atLast} aria-label="Next slide" style={css(vm.nextStyle)}>
            Next
            <svg
              aria-hidden="true"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M9 18l6-6-6-6" />
            </svg>
          </button>
        </div>
        {vm.cov.show && (
          <>
            {vm.editMode && (
              <div style={{ width: '1120px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '-16px' }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '13px', fontWeight: 600, color: '#3A4250' }}>
                  {vm.cov.label}
                  {vm.cov.edited && (
                    <span style={{ fontSize: '11px', fontWeight: 700, padding: '2px 8px', borderRadius: '10px', background: '#FFF6E0', color: '#8A5300' }}>
                      Edited
                    </span>
                  )}
                </span>
                <button onClick={vm.cov.open} className="btn">
                  {vm.cov.btn}
                </button>
              </div>
            )}
            <article
              className="rep"
              aria-label="Cover"
              style={{
                width: '1120px',
                height: '630px',
                boxSizing: 'border-box',
                position: 'relative',
                background: 'radial-gradient(ellipse at 15% 10%,#EFEFEF 0%,#FBFBFB 45%,#FFFFFF 70%)',
                border: '1px solid #E3E6EB',
                boxShadow: '0 6px 24px rgba(18,23,34,0.08)',
                padding: '30px 56px',
                display: 'flex',
                flexDirection: 'column',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  {vm.hasLogo && <img src={vm.logo} alt="" style={{ maxHeight: '28px', maxWidth: '140px', objectFit: 'contain' }} />}
                  {vm.noLogo && (
                    <span style={{ display: 'flex', gap: '5px' }}>
                      <span style={{ width: '11px', height: '11px', borderRadius: '6px', background: '#161616' }} />
                      <span style={{ width: '11px', height: '11px', borderRadius: '6px', background: '#8A94A6' }} />
                      <span style={{ width: '11px', height: '11px', borderRadius: '6px', background: '#C9CFD8' }} />
                    </span>
                  )}
                  <span style={{ fontWeight: 700, fontSize: '16px', letterSpacing: '0.22em', textTransform: 'uppercase' }}>{vm.firm}</span>
                </div>
                <span className="mono" style={{ fontSize: '11px', color: '#5B6474' }}>
                  Confidential
                </span>
              </div>
              <div style={{ marginTop: '130px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <span className="mono" style={{ fontSize: '13px', color: '#5B6474', letterSpacing: '0.3em' }}>
                  Limited partner update
                </span>
                <span
                  style={{
                    fontFamily: "'Inter',system-ui,sans-serif",
                    fontSize: '96px',
                    fontWeight: 800,
                    letterSpacing: '-0.04em',
                    lineHeight: 1,
                    color: '#161616',
                  }}
                >
                  {vm.cov.title}
                </span>
                <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                  <span style={{ fontSize: '22px', fontWeight: 700, color: '#3A3A3A' }}>Portfolio Update</span>
                  <span style={{ width: '24px', height: '1px', background: '#C3CAD4' }} />
                  <span className="mono" style={{ fontSize: '15px', color: '#5B6474', letterSpacing: '0.25em' }}>
                    {vm.cov.sub}
                  </span>
                </div>
              </div>
              <div style={{ marginTop: 'auto', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: '40px' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', maxWidth: '700px' }}>
                  <span className="mono" style={{ fontSize: '9px', color: '#5B6474' }}>
                    Important notice
                  </span>
                  <span style={{ fontSize: '10px', lineHeight: 1.5, color: '#5B6474' }}>{vm.cov.notice}</span>
                  <span className="mono" style={{ fontSize: '10px', color: '#5B6474', marginTop: '10px' }}>
                    01 / Cover
                  </span>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '4px' }}>
                  <span className="mono" style={{ fontSize: '10px', color: '#5B6474' }}>
                    Prepared by
                  </span>
                  <span style={{ fontSize: '16px', fontWeight: 700 }}>{vm.firm}</span>
                </div>
              </div>
              {vm.cov.boxes.map((bx, i) => (
                <div key={i} style={css(bx.style)}>
                  {bx.showHandle && (
                    <button
                      type="button"
                      aria-label={bx.handleLabel}
                      onPointerDown={bx.down}
                      onPointerMove={bx.move}
                      onPointerUp={bx.up}
                      onClick={bx.sel}
                      style={css(bx.handleStyle)}
                    >
                      <svg
                        aria-hidden="true"
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M12 3v18M3 12h18M12 3l-3 3M12 3l3 3M12 21l-3-3M12 21l3-3M3 12l3-3M3 12l3 3M21 12l-3-3M21 12l-3 3" />
                      </svg>
                    </button>
                  )}
                  {bx.isText && <span style={css(bx.textStyle)}>{bx.text}</span>}
                  {bx.isHeading && <span style={css(bx.textStyle)}>{bx.text}</span>}
                  {bx.isBullets && (
                    <ul style={css(bx.listStyle)}>
                      {bx.items.map((it, i) => (
                        <li key={i} style={{ margin: '0 0 4px' }}>
                          {it.t}
                        </li>
                      ))}
                    </ul>
                  )}
                  {bx.isKpi && (
                    <span style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                      <span className="mono" style={{ fontSize: '9.5px', color: '#5B6474' }}>
                        {bx.label}
                      </span>
                      <span style={css(bx.valueStyle)}>{bx.value}</span>
                      <span style={{ fontSize: '11px', color: '#0B7A4B' }}>{bx.note}</span>
                    </span>
                  )}
                  {bx.isCallout && <span style={css(bx.textStyle)}>{bx.text}</span>}
                  {bx.isQuote && <span style={css(bx.textStyle)}>{bx.text}</span>}
                </div>
              ))}
            </article>
            {vm.cov.editing && (
              <div
                className="panel"
                style={{
                  width: '1120px',
                  boxSizing: 'border-box',
                  marginTop: '-12px',
                  padding: '18px 24px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '14px',
                  border: `2px solid ${vm.brand}`,
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px' }}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                    <span style={{ fontSize: '15px', fontWeight: 700 }}>Edit cover</span>
                    <span style={{ fontSize: '12px', color: '#5B6474' }}>Changes show on the slide above as you type. They apply to this report only.</span>
                  </div>
                  <div style={{ display: 'flex', gap: '10px' }}>
                    <button onClick={vm.cov.reset} className="btn">
                      Reset slide
                    </button>
                    <button
                      onClick={vm.closeEd}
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
                      Done
                    </button>
                  </div>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2,minmax(0,1fr))', gap: '12px' }}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                    <label htmlFor="eCovT" style={{ fontSize: '12px', fontWeight: 600 }}>
                      Title
                    </label>
                    <input id="eCovT" className="fld" value={vm.cov.title} onChange={vm.cov.setTitle} />
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                    <label htmlFor="eCovS" style={{ fontSize: '12px', fontWeight: 600 }}>
                      Period line
                    </label>
                    <input id="eCovS" className="fld" value={vm.cov.sub} onChange={vm.cov.setSub} />
                  </div>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  <label htmlFor="eCovN" style={{ fontSize: '12px', fontWeight: 600 }}>
                    Important notice
                  </label>
                  <textarea
                    id="eCovN"
                    value={vm.cov.notice}
                    onChange={vm.cov.setNotice}
                    style={{
                      minHeight: '80px',
                      border: '1px solid #D5DAE1',
                      borderRadius: '8px',
                      padding: '10px 12px',
                      font: 'inherit',
                      fontSize: '13px',
                      lineHeight: 1.5,
                    }}
                  ></textarea>
                </div>
              </div>
            )}
          </>
        )}
        {vm.snp.show && (
          <>
            {vm.editMode && (
              <div style={{ width: '1120px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '-16px' }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '13px', fontWeight: 600, color: '#3A4250' }}>
                  {vm.snp.label}
                  {vm.snp.edited && (
                    <span style={{ fontSize: '11px', fontWeight: 700, padding: '2px 8px', borderRadius: '10px', background: '#FFF6E0', color: '#8A5300' }}>
                      Edited
                    </span>
                  )}
                </span>
                <button onClick={vm.snp.open} className="btn">
                  {vm.snp.btn}
                </button>
              </div>
            )}
            <article
              className="rep"
              aria-label="Portfolio snapshot"
              style={{
                width: '1120px',
                height: '630px',
                boxSizing: 'border-box',
                position: 'relative',
                background: 'linear-gradient(180deg,#F7F7F7 0px,#FFFFFF 120px)',
                border: '1px solid #E3E6EB',
                boxShadow: '0 6px 24px rgba(18,23,34,0.08)',
                display: 'flex',
                flexDirection: 'column',
              }}
            >
              <div style={{ padding: '18px 56px', borderBottom: '1px solid #ECECEC', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <span style={{ display: 'flex', gap: '4px' }}>
                    <span style={{ width: '9px', height: '9px', borderRadius: '5px', background: '#161616' }} />
                    <span style={{ width: '9px', height: '9px', borderRadius: '5px', background: '#8A94A6' }} />
                    <span style={{ width: '9px', height: '9px', borderRadius: '5px', background: '#C9CFD8' }} />
                  </span>
                  <span style={{ fontWeight: 700, fontSize: '13px', letterSpacing: '0.22em', textTransform: 'uppercase' }}>{vm.firm}</span>
                </div>
                <span className="mono" style={{ fontSize: '10px', color: '#5B6474' }}>
                  Portfolio update · Q1 FY 26-27
                </span>
              </div>
              <div style={{ padding: '16px 56px 0', display: 'flex', flexDirection: 'column', gap: '14px', flex: 1 }}>
                <span style={{ fontFamily: "'Inter',system-ui,sans-serif", fontSize: '42px', fontWeight: 800, letterSpacing: '-0.03em' }}>
                  Portfolio Snapshot
                </span>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(3,minmax(0,1fr))',
                    gap: '20px',
                    borderBottom: '1px solid #ECECEC',
                    paddingBottom: '14px',
                  }}
                >
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                    <span className="mono" style={{ fontSize: '10px', color: '#5B6474' }}>
                      Committed
                    </span>
                    <span style={{ fontSize: '34px', fontWeight: 800, letterSpacing: '-0.02em' }}>{vm.fs.committed}</span>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                    <span className="mono" style={{ fontSize: '10px', color: '#5B6474' }}>
                      Holding value
                    </span>
                    <span style={{ fontSize: '34px', fontWeight: 800, letterSpacing: '-0.02em' }}>{vm.fs.holding}</span>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                    <span className="mono" style={{ fontSize: '10px', color: '#5B6474' }}>
                      Value appreciation
                    </span>
                    <span style={{ fontSize: '34px', fontWeight: 800, letterSpacing: '-0.02em', color: '#0B8A55' }}>{vm.fs.mult}</span>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '16px', flex: 1, paddingBottom: '12px' }}>
                  <div style={{ flex: 1.6, display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <span className="mono" style={{ fontSize: '11px', fontWeight: 600, color: '#3A4250' }}>
                      ● Quarter highlights
                    </span>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2,minmax(0,1fr))', gap: '10px', flex: 1 }}>
                      {vm.snapCards.map((sc, i) => (
                        <div key={i} style={css(sc.style)}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', gap: '8px', alignItems: 'center' }}>
                            <span className="mono" style={{ fontSize: '11px', fontWeight: 700 }}>
                              {sc.title}
                            </span>
                            <span className="num" style={css(sc.tagStyle)}>
                              {sc.tag}
                            </span>
                          </div>
                          <span style={{ fontSize: '11.5px', lineHeight: 1.5, color: '#2A3140' }}>{sc.text}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div
                    style={{
                      flex: 1,
                      background: '#FAFAFA',
                      border: '1px solid #E7E7E7',
                      borderRadius: '12px',
                      padding: '14px 18px',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '6px',
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <span className="mono" style={{ fontSize: '11px', fontWeight: 600, color: '#3A4250' }}>
                        Sector mix
                      </span>
                      <span className="num" style={{ fontSize: '11px', color: '#5B6474' }}>
                        {vm.fs.count} companies
                      </span>
                    </div>
                    {vm.sectorMix.map((sm, i) => (
                      <div key={i} style={{ display: 'flex', flexDirection: 'column', gap: '2px', borderBottom: '1px solid #EDEDED', padding: '5px 0' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <span style={{ fontSize: '13px', fontWeight: 700 }}>{sm.name}</span>
                          <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <span style={{ display: 'flex', gap: '2px' }}>
                              {sm.bars.map((b, i) => (
                                <span key={i} style={css(b.style)} />
                              ))}
                            </span>
                            <span className="num" style={{ fontSize: '11px', color: '#5B6474' }}>
                              {sm.n}
                            </span>
                          </span>
                        </div>
                        <span className="num" style={{ fontSize: '9.5px', color: '#7A8291' }}>
                          {sm.list}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              <div style={{ padding: '0 56px 14px', display: 'flex', justifyContent: 'space-between' }}>
                <span className="mono" style={{ fontSize: '9px', color: '#5B6474' }}>
                  02 / Portfolio overview
                </span>
                <span className="mono" style={{ fontSize: '9px', color: '#5B6474' }}>
                  Confidential · LP distribution only
                </span>
              </div>
              {vm.snp.boxes.map((bx, i) => (
                <div key={i} style={css(bx.style)}>
                  {bx.showHandle && (
                    <button
                      type="button"
                      aria-label={bx.handleLabel}
                      onPointerDown={bx.down}
                      onPointerMove={bx.move}
                      onPointerUp={bx.up}
                      onClick={bx.sel}
                      style={css(bx.handleStyle)}
                    >
                      <svg
                        aria-hidden="true"
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M12 3v18M3 12h18M12 3l-3 3M12 3l3 3M12 21l-3-3M12 21l3-3M3 12l3-3M3 12l3 3M21 12l-3-3M21 12l-3 3" />
                      </svg>
                    </button>
                  )}
                  {bx.isText && <span style={css(bx.textStyle)}>{bx.text}</span>}
                  {bx.isHeading && <span style={css(bx.textStyle)}>{bx.text}</span>}
                  {bx.isBullets && (
                    <ul style={css(bx.listStyle)}>
                      {bx.items.map((it, i) => (
                        <li key={i} style={{ margin: '0 0 4px' }}>
                          {it.t}
                        </li>
                      ))}
                    </ul>
                  )}
                  {bx.isKpi && (
                    <span style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                      <span className="mono" style={{ fontSize: '9.5px', color: '#5B6474' }}>
                        {bx.label}
                      </span>
                      <span style={css(bx.valueStyle)}>{bx.value}</span>
                      <span style={{ fontSize: '11px', color: '#0B7A4B' }}>{bx.note}</span>
                    </span>
                  )}
                  {bx.isCallout && <span style={css(bx.textStyle)}>{bx.text}</span>}
                  {bx.isQuote && <span style={css(bx.textStyle)}>{bx.text}</span>}
                </div>
              ))}
            </article>
            {vm.snp.editing && (
              <div
                className="panel"
                style={{
                  width: '1120px',
                  boxSizing: 'border-box',
                  marginTop: '-12px',
                  padding: '18px 24px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '14px',
                  border: `2px solid ${vm.brand}`,
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px' }}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                    <span style={{ fontSize: '15px', fontWeight: 700 }}>Edit quarter highlights</span>
                    <span style={{ fontSize: '12px', color: '#5B6474' }}>Changes show on the slide above as you type. They apply to this report only.</span>
                  </div>
                  <div style={{ display: 'flex', gap: '10px' }}>
                    <button onClick={vm.snp.reset} className="btn">
                      Reset slide
                    </button>
                    <button
                      onClick={vm.closeEd}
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
                      Done
                    </button>
                  </div>
                </div>
                {vm.snp.rows.map((r, i) => (
                  <div key={i} style={{ display: 'grid', gridTemplateColumns: '200px 160px minmax(0,1fr)', gap: '10px', alignItems: 'start' }}>
                    <input className="fld" aria-label={r.lT} value={r.t} onChange={r.setT} />
                    <input className="fld" aria-label={r.lTag} value={r.tag} onChange={r.setTag} />
                    <textarea
                      aria-label={r.lX}
                      value={r.x}
                      onChange={r.setX}
                      style={{
                        minHeight: '64px',
                        border: '1px solid #D5DAE1',
                        borderRadius: '8px',
                        padding: '10px 12px',
                        font: 'inherit',
                        fontSize: '13px',
                        lineHeight: 1.5,
                      }}
                    ></textarea>
                  </div>
                ))}
              </div>
            )}
          </>
        )}
        {vm.onePagers.map((op, i) => (
          <Fragment key={i}>
            {op.show && (
              <>
                {vm.editMode && (
                  <div style={{ width: '1120px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '-16px' }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '13px', fontWeight: 600, color: '#3A4250' }}>
                      {op.label}
                      {op.edited && (
                        <span style={{ fontSize: '11px', fontWeight: 700, padding: '2px 8px', borderRadius: '10px', background: '#FFF6E0', color: '#8A5300' }}>
                          Edited
                        </span>
                      )}
                    </span>
                    <button onClick={op.open} className="btn">
                      {op.btn}
                    </button>
                  </div>
                )}
                <article
                  className="rep"
                  aria-label={`${op.name} one-pager`}
                  style={{
                    width: '1120px',
                    height: '630px',
                    boxSizing: 'border-box',
                    position: 'relative',
                    background: 'linear-gradient(180deg,#F7F7F7 0px,#FFFFFF 120px)',
                    border: '1px solid #E3E6EB',
                    boxShadow: '0 6px 24px rgba(18,23,34,0.08)',
                    display: 'flex',
                    flexDirection: 'column',
                  }}
                >
                  <div
                    style={{ padding: '16px 56px', borderBottom: '1px solid #ECECEC', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <span style={{ display: 'flex', gap: '4px' }}>
                        <span style={{ width: '9px', height: '9px', borderRadius: '5px', background: '#161616' }} />
                        <span style={{ width: '9px', height: '9px', borderRadius: '5px', background: '#8A94A6' }} />
                        <span style={{ width: '9px', height: '9px', borderRadius: '5px', background: '#C9CFD8' }} />
                      </span>
                      <span style={{ fontWeight: 700, fontSize: '13px', letterSpacing: '0.22em', textTransform: 'uppercase' }}>{vm.firm}</span>
                    </div>
                    <span className="mono" style={{ fontSize: '10px', color: '#5B6474' }}>
                      Portfolio update · Q1 FY 26-27
                    </span>
                  </div>
                  <div style={{ padding: '14px 56px 0', display: 'flex', gap: '22px', flex: 1, minHeight: 0 }}>
                    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '10px', minWidth: 0 }}>
                      <div style={{ display: 'flex', gap: '14px', alignItems: 'center' }}>
                        <div
                          style={{
                            width: '62px',
                            height: '62px',
                            borderRadius: '12px',
                            border: '1px solid #E7E7E7',
                            background: '#FFFFFF',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                          }}
                        >
                          <div
                            style={{
                              width: '46px',
                              height: '46px',
                              background: '#121722',
                              color: '#FFFFFF',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              fontWeight: 800,
                              fontSize: '15px',
                            }}
                          >
                            {op.initials}
                          </div>
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                            <span
                              style={{
                                fontFamily: "'Inter',system-ui,sans-serif",
                                fontSize: '36px',
                                fontWeight: 800,
                                letterSpacing: '-0.03em',
                                lineHeight: 1.05,
                              }}
                            >
                              {op.name}
                            </span>
                            <span
                              className="mono"
                              style={{ padding: '3px 10px', border: '1px solid #9CCFB6', borderRadius: '12px', fontSize: '9.5px', color: '#0B7A4B' }}
                            >
                              {op.sector}
                            </span>
                          </div>
                          <span className="num" style={{ fontSize: '11px', color: '#5B6474' }}>
                            {op.site}
                          </span>
                        </div>
                      </div>
                      <span style={{ fontSize: '13.5px', lineHeight: 1.5, color: '#3A3A3A', borderBottom: '1px solid #ECECEC', paddingBottom: '10px' }}>
                        {op.desc}
                      </span>
                      <span className="mono" style={{ fontSize: '11px', fontWeight: 600, color: '#3A4250' }}>
                        ● Company update
                      </span>
                      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2,minmax(0,1fr))', gap: '10px', flex: 1, minHeight: 0 }}>
                        {op.cards.map((cd, i) => (
                          <div key={i} style={css(cd.styleSm)}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', gap: '8px', alignItems: 'flex-start' }}>
                              <span className="mono" style={{ fontSize: '10.5px', fontWeight: 700 }}>
                                {cd.title}
                              </span>
                              <span className="num" style={css(cd.tagStyleSm)}>
                                {cd.tag}
                              </span>
                            </div>
                            <span style={{ fontSize: '11.5px', lineHeight: 1.5, color: '#2A3140' }}>{cd.text}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div
                      style={{
                        flex: '0 0 300px',
                        boxSizing: 'border-box',
                        background: '#FAFAFA',
                        border: '1px solid #E7E7E7',
                        borderRadius: '14px',
                        padding: '16px 18px',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '10px',
                        marginBottom: '10px',
                      }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <span className="mono" style={{ fontSize: '11px', fontWeight: 600, color: '#3A4250' }}>
                          Our investment
                        </span>
                        <span className="mono" style={css(op.pillMono)}>
                          {op.statusTxt}
                        </span>
                      </div>
                      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                          <span className="mono" style={{ fontSize: '9px', color: '#5B6474' }}>
                            Committed
                          </span>
                          <span style={{ fontSize: '19px', fontWeight: 700 }}>{op.committedTxt}</span>
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '2px', alignItems: 'flex-end' }}>
                          <span className="mono" style={{ fontSize: '9px', color: '#5B6474' }}>
                            Stake
                          </span>
                          <span style={{ fontSize: '19px', fontWeight: 700 }}>{op.stake}</span>
                        </div>
                      </div>
                      {op.hasSplit && (
                        <span
                          style={{
                            fontSize: '10.5px',
                            lineHeight: 1.4,
                            border: '1px solid #F0D58A',
                            background: '#FFFBEA',
                            color: '#8A5300',
                            borderRadius: '8px',
                            padding: '6px 10px',
                          }}
                        >
                          {op.splitLine}
                        </span>
                      )}
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '5px', borderTop: '1px solid #E7E7E7', paddingTop: '8px' }}>
                        <span className="mono" style={{ fontSize: '9px', color: '#5B6474' }}>
                          Valuation journey
                        </span>
                        {op.journey.map((j, i) => (
                          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                            <span
                              style={{
                                flex: 1,
                                border: '1px solid #E7E7E7',
                                background: '#FFFFFF',
                                borderRadius: '7px',
                                padding: '4px 6px',
                                display: 'flex',
                                flexDirection: 'column',
                                alignItems: 'center',
                              }}
                            >
                              <span style={{ fontSize: '12.5px', fontWeight: 700 }}>{j.entry}</span>
                              <span className="mono" style={{ fontSize: '7.5px', color: '#5B6474' }}>
                                {j.label}
                              </span>
                            </span>
                            <span aria-hidden="true" style={{ color: '#9AA3B2', fontSize: '11px' }}>
                              →
                            </span>
                            <span style={css(j.curStyleSm)}>
                              <span style={{ fontSize: '12.5px', fontWeight: 700 }}>{j.current}</span>
                              <span className="mono" style={{ fontSize: '7.5px' }}>
                                Current
                              </span>
                            </span>
                          </div>
                        ))}
                      </div>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '2px', borderTop: '1px solid #E7E7E7', paddingTop: '8px' }}>
                        <span className="mono" style={{ fontSize: '9px', color: '#5B6474' }}>
                          Holding value
                        </span>
                        <span style={{ fontSize: '30px', fontWeight: 800, letterSpacing: '-0.02em' }}>{op.holdingTxt}</span>
                        <span className="num" style={css(op.moicLineStyle)}>
                          {op.moicLine}
                        </span>
                      </div>
                      <div
                        style={{ marginTop: 'auto', display: 'flex', flexDirection: 'column', gap: '2px', borderTop: '1px solid #E7E7E7', paddingTop: '8px' }}
                      >
                        <span className="mono" style={{ fontSize: '9px', color: '#5B6474' }}>
                          Status
                        </span>
                        <span style={css(op.statusBigSm)}>{op.statusTxt}</span>
                        <span className="mono" style={{ fontSize: '8.5px', color: '#5B6474', marginTop: '4px' }}>
                          ● {vm.fund.reportName} · all figures INR Cr
                        </span>
                      </div>
                    </div>
                  </div>
                  <div style={{ padding: '4px 56px 12px', display: 'flex', justifyContent: 'space-between' }}>
                    <span className="mono" style={{ fontSize: '9px', color: '#5B6474' }}>
                      {op.page} / Portfolio one-pager
                    </span>
                    <span className="mono" style={{ fontSize: '9px', color: '#5B6474' }}>
                      Confidential · LP distribution only
                    </span>
                  </div>
                  {op.boxes.map((bx, i) => (
                    <div key={i} style={css(bx.style)}>
                      {bx.showHandle && (
                        <button
                          type="button"
                          aria-label={bx.handleLabel}
                          onPointerDown={bx.down}
                          onPointerMove={bx.move}
                          onPointerUp={bx.up}
                          onClick={bx.sel}
                          style={css(bx.handleStyle)}
                        >
                          <svg
                            aria-hidden="true"
                            width="14"
                            height="14"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <path d="M12 3v18M3 12h18M12 3l-3 3M12 3l3 3M12 21l-3-3M12 21l3-3M3 12l3-3M3 12l3 3M21 12l-3-3M21 12l-3 3" />
                          </svg>
                        </button>
                      )}
                      {bx.isText && <span style={css(bx.textStyle)}>{bx.text}</span>}
                      {bx.isHeading && <span style={css(bx.textStyle)}>{bx.text}</span>}
                      {bx.isBullets && (
                        <ul style={css(bx.listStyle)}>
                          {bx.items.map((it, i) => (
                            <li key={i} style={{ margin: '0 0 4px' }}>
                              {it.t}
                            </li>
                          ))}
                        </ul>
                      )}
                      {bx.isKpi && (
                        <span style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                          <span className="mono" style={{ fontSize: '9.5px', color: '#5B6474' }}>
                            {bx.label}
                          </span>
                          <span style={css(bx.valueStyle)}>{bx.value}</span>
                          <span style={{ fontSize: '11px', color: '#0B7A4B' }}>{bx.note}</span>
                        </span>
                      )}
                      {bx.isCallout && <span style={css(bx.textStyle)}>{bx.text}</span>}
                      {bx.isQuote && <span style={css(bx.textStyle)}>{bx.text}</span>}
                    </div>
                  ))}
                </article>
                {op.editing && (
                  <div
                    className="panel"
                    style={{
                      width: '1120px',
                      boxSizing: 'border-box',
                      marginTop: '-12px',
                      padding: '18px 24px',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '14px',
                      border: `2px solid ${vm.brand}`,
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px' }}>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                        <span style={{ fontSize: '15px', fontWeight: 700 }}>Edit {op.name}</span>
                        <span style={{ fontSize: '12px', color: '#5B6474' }}>Changes show on the slide above as you type. They apply to this report only.</span>
                      </div>
                      <div style={{ display: 'flex', gap: '10px' }}>
                        <button onClick={op.reset} className="btn">
                          Reset slide
                        </button>
                        <button
                          onClick={vm.closeEd}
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
                          Done
                        </button>
                      </div>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                      <label style={{ fontSize: '12px', fontWeight: 600 }} htmlFor={`eDesc${op.key}`}>
                        Description
                      </label>
                      <textarea
                        id={`eDesc${op.key}`}
                        value={op.desc}
                        onChange={op.setDesc}
                        style={{
                          minHeight: '56px',
                          border: '1px solid #D5DAE1',
                          borderRadius: '8px',
                          padding: '10px 12px',
                          font: 'inherit',
                          fontSize: '13px',
                          lineHeight: 1.5,
                        }}
                      ></textarea>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,minmax(0,1fr))', gap: '12px' }}>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                        <span style={{ fontSize: '12px', fontWeight: 600 }}>Status</span>
                        <input className="fld" aria-label="Status" value={op.statusTxt} onChange={op.setStatus} />
                      </div>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                        <span style={{ fontSize: '12px', fontWeight: 600 }}>Stake</span>
                        <input className="fld" aria-label="Stake" value={op.stake} onChange={op.setStake} />
                      </div>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                        <span style={{ fontSize: '12px', fontWeight: 600 }}>Holding value</span>
                        <input className="fld" aria-label="Holding value" value={op.holdingTxt} onChange={op.setHolding} />
                      </div>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                        <span style={{ fontSize: '12px', fontWeight: 600 }}>MOIC line</span>
                        <input className="fld" aria-label="MOIC line" value={op.moicLine} onChange={op.setMoic} />
                      </div>
                    </div>
                    <span style={{ fontSize: '12px', fontWeight: 600 }}>Company update cards</span>
                    {op.cardsEd.map((r, i) => (
                      <div key={i} style={{ display: 'grid', gridTemplateColumns: '200px 160px minmax(0,1fr)', gap: '10px', alignItems: 'start' }}>
                        <input className="fld" aria-label={r.lT} value={r.t} onChange={r.setT} />
                        <input className="fld" aria-label={r.lTag} value={r.tag} onChange={r.setTag} />
                        <textarea
                          aria-label={r.lX}
                          value={r.x}
                          onChange={r.setX}
                          style={{
                            minHeight: '56px',
                            border: '1px solid #D5DAE1',
                            borderRadius: '8px',
                            padding: '10px 12px',
                            font: 'inherit',
                            fontSize: '13px',
                            lineHeight: 1.5,
                          }}
                        ></textarea>
                      </div>
                    ))}
                  </div>
                )}
              </>
            )}
          </Fragment>
        ))}
        {vm.editMode && (
          <div style={{ width: '1120px', display: 'grid', gridTemplateColumns: 'minmax(0,1fr) minmax(0,1fr)', gap: '16px', alignItems: 'start' }}>
            <section aria-labelledby="boxesH" className="panel" style={{ padding: '18px 20px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                <h3 id="boxesH" style={{ margin: 0, fontSize: '15px', fontWeight: 700 }}>
                  Add text to this slide
                </h3>
                <span style={{ fontSize: '12px', color: '#5B6474' }}>New items appear on the slide. Drag the round handle to place them anywhere.</span>
              </div>
              <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                {vm.addKinds.map((k, i) => (
                  <button key={i} type="button" onClick={k.add} className="btn" style={{ minHeight: '36px', padding: '0 12px', fontSize: '13px' }}>
                    {k.label}
                  </button>
                ))}
              </div>
              {vm.noBoxes && <p style={{ margin: 0, fontSize: '13px', color: '#5B6474' }}>Nothing added to this slide yet.</p>}
              {vm.curBoxes.map((b, i) => (
                <div key={i} style={css(b.rowStyle)}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px' }}>
                    <button type="button" onClick={b.sel} className="lk" style={{ fontSize: '13px', fontWeight: 700, minHeight: '28px' }}>
                      {b.kindLabel}
                    </button>
                    <div style={{ display: 'flex', gap: '4px', alignItems: 'center' }}>
                      {b.sizes.map((z, i) => (
                        <button key={i} type="button" onClick={z.pick} aria-pressed={z.on} aria-label={z.aria} style={css(z.style)}>
                          {z.label}
                        </button>
                      ))}
                      <button
                        type="button"
                        onClick={b.del}
                        className="btn"
                        style={{ minHeight: '32px', padding: '0 10px', fontSize: '12px', color: '#B4232F' }}
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                  {b.isKpi && (
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '6px' }}>
                      <input className="fld" aria-label="Label" value={b.label} onChange={b.setLabel} placeholder="Label" />
                      <input className="fld" aria-label="Figure" value={b.value} onChange={b.setValue} placeholder="Figure" />
                      <input className="fld" aria-label="Note" value={b.note} onChange={b.setNote} placeholder="Note" />
                    </div>
                  )}
                  {b.isBullets && (
                    <textarea
                      aria-label="Points, one per line"
                      value={b.itemsTxt}
                      onChange={b.setItems}
                      style={{
                        minHeight: '70px',
                        border: '1px solid #D5DAE1',
                        borderRadius: '8px',
                        padding: '8px 10px',
                        font: 'inherit',
                        fontSize: '13px',
                        lineHeight: 1.5,
                      }}
                    ></textarea>
                  )}
                  {b.isPlain && (
                    <textarea
                      aria-label="Text"
                      value={b.text}
                      onChange={b.setText}
                      style={{
                        minHeight: '52px',
                        border: '1px solid #D5DAE1',
                        borderRadius: '8px',
                        padding: '8px 10px',
                        font: 'inherit',
                        fontSize: '13px',
                        lineHeight: 1.5,
                      }}
                    ></textarea>
                  )}
                </div>
              ))}
            </section>
            <section aria-labelledby="chatH" className="panel" style={{ padding: '18px 20px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                <h3 id="chatH" style={{ margin: 0, fontSize: '15px', fontWeight: 700 }}>
                  Ask to add something
                </h3>
                <span style={{ fontSize: '12px', color: '#5B6474' }}>
                  Describe what you want and it is laid out on slide {vm.slideNo} as a list, key figure, heading, callout or text.
                </span>
              </div>
              <div
                role="log"
                aria-label="Slide assistant"
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '8px',
                  maxHeight: '260px',
                  overflowY: 'auto',
                  background: '#F8F9FB',
                  border: '1px solid #E3E6EB',
                  borderRadius: '10px',
                  padding: '12px',
                }}
              >
                {vm.noChat && <span style={{ fontSize: '13px', color: '#5B6474' }}>Try one of the examples below, or write your own.</span>}
                {vm.chatMsgs.map((m, i) => (
                  <div key={i} style={css(m.style)}>
                    <span style={{ fontSize: '13px', lineHeight: 1.5 }}>{m.text}</span>
                    <span style={{ fontSize: '11px', color: '#5B6474' }}>{m.meta}</span>
                  </div>
                ))}
              </div>
              <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                {vm.chatIdeas.map((c, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={c.pick}
                    style={{
                      minHeight: '32px',
                      padding: '0 10px',
                      border: '1px solid #D5DAE1',
                      borderRadius: '16px',
                      background: '#FFFFFF',
                      font: 'inherit',
                      fontSize: '12px',
                      color: '#3A4250',
                      cursor: 'pointer',
                      textAlign: 'left',
                    }}
                  >
                    {c.label}
                  </button>
                ))}
              </div>
              <form onSubmit={vm.sendChat} style={{ display: 'flex', gap: '8px' }}>
                <input
                  className="fld"
                  aria-label="What should go on this slide?"
                  value={vm.chatIn}
                  onChange={vm.setChatIn}
                  placeholder="e.g. 3 points: revenue up 40%; two new logos; CFO hired"
                />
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
                    flex: 'none',
                  }}
                >
                  Add
                </button>
              </form>
              <span style={{ fontSize: '11px', color: '#5B6474' }}>
                Prototype: a simple rule-based reader does the layout here. The full version would use an AI model.
              </span>
            </section>
          </div>
        )}
        <section aria-label="All slides" style={{ width: '1120px', display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '8px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
            <span style={{ fontSize: '13px', fontWeight: 600, color: '#3A4250' }}>All slides</span>
            <span style={{ fontSize: '12px', color: '#5B6474' }}>Click a slide to open it</span>
          </div>
          <div style={{ display: 'flex', gap: '10px', overflowX: 'auto', padding: '4px 2px 12px' }}>
            {vm.thumbs.map((t, i) => (
              <button key={i} onClick={t.pick} aria-current={t.cur} aria-label={t.aria} style={css(t.style)}>
                <span style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%' }}>
                  <span className="num" style={{ fontSize: '11px', color: '#5B6474' }}>
                    {t.n}
                  </span>
                  {t.edited && (
                    <span style={{ fontSize: '10px', fontWeight: 700, padding: '1px 6px', borderRadius: '8px', background: '#FFF6E0', color: '#8A5300' }}>
                      Edited
                    </span>
                  )}
                </span>
                <span style={{ fontSize: '13px', fontWeight: 700, lineHeight: 1.25, textAlign: 'left' }}>{t.title}</span>
                <span style={css(t.subStyle)}>{t.sub}</span>
              </button>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
