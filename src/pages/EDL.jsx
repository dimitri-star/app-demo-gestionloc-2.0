import { useState } from 'react'
import { mockEDLComparaisons, mockBiens } from '../data/mockData'
import {
  Upload, GitCompare, AlertTriangle, CheckCircle, XCircle, Download,
  ChevronRight, X, Plus, Home, Wrench, Layers, Building2, Trash2
} from 'lucide-react'

const severiteConfig = {
  leger: { label: 'Léger', color: '#22C55E', bg: '#F0FDF4' },
  modere: { label: 'Modéré', color: '#F59E0B', bg: '#FFFBEB' },
  grave: { label: 'Grave', color: '#EF4444', bg: '#FEF2F2' },
}

const pieceIcons = { Salon: Home, Cuisine: Wrench, 'Chambre 1': Layers, 'Chambre 2': Layers, 'Salle de bain': Wrench }

const initialEdlForm = {
  bienId: '',
  locataire: '',
  dateEntree: '',
  dateSortie: '',
  cautionVersee: '',
}

export default function EDL() {
  const [edlComparaisons, setEdlComparaisons] = useState(() => [...mockEDLComparaisons])
  const [selected, setSelected] = useState(null)
  const [showUpload, setShowUpload] = useState(false)
  const [dragOverEntry, setDragOverEntry] = useState(null)
  const [edlForm, setEdlForm] = useState(initialEdlForm)

  const handleCreateEdl = () => {
    const bienId = Number(edlForm.bienId)
    const bien = mockBiens.find(b => b.id === bienId)
    if (!bien || !edlForm.locataire.trim() || !edlForm.dateEntree || !edlForm.dateSortie || !edlForm.cautionVersee) return
    const nextId = Math.max(0, ...edlComparaisons.map(e => e.id)) + 1
    const newEdl = {
      id: nextId,
      bienId: bien.id,
      adresse: `${bien.adresse}, ${bien.ville}`,
      locataire: edlForm.locataire.trim(),
      dateEntree: edlForm.dateEntree,
      dateSortie: edlForm.dateSortie,
      statut: 'a_valider',
      retenueCaution: 0,
      cautionVersee: Number(edlForm.cautionVersee),
      degradations: [],
    }
    setEdlComparaisons(prev => [...prev, newEdl])
    setEdlForm(initialEdlForm)
    setShowUpload(false)
  }

  return (
    <div>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 28 }}>
        <div>
          <h1 style={{ fontSize: 24, fontWeight: 700, color: '#1A1A2E', marginBottom: 4 }}>Comparaison des états des lieux</h1>
          <p style={{ fontSize: 14, color: '#9CA3AF' }}>{edlComparaisons.length} comparaison(s) — analyse IA entrée / sortie</p>
        </div>
        <button
          type="button"
          onClick={() => setShowUpload(true)}
          style={{ display: 'flex', alignItems: 'center', gap: 8, background: '#E8850C', color: '#fff', border: 'none', borderRadius: 10, padding: '12px 20px', fontWeight: 600, fontSize: 14, cursor: 'pointer', boxShadow: '0 2px 12px rgba(232,133,12,0.3)' }}
        >
          <Plus size={16} /> Nouvelle comparaison
        </button>
      </div>

      {/* List */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16, marginBottom: 28 }}>
        {edlComparaisons.map(edl => {
          const totalMin = (edl.degradations || []).reduce((s, d) => s + d.coutMin, 0)
          const totalMax = (edl.degradations || []).reduce((s, d) => s + d.coutMax, 0)
          const isAValider = edl.statut === 'a_valider'
          return (
            <div
              key={edl.id}
              onClick={() => setSelected(edl)}
              style={{ background: '#fff', borderRadius: 16, border: `1px solid ${isAValider ? '#FDE68A' : '#E5E7EB'}`, padding: '24px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 24, transition: 'box-shadow 0.15s' }}
              onMouseEnter={e => e.currentTarget.style.boxShadow = '0 4px 20px rgba(0,0,0,0.07)'}
              onMouseLeave={e => e.currentTarget.style.boxShadow = 'none'}
            >
              <div style={{ width: 56, height: 56, background: '#EEF2FF', borderRadius: 14, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <GitCompare size={24} color="#6366F1" />
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 4 }}>
                  <span style={{ fontWeight: 700, fontSize: 16, color: '#1A1A2E' }}>{edl.adresse}</span>
                  <span style={{ fontSize: 12, fontWeight: 600, padding: '3px 12px', borderRadius: 100, background: isAValider ? '#FFFBEB' : '#F0FDF4', color: isAValider ? '#F59E0B' : '#22C55E' }}>
                    {isAValider ? 'À valider' : 'Validé'}
                  </span>
                </div>
                <div style={{ fontSize: 13, color: '#9CA3AF' }}>
                  Locataire : <span style={{ fontWeight: 500, color: '#374151' }}>{edl.locataire}</span> — Sortie le {new Date(edl.dateSortie).toLocaleDateString('fr-FR')}
                </div>
              </div>
              <div style={{ textAlign: 'right', flexShrink: 0 }}>
                <div style={{ fontSize: 20, fontWeight: 800, color: edl.degradations.length > 0 ? '#E8850C' : '#22C55E' }}>
                  {edl.degradations.length > 0 ? `${edl.retenueCaution}€` : '0€'}
                </div>
                <div style={{ fontSize: 12, color: '#9CA3AF' }}>Retenue caution</div>
                {edl.degradations.length > 0 && (
                  <div style={{ fontSize: 11, color: '#D1D5DB', marginTop: 2 }}>{edl.degradations.length} dégradation(s)</div>
                )}
              </div>
              <ChevronRight size={18} color="#D1D5DB" />
            </div>
          )
        })}
      </div>

      {/* Upload Modal - Associer à un bien puis lancer la comparaison */}
      {showUpload && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 100, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24 }}>
          <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.5)' }} onClick={() => { setShowUpload(false); setEdlForm(initialEdlForm) }} />
          <div style={{ position: 'relative', background: '#fff', borderRadius: 20, padding: '32px 40px', width: 560, maxWidth: '100%', boxShadow: '0 20px 60px rgba(0,0,0,0.2)', maxHeight: '90vh', overflow: 'auto' }} onClick={e => e.stopPropagation()}>
            <button type="button" onClick={() => { setShowUpload(false); setEdlForm(initialEdlForm) }} style={{ position: 'absolute', top: 20, right: 20, background: '#F3F4F6', border: 'none', borderRadius: 8, width: 32, height: 32, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <X size={16} />
            </button>
            <h2 style={{ fontSize: 20, fontWeight: 700, marginBottom: 6 }}>Nouvelle comparaison d'EDL</h2>
            <p style={{ fontSize: 14, color: '#9CA3AF', marginBottom: 24 }}>Associez cette comparaison à un bien, puis déposez les documents. L'IA comparera entrée et sortie.</p>

            {/* Associer à un bien */}
            <div style={{ marginBottom: 24 }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 14, fontWeight: 600, color: '#374151', marginBottom: 10 }}>
                <Building2 size={18} color="#E8850C" />
                Associer à un bien *
              </label>
              <select
                value={edlForm.bienId}
                onChange={e => {
                  const id = e.target.value
                  setEdlForm(f => {
                    const next = { ...f, bienId: id }
                    if (id) {
                      const bien = mockBiens.find(b => b.id === Number(id))
                      if (bien) {
                        next.locataire = bien.locataireActuel?.nom || ''
                        next.cautionVersee = String(bien.loyer)
                      }
                    }
                    return next
                  })
                }}
                required
                style={{ width: '100%', padding: '12px 14px', border: '1px solid #E5E7EB', borderRadius: 10, fontSize: 14, background: '#fff', outline: 'none', cursor: 'pointer' }}
              >
                <option value="">Choisir un bien...</option>
                {mockBiens.map(b => (
                  <option key={b.id} value={b.id}>{b.adresse}, {b.ville}</option>
                ))}
              </select>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, marginBottom: 20 }}>
              <div>
                <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: '#374151', marginBottom: 6 }}>Nom du locataire *</label>
                <input
                  value={edlForm.locataire}
                  onChange={e => setEdlForm(f => ({ ...f, locataire: e.target.value }))}
                  placeholder="ex. Julie Renard"
                  required
                  style={{ width: '100%', padding: '10px 14px', border: '1px solid #E5E7EB', borderRadius: 10, fontSize: 14, outline: 'none', boxSizing: 'border-box' }}
                />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: '#374151', marginBottom: 6 }}>Caution versée (€) *</label>
                <input
                  type="number"
                  min={0}
                  value={edlForm.cautionVersee}
                  onChange={e => setEdlForm(f => ({ ...f, cautionVersee: e.target.value }))}
                  placeholder="1100"
                  required
                  style={{ width: '100%', padding: '10px 14px', border: '1px solid #E5E7EB', borderRadius: 10, fontSize: 14, outline: 'none', boxSizing: 'border-box' }}
                />
              </div>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, marginBottom: 24 }}>
              <div>
                <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: '#374151', marginBottom: 6 }}>Date EDL entrée *</label>
                <input
                  type="date"
                  value={edlForm.dateEntree}
                  onChange={e => setEdlForm(f => ({ ...f, dateEntree: e.target.value }))}
                  required
                  style={{ width: '100%', padding: '10px 14px', border: '1px solid #E5E7EB', borderRadius: 10, fontSize: 14, outline: 'none', boxSizing: 'border-box' }}
                />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: '#374151', marginBottom: 6 }}>Date EDL sortie *</label>
                <input
                  type="date"
                  value={edlForm.dateSortie}
                  onChange={e => setEdlForm(f => ({ ...f, dateSortie: e.target.value }))}
                  required
                  style={{ width: '100%', padding: '10px 14px', border: '1px solid #E5E7EB', borderRadius: 10, fontSize: 14, outline: 'none', boxSizing: 'border-box' }}
                />
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 24 }}>
              {['Entrée', 'Sortie'].map((type, idx) => (
                <div
                  key={type}
                  onDragOver={e => { e.preventDefault(); setDragOverEntry(idx) }}
                  onDragLeave={() => setDragOverEntry(null)}
                  onDrop={e => { e.preventDefault(); setDragOverEntry(null) }}
                  style={{ border: `2px dashed ${dragOverEntry === idx ? '#E8850C' : '#D1D5DB'}`, borderRadius: 14, padding: '24px 16px', textAlign: 'center', background: dragOverEntry === idx ? '#FFF4E6' : '#FAFAFA', cursor: 'pointer', transition: 'all 0.2s' }}
                >
                  <Upload size={22} color={dragOverEntry === idx ? '#E8850C' : '#D1D5DB'} style={{ marginBottom: 8 }} />
                  <div style={{ fontWeight: 600, fontSize: 13, color: '#374151' }}>EDL {type}</div>
                  <div style={{ fontSize: 11, color: '#9CA3AF', marginTop: 4 }}>PDF ou images</div>
                  <label style={{ display: 'inline-block', marginTop: 8, background: '#F3F4F6', color: '#374151', borderRadius: 8, padding: '6px 12px', fontSize: 12, fontWeight: 600, cursor: 'pointer' }}>
                    Parcourir
                    <input type="file" multiple accept=".pdf,.jpg,.jpeg,.png" style={{ display: 'none' }} />
                  </label>
                </div>
              ))}
            </div>
            <div style={{ background: '#F9FAFB', borderRadius: 12, padding: '12px 16px', marginBottom: 24 }}>
              <div style={{ fontSize: 13, color: '#6B7280' }}>
                L'IA analysera les documents et générera la liste des dégradations. Vous pourrez compléter après comparaison.
              </div>
            </div>
            <button
              type="button"
              onClick={handleCreateEdl}
              disabled={!edlForm.bienId || !edlForm.locataire.trim() || !edlForm.dateEntree || !edlForm.dateSortie || !edlForm.cautionVersee}
              style={{ width: '100%', background: edlForm.bienId && edlForm.locataire && edlForm.dateEntree && edlForm.dateSortie && edlForm.cautionVersee ? '#E8850C' : '#D1D5DB', color: '#fff', border: 'none', borderRadius: 10, padding: '14px', fontWeight: 700, fontSize: 15, cursor: edlForm.bienId ? 'pointer' : 'not-allowed' }}
            >
              Créer la comparaison et l'associer au bien
            </button>
          </div>
        </div>
      )}

      {/* Detail Panel */}
      {selected && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 100 }}>
          <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.4)' }} onClick={() => setSelected(null)} />
          <div style={{ position: 'absolute', right: 0, top: 0, bottom: 0, width: 640, background: '#fff', boxShadow: '-4px 0 32px rgba(0,0,0,0.1)', overflow: 'auto' }}>
            <EDLDetail
              edl={selected}
              onClose={() => setSelected(null)}
              onValidate={(id) => {
                setEdlComparaisons(prev => prev.map(e => e.id === id ? { ...e, statut: 'valide' } : e))
                setSelected(prev => prev ? { ...prev, statut: 'valide' } : null)
              }}
              onUpdate={(id, updates) => {
                setEdlComparaisons(prev => prev.map(e => e.id === id ? { ...e, ...updates } : e))
                setSelected(prev => prev && prev.id === id ? { ...prev, ...updates } : prev)
              }}
            />
          </div>
        </div>
      )}
    </div>
  )
}

const initialDegForm = { piece: '', element: '', description: '', severite: 'leger', coutMin: '', coutMax: '' }

function EDLDetail({ edl, onClose, onValidate, onUpdate }) {
  const [editing, setEditing] = useState(false)
  const [showAddDeg, setShowAddDeg] = useState(false)
  const [degForm, setDegForm] = useState(initialDegForm)
  const [editForm, setEditForm] = useState(() => ({
    retenueCaution: edl.retenueCaution,
    locataire: edl.locataire,
    dateEntree: edl.dateEntree?.slice(0, 10) || '',
    dateSortie: edl.dateSortie?.slice(0, 10) || '',
    cautionVersee: edl.cautionVersee,
  }))

  const totalMin = (edl.degradations || []).reduce((s, d) => s + d.coutMin, 0)
  const totalMax = (edl.degradations || []).reduce((s, d) => s + d.coutMax, 0)
  const restituable = edl.cautionVersee - edl.retenueCaution

  const handleSaveEdit = () => {
    onUpdate?.(edl.id, {
      retenueCaution: Number(editForm.retenueCaution) || 0,
      locataire: editForm.locataire.trim(),
      dateEntree: editForm.dateEntree || edl.dateEntree,
      dateSortie: editForm.dateSortie || edl.dateSortie,
      cautionVersee: Number(editForm.cautionVersee) || edl.cautionVersee,
    })
    setEditing(false)
  }

  const openEditForm = () => {
    setEditForm({
      retenueCaution: edl.retenueCaution,
      locataire: edl.locataire,
      dateEntree: edl.dateEntree?.slice(0, 10) || '',
      dateSortie: edl.dateSortie?.slice(0, 10) || '',
      cautionVersee: edl.cautionVersee,
    })
    setEditing(true)
  }

  const degradations = edl.degradations || []

  const handleAddDegradation = () => {
    const coutMin = Number(degForm.coutMin) || 0
    const coutMax = Number(degForm.coutMax) || 0
    if (!degForm.piece.trim() || !degForm.element.trim() || !degForm.description.trim()) return
    const nextId = Math.max(0, ...degradations.map(d => d.id)) + 1
    const newDeg = {
      id: nextId,
      piece: degForm.piece.trim(),
      element: degForm.element.trim(),
      description: degForm.description.trim(),
      severite: degForm.severite,
      coutMin,
      coutMax: coutMax || coutMin,
    }
    onUpdate?.(edl.id, { degradations: [...degradations, newDeg] })
    setDegForm(initialDegForm)
    setShowAddDeg(false)
  }

  const handleRemoveDegradation = (degId) => {
    onUpdate?.(edl.id, { degradations: degradations.filter(d => d.id !== degId) })
  }

  return (
    <>
      <div style={{ padding: '24px', borderBottom: '1px solid #F3F4F6', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h2 style={{ fontSize: 18, fontWeight: 700, color: '#1A1A2E', marginBottom: 2 }}>{edl.adresse}</h2>
          <div style={{ fontSize: 13, color: '#9CA3AF' }}>Locataire : {edl.locataire}</div>
        </div>
        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          <button
            type="button"
            onClick={openEditForm}
            style={{ background: '#FFF4E6', color: '#E8850C', border: '1px solid #F59E0B', borderRadius: 8, padding: '8px 14px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, fontWeight: 600 }}
          >
            Modifier le rapport
          </button>
          <button type="button" style={{ background: '#F3F4F6', border: 'none', borderRadius: 8, padding: '8px 14px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, fontWeight: 600, color: '#374151' }}>
            <Download size={14} /> Exporter PDF
          </button>
          <button type="button" onClick={onClose} style={{ background: '#F3F4F6', border: 'none', borderRadius: 8, width: 36, height: 36, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <X size={15} />
          </button>
        </div>
      </div>

      <div style={{ padding: '24px' }}>
        {/* Period - masqué en mode édition */}
        {!editing && (
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, marginBottom: 24 }}>
            <div style={{ background: '#F0FDF4', borderRadius: 12, padding: '16px' }}>
              <div style={{ fontSize: 12, color: '#6B7280', marginBottom: 4 }}>EDL d'entrée</div>
              <div style={{ fontSize: 15, fontWeight: 700, color: '#166534' }}>{new Date(edl.dateEntree).toLocaleDateString('fr-FR')}</div>
            </div>
            <div style={{ background: '#FEF2F2', borderRadius: 12, padding: '16px' }}>
              <div style={{ fontSize: 12, color: '#6B7280', marginBottom: 4 }}>EDL de sortie</div>
              <div style={{ fontSize: 15, fontWeight: 700, color: '#991B1B' }}>{new Date(edl.dateSortie).toLocaleDateString('fr-FR')}</div>
            </div>
          </div>
        )}

        {/* Financial summary - masqué en mode édition */}
        {!editing && (
        <div style={{ background: '#1A1A2E', borderRadius: 16, padding: '24px', marginBottom: 24, color: '#fff' }}>
          <div style={{ fontSize: 14, color: '#9CA3AF', marginBottom: 16 }}>Résumé financier</div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }}>
            <div>
              <div style={{ fontSize: 11, color: '#6B7280', marginBottom: 4 }}>Caution versée</div>
              <div style={{ fontSize: 22, fontWeight: 800 }}>{edl.cautionVersee}€</div>
            </div>
            <div>
              <div style={{ fontSize: 11, color: '#6B7280', marginBottom: 4 }}>Retenue proposée</div>
              <div style={{ fontSize: 22, fontWeight: 800, color: '#F59E0B' }}>{edl.retenueCaution}€</div>
            </div>
            <div>
              <div style={{ fontSize: 11, color: '#6B7280', marginBottom: 4 }}>À restituer</div>
              <div style={{ fontSize: 22, fontWeight: 800, color: '#22C55E' }}>{restituable}€</div>
            </div>
          </div>
          {totalMin > 0 && (
            <div style={{ marginTop: 16, paddingTop: 16, borderTop: '1px solid #2D2D40', fontSize: 13, color: '#9CA3AF' }}>
              Fourchette estimée des travaux : <span style={{ color: '#fff', fontWeight: 600 }}>{totalMin}€ – {totalMax}€</span>
            </div>
          )}
        </div>
        )}

        {/* Degradations */}
        <div style={{ marginBottom: 24 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
            <h3 style={{ fontSize: 15, fontWeight: 700, color: '#374151' }}>Dégradations constatées ({degradations.length})</h3>
            <button
              type="button"
              onClick={() => setShowAddDeg(true)}
              style={{ background: '#FFF4E6', color: '#E8850C', border: 'none', borderRadius: 8, padding: '6px 14px', fontSize: 13, fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6 }}
            >
              <Plus size={13} /> Ajouter
            </button>
          </div>

          {/* Formulaire ajout dégradation */}
          {showAddDeg && (
            <div style={{ background: '#FFF4E6', borderRadius: 12, padding: 16, marginBottom: 16, border: '1px solid #F59E0B' }}>
              <div style={{ fontSize: 14, fontWeight: 700, color: '#92400E', marginBottom: 12 }}>Nouvelle dégradation</div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 12 }}>
                <div>
                  <label style={{ display: 'block', fontSize: 12, fontWeight: 600, color: '#374151', marginBottom: 4 }}>Pièce</label>
                  <input
                    value={degForm.piece}
                    onChange={e => setDegForm(f => ({ ...f, piece: e.target.value }))}
                    placeholder="ex. Salon"
                    style={{ width: '100%', padding: '8px 10px', border: '1px solid #E5E7EB', borderRadius: 8, fontSize: 13, boxSizing: 'border-box' }}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: 12, fontWeight: 600, color: '#374151', marginBottom: 4 }}>Élément</label>
                  <input
                    value={degForm.element}
                    onChange={e => setDegForm(f => ({ ...f, element: e.target.value }))}
                    placeholder="ex. Mur nord"
                    style={{ width: '100%', padding: '8px 10px', border: '1px solid #E5E7EB', borderRadius: 8, fontSize: 13, boxSizing: 'border-box' }}
                  />
                </div>
              </div>
              <div style={{ marginBottom: 10 }}>
                <label style={{ display: 'block', fontSize: 12, fontWeight: 600, color: '#374151', marginBottom: 4 }}>Description</label>
                <input
                  value={degForm.description}
                  onChange={e => setDegForm(f => ({ ...f, description: e.target.value }))}
                  placeholder="ex. Trous de cheville non rebouchés"
                  style={{ width: '100%', padding: '8px 10px', border: '1px solid #E5E7EB', borderRadius: 8, fontSize: 13, boxSizing: 'border-box' }}
                />
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 10, marginBottom: 12 }}>
                <div>
                  <label style={{ display: 'block', fontSize: 12, fontWeight: 600, color: '#374151', marginBottom: 4 }}>Sévérité</label>
                  <select
                    value={degForm.severite}
                    onChange={e => setDegForm(f => ({ ...f, severite: e.target.value }))}
                    style={{ width: '100%', padding: '8px 10px', border: '1px solid #E5E7EB', borderRadius: 8, fontSize: 13, background: '#fff', cursor: 'pointer' }}
                  >
                    <option value="leger">Léger</option>
                    <option value="modere">Modéré</option>
                    <option value="grave">Grave</option>
                  </select>
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: 12, fontWeight: 600, color: '#374151', marginBottom: 4 }}>Coût min (€)</label>
                  <input
                    type="number"
                    min={0}
                    value={degForm.coutMin}
                    onChange={e => setDegForm(f => ({ ...f, coutMin: e.target.value }))}
                    placeholder="30"
                    style={{ width: '100%', padding: '8px 10px', border: '1px solid #E5E7EB', borderRadius: 8, fontSize: 13, boxSizing: 'border-box' }}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: 12, fontWeight: 600, color: '#374151', marginBottom: 4 }}>Coût max (€)</label>
                  <input
                    type="number"
                    min={0}
                    value={degForm.coutMax}
                    onChange={e => setDegForm(f => ({ ...f, coutMax: e.target.value }))}
                    placeholder="60"
                    style={{ width: '100%', padding: '8px 10px', border: '1px solid #E5E7EB', borderRadius: 8, fontSize: 13, boxSizing: 'border-box' }}
                  />
                </div>
              </div>
              <div style={{ display: 'flex', gap: 8 }}>
                <button type="button" onClick={() => { setShowAddDeg(false); setDegForm(initialDegForm) }} style={{ flex: 1, padding: '8px', background: '#F3F4F6', color: '#374151', border: 'none', borderRadius: 8, fontSize: 13, fontWeight: 600, cursor: 'pointer' }}>
                  Annuler
                </button>
                <button type="button" onClick={handleAddDegradation} style={{ flex: 1, padding: '8px', background: '#E8850C', color: '#fff', border: 'none', borderRadius: 8, fontSize: 13, fontWeight: 600, cursor: 'pointer' }}>
                  Enregistrer
                </button>
              </div>
            </div>
          )}

          {degradations.length === 0 && !showAddDeg ? (
            <div style={{ textAlign: 'center', padding: '32px', background: '#F9FAFB', borderRadius: 14, color: '#9CA3AF' }}>
              <CheckCircle size={32} color="#22C55E" style={{ marginBottom: 10 }} />
              <div style={{ fontWeight: 600, color: '#374151' }}>Aucune dégradation détectée</div>
              <div style={{ fontSize: 13, marginTop: 4 }}>Restitution intégrale de la caution</div>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {degradations.map(deg => {
                const sc = severiteConfig[deg.severite]
                return (
                  <div key={deg.id} style={{ background: '#F9FAFB', borderRadius: 12, padding: '16px', border: `1px solid ${sc.bg}`, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12 }}>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                        <span style={{ fontSize: 13, fontWeight: 700, color: '#1A1A2E' }}>{deg.piece}</span>
                        <span style={{ fontSize: 11, color: '#6B7280' }}>— {deg.element}</span>
                        <span style={{ fontSize: 11, fontWeight: 600, color: sc.color, background: sc.bg, borderRadius: 100, padding: '2px 8px' }}>{sc.label}</span>
                      </div>
                      <div style={{ fontSize: 13, color: '#6B7280' }}>{deg.description}</div>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexShrink: 0 }}>
                      <div style={{ textAlign: 'right' }}>
                        <div style={{ fontSize: 15, fontWeight: 700, color: '#E8850C' }}>{deg.coutMin}–{deg.coutMax}€</div>
                        <div style={{ fontSize: 11, color: '#9CA3AF' }}>estimation</div>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleRemoveDegradation(deg.id)}
                        aria-label="Supprimer"
                        style={{ background: '#FEF2F2', color: '#EF4444', border: 'none', borderRadius: 8, width: 32, height: 32, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </div>

        {/* Actions */}
        {edl.statut === 'a_valider' && !editing && (
          <div style={{ display: 'flex', gap: 10 }}>
            <button
              type="button"
              onClick={() => { onValidate?.(edl.id); onClose() }}
              style={{ flex: 1, background: '#22C55E', color: '#fff', border: 'none', borderRadius: 10, padding: '13px', fontWeight: 600, fontSize: 14, cursor: 'pointer' }}
            >
              Valider le rapport
            </button>
            <button
              type="button"
              onClick={openEditForm}
              style={{ flex: 1, background: '#F9FAFB', color: '#374151', border: '1px solid #E5E7EB', borderRadius: 10, padding: '13px', fontWeight: 600, fontSize: 14, cursor: 'pointer' }}
            >
              Modifier
            </button>
          </div>
        )}

        {/* Mode édition (bouton "Modifier" en haut ou en bas) */}
        {editing && (
          <div style={{ background: '#FFF4E6', borderRadius: 14, padding: 20, border: '1px solid #F59E0B', marginBottom: 24 }}>
            <div style={{ fontSize: 15, fontWeight: 700, color: '#92400E', marginBottom: 16 }}>Modifier le rapport</div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 16 }}>
              <div>
                <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: '#374151', marginBottom: 4 }}>Locataire</label>
                <input
                  value={editForm.locataire}
                  onChange={e => setEditForm(f => ({ ...f, locataire: e.target.value }))}
                  style={{ width: '100%', padding: '8px 12px', border: '1px solid #E5E7EB', borderRadius: 8, fontSize: 14, boxSizing: 'border-box' }}
                />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: '#374151', marginBottom: 4 }}>Caution versée (€)</label>
                <input
                  type="number"
                  min={0}
                  value={editForm.cautionVersee}
                  onChange={e => setEditForm(f => ({ ...f, cautionVersee: e.target.value }))}
                  style={{ width: '100%', padding: '8px 12px', border: '1px solid #E5E7EB', borderRadius: 8, fontSize: 14, boxSizing: 'border-box' }}
                />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: '#374151', marginBottom: 4 }}>Date EDL entrée</label>
                <input
                  type="date"
                  value={editForm.dateEntree}
                  onChange={e => setEditForm(f => ({ ...f, dateEntree: e.target.value }))}
                  style={{ width: '100%', padding: '8px 12px', border: '1px solid #E5E7EB', borderRadius: 8, fontSize: 14, boxSizing: 'border-box' }}
                />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: '#374151', marginBottom: 4 }}>Date EDL sortie</label>
                <input
                  type="date"
                  value={editForm.dateSortie}
                  onChange={e => setEditForm(f => ({ ...f, dateSortie: e.target.value }))}
                  style={{ width: '100%', padding: '8px 12px', border: '1px solid #E5E7EB', borderRadius: 8, fontSize: 14, boxSizing: 'border-box' }}
                />
              </div>
              <div style={{ gridColumn: '1 / -1' }}>
                <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: '#374151', marginBottom: 4 }}>Retenue caution (€)</label>
                <input
                  type="number"
                  min={0}
                  value={editForm.retenueCaution}
                  onChange={e => setEditForm(f => ({ ...f, retenueCaution: e.target.value }))}
                  style={{ width: '100%', padding: '8px 12px', border: '1px solid #E5E7EB', borderRadius: 8, fontSize: 14, boxSizing: 'border-box' }}
                />
              </div>
            </div>
            <div style={{ display: 'flex', gap: 10 }}>
              <button
                type="button"
                onClick={() => setEditing(false)}
                style={{ flex: 1, padding: '10px', background: '#F3F4F6', color: '#374151', border: 'none', borderRadius: 8, fontWeight: 600, fontSize: 13, cursor: 'pointer' }}
              >
                Annuler
              </button>
              <button
                type="button"
                onClick={handleSaveEdit}
                style={{ flex: 1, padding: '10px', background: '#E8850C', color: '#fff', border: 'none', borderRadius: 8, fontWeight: 600, fontSize: 13, cursor: 'pointer' }}
              >
                Enregistrer
              </button>
            </div>
          </div>
        )}
      </div>
    </>
  )
}
