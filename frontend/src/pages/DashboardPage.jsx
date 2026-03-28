import { useMedicaments, useAlertes } from '../hooks/useMedicaments';
import { useVentes } from '../hooks/useVentes';
import LoadingSpinner from '../components/common/LoadingSpinner';

export default function DashboardPage() {
  const { medicaments, loading } = useMedicaments();
  const { alertes } = useAlertes();
  const { ventes } = useVentes();

  const today = new Date().toDateString();
  const ventesAujourdhui = ventes.filter(v =>
    new Date(v.date_vente).toDateString() === today && v.statut !== 'annulee'
  );
  const caJour = ventesAujourdhui
    .reduce((s, v) => s + parseFloat(v.total_ttc || 0), 0)
    .toFixed(2);

  if (loading) return <LoadingSpinner />;

  const stats = [
    { label: 'Médicaments actifs', value: medicaments.length, color: '#1a6fb3', bg: '#e8f1fb', icon: 'fa-solid fa-capsules' },
    { label: 'Alertes stock bas', value: alertes.length, color: alertes.length > 0 ? '#c0392b' : '#27ae60', bg: alertes.length > 0 ? '#fdecea' : '#eafaf1', icon: alertes.length > 0 ? 'fa-solid fa-triangle-exclamation' : 'fa-solid fa-check-circle' },
    { label: "Ventes aujourd'hui", value: ventesAujourdhui.length, color: '#7d3c98', bg: '#f5eef8', icon: 'fa-solid fa-receipt' },
    { label: 'CA du jour', value: `${caJour} MAD`, color: '#d35400', bg: '#fef5ec', icon: 'fa-solid fa-chart-line' },
  ];

  return (
    <div>
      <h1 style={{ fontSize: 22, fontWeight: 700, color: '#1a2f45', marginBottom: 24 }}>
        Tableau de bord
      </h1>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 16, marginBottom: 32 }}>
        {stats.map(s => (
          <div key={s.label} style={{
            background: '#fff', borderRadius: 12, padding: '20px 24px',
            boxShadow: '0 1px 4px rgba(0,0,0,0.07)', border: '1px solid #e8ecf0'
          }}>
            <div style={{ fontSize: 28, marginBottom: 8, color: s.color }}>
              <i className={s.icon}></i>
            </div>
            <div style={{ fontSize: 28, fontWeight: 700, color: s.color }}>{s.value}</div>
            <div style={{ fontSize: 13, color: '#718096', marginTop: 4 }}>{s.label}</div>
          </div>
        ))}
      </div>

      {alertes.length > 0 && (
        <div style={{ background: '#fff', borderRadius: 12, padding: 24, boxShadow: '0 1px 4px rgba(0,0,0,0.07)', border: '1px solid #fad7d3' }}>
          <h2 style={{ fontSize: 16, fontWeight: 600, color: '#c0392b', marginBottom: 16 }}>
            <i className="fa-solid fa-circle-exclamation" style={{ marginRight: 8 }}></i>
            Médicaments à réapprovisionner
          </h2>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 14 }}>
            <thead>
              <tr style={{ borderBottom: '1px solid #f0e0df' }}>
                {['Médicament', 'Dosage', 'Stock actuel', 'Stock minimum', 'Déficit'].map(h => (
                  <th key={h} style={{ padding: '8px 12px', textAlign: 'left', color: '#718096', fontWeight: 500 }}>{h}</th>
                ))}
               </tr>
            </thead>
            <tbody>
              {alertes.map(m => (
                <tr key={m.id} style={{ borderBottom: '1px solid #fdecea' }}>
                  <td style={{ padding: '10px 12px', fontWeight: 500 }}>{m.nom}</td>
                  <td style={{ padding: '10px 12px', color: '#718096' }}>{m.dosage}</td>
                  <td style={{ padding: '10px 12px' }}>
                    <span style={{ background: '#fdecea', color: '#c0392b', padding: '2px 10px', borderRadius: 20, fontSize: 12, fontWeight: 600 }}>
                      {m.stock_actuel}
                    </span>
                  </td>
                  <td style={{ padding: '10px 12px', color: '#718096' }}>{m.stock_minimum}</td>
                  <td style={{ padding: '10px 12px', color: '#c0392b', fontWeight: 500 }}>
                    -{m.stock_minimum - m.stock_actuel}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}