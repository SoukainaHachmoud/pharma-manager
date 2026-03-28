import AlerteBadge from '../common/AlerteBadge';
import { deleteMedicament } from '../../api/medicamentsApi';

export default function MedicamentTable({ medicaments, onReload }) {
  const handleDelete = async (id, nom) => {
    if (!window.confirm(`Désactiver "${nom}" ?`)) return;
    try {
      await deleteMedicament(id);
      onReload();
    } catch {
      alert('Erreur lors de la suppression.');
    }
  };

  if (medicaments.length === 0) {
    return <p style={{ textAlign: 'center', color: '#a0aec0', padding: 32 }}>Aucun médicament trouvé.</p>;
  }

  return (
    <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 14 }}>
      <thead>
        <tr style={{ borderBottom: '2px solid #e8ecf0' }}>
          {['Nom', 'Catégorie', 'Forme', 'Dosage', 'Stock', 'Prix vente', 'Statut', ''].map(h => (
            <th key={h} style={{ padding: '10px 14px', textAlign: 'left', color: '#718096', fontWeight: 500, fontSize: 13 }}>{h}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {medicaments.map(m => (
          <tr key={m.id} style={{ borderBottom: '1px solid #f0f4f8' }}>
            <td style={{ padding: '12px 14px', fontWeight: 600, color: '#1a2f45' }}>{m.nom}</td>
            <td style={{ padding: '12px 14px', color: '#4a5568' }}>{m.categorie_nom}</td>
            <td style={{ padding: '12px 14px', color: '#4a5568', textTransform: 'capitalize' }}>{m.forme}</td>
            <td style={{ padding: '12px 14px', color: '#4a5568' }}>{m.dosage}</td>
            <td style={{ padding: '12px 14px' }}>
              <span style={{
                background: m.est_en_alerte ? '#fdecea' : '#eafaf1',
                color: m.est_en_alerte ? '#c0392b' : '#1e8449',
                padding: '3px 10px', borderRadius: 20, fontSize: 12, fontWeight: 600
              }}>
                {m.stock_actuel}
              </span>
            </td>
            <td style={{ padding: '12px 14px', fontWeight: 500 }}>{m.prix_vente} MAD</td>
            <td style={{ padding: '12px 14px' }}>
              {m.est_en_alerte ? <AlerteBadge /> : (
                <span style={{ color: '#1e8449', fontSize: 12, fontWeight: 500 }}>✓ OK</span>
              )}
            </td>
            <td style={{ padding: '12px 14px' }}>
              <button onClick={() => handleDelete(m.id, m.nom)} style={{
                padding: '5px 12px', background: '#fdecea', color: '#c0392b',
                border: '1px solid #fad7d3', borderRadius: 6,
                cursor: 'pointer', fontSize: 12, fontWeight: 500
              }}>
                Désactiver
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}