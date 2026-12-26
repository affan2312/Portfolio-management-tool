import { css } from '../lib/css.js';

// Startups waiting on data, and LP updates waiting for review.
export default function Inbox({ vm }) {
  return (
    <>
      <header style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-end', gap: '16px' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
          <span style={{ fontSize: '13px', color: '#5B6474' }}>{vm.inboxSub}</span>
          <h1 style={{ margin: 0, fontFamily: vm.headFont, fontSize: '30px', fontWeight: 700 }}>Inbox</h1>
        </div>
        <div style={{ display: 'flex', gap: '10px' }}>
          <button onClick={vm.remindAll} className="btn">
            Remind all
          </button>
          <button
            onClick={vm.openUpdAny}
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
      </header>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
        <div role="tablist" aria-label="Inbox sections" style={{ display: 'flex', gap: '6px' }}>
          {vm.inboxTabs.map((t, i) => (
            <button key={i} role="tab" onClick={t.pick} aria-selected={t.on} style={css(t.style)}>
              {t.label}
            </button>
          ))}
        </div>
        <div role="group" aria-label="Fund" style={{ display: 'flex', gap: '6px' }}>
          {vm.inboxFunds.map((t, i) => (
            <button key={i} onClick={t.pick} aria-pressed={t.on} style={css(t.style)}>
              {t.label}
            </button>
          ))}
        </div>
      </div>
      {vm.inboxEmpty && (
        <div
          className="panel"
          style={{ padding: '48px 24px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px', textAlign: 'center' }}
        >
          <h2 style={{ margin: 0, fontFamily: vm.headFont, fontSize: '20px', fontWeight: 700 }}>{vm.emptyTitle}</h2>
          <p style={{ margin: 0, fontSize: '15px', color: '#5B6474' }}>{vm.emptyText}</p>
        </div>
      )}
      {vm.inboxHas && (
        <div style={{ display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
          <section
            aria-label="Queue"
            className="panel"
            style={{ flex: '0 0 360px', display: 'flex', flexDirection: 'column', overflow: 'hidden', maxHeight: '1100px', overflowY: 'auto' }}
          >
            <div style={{ padding: '14px 18px', fontSize: '12px', color: '#5B6474', borderBottom: '1px solid #E3E6EB' }}>{vm.queueHead}</div>
            {vm.items.map((it, i) => (
              <button key={i} onClick={it.pick} aria-pressed={it.on} style={css(it.style)}>
                <span style={{ display: 'flex', justifyContent: 'space-between', gap: '8px', width: '100%' }}>
                  <span style={{ fontWeight: 600, fontSize: '14px' }}>{it.co}</span>
                  <span className="num" style={css(it.whenStyle)}>
                    {it.when}
                  </span>
                </span>
                <span style={{ fontSize: '13px', color: '#3A4250' }}>{it.what}</span>
                <span style={css(it.tagStyle)}>{it.tag}</span>
              </button>
            ))}
          </section>
          <section
            aria-label="Details"
            className="panel"
            style={{ flex: '1 1 auto', minWidth: 0, padding: '24px', display: 'flex', flexDirection: 'column', gap: '18px' }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <h2 style={{ margin: 0, fontFamily: vm.headFont, fontSize: '22px', fontWeight: 700 }}>{vm.sel.co}</h2>
              <span style={{ fontSize: '13px', color: '#5B6474' }}>{vm.sel.source}</span>
            </div>
            <p style={{ margin: 0, fontSize: '15px', lineHeight: 1.6, background: '#F5F6F8', borderRadius: '8px', padding: '14px 16px' }}>{vm.sel.summary}</p>
            {vm.sel.isMissing && (
              <>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <span style={{ fontSize: '13px', fontWeight: 600 }}>What we need</span>
                  {vm.sel.needs.map((n, i) => (
                    <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '14px' }}>
                      <span aria-hidden="true" style={{ width: '8px', height: '8px', borderRadius: '4px', background: '#C3CAD4', flex: 'none' }} />
                      {n.text}
                    </div>
                  ))}
                </div>
                <div style={{ display: 'flex', gap: '10px' }}>
                  <button
                    onClick={vm.selAddUpd}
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
                    Add update now
                  </button>
                  <button onClick={vm.selOpenCo} className="btn">
                    Open company
                  </button>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', borderTop: '1px solid #EEF0F3', paddingTop: '16px' }}>
                  <label htmlFor="rem" style={{ fontSize: '13px', fontWeight: 600 }}>
                    Or ask the founder for it
                  </label>
                  <textarea
                    id="rem"
                    key={vm.sel.id}
                    defaultValue={vm.sel.reminder}
                    style={{
                      minHeight: '120px',
                      border: '1px solid #D5DAE1',
                      borderRadius: '8px',
                      padding: '12px',
                      font: 'inherit',
                      fontSize: '14px',
                      lineHeight: 1.55,
                      color: '#121722',
                    }}
                  ></textarea>
                  <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                    <button onClick={vm.sendRemind} className="btn">
                      {vm.sel.remindLabel}
                    </button>
                    <button onClick={vm.snooze} className="btn">
                      Snooze 7 days
                    </button>
                    <span style={{ fontSize: '13px', color: '#1F6B47' }}>{vm.sel.remindNote}</span>
                  </div>
                </div>
              </>
            )}
            {vm.sel.isFile && (
              <>
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '14px', border: '1px solid #E3E6EB' }}>
                  <thead>
                    <tr style={{ color: '#5B6474', fontSize: '12px', borderBottom: '1px solid #E3E6EB' }}>
                      <th className="th" style={{ paddingLeft: '14px' }}>
                        Check
                      </th>
                      <th className="th" style={{ textAlign: 'right' }}>
                        Value
                      </th>
                      <th className="th">Found in</th>
                      <th className="th">Result</th>
                    </tr>
                  </thead>
                  <tbody>
                    {vm.sel.rows.map((r, i) => (
                      <tr key={i} style={{ borderBottom: '1px solid #EEF0F3' }}>
                        <td style={{ padding: '11px 14px' }}>{r.m}</td>
                        <td className="num" style={{ padding: '11px 12px', textAlign: 'right' }}>
                          {r.v}
                        </td>
                        <td style={{ padding: '11px 12px', fontSize: '12px', color: '#3A4250' }}>{r.src}</td>
                        <td style={css(r.chkStyle)}>{r.chk}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <div style={{ display: 'flex', gap: '10px' }}>
                  <button
                    onClick={vm.confirmSel}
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
                    Confirm and publish to dashboard
                  </button>
                  <button onClick={vm.openSelFund} className="btn">
                    Open fund
                  </button>
                </div>
              </>
            )}
          </section>
        </div>
      )}
    </>
  );
}
