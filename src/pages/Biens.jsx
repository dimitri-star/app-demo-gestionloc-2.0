import { useState } from 'react'
import { mockBiens, mockDossiers, mockEDLComparaisons } from '../data/mockData'
import {
  Plus, Search, Building2, Home, MapPin, Users, X, ChevronRight,
  Clock, FileText, GitCompare, Layers
} from 'lucide-react'

const typeIcons = { Appartement: Layers, Maison: Home }

// URL de photo fictive : utilise la photo du bien si définie, sinon fallback déterministe
function getBienPhotoUrl(bien, width = 600, height = 400) {
  if (bien.photo) {
    return bien.photo.replace(/w=\d+&h=\d+/, `w=${width}&h=${height}`)
  }
  return `https://picsum.photos/seed/bien-${bien.id}/${width}/${height}`
}

const DEFAULT_PHOTO = 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=600&h=400&fit=crop'

const initialAddForm = {
  adresse: '',
  ville: '',
  type: 'Appartement',
  surface: '',
  nbPieces: '',
  etage: '',
  loyer: '',
  statut: 'vacant',
  description: '',
}

export default function Biens() {
  const [biens, setBiens] = useState(() => [...mockBiens])
  const [search, setSearch] = useState('')
  const [filterStatut, setFilterStatut] = useState('tous')
  const [selected, setSelected] = useState(null)
  const [showAddModal, setShowAddModal] = useState(false)
  const [addForm, setAddForm] = useState(initialAddForm)
  const [failedImages, setFailedImages] = useState(() => new Set())

  const filtered = biens.filter(b => {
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
            {biens.filter(b => b.statut === 'loue').length} loué(s) · {biens.filter(b => b.statut === 'vacant').length} vacant(s)
          </p>
        </div>
        <button
          type="button"
          onClick={() => setShowAddModal(true)}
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
            type="button"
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
              {/* Photo fictive du bien */}
              <div style={{ height: 160, position: 'relative', background: `linear-gradient(135deg, ${isLoue ? '#FFF4E6' : '#F0FDF4'}, ${isLoue ? '#FFFBEB' : '#ECFDF5'})`, overflow: 'hidden' }}>
                {!failedImages.has(bien.id) ? (
                  <img
                    src={getBienPhotoUrl(bien, 600, 400)}
                    alt={bien.adresse}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    onError={() => setFailedImages(s => new Set([...s, bien.id]))}
                  />
                ) : (
                  <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <TypeIcon size={48} color={isLoue ? '#E8850C' : '#22C55E'} style={{ opacity: 0.3 }} />
                  </div>
                )}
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

      {/* Modal Ajouter un bien - formulaire fonctionnel */}
      {showAddModal && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 100, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24 }}>
          <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.4)' }} onClick={() => { setShowAddModal(false); setAddForm(initialAddForm) }} />
          <div style={{ position: 'relative', background: '#fff', borderRadius: 16, padding: 32, maxWidth: 440, width: '100%', boxShadow: '0 20px 48px rgba(0,0,0,0.15)', maxHeight: '90vh', overflow: 'auto' }} onClick={e => e.stopPropagation()}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <div style={{ width: 48, height: 48, background: '#FFF4E6', borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Building2 size={24} color="#E8850C" />
                </div>
                <h2 style={{ fontSize: 20, fontWeight: 700, color: '#1A1A2E', margin: 0 }}>Ajouter un bien</h2>
              </div>
              <button type="button" onClick={() => { setShowAddModal(false); setAddForm(initialAddForm) }} style={{ background: '#F3F4F6', border: 'none', borderRadius: 8, width: 36, height: 36, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <X size={18} />
              </button>
            </div>
            <form
              onSubmit={e => {
                e.preventDefault()
                const surface = Number(addForm.surface)
                const nbPieces = Number(addForm.nbPieces)
                const loyer = Number(addForm.loyer)
                if (!addForm.adresse.trim() || !addForm.ville.trim() || !surface || !nbPieces || !loyer) return
                const nextId = Math.max(0, ...biens.map(b => b.id)) + 1
                const nouveauBien = {
                  id: nextId,
                  adresse: addForm.adresse.trim(),
                  ville: addForm.ville.trim(),
                  type: addForm.type,
                  surface,
                  nbPieces,
                  etage: addForm.etage.trim() || '—',
                  loyer,
                  statut: addForm.statut,
                  locataireActuel: addForm.statut === 'loue' ? null : null,
                  photo: DEFAULT_PHOTO,
                  description: addForm.description.trim() || '',
                }
                setBiens(prev => [...prev, nouveauBien])
                setAddForm(initialAddForm)
                setShowAddModal(false)
              }}
              style={{ display: 'flex', flexDirection: 'column', gap: 16 }}
            >
              <div>
                <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: '#374151', marginBottom: 6 }}>Adresse *</label>
                <input
                  value={addForm.adresse}
                  onChange={e => setAddForm(f => ({ ...f, adresse: e.target.value }))}
                  placeholder="ex. 10 rue de la Paix"
                  required
                  style={{ width: '100%', padding: '10px 14px', border: '1px solid #E5E7EB', borderRadius: 10, fontSize: 14, outline: 'none', boxSizing: 'border-box' }}
                />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: '#374151', marginBottom: 6 }}>Ville *</label>
                <input
                  value={addForm.ville}
                  onChange={e => setAddForm(f => ({ ...f, ville: e.target.value }))}
                  placeholder="ex. Lyon 3e"
                  required
                  style={{ width: '100%', padding: '10px 14px', border: '1px solid #E5E7EB', borderRadius: 10, fontSize: 14, outline: 'none', boxSizing: 'border-box' }}
                />
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                <div>
                  <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: '#374151', marginBottom: 6 }}>Type</label>
                  <select
                    value={addForm.type}
                    onChange={e => setAddForm(f => ({ ...f, type: e.target.value }))}
                    style={{ width: '100%', padding: '10px 14px', border: '1px solid #E5E7EB', borderRadius: 10, fontSize: 14, background: '#fff', outline: 'none', cursor: 'pointer' }}
                  >
                    <option value="Appartement">Appartement</option>
                    <option value="Maison">Maison</option>
                  </select>
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: '#374151', marginBottom: 6 }}>Statut</label>
                  <select
                    value={addForm.statut}
                    onChange={e => setAddForm(f => ({ ...f, statut: e.target.value }))}
                    style={{ width: '100%', padding: '10px 14px', border: '1px solid #E5E7EB', borderRadius: 10, fontSize: 14, background: '#fff', outline: 'none', cursor: 'pointer' }}
                  >
                    <option value="vacant">Vacant</option>
                    <option value="loue">Loué</option>
                  </select>
                </div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 12 }}>
                <div>
                  <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: '#374151', marginBottom: 6 }}>Surface (m²) *</label>
                  <input
                    type="number"
                    min={1}
                    value={addForm.surface}
                    onChange={e => setAddForm(f => ({ ...f, surface: e.target.value }))}
                    placeholder="48"
                    required
                    style={{ width: '100%', padding: '10px 14px', border: '1px solid #E5E7EB', borderRadius: 10, fontSize: 14, outline: 'none', boxSizing: 'border-box' }}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: '#374151', marginBottom: 6 }}>Pièces *</label>
                  <input
                    type="number"
                    min={1}
                    value={addForm.nbPieces}
                    onChange={e => setAddForm(f => ({ ...f, nbPieces: e.target.value }))}
                    placeholder="2"
                    required
                    style={{ width: '100%', padding: '10px 14px', border: '1px solid #E5E7EB', borderRadius: 10, fontSize: 14, outline: 'none', boxSizing: 'border-box' }}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: '#374151', marginBottom: 6 }}>Étage</label>
                  <input
                    value={addForm.etage}
                    onChange={e => setAddForm(f => ({ ...f, etage: e.target.value }))}
                    placeholder="3e/4"
                    style={{ width: '100%', padding: '10px 14px', border: '1px solid #E5E7EB', borderRadius: 10, fontSize: 14, outline: 'none', boxSizing: 'border-box' }}
                  />
                </div>
              </div>
              <div>
                <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: '#374151', marginBottom: 6 }}>Loyer (€/mois) *</label>
                <input
                  type="number"
                  min={1}
                  value={addForm.loyer}
                  onChange={e => setAddForm(f => ({ ...f, loyer: e.target.value }))}
                  placeholder="950"
                  required
                  style={{ width: '100%', padding: '10px 14px', border: '1px solid #E5E7EB', borderRadius: 10, fontSize: 14, outline: 'none', boxSizing: 'border-box' }}
                />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: '#374151', marginBottom: 6 }}>Description</label>
                <textarea
                  value={addForm.description}
                  onChange={e => setAddForm(f => ({ ...f, description: e.target.value }))}
                  placeholder="Optionnel"
                  rows={2}
                  style={{ width: '100%', padding: '10px 14px', border: '1px solid #E5E7EB', borderRadius: 10, fontSize: 14, outline: 'none', resize: 'vertical', boxSizing: 'border-box', fontFamily: 'inherit' }}
                />
              </div>
              <div style={{ display: 'flex', gap: 12, marginTop: 8 }}>
                <button
                  type="button"
                  onClick={() => { setShowAddModal(false); setAddForm(initialAddForm) }}
                  style={{ flex: 1, padding: '12px 20px', background: '#F3F4F6', color: '#374151', border: 'none', borderRadius: 10, fontWeight: 600, fontSize: 14, cursor: 'pointer' }}
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  style={{ flex: 1, padding: '12px 20px', background: '#E8850C', color: '#fff', border: 'none', borderRadius: 10, fontWeight: 600, fontSize: 14, cursor: 'pointer', boxShadow: '0 2px 12px rgba(232,133,12,0.3)' }}
                >
                  Enregistrer le bien
                </button>
              </div>
            </form>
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
  const [imgError, setImgError] = useState(false)

  return (
    <>
      <div style={{ padding: '24px', borderBottom: '1px solid #F3F4F6', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h2 style={{ fontSize: 18, fontWeight: 700, color: '#1A1A2E', marginBottom: 2 }}>{bien.adresse}</h2>
          <div style={{ fontSize: 13, color: '#9CA3AF' }}>{bien.ville} — {bien.type}</div>
        </div>
        <button type="button" onClick={onClose} style={{ background: '#F3F4F6', border: 'none', borderRadius: 8, width: 36, height: 36, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <X size={15} />
        </button>
      </div>

      <div style={{ padding: '24px' }}>
        {/* Photo fictive du bien */}
        <div style={{ height: 180, borderRadius: 14, overflow: 'hidden', marginBottom: 24, background: `linear-gradient(135deg, ${isLoue ? '#FFF4E6' : '#F0FDF4'}, ${isLoue ? '#FFFBEB' : '#ECFDF5'})` }}>
          {!imgError ? (
            <img
              src={getBienPhotoUrl(bien, 520, 180)}
              alt={bien.adresse}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              onError={() => setImgError(true)}
            />
          ) : (
            <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Building2 size={56} color={isLoue ? '#E8850C' : '#22C55E'} style={{ opacity: 0.3 }} />
            </div>
          )}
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
