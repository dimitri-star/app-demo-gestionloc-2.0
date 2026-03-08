import { useState } from 'react'
import { mockDossiers } from '../data/mockData'
import {
  Plus, Search, Filter, Upload, FileText, AlertTriangle, CheckCircle,
  XCircle, ChevronRight, X, Eye, Edit3, Download, AlertCircle
} from 'lucide-react'

const statusConfig = {
  accepter: { label: 'Accepté', color: '#22C55E', bg: '#F0FDF4', icon: CheckCircle },
  a_verifier: { label: 'À vérifier', color: '#F59E0B', bg: '#FFFBEB', icon: AlertTriangle },
  refuser: { label: 'Refusé', color: '#EF4444', bg: '#FEF2F2', icon: XCircle },
}

const contratColors = { CDI: '#22C55E', CDD: '#F59E0B', Intérim: '#EF4444' }

function ScoreGauge({ score }) {
  const color = score >= 75 ? '#22C55E' : score >= 50 ? '#F59E0B' : '#EF4444'
  const pct = score
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
      <div style={{ position: 'relative', width: 60, height: 60 }}>
        <svg width="60" height="60" style={{ transform: 'rotate(-90deg)' }}>
          <circle cx="30" cy="30" r="24" fill="none" stroke="#F3F4F6" strokeWidth="6" />
          <circle
            cx="30" cy="30" r="24" fill="none" stroke={color} strokeWidth="6"
            strokeDasharray={`${(pct / 100) * 150.8} 150.8`}
            strokeLinecap="round"
          />
        </svg>
        <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, fontWeight: 800, color }}>
          {score}
        </div>
      </div>
    </div>
  )
}

export default function Dossiers() {
  const [search, setSearch] = useState('')
  const [filterStatut, setFilterStatut] = useState('tous')
  const [selectedDossier, setSelectedDossier] = useState(null)
  const [showUpload, setShowUpload] = useState(false)
  const [dragOver, setDragOver] = useState(false)
  const [notes, setNotes] = useState(
    Object.fromEntries(mockDossiers.map(d => [d.id, d.notes]))
  )

  const filtered = mockDossiers.filter(d => {
    const matchSearch = d.nomCandidat.toLowerCase().includes(search.toLowerCase()) ||
      d.bienVise.toLowerCase().includes(search.toLowerCase())
    const matchFilter = filterStatut === 'tous' || d.recommandation === filterStatut
    return matchSearch && matchFilter
  })

  return (
    <div>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 28 }}>
        <div>
          <h1 style={{ fontSize: 24, fontWeight: 700, color: '#1A1A2E', marginBottom: 4 }}>Dossiers locataires</h1>
          <p style={{ fontSize: 14, color: '#9CA3AF' }}>{mockDossiers.length} dossiers analysés par l'IA</p>
        </div>
        <button
          onClick={() => setShowUpload(true)}
          style={{ display: 'flex', alignItems: 'center', gap: 8, background: '#E8850C', color: '#fff', border: 'none', borderRadius: 10, padding: '12px 20px', fontWeight: 600, fontSize: 14, cursor: 'pointer', boxShadow: '0 2px 12px rgba(232,133,12,0.3)' }}
        >
          <Plus size={16} /> Nouveau dossier
        </button>
      </div>

      {/* Filters */}
      <div style={{ display: 'flex', gap: 12, marginBottom: 24, flexWrap: 'wrap' }}>
        <div style={{ position: 'relative', flex: 1, minWidth: 240 }}>
          <Search size={16} color="#9CA3AF" style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)' }} />
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Rechercher par nom, bien..."
            style={{ width: '100%', paddingLeft: 38, padding: '10px 14px 10px 38px', border: '1px solid #E5E7EB', borderRadius: 10, fontSize: 14, background: '#fff', color: '#1A1A2E', outline: 'none' }}
          />
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          {['tous', 'accepter', 'a_verifier', 'refuser'].map(f => (
            <button
              key={f}
              onClick={() => setFilterStatut(f)}
              style={{
                padding: '10px 16px', borderRadius: 10, fontSize: 13, fontWeight: 500, cursor: 'pointer',
                border: filterStatut === f ? '2px solid #E8850C' : '1px solid #E5E7EB',
                background: filterStatut === f ? '#FFF4E6' : '#fff',
                color: filterStatut === f ? '#E8850C' : '#6B7280',
              }}
            >
              {f === 'tous' ? 'Tous' : statusConfig[f]?.label}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div style={{ background: '#fff', borderRadius: 16, border: '1px solid #E5E7EB', overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ background: '#F9FAFB', borderBottom: '1px solid #E5E7EB' }}>
              {['Candidat', 'Bien visé', 'Contrat', 'Revenus', 'Score', 'Recommandation', 'Date', ''].map(h => (
                <th key={h} style={{ padding: '12px 16px', textAlign: 'left', fontSize: 12, fontWeight: 600, color: '#6B7280', whiteSpace: 'nowrap' }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map((dossier, i) => {
              const s = statusConfig[dossier.recommandation]
              const StatusIcon = s?.icon
              const ratio = ((dossier.loyer / dossier.revenuNet) * 100).toFixed(1)
              return (
                <tr
                  key={dossier.id}
                  style={{ borderBottom: i < filtered.length - 1 ? '1px solid #F9FAFB' : 'none', cursor: 'pointer', transition: 'background 0.1s' }}
                  onClick={() => setSelectedDossier(dossier)}
                  onMouseEnter={e => e.currentTarget.style.background = '#FAFAFA'}
                  onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                >
                  <td style={{ padding: '14px 16px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <div style={{ width: 36, height: 36, background: '#FFF4E6', borderRadius: 50, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: 14, color: '#E8850C', flexShrink: 0 }}>
                        {dossier.nomCandidat.charAt(0)}
                      </div>
                      <div>
                        <div style={{ fontWeight: 600, fontSize: 14, color: '#1A1A2E' }}>{dossier.nomCandidat}</div>
                        {dossier.garant && <div style={{ fontSize: 11, color: '#9CA3AF' }}>Avec garant</div>}
                      </div>
                    </div>
                  </td>
                  <td style={{ padding: '14px 16px', fontSize: 13, color: '#6B7280', maxWidth: 200 }}>
                    <div style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{dossier.bienVise}</div>
                  </td>
                  <td style={{ padding: '14px 16px' }}>
                    <span style={{ fontSize: 12, fontWeight: 600, color: contratColors[dossier.typeContrat] || '#6B7280', background: '#F9FAFB', borderRadius: 6, padding: '3px 8px' }}>
                      {dossier.typeContrat}
                    </span>
                  </td>
                  <td style={{ padding: '14px 16px' }}>
                    <div style={{ fontSize: 14, fontWeight: 600, color: '#1A1A2E' }}>{dossier.revenuNet.toLocaleString()}€</div>
                    <div style={{ fontSize: 11, color: '#9CA3AF' }}>Ratio {ratio}%</div>
                  </td>
                  <td style={{ padding: '14px 16px' }}>
                    <ScoreGauge score={dossier.score} />
                  </td>
                  <td style={{ padding: '14px 16px' }}>
                    <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, background: s?.bg, borderRadius: 100, padding: '5px 12px' }}>
                      {StatusIcon && <StatusIcon size={13} color={s?.color} />}
                      <span style={{ fontSize: 12, fontWeight: 600, color: s?.color }}>{s?.label}</span>
                    </div>
                    {dossier.alertes.length > 0 && (
                      <div style={{ display: 'flex', alignItems: 'center', gap: 4, marginTop: 4 }}>
                        <AlertCircle size={12} color="#F59E0B" />
                        <span style={{ fontSize: 11, color: '#F59E0B' }}>{dossier.alertes.length} alerte(s)</span>
                      </div>
                    )}
                  </td>
                  <td style={{ padding: '14px 16px', fontSize: 13, color: '#9CA3AF', whiteSpace: 'nowrap' }}>
                    {new Date(dossier.dateUpload).toLocaleDateString('fr-FR')}
                  </td>
                  <td style={{ padding: '14px 16px' }}>
                    <ChevronRight size={16} color="#D1D5DB" />
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
        {filtered.length === 0 && (
          <div style={{ padding: '48px', textAlign: 'center', color: '#9CA3AF' }}>
            <FileText size={40} style={{ marginBottom: 12, opacity: 0.4 }} />
            <div style={{ fontSize: 15 }}>Aucun dossier trouvé</div>
          </div>
        )}
      </div>

      {/* Detail Panel */}
      {selectedDossier && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 100 }}>
          <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.4)' }} onClick={() => setSelectedDossier(null)} />
          <div style={{ position: 'absolute', right: 0, top: 0, bottom: 0, width: 560, background: '#fff', boxShadow: '-4px 0 32px rgba(0,0,0,0.1)', overflow: 'auto', display: 'flex', flexDirection: 'column' }}>
            <DossierDetail
              dossier={selectedDossier}
              notes={notes[selectedDossier.id]}
              onNotesChange={v => setNotes(n => ({ ...n, [selectedDossier.id]: v }))}
              onClose={() => setSelectedDossier(null)}
            />
          </div>
        </div>
      )}

      {/* Upload Modal */}
      {showUpload && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 100, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.5)' }} onClick={() => setShowUpload(false)} />
          <div style={{ position: 'relative', background: '#fff', borderRadius: 20, padding: '40px', width: 520, boxShadow: '0 20px 60px rgba(0,0,0,0.2)' }}>
            <button onClick={() => setShowUpload(false)} style={{ position: 'absolute', top: 20, right: 20, background: '#F3F4F6', border: 'none', borderRadius: 8, width: 32, height: 32, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <X size={16} />
            </button>
            <h2 style={{ fontSize: 20, fontWeight: 700, marginBottom: 6 }}>Nouveau dossier locataire</h2>
            <p style={{ fontSize: 14, color: '#9CA3AF', marginBottom: 28 }}>Déposez les documents du candidat pour une analyse IA instantanée.</p>
            <div
              onDragOver={e => { e.preventDefault(); setDragOver(true) }}
              onDragLeave={() => setDragOver(false)}
              onDrop={e => { e.preventDefault(); setDragOver(false) }}
              style={{ border: `2px dashed ${dragOver ? '#E8850C' : '#D1D5DB'}`, borderRadius: 16, padding: '40px', textAlign: 'center', background: dragOver ? '#FFF4E6' : '#FAFAFA', cursor: 'pointer', transition: 'all 0.2s', marginBottom: 20 }}
            >
              <Upload size={32} color={dragOver ? '#E8850C' : '#D1D5DB'} style={{ marginBottom: 12 }} />
              <div style={{ fontWeight: 600, fontSize: 15, color: '#374151', marginBottom: 6 }}>Glisser-déposer vos fichiers ici</div>
              <div style={{ fontSize: 13, color: '#9CA3AF', marginBottom: 16 }}>PDF, JPG, PNG, ZIP — 20 Mo max</div>
              <label style={{ display: 'inline-block', background: '#E8850C', color: '#fff', borderRadius: 8, padding: '10px 20px', fontSize: 13, fontWeight: 600, cursor: 'pointer' }}>
                Parcourir les fichiers
                <input type="file" multiple accept=".pdf,.jpg,.jpeg,.png,.zip" style={{ display: 'none' }} />
              </label>
            </div>
            <div style={{ background: '#F9FAFB', borderRadius: 12, padding: '16px', marginBottom: 24 }}>
              <div style={{ fontSize: 13, fontWeight: 600, color: '#374151', marginBottom: 8 }}>Documents attendus :</div>
              {['Fiches de paie (3 derniers mois)', 'Avis d\'imposition', 'Contrat de travail', 'Justificatif d\'identité'].map(d => (
                <div key={d} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
                  <FileText size={13} color="#9CA3AF" />
                  <span style={{ fontSize: 13, color: '#6B7280' }}>{d}</span>
                </div>
              ))}
            </div>
            <button
              onClick={() => setShowUpload(false)}
              style={{ width: '100%', background: '#E8850C', color: '#fff', border: 'none', borderRadius: 10, padding: '14px', fontWeight: 700, fontSize: 15, cursor: 'pointer' }}
            >
              Lancer l'analyse IA
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

function DossierDetail({ dossier, notes, onNotesChange, onClose }) {
  const s = statusConfig[dossier.recommandation]
  const StatusIcon = s?.icon
  const ratio = ((dossier.loyer / dossier.revenuNet) * 100).toFixed(1)
  const scoreColor = dossier.score >= 75 ? '#22C55E' : dossier.score >= 50 ? '#F59E0B' : '#EF4444'

  return (
    <>
      {/* Header */}
      <div style={{ padding: '24px', borderBottom: '1px solid #F3F4F6', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexShrink: 0 }}>
        <div>
          <h2 style={{ fontSize: 18, fontWeight: 700, color: '#1A1A2E', marginBottom: 2 }}>{dossier.nomCandidat}</h2>
          <div style={{ fontSize: 13, color: '#9CA3AF' }}>{dossier.bienVise}</div>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <button style={{ background: '#F3F4F6', border: 'none', borderRadius: 8, width: 36, height: 36, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
            <Download size={15} color="#6B7280" />
          </button>
          <button onClick={onClose} style={{ background: '#F3F4F6', border: 'none', borderRadius: 8, width: 36, height: 36, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
            <X size={15} color="#6B7280" />
          </button>
        </div>
      </div>

      <div style={{ padding: '24px', flex: 1, overflow: 'auto' }}>
        {/* Score + recommandation */}
        <div style={{ display: 'flex', gap: 16, marginBottom: 24 }}>
          <div style={{ flex: 1, background: '#F9FAFB', borderRadius: 14, padding: '20px', textAlign: 'center' }}>
            <ScoreGauge score={dossier.score} />
            <div style={{ marginTop: 8, fontSize: 12, color: '#9CA3AF' }}>Score de solvabilité</div>
          </div>
          <div style={{ flex: 1, background: s?.bg, borderRadius: 14, padding: '20px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
            {StatusIcon && <StatusIcon size={28} color={s?.color} />}
            <div style={{ fontSize: 16, fontWeight: 700, color: s?.color }}>{s?.label}</div>
            <div style={{ fontSize: 12, color: '#9CA3AF' }}>Recommandation IA</div>
          </div>
        </div>

        {/* Alertes */}
        {dossier.alertes.length > 0 && (
          <div style={{ marginBottom: 24 }}>
            <h3 style={{ fontSize: 14, fontWeight: 700, color: '#374151', marginBottom: 12 }}>Alertes détectées</h3>
            {dossier.alertes.map((a, i) => (
              <div key={i} style={{ display: 'flex', gap: 10, padding: '12px', background: a.type === 'danger' ? '#FEF2F2' : '#FFFBEB', borderRadius: 10, marginBottom: 8, border: `1px solid ${a.type === 'danger' ? '#FECACA' : '#FDE68A'}` }}>
                <AlertTriangle size={16} color={a.type === 'danger' ? '#EF4444' : '#F59E0B'} style={{ flexShrink: 0, marginTop: 1 }} />
                <span style={{ fontSize: 13, color: a.type === 'danger' ? '#991B1B' : '#92400E' }}>{a.message}</span>
              </div>
            ))}
          </div>
        )}

        {/* Informations extraites */}
        <div style={{ marginBottom: 24 }}>
          <h3 style={{ fontSize: 14, fontWeight: 700, color: '#374151', marginBottom: 12 }}>Informations extraites par l'IA</h3>
          <div style={{ background: '#F9FAFB', borderRadius: 14, overflow: 'hidden' }}>
            {[
              ['Revenu net mensuel', `${dossier.revenuNet.toLocaleString()} €`],
              ['Loyer du bien', `${dossier.loyer.toLocaleString()} €`],
              ['Ratio loyer/revenu', `${ratio}%`, parseFloat(ratio) > 33 ? '#EF4444' : '#22C55E'],
              ['Type de contrat', dossier.typeContrat],
              ['Ancienneté', dossier.anciennete],
              ['Employeur', dossier.employeur],
              ['Garant', dossier.garant ? `Oui — ${dossier.revenuGarant?.toLocaleString()}€/mois` : 'Non'],
            ].map(([k, v, color], i, arr) => (
              <div key={k} style={{ display: 'flex', justifyContent: 'space-between', padding: '12px 16px', borderBottom: i < arr.length - 1 ? '1px solid #E5E7EB' : 'none' }}>
                <span style={{ fontSize: 13, color: '#6B7280' }}>{k}</span>
                <span style={{ fontSize: 13, fontWeight: 600, color: color || '#1A1A2E' }}>{v}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Score breakdown */}
        <div style={{ marginBottom: 24 }}>
          <h3 style={{ fontSize: 14, fontWeight: 700, color: '#374151', marginBottom: 12 }}>Détail du score</h3>
          {[
            { label: 'Ratio loyer/revenu', poids: 40, val: parseFloat(ratio) < 30 ? 40 : parseFloat(ratio) < 33 ? 30 : 15 },
            { label: 'Type de contrat', poids: 25, val: dossier.typeContrat === 'CDI' ? 25 : dossier.typeContrat === 'CDD' ? 15 : 5 },
            { label: 'Ancienneté', poids: 15, val: dossier.anciennete.includes('an') && parseInt(dossier.anciennete) >= 2 ? 15 : parseInt(dossier.anciennete) >= 1 ? 10 : 5 },
            { label: 'Présence garant', poids: 10, val: dossier.garant ? 10 : 0 },
            { label: 'Cohérence documents', poids: 10, val: dossier.alertes.filter(a => a.type === 'danger').length > 0 ? 0 : 10 },
          ].map(({ label, poids, val }) => (
            <div key={label} style={{ marginBottom: 10 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                <span style={{ fontSize: 13, color: '#374151' }}>{label}</span>
                <span style={{ fontSize: 12, color: '#9CA3AF' }}>{val}/{poids}</span>
              </div>
              <div style={{ height: 6, background: '#E5E7EB', borderRadius: 100, overflow: 'hidden' }}>
                <div style={{ height: '100%', width: `${(val / poids) * 100}%`, background: val / poids >= 0.75 ? '#22C55E' : val / poids >= 0.5 ? '#F59E0B' : '#EF4444', borderRadius: 100, transition: 'width 0.5s' }} />
              </div>
            </div>
          ))}
        </div>

        {/* Documents */}
        <div style={{ marginBottom: 24 }}>
          <h3 style={{ fontSize: 14, fontWeight: 700, color: '#374151', marginBottom: 12 }}>Documents ({dossier.documents.length})</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {dossier.documents.map(doc => (
              <div key={doc} style={{ display: 'flex', alignItems: 'center', gap: 10, background: '#F9FAFB', borderRadius: 10, padding: '10px 14px' }}>
                <FileText size={16} color="#E8850C" />
                <span style={{ fontSize: 13, color: '#374151', flex: 1 }}>{doc}</span>
                <Eye size={14} color="#9CA3AF" style={{ cursor: 'pointer' }} />
              </div>
            ))}
          </div>
        </div>

        {/* Notes */}
        <div style={{ marginBottom: 24 }}>
          <h3 style={{ fontSize: 14, fontWeight: 700, color: '#374151', marginBottom: 12 }}>Notes du gestionnaire</h3>
          <textarea
            value={notes}
            onChange={e => onNotesChange(e.target.value)}
            placeholder="Ajouter des notes sur ce dossier..."
            style={{ width: '100%', minHeight: 80, border: '1px solid #E5E7EB', borderRadius: 10, padding: '12px', fontSize: 13, color: '#374151', resize: 'vertical', outline: 'none', fontFamily: 'inherit', background: '#F9FAFB' }}
          />
        </div>

        {/* Actions */}
        <div style={{ display: 'flex', gap: 10 }}>
          <button style={{ flex: 1, background: '#22C55E', color: '#fff', border: 'none', borderRadius: 10, padding: '12px', fontWeight: 600, fontSize: 14, cursor: 'pointer' }}>
            Valider — Accepter
          </button>
          <button style={{ flex: 1, background: '#EF4444', color: '#fff', border: 'none', borderRadius: 10, padding: '12px', fontWeight: 600, fontSize: 14, cursor: 'pointer' }}>
            Rejeter
          </button>
        </div>
      </div>
    </>
  )
}
