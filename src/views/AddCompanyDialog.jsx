import { css } from '../lib/css.js';

// Form for adding a company to a fund.
export default function AddCompanyDialog({ vm }) {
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
        padding: '40px 16px',
        overflowY: 'auto',
        boxSizing: 'border-box',
      }}
    >
      <form
        role="dialog"
        aria-modal="true"
        aria-labelledby="addTitle"
        onSubmit={vm.submitAdd}
        style={{
          width: '100%',
          maxWidth: '640px',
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
            <h2 id="addTitle" style={{ margin: 0, fontFamily: vm.headFont, fontSize: '20px', fontWeight: 700 }}>
              Add a company
            </h2>
            <span style={{ fontSize: '13px', color: '#5B6474' }}>It starts held at cost until a priced round gives it a new mark</span>
          </div>
          <button
            type="button"
            onClick={vm.closeAdd}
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
        <div style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '18px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2,minmax(0,1fr))', gap: '16px' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <label htmlFor="fName" style={{ fontSize: '13px', fontWeight: 600 }}>
                Company name
              </label>
              <input id="fName" className="fld" value={vm.form.name} onChange={vm.setName} placeholder="e.g. Brightwave Labs" />
              {vm.nameError && <span style={{ fontSize: '12px', color: '#A12117' }}>Add the company name to continue</span>}
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <label htmlFor="fSector" style={{ fontSize: '13px', fontWeight: 600 }}>
                Sector
              </label>
              <input id="fSector" className="fld" value={vm.form.sector} onChange={vm.setSector} placeholder="e.g. Fintech" />
            </div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <span style={{ fontSize: '13px', fontWeight: 600 }}>Fund</span>
            <div role="group" aria-label="Fund" style={{ display: 'flex', gap: '6px' }}>
              {vm.formFunds.map((o, i) => (
                <button key={i} type="button" onClick={o.pick} aria-pressed={o.on} style={css(o.style)}>
                  {o.label}
                </button>
              ))}
            </div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <span style={{ fontSize: '13px', fontWeight: 600 }}>Track this company on</span>
            <div role="group" aria-label="Tracking profile" style={{ display: 'flex', gap: '6px' }}>
              {vm.formProfiles.map((o, i) => (
                <button key={i} type="button" onClick={o.pick} aria-pressed={o.on} style={css(o.style)}>
                  {o.label}
                </button>
              ))}
            </div>
            <span style={{ fontSize: '12px', color: '#5B6474' }}>{vm.formProfileHint}</span>
          </div>
          <fieldset
            style={{ border: '1px solid #E3E6EB', borderRadius: '10px', padding: '16px', margin: 0, display: 'flex', flexDirection: 'column', gap: '14px' }}
          >
            <legend style={{ fontSize: '13px', fontWeight: 600, padding: '0 6px' }}>First purchase</legend>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,minmax(0,1fr))', gap: '16px' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <label htmlFor="fInv" style={{ fontSize: '13px', fontWeight: 600 }}>
                  Amount (₹ Cr)
                </label>
                <input id="fInv" className="fld num" type="number" min="0" step="0.01" value={vm.form.inv} onChange={vm.setInv} placeholder="2.50" />
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <label htmlFor="fPost" style={{ fontSize: '13px', fontWeight: 600 }}>
                  Entry valuation (₹ Cr)
                </label>
                <input id="fPost" className="fld num" type="number" min="0" step="0.01" value={vm.form.post} onChange={vm.setPost} placeholder="30" />
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <label htmlFor="fDate" style={{ fontSize: '13px', fontWeight: 600 }}>
                  Date
                </label>
                <input id="fDate" className="fld" type="date" value={vm.form.date} onChange={vm.setDate} />
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <label htmlFor="fDisb" style={{ fontSize: '13px', fontWeight: 600 }}>
                  Disbursed so far (₹ Cr)
                </label>
                <input
                  id="fDisb"
                  className="fld num"
                  type="number"
                  min="0"
                  step="0.01"
                  value={vm.form.disb}
                  onChange={vm.setDisb}
                  placeholder="same as amount"
                />
              </div>
            </div>
            <span style={{ fontSize: '13px', color: '#3A4250' }}>{vm.formOwnLine}</span>
          </fieldset>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <label htmlFor="fEmail" style={{ fontSize: '13px', fontWeight: 600 }}>
              Founder email for updates
            </label>
            <input id="fEmail" className="fld" type="email" value={vm.form.email} onChange={vm.setEmail} placeholder="founder@company.com" />
          </div>
        </div>
        <div style={{ padding: '16px 24px', borderTop: '1px solid #E3E6EB', display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
          <button type="button" onClick={vm.closeAdd} className="btn">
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
            Add to {vm.formFundName}
          </button>
        </div>
      </form>
    </div>
  );
}
