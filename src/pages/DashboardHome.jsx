import { useNavigate } from 'react-router-dom'
import { mockKPIs, mockActiviteRecente } from '../data/mockData'
import {
  FolderOpen, AlertTriangle, Building2, Clock, TrendingUp, ArrowRight,
  CheckCircle, XCircle, Eye, GitCompare
} from 'lucide-react'

const statusConfig = {
  accepter: { label: 'Accepté', color: '#22C55E', bg: '#F0FDF4' },
  a_verifier: { label: 'À vérifier', color: '#F59E0B', bg: '#FFFBEB' },
  refuser: { label: 'Refusé', color: '#EF4444', bg: '#FEF2F2' },
  a_valider: { label: 'À valider', color: '#F59E0B', bg: '#FFFBEB' },
  valide: { label: 'Validé', color: '#22C55E', bg: '#F0FDF4' },
}

export default function DashboardHome() {
  const navigate = useNavigate()
  const today = new Date()
  const greeting = today.getHours() < 12 ? 'Bonjour' : today.getHours() < 18 ? 'Bonjour' : 'Bonsoir'

  return (
    <div>
      {/* Header */}
      <div style={{ marginBottom: 32 }}>
        <h1 style={{ fontSize: 26, fontWeight: 700, color: '#1A1A2E', marginBottom: 6 }}>
          {greeting}, Marie 👋
        </h1>
        <p style={{ fontSize: 15, color: '#6B7280' }}>
          Voici un résumé de votre activité de la semaine.
        </p>
      </div>

      {/* KPI Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 20, marginBottom: 36 }}>
        <KPICard
          icon={FolderOpen}
          iconColor="#E8850C"
          iconBg="#FFF4E6"
          label="Dossiers traités"
          value={mockKPIs.dossiersTraites}
          sub="cette semaine"
          trend="+2 vs semaine dernière"
          trendUp={true}
          onClick={() => navigate('/dashboard/dossiers')}
        />
        <KPICard
          icon={AlertTriangle}
          iconColor="#F59E0B"
          iconBg="#FFFBEB"
          label="Alertes détectées"
          value={mockKPIs.dossiersAlerte}
          sub="dossiers à vérifier"
          trend="Voir les dossiers"
          trendUp={null}
          onClick={() => navigate('/dashboard/dossiers')}
        />
        <KPICard
          icon={Building2}
          iconColor="#6366F1"
          iconBg="#EEF2FF"
          label="Biens gérés"
          value={mockKPIs.biensGeres}
          sub={`${mockKPIs.bienVacants} vacant(s)`}
          trend="Voir les biens"
          trendUp={null}
          onClick={() => navigate('/dashboard/biens')}
        />
        <KPICard
          icon={Clock}
          iconColor="#22C55E"
          iconBg="#F0FDF4"
          label="Heures économisées"
          value={`${mockKPIs.heuresEconomisees}h`}
          sub="ce mois-ci"
          trend="vs travail manuel"
          trendUp={true}
          onClick={null}
        />
      </div>

      {/* Main content grid */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 360px', gap: 24 }}>
        {/* Activité récente */}
        <div style={{ background: '#fff', borderRadius: 16, border: '1px solid #E5E7EB', overflow: 'hidden' }}>
          <div style={{ padding: '20px 24px', borderBottom: '1px solid #F3F4F6', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h2 style={{ fontSize: 17, fontWeight: 700, color: '#1A1A2E', margin: 0 }}>Activité récente</h2>
            <button
              onClick={() => navigate('/dashboard/dossiers')}
              style={{ display: 'flex', alignItems: 'center', gap: 6, background: 'none', border: 'none', color: '#E8850C', fontSize: 13, fontWeight: 600, cursor: 'pointer' }}
            >
              Voir tout <ArrowRight size={14} />
            </button>
          </div>
          <div>
            {mockActiviteRecente.map((item, i) => {
              const s = statusConfig[item.statut] || {}
              return (
                <div key={item.id} style={{ padding: '16px 24px', borderBottom: i < mockActiviteRecente.length - 1 ? '1px solid #F9FAFB' : 'none', display: 'flex', alignItems: 'center', gap: 16 }}>
                  <div style={{ width: 40, height: 40, borderRadius: 10, background: item.type === 'dossier' ? '#FFF4E6' : '#EEF2FF', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    {item.type === 'dossier' ? <FolderOpen size={18} color="#E8850C" /> : <GitCompare size={18} color="#6366F1" />}
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 2 }}>
                      <span style={{ fontWeight: 600, fontSize: 14, color: '#1A1A2E' }}>{item.nom}</span>
                      <span style={{ fontSize: 12, background: s.bg, color: s.color, borderRadius: 100, padding: '2px 10px', fontWeight: 600 }}>{s.label}</span>
                    </div>
                    <div style={{ fontSize: 13, color: '#9CA3AF' }}>{item.action} — {item.bien}</div>
                  </div>
                  <div style={{ fontSize: 12, color: '#D1D5DB', flexShrink: 0 }}>
                    {new Date(item.date).toLocaleDateString('fr-FR', { day: '2-digit', month: 'short' })}
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Right panel */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          {/* Quick actions */}
          <div style={{ background: '#fff', borderRadius: 16, border: '1px solid #E5E7EB', padding: '20px 24px' }}>
            <h2 style={{ fontSize: 17, fontWeight: 700, color: '#1A1A2E', marginBottom: 16 }}>Actions rapides</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <ActionBtn
                icon={FolderOpen}
                label="Analyser un dossier"
                sub="Nouveau candidat"
                color="#E8850C"
                bg="#FFF4E6"
                onClick={() => navigate('/dashboard/dossiers')}
              />
              <ActionBtn
                icon={GitCompare}
                label="Comparer un EDL"
                sub="Entrée / Sortie"
                color="#6366F1"
                bg="#EEF2FF"
                onClick={() => navigate('/dashboard/edl')}
              />
              <ActionBtn
                icon={Building2}
                label="Ajouter un bien"
                sub="Nouvelle fiche logement"
                color="#22C55E"
                bg="#F0FDF4"
                onClick={() => navigate('/dashboard/biens')}
              />
            </div>
          </div>

          {/* Performance */}
          <div style={{ background: 'linear-gradient(135deg, #E8850C, #F59E0B)', borderRadius: 16, padding: '24px', color: '#fff' }}>
            <TrendingUp size={28} style={{ marginBottom: 12 }} />
            <div style={{ fontSize: 32, fontWeight: 800, marginBottom: 4 }}>×20</div>
            <div style={{ fontSize: 15, fontWeight: 600, marginBottom: 4 }}>ROI ce mois-ci</div>
            <div style={{ fontSize: 13, opacity: 0.85 }}>50€ investis → 1 034€ économisés</div>
          </div>

          {/* Status summary */}
          <div style={{ background: '#fff', borderRadius: 16, border: '1px solid #E5E7EB', padding: '20px 24px' }}>
            <h2 style={{ fontSize: 17, fontWeight: 700, color: '#1A1A2E', marginBottom: 16 }}>Résumé dossiers</h2>
            {[
              { icon: CheckCircle, label: 'Acceptés', val: 2, color: '#22C55E' },
              { icon: AlertTriangle, label: 'À vérifier', val: 2, color: '#F59E0B' },
              { icon: XCircle, label: 'Refusés', val: 1, color: '#EF4444' },
            ].map(({ icon: Icon, label, val, color }) => (
              <div key={label} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <Icon size={16} color={color} />
                  <span style={{ fontSize: 14, color: '#374151' }}>{label}</span>
                </div>
                <span style={{ fontSize: 14, fontWeight: 700, color }}>{val}</span>
              </div>
            ))}
            <div style={{ height: 6, borderRadius: 100, background: '#F3F4F6', overflow: 'hidden', marginTop: 16 }}>
              <div style={{ display: 'flex', height: '100%' }}>
                <div style={{ width: '40%', background: '#22C55E' }} />
                <div style={{ width: '40%', background: '#F59E0B' }} />
                <div style={{ width: '20%', background: '#EF4444' }} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function KPICard({ icon: Icon, iconColor, iconBg, label, value, sub, trend, trendUp, onClick }) {
  return (
    <div
      onClick={onClick}
      style={{ background: '#fff', borderRadius: 16, padding: '24px', border: '1px solid #E5E7EB', cursor: onClick ? 'pointer' : 'default', transition: 'box-shadow 0.15s' }}
      onMouseEnter={e => onClick && (e.currentTarget.style.boxShadow = '0 4px 20px rgba(0,0,0,0.08)')}
      onMouseLeave={e => onClick && (e.currentTarget.style.boxShadow = 'none')}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 }}>
        <div style={{ width: 44, height: 44, background: iconBg, borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Icon size={20} color={iconColor} />
        </div>
        {trendUp !== null && (
          <span style={{ fontSize: 12, fontWeight: 600, color: trendUp ? '#22C55E' : '#9CA3AF', background: trendUp ? '#F0FDF4' : '#F9FAFB', borderRadius: 100, padding: '3px 10px' }}>
            {trend}
          </span>
        )}
      </div>
      <div style={{ fontSize: 30, fontWeight: 800, color: '#1A1A2E', marginBottom: 4 }}>{value}</div>
      <div style={{ fontSize: 14, fontWeight: 600, color: '#374151', marginBottom: 2 }}>{label}</div>
      <div style={{ fontSize: 13, color: '#9CA3AF' }}>{sub}</div>
    </div>
  )
}

function ActionBtn({ icon: Icon, label, sub, color, bg, onClick }) {
  return (
    <button
      onClick={onClick}
      style={{ display: 'flex', alignItems: 'center', gap: 14, width: '100%', background: bg, border: 'none', borderRadius: 12, padding: '14px 16px', cursor: 'pointer', textAlign: 'left', transition: 'opacity 0.15s' }}
      onMouseEnter={e => e.currentTarget.style.opacity = '0.85'}
      onMouseLeave={e => e.currentTarget.style.opacity = '1'}
    >
      <div style={{ width: 38, height: 38, background: '#fff', borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
        <Icon size={18} color={color} />
      </div>
      <div>
        <div style={{ fontSize: 14, fontWeight: 600, color: '#1A1A2E' }}>{label}</div>
        <div style={{ fontSize: 12, color: '#9CA3AF' }}>{sub}</div>
      </div>
      <ArrowRight size={16} color={color} style={{ marginLeft: 'auto' }} />
    </button>
  )
}
