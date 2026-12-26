import { css } from '../lib/css.js';

// Firm-wide totals, fund cards and open issues.
export default function Overview({ vm }) {
  return (
    <>
      <header style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-end', justifyContent: 'space-between', gap: '16px' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
          <span style={{ fontSize: '13px', color: '#5B6474' }}>{vm.greeting}</span>
          <h1 style={{ margin: 0, fontFamily: vm.headFont, fontSize: '30px', fontWeight: 700 }}>{vm.firm} overview</h1>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
          <button onClick={vm.openAdd} className="btn">
            + Add company
          </button>
          <button
            onClick={vm.goInbox}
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
            Review inbox ({vm.inboxCount})
          </button>
        </div>
      </header>
      <section aria-label="Firm totals" style={{ display: 'grid', gridTemplateColumns: 'repeat(5,minmax(0,1fr))', gap: '12px' }}>
        <div className="panel" style={{ padding: '18px 20px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <span style={{ fontSize: '13px', color: '#5B6474' }}>Committed</span>
          <span className="num" style={{ fontSize: '28px' }}>
            {vm.firmCommitted}
          </span>
          <span style={{ fontSize: '12px', color: '#5B6474' }}>{vm.firmFundsNote}</span>
        </div>
        <div className="panel" style={{ padding: '18px 20px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <span style={{ fontSize: '13px', color: '#5B6474' }}>Holding value</span>
          <span className="num" style={{ fontSize: '28px' }}>
            {vm.firmHolding}
          </span>
          <span style={{ fontSize: '12px', color: '#5B6474' }}>unaudited, GP marks</span>
        </div>
        <div className="panel" style={{ padding: '18px 20px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <span style={{ fontSize: '13px', color: '#5B6474' }}>Value appreciation</span>
          <span className="num" style={{ fontSize: '28px', color: '#0B7A4B' }}>
            {vm.firmMult}
          </span>
          <span style={{ fontSize: '12px', color: '#5B6474' }}>holding ÷ committed</span>
        </div>
        <div className="panel" style={{ padding: '18px 20px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <span style={{ fontSize: '13px', color: '#5B6474' }}>Portfolio companies</span>
          <span className="num" style={{ fontSize: '28px' }}>
            {vm.firmCos}
          </span>
          <span style={{ fontSize: '12px', color: '#5B6474' }}>{vm.firmCosNote}</span>
        </div>
        <button
          onClick={vm.goInbox}
          className="card panel"
          style={{ padding: '18px 20px', display: 'flex', flexDirection: 'column', gap: '8px', alignItems: 'flex-start' }}
        >
          <span style={{ fontSize: '13px', color: '#5B6474' }}>Waiting on data</span>
          <span className="num" style={{ fontSize: '28px' }}>
            {vm.firmRecv}
          </span>
          <span style={{ fontSize: '12px', color: '#8A5300', fontWeight: 600 }}>{vm.firmRecvNote}</span>
        </button>
      </section>
      <section aria-labelledby="fundsH" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <h2 id="fundsH" style={{ margin: 0, fontFamily: vm.headFont, fontSize: '18px', fontWeight: 700 }}>
          Funds
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2,minmax(0,1fr))', gap: '12px' }}>
          {vm.fundCards.map((fc, i) => (
            <button
              key={i}
              onClick={fc.open}
              className="card panel"
              style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '16px', alignItems: 'stretch' }}
            >
              <span style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '12px' }}>
                <span style={{ fontFamily: vm.headFont, fontSize: '18px', fontWeight: 700 }}>{fc.name}</span>
                <span style={{ fontSize: '12px', color: '#5B6474' }}>{fc.meta}</span>
              </span>
              <span style={{ display: 'grid', gridTemplateColumns: 'repeat(3,minmax(0,1fr))', gap: '8px' }}>
                <span style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                  <span style={{ fontSize: '12px', color: '#5B6474' }}>Committed</span>
                  <span className="num" style={{ fontSize: '20px' }}>
                    {fc.committed}
                  </span>
                </span>
                <span style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                  <span style={{ fontSize: '12px', color: '#5B6474' }}>Holding value</span>
                  <span className="num" style={{ fontSize: '20px' }}>
                    {fc.holding}
                  </span>
                </span>
                <span style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                  <span style={{ fontSize: '12px', color: '#5B6474' }}>Appreciation</span>
                  <span className="num" style={{ fontSize: '20px', color: '#0B7A4B' }}>
                    {fc.mult}
                  </span>
                </span>
              </span>
              <span style={{ fontSize: '13px', color: '#3A4250' }}>{fc.mix}</span>
              <span style={{ display: 'flex', justifyContent: 'space-between', gap: '12px', fontSize: '13px' }}>
                <span style={{ color: '#8A5300', fontWeight: 600 }}>{fc.flags}</span>
                <span style={{ fontWeight: 600 }}>Open portfolio</span>
              </span>
            </button>
          ))}
        </div>
      </section>
      <section aria-labelledby="att" className="panel" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '12px', flexWrap: 'wrap' }}>
          <h2 id="att" style={{ margin: 0, fontFamily: vm.headFont, fontSize: '18px', fontWeight: 700 }}>
            Issues found in this quarter's updates
          </h2>
          <span style={{ fontSize: '13px', color: '#5B6474' }}>Checked across both funds · click to open the company</span>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,minmax(0,1fr))', gap: '12px' }}>
          {vm.attention.map((a, i) => (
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
