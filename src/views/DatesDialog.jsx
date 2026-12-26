// Month each investment was made, used for IRR.
export default function DatesDialog({ vm }) {
  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        background: 'rgba(18,23,34,0.45)',
        display: 'flex',
        alignItems: 'flex-start',
        justifyContent: 'center',
        padding: '60px 20px',
        zIndex: 60,
        overflowY: 'auto',
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="dtt"
        style={{
          width: '620px',
          maxWidth: '100%',
          background: '#FFFFFF',
          borderRadius: '16px',
          boxShadow: '0 20px 60px rgba(0,0,0,0.25)',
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
            alignItems: 'flex-start',
            gap: '12px',
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
            <h2 id="dtt" style={{ margin: 0, fontFamily: vm.headFont, fontSize: '20px', fontWeight: 700 }}>
              Investment dates · {vm.datesV.fundName}
            </h2>
            <span style={{ fontSize: '13px', color: '#5B6474' }}>
              The month the money went in. IRR needs these; the LP update doesn’t include them. {vm.datesV.count}.
            </span>
          </div>
          <button onClick={vm.datesV.close} className="btn" aria-label="Close">
            Done
          </button>
        </div>
        <div style={{ padding: '14px 24px', background: '#F8F9FB', borderBottom: '1px solid #E3E6EB', display: 'flex', alignItems: 'flex-end', gap: '10px' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
            <label htmlFor="fillD" style={{ fontSize: '12px', fontWeight: 600 }}>
              Same month for every empty row
            </label>
            <input id="fillD" className="fld" type="month" value={vm.datesV.fill} onChange={vm.datesV.setFill} />
          </div>
          <button onClick={vm.datesV.applyFill} className="btn">
            Fill empty rows
          </button>
        </div>
        <div style={{ maxHeight: '460px', overflowY: 'auto' }}>
          {vm.datesV.rows.map((d, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '10px 24px', borderBottom: '1px solid #EEF0F3' }}>
              <label htmlFor={d.id} style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '2px' }}>
                <span style={{ fontWeight: 600, fontSize: '14px' }}>{d.name}</span>
                <span style={{ fontSize: '12px', color: '#5B6474' }}>
                  {d.paid} paid in {d.extra}
                </span>
              </label>
              <input id={d.id} className="fld" type="month" value={d.val} onChange={d.set} style={{ width: '180px' }} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
