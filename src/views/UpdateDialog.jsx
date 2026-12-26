import { css } from '../lib/css.js';

// Form for logging a quarterly update, with live checks.
export default function UpdateDialog({ vm }) {
  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        background: 'rgba(18,23,34,0.45)',
        zIndex: 20,
        display: 'flex',
        alignItems: 'flex-start',
        justifyContent: 'center',
        padding: '32px 16px',
        overflowY: 'auto',
        boxSizing: 'border-box',
      }}
    >
      <form
        role="dialog"
        aria-modal="true"
        aria-labelledby="updTitle"
        onSubmit={vm.publishUpd}
        style={{
          width: '100%',
          maxWidth: '820px',
          background: '#FFFFFF',
          borderRadius: '12px',
          boxShadow: '0 20px 48px rgba(0,0,0,0.25)',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        <div
          style={{
            padding: '22px 24px',
            borderBottom: '1px solid #E3E6EB',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '12px',
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
            <h2 id="updTitle" style={{ margin: 0, fontFamily: vm.headFont, fontSize: '22px', fontWeight: 700 }}>
              {vm.updTitle}
            </h2>
            <span style={{ fontSize: '13px', color: '#5B6474' }}>
              Attach what the founder sent and type in the key numbers. Everything is checked before it goes live.
            </span>
          </div>
          <button
            type="button"
            onClick={vm.closeUpd}
            aria-label="Close"
            style={{
              width: '44px',
              height: '44px',
              border: 'none',
              background: '#F5F6F8',
              borderRadius: '8px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#121722" strokeWidth="2" strokeLinecap="round">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>
        <div style={{ padding: '22px 24px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {vm.updPick && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <label htmlFor="uCo" style={{ fontSize: '13px', fontWeight: 600 }}>
                Startup
              </label>
              <select id="uCo" className="fld" value={vm.updId} onChange={vm.setUpdCo}>
                <option value="">Choose a startup</option>
                {vm.updOptions.map((o, i) => (
                  <option key={i} value={o.id}>
                    {o.label}
                  </option>
                ))}
              </select>
            </div>
          )}
          <div style={{ display: 'flex', gap: '28px', flexWrap: 'wrap' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <span style={{ fontSize: '13px', fontWeight: 600 }}>Period</span>
              <div role="group" aria-label="Period" style={{ display: 'flex', gap: '6px' }}>
                {vm.updPeriods.map((o, i) => (
                  <button key={i} type="button" onClick={o.pick} aria-pressed={o.on} style={css(o.style)}>
                    {o.label}
                  </button>
                ))}
              </div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <span style={{ fontSize: '13px', fontWeight: 600 }}>Tracked on</span>
              <span style={{ fontSize: '14px', color: '#3A4250', minHeight: '36px', display: 'flex', alignItems: 'center' }}>{vm.updProfileTxt}</span>
            </div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <span style={{ fontSize: '13px', fontWeight: 600 }}>Source files</span>
            <div
              style={{
                border: '2px dashed #C3CAD4',
                borderRadius: '10px',
                padding: '16px',
                display: 'flex',
                alignItems: 'center',
                gap: '14px',
                position: 'relative',
              }}
            >
              <label
                htmlFor="uFiles"
                style={{
                  minHeight: '44px',
                  display: 'flex',
                  alignItems: 'center',
                  padding: '0 16px',
                  border: '1px solid #D5DAE1',
                  borderRadius: '8px',
                  background: '#FFFFFF',
                  fontSize: '14px',
                  cursor: 'pointer',
                  flex: 'none',
                }}
              >
                Attach MIS, deck or sheet
              </label>
              <input
                id="uFiles"
                type="file"
                multiple=""
                accept=".pdf,.xlsx,.xls,.csv,.pptx,.png,.jpg"
                onChange={vm.setUpdFiles}
                style={{ position: 'absolute', width: '1px', height: '1px', opacity: 0, overflow: 'hidden' }}
              />
              <span style={{ fontSize: '13px', color: '#5B6474' }}>{vm.updFilesTxt}</span>
            </div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <span style={{ fontSize: '13px', fontWeight: 600 }}>
              Key numbers <span style={{ fontWeight: 400, color: '#5B6474' }}>· leave blank what you don't have</span>
            </span>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5,minmax(0,1fr))', gap: '12px' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <label htmlFor="uRev" style={{ fontSize: '12px', fontWeight: 600 }}>
                  {vm.updRevLabel}
                </label>
                <input id="uRev" className="fld num" type="number" min="0" step="0.01" value={vm.uf.rev} onChange={vm.setURev} placeholder="₹ Cr" />
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <label htmlFor="uBurn" style={{ fontSize: '12px', fontWeight: 600 }}>
                  Monthly net burn
                </label>
                <input id="uBurn" className="fld num" type="number" min="0" step="0.1" value={vm.uf.burn} onChange={vm.setUBurn} placeholder="₹ L" />
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <label htmlFor="uCash" style={{ fontSize: '12px', fontWeight: 600 }}>
                  Cash in bank
                </label>
                <input id="uCash" className="fld num" type="number" min="0" step="0.01" value={vm.uf.cash} onChange={vm.setUCash} placeholder="₹ Cr" />
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <label htmlFor="uHead" style={{ fontSize: '12px', fontWeight: 600 }}>
                  Headcount
                </label>
                <input id="uHead" className="fld num" type="number" min="0" step="1" value={vm.uf.head} onChange={vm.setUHead} placeholder="people" />
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <label htmlFor="uVal" style={{ fontSize: '12px', fontWeight: 600 }}>
                  New round valuation
                </label>
                <input id="uVal" className="fld num" type="number" min="0" step="0.01" value={vm.uf.val} onChange={vm.setUVal} placeholder="₹ Cr, if priced" />
              </div>
            </div>
            <span style={{ fontSize: '13px', color: '#3A4250' }}>{vm.updRunwayTxt}</span>
          </div>
          {vm.updIsMile && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <span style={{ fontSize: '13px', fontWeight: 600 }}>Milestones</span>
              {vm.updMiles.map((m, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '6px 0', borderBottom: '1px solid #EEF0F3' }}>
                  <span style={{ flex: 1, fontSize: '14px' }}>{m.name}</span>
                  <div role="group" aria-label={m.name} style={{ display: 'flex', gap: '4px' }}>
                    {m.opts.map((o, i) => (
                      <button key={i} type="button" onClick={o.pick} aria-pressed={o.on} style={css(o.style)}>
                        {o.label}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <label htmlFor="uNewMile" style={{ fontSize: '12px', fontWeight: 600 }}>
                  New milestone (optional)
                </label>
                <input id="uNewMile" className="fld" value={vm.uf.newMile} onChange={vm.setUNewMile} placeholder="e.g. First paid pilot signed" />
              </div>
            </div>
          )}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <span style={{ fontSize: '13px', fontWeight: 600 }}>
              Highlights for the LP one-pager <span style={{ fontWeight: 400, color: '#5B6474' }}>· up to four, replaces last quarter's cards</span>
            </span>
            {vm.updHl.map((h, i) => (
              <div key={i} style={{ display: 'grid', gridTemplateColumns: '220px minmax(0,1fr)', gap: '10px' }}>
                <input className="fld" aria-label={h.tLabel} value={h.t} onChange={h.setT} placeholder={h.tPh} />
                <input className="fld" aria-label={h.xLabel} value={h.x} onChange={h.setX} placeholder={h.xPh} />
              </div>
            ))}
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <label htmlFor="uNote" style={{ fontSize: '13px', fontWeight: 600 }}>
              Team note <span style={{ fontWeight: 400, color: '#5B6474' }}>· internal, not shown to LPs</span>
            </label>
            <textarea
              id="uNote"
              value={vm.uf.note}
              onChange={vm.setUNote}
              style={{
                minHeight: '70px',
                border: '1px solid #D5DAE1',
                borderRadius: '8px',
                padding: '10px 12px',
                font: 'inherit',
                fontSize: '14px',
                color: '#121722',
              }}
              placeholder="Context from the founder call"
            ></textarea>
          </div>
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '8px',
              background: '#F8F9FB',
              border: '1px solid #E3E6EB',
              borderRadius: '10px',
              padding: '14px 16px',
            }}
          >
            <span style={{ fontSize: '13px', fontWeight: 700 }}>Checks before publishing</span>
            {vm.updChecks.map((k, i) => (
              <span key={i} style={css(k.style)}>
                {k.text}
              </span>
            ))}
          </div>
        </div>
        <div
          style={{ padding: '16px 24px', borderTop: '1px solid #E3E6EB', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '10px' }}
        >
          <span style={{ fontSize: '13px', color: '#5B6474' }}>{vm.updShareTxt}</span>
          <div style={{ display: 'flex', gap: '10px' }}>
            <button type="button" onClick={vm.closeUpd} className="btn">
              Cancel
            </button>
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
              Publish update
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
