// Short confirmation message.
export default function Toast({ vm }) {
  return (
    <div
      role="status"
      style={{
        position: 'fixed',
        left: '50%',
        bottom: '36px',
        transform: 'translateX(-50%)',
        background: '#121722',
        color: '#FFFFFF',
        padding: '12px 20px',
        borderRadius: '8px',
        fontSize: '14px',
        boxShadow: '0 8px 24px rgba(0,0,0,0.2)',
        zIndex: 30,
        maxWidth: '90%',
      }}
    >
      {vm.toast}
    </div>
  );
}
