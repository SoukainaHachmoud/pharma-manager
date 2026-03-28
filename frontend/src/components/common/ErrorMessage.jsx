/**
  @param {string} message
 */
export default function ErrorMessage({ message }) {
  return (
    <div style={{
      margin: '16px 0', padding: '12px 16px',
      background: '#fde8e8', border: '1px solid #f5a0a0',
      borderRadius: 8, color: '#a32d2d'
    }}>
       {message}
    </div>
  );
}