import { useState, useEffect } from 'react';
import { fetchMedicaments } from '../../api/medicamentsApi';
import { createVente } from '../../api/ventesApi';

export default function VenteForm({ onSuccess }) {
  const [medicaments, setMedicaments] = useState([]);
  const [lignes, setLignes] = useState([{ medicament: '', quantite: 1 }]);
  const [notes, setNotes] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchMedicaments().then(data => setMedicaments(data.results ?? data));
  }, []);

  const addLigne = () => setLignes(p => [...p, { medicament: '', quantite: 1 }]);
  const removeLigne = (i) => setLignes(p => p.filter((_, idx) => idx !== i));
  const updateLigne = (i, field, value) =>
    setLignes(p => p.map((l, idx) => idx === i ? { ...l, [field]: value } : l));

  const totalEstime = lignes.reduce((sum, l) => {
    const med = medicaments.find(m => m.id === parseInt(l.medicament));
    return sum + (med ? parseFloat(med.prix_vente) * (l.quantite || 0) : 0);
  }, 0);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      await createVente({ notes, lignes });
      setLignes([{ medicament: '', quantite: 1 }]);
      setNotes('');
      onSuccess();
    } catch (err) {
      const data = err.response?.data;
      setError(typeof data === 'object' ? JSON.stringify(data, null, 2) : 'Erreur lors de la vente.');
    } finally {
      setLoading(false);
    }
  };

  const inputStyle = {
    padding: '9px 12px', border: '1px solid #e2e8f0',
    borderRadius: 8, fontSize: 14, outline: 'none',
  };

  return (
    <form onSubmit={handleSubmit}>
      {error && (
        <div style={{ padding: '10px 14px', background: '#fdecea', borderRadius: 8, marginBottom: 16, fontSize: 13, color: '#c0392b' }}>
          {error}
        </div>
      )}

      <div style={{ marginBottom: 16 }}>
        <label style={{ display: 'block', marginBottom: 6, fontSize: 13, fontWeight: 500, color: '#4a5568' }}>
          Notes (optionnel)
        </label>
        <input
          style={{ ...inputStyle, width: '100%', boxSizing: 'border-box' }}
          value={notes}
          onChange={e => setNotes(e.target.value)}
          placeholder="Remarques sur la vente..."
        />
      </div>

      <div style={{ marginBottom: 12 }}>
        <label style={{ fontSize: 13, fontWeight: 500, color: '#4a5568' }}>Articles *</label>
      </div>

      {lignes.map((ligne, i) => {
        const med = medicaments.find(m => m.id === parseInt(ligne.medicament));
        return (
          <div key={i} style={{
            display: 'flex', gap: 10, marginBottom: 10, alignItems: 'center',
            background: '#f8fafc', padding: '10px 12px', borderRadius: 8
          }}>
            <select
              style={{ ...inputStyle, flex: 2 }}
              value={ligne.medicament}
              onChange={e => updateLigne(i, 'medicament', e.target.value)}
              required
            >
              <option value="">-- Sélectionner un médicament --</option>
              {medicaments.map(m => (
                <option key={m.id} value={m.id}>
                  {m.nom} ({m.dosage}) — {m.prix_vente} MAD — Stock: {m.stock_actuel}
                </option>
              ))}
            </select>

            <input
              style={{ ...inputStyle, width: 80, textAlign: 'center' }}
              type="number" min="1"
              value={ligne.quantite}
              onChange={e => updateLigne(i, 'quantite', parseInt(e.target.value) || 1)}
              required
            />

            {med && (
              <span style={{ fontSize: 13, color: '#1a6fb3', fontWeight: 500, minWidth: 90 }}>
                = {(parseFloat(med.prix_vente) * ligne.quantite).toFixed(2)} MAD
              </span>
            )}

            {lignes.length > 1 && (
              <button type="button" onClick={() => removeLigne(i)} style={{
                background: '#fdecea', border: 'none', color: '#c0392b',
                width: 28, height: 28, borderRadius: 6, cursor: 'pointer', fontSize: 16
              }}>×</button>
            )}
          </div>
        );
      })}

      <button type="button" onClick={addLigne} style={{
        marginBottom: 20, padding: '7px 16px',
        border: '1px dashed #1a6fb3', background: 'none',
        color: '#1a6fb3', borderRadius: 8, cursor: 'pointer', fontSize: 13
      }}>
        + Ajouter un article
      </button>

      {totalEstime > 0 && (
        <div style={{
          background: '#e8f1fb', borderRadius: 8, padding: '10px 16px',
          marginBottom: 16, display: 'flex', justifyContent: 'space-between', alignItems: 'center'
        }}>
          <span style={{ color: '#1a6fb3', fontSize: 14 }}>Total estimé</span>
          <span style={{ fontWeight: 700, fontSize: 18, color: '#1a6fb3' }}>{totalEstime.toFixed(2)} MAD</span>
        </div>
      )}

      <button type="submit" disabled={loading} style={{
        width: '100%', padding: '11px', background: loading ? '#a0aec0' : '#1a6fb3',
        color: '#fff', border: 'none', borderRadius: 8,
        fontSize: 15, fontWeight: 600, cursor: loading ? 'not-allowed' : 'pointer'
      }}>
        {loading ? 'Enregistrement...' : '✓ Enregistrer la vente'}
      </button>
    </form>
  );
}