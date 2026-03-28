import { useState } from 'react';
import { useMedicaments } from '../hooks/useMedicaments';
import MedicamentTable from '../components/medicaments/MedicamentTable';
import MedicamentForm from '../components/medicaments/MedicamentForm';
import LoadingSpinner from '../components/common/LoadingSpinner';
import ErrorMessage from '../components/common/ErrorMessage';

export default function MedicamentsPage() {
  const [search, setSearch] = useState('');
  const [showForm, setShowForm] = useState(false);
  const { medicaments, loading, error, reload } = useMedicaments();

  const filtered = medicaments.filter(m =>
    m.nom.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <h1 style={{ fontSize: 22, fontWeight: 700, color: '#1a2f45' }}>
          <i className="fas fa-capsules" style={{ marginRight: 12, color: '#1a6fb3' }}></i>
          Médicaments
        </h1>
        <button onClick={() => setShowForm(!showForm)} style={{
          padding: '9px 20px', background: showForm ? '#718096' : '#1a6fb3',
          color: '#fff', border: 'none', borderRadius: 8, cursor: 'pointer',
          fontSize: 14, fontWeight: 500,
          display: 'flex',
          alignItems: 'center',
          gap: '8px'
        }}>
          <i className={showForm ? 'fas fa-times' : 'fas fa-plus'} style={{ fontSize: 12 }}></i>
          {showForm ? 'Annuler' : 'Nouveau médicament'}
        </button>
      </div>

      {showForm && (
        <div style={{
          background: '#fff', borderRadius: 12, padding: 24, marginBottom: 24,
          boxShadow: '0 1px 4px rgba(0,0,0,0.07)', border: '1px solid #e8ecf0'
        }}>
          <h2 style={{ fontSize: 16, fontWeight: 600, marginBottom: 20, color: '#1a2f45' }}>
            <i className="fas fa-plus-circle" style={{ marginRight: 8, color: '#1a6fb3' }}></i>
            Ajouter un médicament
          </h2>
          <MedicamentForm onSuccess={() => { setShowForm(false); reload(); }} />
        </div>
      )}

      <div style={{
        background: '#fff', borderRadius: 12, padding: 24,
        boxShadow: '0 1px 4px rgba(0,0,0,0.07)', border: '1px solid #e8ecf0'
      }}>
        <div style={{ position: 'relative', marginBottom: 20, width: 280 }}>
          <i className="fas fa-search" style={{
            position: 'absolute',
            left: '12px',
            top: '50%',
            transform: 'translateY(-50%)',
            color: '#a0aec0',
            fontSize: '14px',
            pointerEvents: 'none'
          }}></i>
          <input
            placeholder="Rechercher par nom..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            style={{
              padding: '9px 14px 9px 36px',
              border: '1px solid #e2e8f0',
              borderRadius: 8,
              fontSize: 14,
              width: '100%',
              outline: 'none',
              transition: 'all 0.15s'
            }}
            onFocus={e => e.target.style.borderColor = '#1a6fb3'}
            onBlur={e => e.target.style.borderColor = '#e2e8f0'}
          />
        </div>
        {loading && <LoadingSpinner />}
        {error && <ErrorMessage message={error} />}
        {!loading && !error && <MedicamentTable medicaments={filtered} onReload={reload} />}
      </div>
    </div>
  );
}