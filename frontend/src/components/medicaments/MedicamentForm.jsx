import { useState, useEffect } from 'react';
import { createMedicament, fetchCategories } from '../../api/medicamentsApi';

export default function MedicamentForm({ onSuccess }) {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [form, setForm] = useState({
    nom: '', dci: '', categorie: '', forme: 'comprime',
    dosage: '', prix_achat: '', prix_vente: '',
    stock_actuel: '', stock_minimum: 10,
    date_expiration: '', ordonnance_requise: false,
  });

  useEffect(() => {
    fetchCategories().then(data => setCategories(data.results ?? data));
  }, []);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm(p => ({ ...p, [name]: type === 'checkbox' ? checked : value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      await createMedicament(form);
      onSuccess();
    } catch (err) {
      const data = err.response?.data;
      setError(typeof data === 'object' ? JSON.stringify(data, null, 2) : 'Erreur lors de la création.');
    } finally {
      setLoading(false);
    }
  };

  const inp = {
    padding: '9px 12px', border: '1px solid #e2e8f0', borderRadius: 8,
    fontSize: 14, width: '100%', boxSizing: 'border-box', outline: 'none',
  };
  const lbl = { display: 'block', marginBottom: 5, fontSize: 13, fontWeight: 500, color: '#4a5568' };

  return (
    <form onSubmit={handleSubmit}>
      {error && (
        <div style={{ padding: '10px 14px', background: '#fdecea', borderRadius: 8, marginBottom: 16, fontSize: 13, color: '#c0392b' }}>
          {error}
        </div>
      )}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0 20px' }}>
        {[
          { label: 'Nom commercial *', name: 'nom', type: 'text', required: true },
          { label: 'DCI', name: 'dci', type: 'text' },
          { label: "Dosage * (ex: 500mg)", name: 'dosage', type: 'text', required: true },
          { label: "Date d'expiration *", name: 'date_expiration', type: 'date', required: true },
          { label: "Prix d'achat (MAD) *", name: 'prix_achat', type: 'number', step: '0.01', required: true },
          { label: 'Prix de vente (MAD) *', name: 'prix_vente', type: 'number', step: '0.01', required: true },
          { label: 'Stock actuel *', name: 'stock_actuel', type: 'number', required: true },
          { label: 'Stock minimum *', name: 'stock_minimum', type: 'number', required: true },
        ].map(f => (
          <div key={f.name} style={{ marginBottom: 14 }}>
            <label style={lbl}>{f.label}</label>
            <input style={inp} {...f} value={form[f.name]} onChange={handleChange} />
          </div>
        ))}

        <div style={{ marginBottom: 14 }}>
          <label style={lbl}>Catégorie *</label>
          <select style={inp} name="categorie" value={form.categorie} onChange={handleChange} required>
            <option value="">-- Choisir --</option>
            {categories.map(c => <option key={c.id} value={c.id}>{c.nom}</option>)}
          </select>
        </div>

        <div style={{ marginBottom: 14 }}>
          <label style={lbl}>Forme galénique *</label>
          <select style={inp} name="forme" value={form.forme} onChange={handleChange}>
            {[['comprime','Comprimé'],['sirop','Sirop'],['injection','Injection'],['creme','Crème'],['autre','Autre']]
              .map(([v, l]) => <option key={v} value={v}>{l}</option>)}
          </select>
        </div>
      </div>

      <div style={{ marginBottom: 20, display: 'flex', alignItems: 'center', gap: 8 }}>
        <input type="checkbox" id="ord" name="ordonnance_requise" checked={form.ordonnance_requise} onChange={handleChange} />
        <label htmlFor="ord" style={{ fontSize: 14, color: '#4a5568' }}>Médicament sous ordonnance</label>
      </div>

      <button type="submit" disabled={loading} style={{
        width: '100%', padding: '11px', background: loading ? '#a0aec0' : '#1a6fb3',
        color: '#fff', border: 'none', borderRadius: 8,
        fontSize: 15, fontWeight: 600, cursor: loading ? 'not-allowed' : 'pointer'
      }}>
        {loading ? 'Création...' : '+ Ajouter le médicament'}
      </button>
    </form>
  );
}