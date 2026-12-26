import { css } from '../lib/css.js';

// Floating "Ask the portfolio" chat.
export default function Assistant({ vm }) {
  return (
    <>
      <button onClick={vm.toggleBot} aria-label={vm.botLabel} aria-expanded={vm.botExpanded} style={css(vm.botBtnStyle)}>
        {vm.botClosed && (
          <svg
            aria-hidden="true"
            width="26"
            height="26"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z" />
            <path d="M8.5 11h7M8.5 14h4" />
          </svg>
        )}
        {vm.botOpen && (
          <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        )}
      </button>
      {vm.botOpen && (
        <section
          aria-labelledby="botH"
          style={{
            position: 'fixed',
            right: '28px',
            bottom: '100px',
            zIndex: 25,
            width: '400px',
            height: '540px',
            boxSizing: 'border-box',
            background: '#FFFFFF',
            border: '1px solid #E3E6EB',
            borderRadius: '16px',
            boxShadow: '0 20px 48px rgba(18,23,34,0.22)',
            display: 'flex',
            flexDirection: 'column',
            overflow: 'hidden',
          }}
        >
          <div style={{ padding: '16px 18px', borderBottom: '1px solid #E3E6EB', display: 'flex', flexDirection: 'column', gap: '2px' }}>
            <h2 id="botH" style={{ margin: 0, fontFamily: vm.headFont, fontSize: '17px', fontWeight: 700 }}>
              Ask the portfolio
            </h2>
            <span style={{ fontSize: '12px', color: '#5B6474' }}>
              Ask a question or say what to change in plain words. Every edit shows old → new, and "undo" reverses it.
            </span>
          </div>
          <div
            role="log"
            aria-live="polite"
            style={{ flex: 1, overflowY: 'auto', padding: '14px 16px', display: 'flex', flexDirection: 'column', gap: '8px', background: '#F8F9FB' }}
          >
            {vm.noBot && <span style={{ fontSize: '13px', lineHeight: 1.5, color: '#3A4250' }}>Try one of these, or type "help".</span>}
            {vm.botMsgs.map((m, i) => (
              <div key={i} style={css(m.style)}>
                {m.text}
              </div>
            ))}
          </div>
          <div style={{ padding: '10px 14px 0', display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
            {vm.botIdeas.map((c, i) => (
              <button
                key={i}
                type="button"
                onClick={c.pick}
                style={{
                  minHeight: '30px',
                  padding: '0 10px',
                  border: '1px solid #D5DAE1',
                  borderRadius: '15px',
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
          <form onSubmit={vm.sendBotForm} style={{ padding: '12px 14px 14px', display: 'flex', gap: '8px' }}>
            <input
              className="fld"
              aria-label="Ask or tell the portfolio something"
              value={vm.botIn}
              onChange={vm.setBotIn}
              placeholder="e.g. Hushrotor: revenue ₹2 Cr, cash ₹5 Cr"
            />
            <button
              type="submit"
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
                flex: 'none',
              }}
            >
              Send
            </button>
          </form>
        </section>
      )}
    </>
  );
}
