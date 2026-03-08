import { useState } from 'react'
import { Save, User, Bell, Shield, Palette, Building2, Check } from 'lucide-react'

export default function Parametres() {
  const [saved, setSaved] = useState(false)
  const [form, setForm] = useState({
    nom: 'Marie Leclerc',
    email: 'marie.leclerc@immo-prestige.fr',
    agence: 'Agence Immo Prestige',
    telephone: '06 12 34 56 78',
    seuilRatio: 33,
    seuilScore: 60,
    notifEmail: true,
    notifAlertes: true,
    notifEdl: false,
  })

  const handleSave = () => {
    setSaved(true)
    setTimeout(() => setSaved(false), 2500)
  }

  const update = (k, v) => setForm(f => ({ ...f, [k]: v }))

  return (
    <div style={{ maxWidth: 760 }}>
      <div style={{ marginBottom: 32 }}>
        <h1 style={{ fontSize: 24, fontWeight: 700, color: '#1A1A2E', marginBottom: 4 }}>Paramètres</h1>
        <p style={{ fontSize: 14, color: '#9CA3AF' }}>Configurez votre compte et vos préférences.</p>
      </div>

      {/* Profil */}
      <Section icon={User} title="Profil utilisateur">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
          <Field label="Nom complet" value={form.nom} onChange={v => update('nom', v)} />
          <Field label="Email" value={form.email} onChange={v => update('email', v)} type="email" />
          <Field label="Téléphone" value={form.telephone} onChange={v => update('telephone', v)} />
        </div>
      </Section>

      {/* Agence */}
      <Section icon={Building2} title="Informations agence">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
          <Field label="Nom de l'agence" value={form.agence} onChange={v => update('agence', v)} />
        </div>
      </Section>

      {/* IA Scoring */}
      <Section icon={Shield} title="Paramètres du scoring IA">
        <div style={{ marginBottom: 20 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
            <label style={{ fontSize: 14, fontWeight: 500, color: '#374151' }}>Seuil ratio loyer/revenu (%)</label>
            <span style={{ fontSize: 14, fontWeight: 700, color: '#E8850C' }}>{form.seuilRatio}%</span>
          </div>
          <input
            type="range" min={25} max={45} value={form.seuilRatio}
            onChange={e => update('seuilRatio', Number(e.target.value))}
            style={{ width: '100%', accentColor: '#E8850C' }}
          />
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, color: '#9CA3AF', marginTop: 4 }}>
            <span>25% (strict)</span><span>45% (souple)</span>
          </div>
        </div>
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
            <label style={{ fontSize: 14, fontWeight: 500, color: '#374151' }}>Score minimum recommandé</label>
            <span style={{ fontSize: 14, fontWeight: 700, color: '#E8850C' }}>{form.seuilScore}/100</span>
          </div>
          <input
            type="range" min={40} max={80} value={form.seuilScore}
            onChange={e => update('seuilScore', Number(e.target.value))}
            style={{ width: '100%', accentColor: '#E8850C' }}
          />
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, color: '#9CA3AF', marginTop: 4 }}>
            <span>40 (souple)</span><span>80 (strict)</span>
          </div>
        </div>
      </Section>

      {/* Notifications */}
      <Section icon={Bell} title="Notifications">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {[
            { key: 'notifEmail', label: 'Notifications par email', sub: 'Recevoir un résumé quotidien par email' },
            { key: 'notifAlertes', label: 'Alertes de fraude détectée', sub: 'Notification immédiate quand une incohérence est détectée' },
            { key: 'notifEdl', label: 'Rappels EDL', sub: 'Rappel 30 jours avant la fin du bail pour planifier l\'EDL' },
          ].map(({ key, label, sub }) => (
            <div key={key} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '14px 16px', background: '#F9FAFB', borderRadius: 12 }}>
              <div>
                <div style={{ fontSize: 14, fontWeight: 500, color: '#1A1A2E' }}>{label}</div>
                <div style={{ fontSize: 13, color: '#9CA3AF' }}>{sub}</div>
              </div>
              <button
                onClick={() => update(key, !form[key])}
                style={{ width: 48, height: 26, borderRadius: 100, border: 'none', cursor: 'pointer', background: form[key] ? '#E8850C' : '#D1D5DB', position: 'relative', transition: 'background 0.2s' }}
              >
                <div style={{ width: 20, height: 20, background: '#fff', borderRadius: 50, position: 'absolute', top: 3, left: form[key] ? 25 : 3, transition: 'left 0.2s', boxShadow: '0 1px 3px rgba(0,0,0,0.2)' }} />
              </button>
            </div>
          ))}
        </div>
      </Section>

      {/* Abonnement */}
      <Section icon={Palette} title="Abonnement">
        <div style={{ background: 'linear-gradient(135deg, #FFF4E6, #FFFBEB)', borderRadius: 14, padding: '20px', border: '1px solid #F59E0B', marginBottom: 16 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <div style={{ fontSize: 15, fontWeight: 700, color: '#92400E' }}>Plan Pilote</div>
              <div style={{ fontSize: 13, color: '#B45309', marginTop: 2 }}>Setup 2 000€ · 50€/mois · Actif</div>
            </div>
            <div style={{ fontSize: 24, fontWeight: 800, color: '#E8850C' }}>50€<span style={{ fontSize: 14, fontWeight: 500 }}>/mois</span></div>
          </div>
        </div>
        <div style={{ fontSize: 13, color: '#9CA3AF' }}>Prochaine facture : 1er avril 2026</div>
      </Section>

      {/* Save */}
      <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
        <button
          onClick={handleSave}
          style={{ display: 'flex', alignItems: 'center', gap: 8, background: saved ? '#22C55E' : '#E8850C', color: '#fff', border: 'none', borderRadius: 10, padding: '13px 28px', fontWeight: 600, fontSize: 15, cursor: 'pointer', transition: 'background 0.3s', boxShadow: `0 2px 12px rgba(${saved ? '34,197,94' : '232,133,12'},0.3)` }}
        >
          {saved ? <Check size={18} /> : <Save size={18} />}
          {saved ? 'Enregistré !' : 'Enregistrer les modifications'}
        </button>
      </div>
    </div>
  )
}

function Section({ icon: Icon, title, children }) {
  return (
    <div style={{ background: '#fff', borderRadius: 16, border: '1px solid #E5E7EB', padding: '24px', marginBottom: 20 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20 }}>
        <div style={{ width: 36, height: 36, background: '#FFF4E6', borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Icon size={17} color="#E8850C" />
        </div>
        <h2 style={{ fontSize: 16, fontWeight: 700, color: '#1A1A2E', margin: 0 }}>{title}</h2>
      </div>
      {children}
    </div>
  )
}

function Field({ label, value, onChange, type = 'text' }) {
  return (
    <div>
      <label style={{ display: 'block', fontSize: 13, fontWeight: 500, color: '#374151', marginBottom: 6 }}>{label}</label>
      <input
        type={type}
        value={value}
        onChange={e => onChange(e.target.value)}
        style={{ width: '100%', padding: '10px 14px', border: '1px solid #E5E7EB', borderRadius: 10, fontSize: 14, color: '#1A1A2E', background: '#F9FAFB', outline: 'none', fontFamily: 'inherit' }}
        onFocus={e => e.target.style.borderColor = '#E8850C'}
        onBlur={e => e.target.style.borderColor = '#E5E7EB'}
      />
    </div>
  )
}
