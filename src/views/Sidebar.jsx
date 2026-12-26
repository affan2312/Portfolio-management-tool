import { css } from '../lib/css.js';

// Left menu: pages, funds and the GP / Associate switch.
export default function Sidebar({ vm }) {
  return (
    <nav
      aria-label="Main"
      style={{
        flex: '0 0 248px',
        boxSizing: 'border-box',
        background: '#FFFFFF',
        borderRight: '1px solid #E3E6EB',
        padding: '24px 16px',
        display: 'flex',
        flexDirection: 'column',
        gap: '24px',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '0 8px', minHeight: '44px' }}>
        {vm.hasLogo && <img src={vm.logo} alt={`${vm.firm} logo`} style={{ maxWidth: '120px', maxHeight: '40px', objectFit: 'contain' }} />}
        {vm.noLogo && (
          <div style={{ display: 'flex', gap: '5px' }} aria-hidden="true">
            <span style={{ width: '11px', height: '11px', borderRadius: '6px', background: '#161616' }} />
            <span style={{ width: '11px', height: '11px', borderRadius: '6px', background: '#8A94A6' }} />
            <span style={{ width: '11px', height: '11px', borderRadius: '6px', background: '#C9CFD8' }} />
          </div>
        )}
        <span style={{ fontWeight: 700, fontSize: '15px', letterSpacing: '0.14em', textTransform: 'uppercase' }}>{vm.firm}</span>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
        {vm.navTop.map((n, i) => (
          <button key={i} onClick={n.go} aria-current={n.cur} style={css(n.style)}>
            <span>{n.label}</span>
          </button>
        ))}
        <div
          role="group"
          aria-label="Funds"
          style={{ display: 'flex', flexDirection: 'column', gap: '2px', margin: '2px 0 6px 12px', paddingLeft: '10px', borderLeft: '1px solid #E3E6EB' }}
        >
          {vm.fundNav.map((fd, i) => (
            <button key={i} onClick={fd.pick} aria-current={fd.cur} style={css(fd.style)}>
              <span style={{ fontSize: '14px' }}>{fd.name}</span>
              <span style={{ fontSize: '12px', color: '#5B6474' }}>{fd.meta}</span>
            </button>
          ))}
          <button
            onClick={vm.addFund}
            style={{
              minHeight: '36px',
              padding: '0 10px',
              border: 'none',
              background: 'transparent',
              font: 'inherit',
              fontSize: '13px',
              color: '#5B6474',
              cursor: 'pointer',
              textAlign: 'left',
            }}
          >
            + Add a fund
          </button>
        </div>
        {vm.navBottom.map((n, i) => (
          <button key={i} onClick={n.go} aria-current={n.cur} style={css(n.style)}>
            <span>{n.label}</span>
            {n.hasBadge && (
              <span className="num" style={{ fontSize: '12px', background: vm.brand, color: vm.onBrand, borderRadius: '10px', padding: '2px 8px' }}>
                {n.badge}
              </span>
            )}
          </button>
        ))}
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', padding: '0 8px' }}>
        <span style={{ fontSize: '12px', color: '#5B6474' }}>Signed in as</span>
        <div role="group" aria-label="Role" style={{ display: 'flex', gap: '4px', background: '#EEF1F5', borderRadius: '8px', padding: '3px' }}>
          {vm.roles.map((r, i) => (
            <button key={i} onClick={r.pick} aria-pressed={r.on} style={css(r.style)}>
              {r.label}
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
}
