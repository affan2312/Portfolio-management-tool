import { css } from '../lib/css.js';

// Logo, colours and fonts for white-labelling.
export default function Branding({ vm }) {
  return (
    <>
      <header style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
        <span style={{ fontSize: '13px', color: '#5B6474' }}>Drop your logo and the colours are set up across the app, PDF reports and slides.</span>
        <h1 style={{ margin: 0, fontFamily: vm.headFont, fontSize: '30px', fontWeight: 700 }}>Settings & branding</h1>
      </header>
      <div style={{ display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
        <section aria-label="Logo" style={{ flex: '1 1 400px', minWidth: 0, display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div onDrop={vm.onDrop} onDragOver={vm.onDragOver} onDragLeave={vm.onDragLeave} style={css(vm.dropStyle)}>
            {vm.hasLogo && <img src={vm.logo} alt={`${vm.firm} logo`} style={{ maxWidth: '240px', maxHeight: '96px', objectFit: 'contain' }} />}
            {vm.noLogo && (
              <svg
                aria-hidden="true"
                width="40"
                height="40"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#5B6474"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M12 16V4" />
                <path d="M7 9l5-5 5 5" />
                <path d="M4 16v3a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-3" />
              </svg>
            )}
            <span style={{ fontSize: '18px', fontWeight: 600 }}>{vm.dropTitle}</span>
            <span style={{ fontSize: '13px', color: '#5B6474' }}>PNG, SVG or JPG · a transparent background works best</span>
            <label
              htmlFor="logoFile"
              style={{
                minHeight: '44px',
                display: 'flex',
                alignItems: 'center',
                padding: '0 18px',
                borderRadius: '8px',
                background: vm.brand,
                color: vm.onBrand,
                fontSize: '14px',
                fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              {vm.dropButton}
            </label>
            <input
              id="logoFile"
              type="file"
              accept="image/png,image/svg+xml,image/jpeg,image/webp"
              onChange={vm.onFile}
              style={{ position: 'absolute', width: '1px', height: '1px', opacity: 0, overflow: 'hidden' }}
            />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <span style={{ fontSize: '13px', color: '#5B6474' }}>No logo handy? Try a sample:</span>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              {vm.samples.map((s, i) => (
                <button
                  key={i}
                  onClick={s.pick}
                  aria-label={s.label}
                  style={{
                    minHeight: '52px',
                    padding: '6px 12px',
                    border: '1px solid #D5DAE1',
                    borderRadius: '8px',
                    background: '#FFFFFF',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                  }}
                >
                  <img src={s.src} alt="" style={{ height: '36px', width: 'auto' }} />
                </button>
              ))}
            </div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', maxWidth: '360px' }}>
            <label htmlFor="firmName" style={{ fontSize: '13px', fontWeight: 600 }}>
              Firm name
            </label>
            <input id="firmName" className="fld" value={vm.firm} onChange={vm.setFirm} />
          </div>
        </section>
        <section
          aria-labelledby="setup"
          className="panel"
          style={{ flex: '1 1 480px', minWidth: 0, padding: '24px', display: 'flex', flexDirection: 'column', gap: '18px' }}
        >
          <h2 id="setup" style={{ margin: 0, fontFamily: vm.headFont, fontSize: '18px', fontWeight: 700 }}>
            {vm.setupTitle}
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            {vm.steps.map((st, i) => (
              <div key={i} style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                <span style={css(st.dotStyle)}>
                  <svg
                    aria-hidden="true"
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M5 12l5 5 9-10" />
                  </svg>
                </span>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                  <span style={{ fontSize: '14px', fontWeight: 600 }}>{st.title}</span>
                  <span style={{ fontSize: '13px', lineHeight: 1.5, color: '#3A4250' }}>{st.detail}</span>
                </div>
              </div>
            ))}
          </div>
          {vm.hasPalette && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <span style={{ fontSize: '13px', color: '#5B6474' }}>Colours found in your logo</span>
              <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                {vm.paletteChips.map((p, i) => (
                  <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px' }}>
                    <span style={css(p.style)} />
                    <span className="num" style={{ fontSize: '11px', color: '#3A4250' }}>
                      {p.hex}
                    </span>
                    <span style={{ fontSize: '11px', fontWeight: 600 }}>{p.role}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>
      </div>
      <details className="panel" style={{ padding: '0 24px' }}>
        <summary style={{ minHeight: '52px', display: 'flex', alignItems: 'center', cursor: 'pointer', fontSize: '15px', fontWeight: 600 }}>
          Fine-tune (optional)
        </summary>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', padding: '8px 0 24px' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <h3 style={{ margin: 0, fontSize: '14px', fontWeight: 600 }}>Brand colour</h3>
            <div role="group" aria-label="Brand colour" style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
              {vm.swatches.map((s, i) => (
                <button key={i} onClick={s.pick} aria-label={s.hex} aria-pressed={s.on} style={css(s.style)}></button>
              ))}
            </div>
            <span style={css(vm.checkStyle)}>{vm.check}</span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <h3 style={{ margin: 0, fontSize: '14px', fontWeight: 600 }}>Heading font</h3>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              {vm.fonts.map((f, i) => (
                <button key={i} onClick={f.pick} aria-pressed={f.on} style={css(f.style)}>
                  {f.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </details>
    </>
  );
}
