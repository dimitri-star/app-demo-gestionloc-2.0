import { useState } from 'react'
import { mockBiens, mockDossiers, mockEDLComparaisons } from '../data/mockData'
import {
  Plus, Search, Building2, Home, MapPin, Users, X, ChevronRight,
  Clock, FileText, GitCompare, Layers
} from 'lucide-react'

const typeIcons = { Appartement: Layers, Maison: Home }

export default function Biens() {
  const [search, setSearch] = useState('')
  const [filterStatut, setFilterStatut] = useState('tous')
  const [selected, setSelected] = useState(null)

  const filtered = mockBiens.filter(b => {
    const matchSearch = b.adresse.toLowerCase().includes(search.toLowerCase()) ||
      b.ville.toLowerCase().includes(search.toLowerCase())
    const matchFilter = filterStatut === 'tous' || b.statut === filterStatut
    return matchSearch && matchFilter
  })

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 28 }}>
        <div>
          <h1 style={{ fontSize: 24, fontWeight: 700, color: '#1A1A2E', marginBottom: 4 }}>Mes biens</h1>
          <p style={{ fontSize: 14, color: '#9CA3AF' }}>
            {mockBiens.filter(b => b.statut === 'loue').length} loué(s) · {mockBiens.filter(b => b.statut === 'vacant').length} vacant(s)
          </p>
        </div>
        <button
          style={{ display: 'flex', alignItems: 'center', gap: 8, background: '#E8850C', color: '#fff', border: 'none', borderRadius: 10, padding: '12px 20px', fontWeight: 600, fontSize: 14, cursor: 'pointer', boxShadow: '0 2px 12px rgba(232,133,12,0.3)' }}
        >
          <Plus size={16} /> Ajouter un bien
        </button>
      </div>

      {/* Filters */}
      <div style={{ display: 'flex', gap: 12, marginBottom: 24, flexWrap: 'wrap' }}>
        <div style={{ position: 'relative', flex: 1, minWidth: 240 }}>
          <Search size={16} color="#9CA3AF" style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)' }} />
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Rechercher par adresse, ville..."
            style={{ width: '100%', padding: '10px 14px 10px 38px', border: '1px solid #E5E7EB', borderRadius: 10, fontSize: 14, background: '#fff', color: '#1A1A2E', outline: 'none' }}
          />
        </div>
        {['tous', 'loue', 'vacant'].map(f => (
          <button
            key={f}
            onClick={() => setFilterStatut(f)}
            style={{ padding: '10px 16px', borderRadius: 10, fontSize: 13, fontWeight: 500, cursor: 'pointer', border: filterStatut === f ? '2px solid #E8850C' : '1px solid #E5E7EB', background: filterStatut === f ? '#FFF4E6' : '#fff', color: filterStatut === f ? '#E8850C' : '#6B7280' }}
          >
            {f === 'tous' ? 'Tous' : f === 'loue' ? 'Loués' : 'Vacants'}
          </button>
        ))}
      </div>

      {/* Cards grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: 20 }}>
        {filtered.map(bien => {
          const TypeIcon = typeIcons[bien.type] || Building2
          const isLoue = bien.statut === 'loue'
          return (
            <div
              key={bien.id}
              onClick={() => setSelected(bien)}
              style={{ background: '#fff', borderRadius: 18, border: '1px solid #E5E7EB', overflow: 'hidden', cursor: 'pointer', transition: 'box-shadow 0.15s' }}
              onMouseEnter={e => e.currentTarget.style.boxShadow = '0 6px 24px rgba(0,0,0,0.08)'}
              onMouseLeave={e => e.currentTarget.style.boxShadow = 'none'}
            >
              {/* Photo placeholder */}
              <div style={{ height: 160, background: `linear-gradient(135deg, ${isLoue ? '#FFF4E6' : '#F0FDF4'}, ${isLoue ? '#FFFBEB' : '#ECFDF5'})`, display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
                <TypeIcon size={48} color={isLoue ? '#E8850C' : '#22C55E'} style={{ opacity: 0.3 }} />
                <div style={{ position: 'absolute', top: 14, right: 14 }}>
                  <span style={{ fontSize: 12, fontWeight: 700, padding: '5px 12px', borderRadius: 100, background: isLoue ? '#FFF4E6' : '#F0FDF4', color: isLoue ? '#E8850C' : '#22C55E', border: `1px solid ${isLoue ? '#F59E0B' : '#86EFAC'}` }}>
                    {isLoue ? 'Loué' : 'Vacant'}
                  </span>
                </div>
                <div style={{ position: 'absolute', bottom: 14, left: 14, background: 'rgba(255,255,255,0.9)', borderRadius: 8, padding: '4px 10px' }}>
                  <span style={{ fontSize: 13, fontWeight: 700, color: '#1A1A2E' }}>{bien.loyer}€/mois</span>
                </div>
              </div>

              <div style={{ padding: '20px' }}>
                <div style={{ fontWeight: 700, fontSize: 16, color: '#1A1A2E', marginBottom: 4 }}>{bien.adresse}</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 14 }}>
                  <MapPin size={13} color="#9CA3AF" />
                  <span style={{ fontSize: 13, color: '#9CA3AF' }}>{bien.ville}</span>
                </div>
                <div style={{ display: 'flex', gap: 16, marginBottom: 16 }}>
                  <div style={{ fontSize: 13, color: '#6B7280' }}>
                    <span style={{ fontWeight: 600, color: '#374151' }}>{bien.surface}m²</span>
                  </div>
                  <div style={{ fontSize: 13, color: '#6B7280' }}>
                    <span style={{ fontWeight: 600, color: '#374151' }}>{bien.nbPieces}</span> pièces
                  </div>
                  <div style={{ fontSize: 13, color: '#6B7280' }}>Étage : <span style={{ fontWeight: 600, color: '#374151' }}>{bien.etage}</span></div>
                </div>
                {isLoue && bien.locataireActuel && (
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, background: '#FFF4E6', borderRadius: 10, padding: '10px 12px' }}>
                    <Users size={14} color="#E8850C" />
                    <div>
                      <div style={{ fontSize: 13, fontWeight: 600, color: '#1A1A2E' }}>{bien.locataireActuel.nom}</div>
                      <div style={{ fontSize: 11, color: '#9CA3AF' }}>jusqu'au {new Date(bien.locataireActuel.fin).toLocaleDateString('fr-FR')}</div>
                    </div>
                  </div>
                )}
                {!isLoue && (
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, background: '#F0FDF4', borderRadius: 10, padding: '10px 12px' }}>
                    <Clock size={14} color="#22C55E" />
                    <span style={{ fontSize: 13, color: '#166534', fontWeight: 500 }}>Disponible — Cherche locataire</span>
                  </div>
                )}
              </div>
            </div>
          )
        })}
      </div>

      {/* Detail Panel */}
      {selected && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 100 }}>
          <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.4)' }} onClick={() => setSelected(null)} />
          <div style={{ position: 'absolute', right: 0, top: 0, bottom: 0, width: 520, background: '#fff', boxShadow: '-4px 0 32px rgba(0,0,0,0.1)', overflow: 'auto' }}>
            <BienDetail bien={selected} onClose={() => setSelected(null)} />
          </div>
        </div>
      )}
    </div>
  )
}

function BienDetail({ bien, onClose }) {
  const isLoue = bien.statut === 'loue'
  const dossiersBien = mockDossiers.filter(d => d.bienVise.includes(bien.adresse))
  const edlBien = mockEDLComparaisons.filter(e => e.bienId === bien.id)

  return (
    <>
      <div style={{ padding: '24px', borderBottom: '1px solid #F3F4F6', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h2 style={{ fontSize: 18, fontWeight: 700, color: '#1A1A2E', marginBottom: 2 }}>{bien.adresse}</h2>
          <div style={{ fontSize: 13, color: '#9CA3AF' }}>{bien.ville} — {bien.type}</div>
        </div>
        <button onClick={onClose} style={{ background: '#F3F4F6', border: 'none', borderRadius: 8, width: 36, height: 36, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <X size={15} />
        </button>
      </div>

      <div style={{ padding: '24px' }}>
        {/* Photo placeholder */}
        <div style={{ height: 180, background: `linear-gradient(135deg, ${isLoue ? '#FFF4E6' : '#F0FDF4'}, ${isLoue ? '#FFFBEB' : '#ECFDF5'})`, borderRadius: 14, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 24 }}>
          <Building2 size={56} color={isLoue ? '#E8850C' : '#22C55E'} style={{ opacity: 0.3 }} />
        </div>

        {/* Infos */}
        <div style={{ background: '#F9FAFB', borderRadius: 14, overflow: 'hidden', marginBottom: 24 }}>
          {[
            ['Surface', `${bien.surface} m²`],
            ['Pièces', bien.nbPieces],
            ['Étage', bien.etage],
            ['Loyer', `${bien.loyer} €/mois`],
            ['Statut', isLoue ? 'Loué' : 'Vacant'],
            ['Type', bien.type],
          ].map(([k, v], i, arr) => (
            <div key={k} style={{ display: 'flex', justifyContent: 'space-between', padding: '12px 16px', borderBottom: i < arr.length - 1 ? '1px solid #E5E7EB' : 'none' }}>
              <span style={{ fontSize: 13, color: '#6B7280' }}>{k}</span>
              <span style={{ fontSize: 13, fontWeight: 600, color: '#1A1A2E' }}>{v}</span>
            </div>
          ))}
        </div>

        {/* Locataire actuel */}
        {isLoue && bien.locataireActuel && (
          <div style={{ background: '#FFF4E6', borderRadius: 14, padding: '18px', marginBottom: 24 }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: '#92400E', marginBottom: 10 }}>Locataire actuel</div>
            <div style={{ fontSize: 16, fontWeight: 700, color: '#1A1A2E', marginBottom: 6 }}>{bien.locataireActuel.nom}</div>
            <div style={{ fontSize: 13, color: '#9CA3AF' }}>
              Du {new Date(bien.locataireActuel.depuis).toLocaleDateString('fr-FR')} au {new Date(bien.locataireActuel.fin).toLocaleDateString('fr-FR')}
            </div>
          </div>
        )}

        {/* Dossiers liés */}
        <div style={{ marginBottom: 24 }}>
          <div style={{ fontSize: 14, fontWeight: 700, color: '#374151', marginBottom: 12, display: 'flex', alignItems: 'center', gap: 8 }}>
            <FileText size={15} color="#E8850C" /> Dossiers de candidature ({dossiersBien.length})
          </div>
          {dossiersBien.length === 0 ? (
            <div style={{ fontSize: 13, color: '#9CA3AF', padding: '12px', background: '#F9FAFB', borderRadius: 10 }}>Aucun dossier</div>
          ) : (
            dossiersBien.map(d => (
              <div key={d.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 14px', background: '#F9FAFB', borderRadius: 10, marginBottom: 8 }}>
                <span style={{ fontSize: 13, fontWeight: 500, color: '#374151' }}>{d.nomCandidat}</span>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span style={{ fontSize: 12, fontWeight: 700, color: d.score >= 75 ? '#22C55E' : d.score >= 50 ? '#F59E0B' : '#EF4444' }}>{d.score}/100</span>
                  <span style={{ fontSize: 11, color: '#9CA3AF' }}>{new Date(d.dateUpload).toLocaleDateString('fr-FR')}</span>
                </div>
              </div>
            ))
          )}
        </div>

        {/* EDL liés */}
        <div>
          <div style={{ fontSize: 14, fontWeight: 700, color: '#374151', marginBottom: 12, display: 'flex', alignItems: 'center', gap: 8 }}>
            <GitCompare size={15} color="#6366F1" /> États des lieux ({edlBien.length})
          </div>
          {edlBien.length === 0 ? (
            <div style={{ fontSize: 13, color: '#9CA3AF', padding: '12px', background: '#F9FAFB', borderRadius: 10 }}>Aucun EDL</div>
          ) : (
            edlBien.map(e => (
              <div key={e.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 14px', background: '#F9FAFB', borderRadius: 10, marginBottom: 8 }}>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 500, color: '#374151' }}>{e.locataire}</div>
                  <div style={{ fontSize: 11, color: '#9CA3AF' }}>Sortie : {new Date(e.dateSortie).toLocaleDateString('fr-FR')}</div>
                </div>
                <span style={{ fontSize: 14, fontWeight: 700, color: '#E8850C' }}>{e.retenueCaution}€ retenu</span>
              </div>
            ))
          )}
        </div>
      </div>
    </>
  )
}
