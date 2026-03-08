import { useState } from 'react'
import { mockEDLComparaisons } from '../data/mockData'
import {
  Upload, GitCompare, AlertTriangle, CheckCircle, XCircle, Download,
  ChevronRight, X, Plus, Home, Wrench, Layers
} from 'lucide-react'

const severiteConfig = {
  leger: { label: 'Léger', color: '#22C55E', bg: '#F0FDF4' },
  modere: { label: 'Modéré', color: '#F59E0B', bg: '#FFFBEB' },
  grave: { label: 'Grave', color: '#EF4444', bg: '#FEF2F2' },
}

const pieceIcons = { Salon: Home, Cuisine: Wrench, 'Chambre 1': Layers, 'Chambre 2': Layers, 'Salle de bain': Wrench }

export default function EDL() {
  const [selected, setSelected] = useState(null)
  const [showUpload, setShowUpload] = useState(false)
  const [dragOverEntry, setDragOverEntry] = useState(null)

  return (
    <div>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 28 }}>
        <div>
          <h1 style={{ fontSize: 24, fontWeight: 700, color: '#1A1A2E', marginBottom: 4 }}>Comparaison des états des lieux</h1>
          <p style={{ fontSize: 14, color: '#9CA3AF' }}>{mockEDLComparaisons.length} comparaison(s) — analyse IA entrée / sortie</p>
        </div>
        <button
          onClick={() => setShowUpload(true)}
          style={{ display: 'flex', alignItems: 'center', gap: 8, background: '#E8850C', color: '#fff', border: 'none', borderRadius: 10, padding: '12px 20px', fontWeight: 600, fontSize: 14, cursor: 'pointer', boxShadow: '0 2px 12px rgba(232,133,12,0.3)' }}
        >
          <Plus size={16} /> Nouvelle comparaison
        </button>
      </div>

      {/* List */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16, marginBottom: 28 }}>
        {mockEDLComparaisons.map(edl => {
          const totalMin = edl.degradations.reduce((s, d) => s + d.coutMin, 0)
          const totalMax = edl.degradations.reduce((s, d) => s + d.coutMax, 0)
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

      {/* Upload Modal */}
      {showUpload && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 100, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.5)' }} onClick={() => setShowUpload(false)} />
          <div style={{ position: 'relative', background: '#fff', borderRadius: 20, padding: '40px', width: 600, boxShadow: '0 20px 60px rgba(0,0,0,0.2)' }}>
            <button onClick={() => setShowUpload(false)} style={{ position: 'absolute', top: 20, right: 20, background: '#F3F4F6', border: 'none', borderRadius: 8, width: 32, height: 32, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <X size={16} />
            </button>
            <h2 style={{ fontSize: 20, fontWeight: 700, marginBottom: 6 }}>Nouvelle comparaison d'EDL</h2>
            <p style={{ fontSize: 14, color: '#9CA3AF', marginBottom: 28 }}>Déposez l'état des lieux d'entrée et de sortie. L'IA va les comparer automatiquement.</p>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 24 }}>
              {['Entrée', 'Sortie'].map((type, idx) => (
                <div
                  key={type}
                  onDragOver={e => { e.preventDefault(); setDragOverEntry(idx) }}
                  onDragLeave={() => setDragOverEntry(null)}
                  onDrop={e => { e.preventDefault(); setDragOverEntry(null) }}
                  style={{ border: `2px dashed ${dragOverEntry === idx ? '#E8850C' : '#D1D5DB'}`, borderRadius: 14, padding: '32px 20px', textAlign: 'center', background: dragOverEntry === idx ? '#FFF4E6' : '#FAFAFA', cursor: 'pointer', transition: 'all 0.2s' }}
                >
                  <Upload size={24} color={dragOverEntry === idx ? '#E8850C' : '#D1D5DB'} style={{ marginBottom: 10 }} />
                  <div style={{ fontWeight: 600, fontSize: 14, color: '#374151', marginBottom: 4 }}>EDL {type}</div>
                  <div style={{ fontSize: 12, color: '#9CA3AF', marginBottom: 14 }}>PDF ou photos</div>
                  <label style={{ display: 'inline-block', background: '#F3F4F6', color: '#374151', borderRadius: 8, padding: '8px 16px', fontSize: 12, fontWeight: 600, cursor: 'pointer' }}>
                    Parcourir
                    <input type="file" multiple accept=".pdf,.jpg,.jpeg,.png" style={{ display: 'none' }} />
                  </label>
                </div>
              ))}
            </div>
            <div style={{ background: '#F9FAFB', borderRadius: 12, padding: '14px 16px', marginBottom: 24 }}>
              <div style={{ fontSize: 13, color: '#6B7280' }}>
                L'IA va analyser les deux documents, comparer pièce par pièce et générer la liste des dégradations avec une estimation de retenue caution.
              </div>
            </div>
            <button
              onClick={() => setShowUpload(false)}
              style={{ width: '100%', background: '#E8850C', color: '#fff', border: 'none', borderRadius: 10, padding: '14px', fontWeight: 700, fontSize: 15, cursor: 'pointer' }}
            >
              Lancer la comparaison IA
            </button>
          </div>
        </div>
      )}

      {/* Detail Panel */}
      {selected && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 100 }}>
          <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.4)' }} onClick={() => setSelected(null)} />
          <div style={{ position: 'absolute', right: 0, top: 0, bottom: 0, width: 640, background: '#fff', boxShadow: '-4px 0 32px rgba(0,0,0,0.1)', overflow: 'auto' }}>
            <EDLDetail edl={selected} onClose={() => setSelected(null)} />
          </div>
        </div>
      )}
    </div>
  )
}

function EDLDetail({ edl, onClose }) {
  const totalMin = edl.degradations.reduce((s, d) => s + d.coutMin, 0)
  const totalMax = edl.degradations.reduce((s, d) => s + d.coutMax, 0)
  const restituable = edl.cautionVersee - edl.retenueCaution

  return (
    <>
      <div style={{ padding: '24px', borderBottom: '1px solid #F3F4F6', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h2 style={{ fontSize: 18, fontWeight: 700, color: '#1A1A2E', marginBottom: 2 }}>{edl.adresse}</h2>
          <div style={{ fontSize: 13, color: '#9CA3AF' }}>Locataire : {edl.locataire}</div>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <button style={{ background: '#F3F4F6', border: 'none', borderRadius: 8, padding: '8px 14px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, fontWeight: 600, color: '#374151' }}>
            <Download size={14} /> Exporter PDF
          </button>
          <button onClick={onClose} style={{ background: '#F3F4F6', border: 'none', borderRadius: 8, width: 36, height: 36, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <X size={15} />
          </button>
        </div>
      </div>

      <div style={{ padding: '24px' }}>
        {/* Period */}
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

        {/* Financial summary */}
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

        {/* Degradations */}
        <div style={{ marginBottom: 24 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
            <h3 style={{ fontSize: 15, fontWeight: 700, color: '#374151' }}>Dégradations constatées ({edl.degradations.length})</h3>
            <button style={{ background: '#FFF4E6', color: '#E8850C', border: 'none', borderRadius: 8, padding: '6px 14px', fontSize: 13, fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6 }}>
              <Plus size={13} /> Ajouter
            </button>
          </div>
          {edl.degradations.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '32px', background: '#F9FAFB', borderRadius: 14, color: '#9CA3AF' }}>
              <CheckCircle size={32} color="#22C55E" style={{ marginBottom: 10 }} />
              <div style={{ fontWeight: 600, color: '#374151' }}>Aucune dégradation détectée</div>
              <div style={{ fontSize: 13, marginTop: 4 }}>Restitution intégrale de la caution</div>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {edl.degradations.map(deg => {
                const sc = severiteConfig[deg.severite]
                return (
                  <div key={deg.id} style={{ background: '#F9FAFB', borderRadius: 12, padding: '16px', border: `1px solid ${sc.bg}` }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8 }}>
                      <div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                          <span style={{ fontSize: 13, fontWeight: 700, color: '#1A1A2E' }}>{deg.piece}</span>
                          <span style={{ fontSize: 11, color: '#6B7280' }}>— {deg.element}</span>
                          <span style={{ fontSize: 11, fontWeight: 600, color: sc.color, background: sc.bg, borderRadius: 100, padding: '2px 8px' }}>{sc.label}</span>
                        </div>
                        <div style={{ fontSize: 13, color: '#6B7280' }}>{deg.description}</div>
                      </div>
                      <div style={{ textAlign: 'right', flexShrink: 0, marginLeft: 12 }}>
                        <div style={{ fontSize: 15, fontWeight: 700, color: '#E8850C' }}>{deg.coutMin}–{deg.coutMax}€</div>
                        <div style={{ fontSize: 11, color: '#9CA3AF' }}>estimation</div>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </div>

        {/* Actions */}
        {edl.statut === 'a_valider' && (
          <div style={{ display: 'flex', gap: 10 }}>
            <button style={{ flex: 1, background: '#22C55E', color: '#fff', border: 'none', borderRadius: 10, padding: '13px', fontWeight: 600, fontSize: 14, cursor: 'pointer' }}>
              Valider le rapport
            </button>
            <button style={{ flex: 1, background: '#F9FAFB', color: '#374151', border: '1px solid #E5E7EB', borderRadius: 10, padding: '13px', fontWeight: 600, fontSize: 14, cursor: 'pointer' }}>
              Modifier
            </button>
          </div>
        )}
      </div>
    </>
  )
}
