import { useState } from 'react';
import { useVentes } from '../hooks/useVentes';
import VenteForm from '../components/ventes/VenteForm';
import LoadingSpinner from '../components/common/LoadingSpinner';
import ErrorMessage from '../components/common/ErrorMessage';
import { annulerVente } from '../api/ventesApi';

export default function VentesPage() {
  const [showForm, setShowForm] = useState(false);
  const { ventes, loading, error, reload } = useVentes();

  const handleAnnuler = async (id, ref) => {
    if (!window.confirm(`Annuler la vente ${ref} ?`)) return;
    try {
      await annulerVente(id);
      reload();
    } catch {
      alert("Erreur lors de l'annulation.");
    }
  };

  const statutStyle = {
    completee: { bg: '#eafaf1', color: '#1e8449', label: 'Complétée', icon: 'fas fa-check-circle' },
    annulee:   { bg: '#fdecea', color: '#c0392b', label: 'Annulée', icon: 'fas fa-times-circle' },
    en_cours:  { bg: '#fef9ec', color: '#d35400', label: 'En cours', icon: 'fas fa-clock' },
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <h1 style={{ fontSize: 22, fontWeight: 700, color: '#1a2f45' }}>
          <i className="fas fa-receipt" style={{ marginRight: 12, color: '#7d3c98' }}></i>
          Ventes
        </h1>
        <button onClick={() => setShowForm(!showForm)} style={{
          padding: '9px 20px', background: showForm ? '#718096' : '#7d3c98',
          color: '#fff', border: 'none', borderRadius: 8, cursor: 'pointer',
          fontSize: 14, fontWeight: 500,
          display: 'flex',
          alignItems: 'center',
          gap: '8px'
        }}>
          <i className={showForm ? 'fas fa-times' : 'fas fa-plus'} style={{ fontSize: 12 }}></i>
          {showForm ? 'Annuler' : 'Nouvelle vente'}
        </button>
      </div>

      {showForm && (
        <div style={{
          background: '#fff', borderRadius: 12, padding: 24, marginBottom: 24,
          boxShadow: '0 1px 4px rgba(0,0,0,0.07)', border: '1px solid #e8ecf0'
        }}>
          <h2 style={{ fontSize: 16, fontWeight: 600, marginBottom: 20, color: '#1a2f45' }}>
            <i className="fas fa-shopping-cart" style={{ marginRight: 8, color: '#7d3c98' }}></i>
            Enregistrer une vente
          </h2>
          <VenteForm onSuccess={() => { setShowForm(false); reload(); }} />
        </div>
      )}

      <div style={{
        background: '#fff', borderRadius: 12, padding: 24,
        boxShadow: '0 1px 4px rgba(0,0,0,0.07)', border: '1px solid #e8ecf0'
      }}>
        {loading && <LoadingSpinner />}
        {error && <ErrorMessage message={error} />}
        {!loading && !error && (
          ventes.length === 0
            ? (
              <div style={{ textAlign: 'center', padding: 32 }}>
                <i className="fas fa-receipt" style={{ fontSize: 48, color: '#cbd5e0', marginBottom: 16 }}></i>
                <p style={{ color: '#a0aec0' }}>Aucune vente enregistrée.</p>
              </div>
            )
            : (
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 14 }}>
                <thead>
                  <tr style={{ borderBottom: '2px solid #e8ecf0' }}>
                    {['Référence', 'Date', 'Articles', 'Total TTC', 'Statut', 'Action'].map(h => (
                      <th key={h} style={{ padding: '10px 14px', textAlign: 'left', color: '#718096', fontWeight: 500, fontSize: 13 }}>
                        {h === 'Référence' && <i className="fas fa-hashtag" style={{ marginRight: 6, fontSize: 11 }}></i>}
                        {h === 'Date' && <i className="fas fa-calendar-alt" style={{ marginRight: 6, fontSize: 11 }}></i>}
                        {h === 'Articles' && <i className="fas fa-boxes" style={{ marginRight: 6, fontSize: 11 }}></i>}
                        {h === 'Total TTC' && <i className="fas fa-money-bill-wave" style={{ marginRight: 6, fontSize: 11 }}></i>}
                        {h === 'Statut' && <i className="fas fa-tag" style={{ marginRight: 6, fontSize: 11 }}></i>}
                        {h === 'Action' && <i className="fas fa-cog" style={{ marginRight: 6, fontSize: 11 }}></i>}
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {ventes.map(v => {
                    const s = statutStyle[v.statut] || statutStyle.en_cours;
                    return (
                      <tr key={v.id} style={{ borderBottom: '1px solid #f0f4f8' }}>
                        <td style={{ padding: '12px 14px', fontWeight: 600, color: '#1a2f45' }}>
                          <i className="fas fa-receipt" style={{ marginRight: 8, color: '#7d3c98', fontSize: 12 }}></i>
                          {v.reference}
                        </td>
                        <td style={{ padding: '12px 14px', color: '#718096' }}>
                          <i className="fas fa-calendar-day" style={{ marginRight: 6, fontSize: 11, color: '#a0aec0' }}></i>
                          {new Date(v.date_vente).toLocaleString('fr-MA')}
                        </td>
                        <td style={{ padding: '12px 14px', color: '#4a5568' }}>
                          <i className="fas fa-box" style={{ marginRight: 6, fontSize: 11, color: '#a0aec0' }}></i>
                          {v.lignes?.length ?? 0} article(s)
                        </td>
                        <td style={{ padding: '12px 14px', fontWeight: 600, color: '#1a2f45' }}>
                          <i className="fas fa-money-bill-wave" style={{ marginRight: 6, fontSize: 11, color: '#d35400' }}></i>
                          {parseFloat(v.total_ttc).toFixed(2)} MAD
                        </td>
                        <td style={{ padding: '12px 14px' }}>
                          <span style={{
                            background: s.bg, color: s.color,
                            padding: '3px 12px', borderRadius: 20,
                            fontSize: 12, fontWeight: 600,
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '6px'
                          }}>
                            <i className={s.icon} style={{ fontSize: 11 }}></i>
                            {s.label}
                          </span>
                        </td>
                        <td style={{ padding: '12px 14px' }}>
                          {v.statut !== 'annulee' && (
                            <button onClick={() => handleAnnuler(v.id, v.reference)} style={{
                              padding: '5px 12px', background: '#fdecea', color: '#c0392b',
                              border: '1px solid #fad7d3', borderRadius: 6,
                              cursor: 'pointer', fontSize: 12, fontWeight: 500,
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: '6px'
                            }}>
                              <i className="fas fa-ban" style={{ fontSize: 11 }}></i>
                              Annuler
                            </button>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            )
        )}
      </div>
    </div>
  );
}