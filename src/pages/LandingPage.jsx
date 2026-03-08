import { useNavigate } from 'react-router-dom'
import {
  FileText, BarChart2, Clock, Shield, CheckCircle, Star,
  ArrowRight, Zap, TrendingUp, Home, ChevronRight
} from 'lucide-react'

export default function LandingPage() {
  const navigate = useNavigate()

  return (
    <div style={{ fontFamily: "'Inter', sans-serif", backgroundColor: '#FAFAF8', color: '#1A1A2E' }}>

      {/* NAV */}
      <nav style={{ backgroundColor: '#fff', borderBottom: '1px solid #E5E7EB', position: 'sticky', top: 0, zIndex: 50 }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 68 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ width: 36, height: 36, background: 'linear-gradient(135deg, #E8850C, #F59E0B)', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Home size={18} color="#fff" />
            </div>
            <span style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 700, fontSize: 20, color: '#1A1A2E', letterSpacing: '-0.5px' }}>
              Loca<span style={{ color: '#E8850C' }}>Gest</span>
            </span>
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <button
              onClick={() => navigate('/dashboard')}
              style={{ background: '#E8850C', color: '#fff', border: 'none', borderRadius: 8, padding: '10px 22px', fontWeight: 600, fontSize: 14, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6 }}
            >
              Accéder au dashboard <ArrowRight size={15} />
            </button>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section style={{ background: 'linear-gradient(160deg, #FFF4E6 0%, #FAFAF8 60%)', padding: '80px 24px 90px' }}>
        <div style={{ maxWidth: 900, margin: '0 auto', textAlign: 'center' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: '#FFF4E6', border: '1px solid #F59E0B', borderRadius: 100, padding: '6px 16px', marginBottom: 28 }}>
            <Zap size={14} color="#E8850C" />
            <span style={{ fontSize: 13, fontWeight: 600, color: '#E8850C' }}>Solution Professionnelle — IA Immobilier</span>
          </div>
          <h1 style={{ fontFamily: "'Poppins', sans-serif", fontSize: 'clamp(36px, 6vw, 58px)', fontWeight: 800, lineHeight: 1.1, marginBottom: 24, letterSpacing: '-1px', color: '#1A1A2E' }}>
            Gestion locative intelligente.<br />
            <span style={{ color: '#E8850C' }}>47 heures</span> économisées par mois.
          </h1>
          <p style={{ fontSize: 18, color: '#6B7280', lineHeight: 1.7, marginBottom: 40, maxWidth: 640, margin: '0 auto 40px' }}>
            LocaGest automatise l'analyse des dossiers locataires et la comparaison des états des lieux grâce à l'IA. Fini les heures perdues en contrôle administratif.
          </p>
          <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}>
            <button
              onClick={() => navigate('/dashboard')}
              style={{ background: '#E8850C', color: '#fff', border: 'none', borderRadius: 10, padding: '16px 32px', fontWeight: 700, fontSize: 16, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 8, boxShadow: '0 4px 20px rgba(232,133,12,0.35)' }}
            >
              Découvrir l'application <ChevronRight size={18} />
            </button>
            <button
              onClick={() => document.getElementById('features').scrollIntoView({ behavior: 'smooth' })}
              style={{ background: '#fff', color: '#1A1A2E', border: '2px solid #E5E7EB', borderRadius: 10, padding: '16px 28px', fontWeight: 600, fontSize: 16, cursor: 'pointer' }}
            >
              En savoir plus
            </button>
          </div>
        </div>

        {/* Stats */}
        <div style={{ maxWidth: 900, margin: '64px auto 0', display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24 }}>
          {[
            { value: '47h', label: 'Économisées / mois', sub: 'par agence', icon: Clock },
            { value: '98%', label: 'Précision IA', sub: 'sur l\'extraction', icon: Shield },
            { value: '2 min', label: 'Par dossier', sub: 'vs 15 min manuellement', icon: Zap },
          ].map((stat, i) => (
            <div key={i} style={{ background: '#fff', borderRadius: 16, padding: '28px 24px', textAlign: 'center', boxShadow: '0 2px 16px rgba(0,0,0,0.06)', border: '1px solid #F3F4F6' }}>
              <div style={{ width: 48, height: 48, background: '#FFF4E6', borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px' }}>
                <stat.icon size={22} color="#E8850C" />
              </div>
              <div style={{ fontSize: 34, fontWeight: 800, color: '#E8850C', lineHeight: 1 }}>{stat.value}</div>
              <div style={{ fontSize: 15, fontWeight: 600, color: '#1A1A2E', marginTop: 6 }}>{stat.label}</div>
              <div style={{ fontSize: 13, color: '#9CA3AF', marginTop: 4 }}>{stat.sub}</div>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" style={{ padding: '80px 24px', background: '#fff' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 56 }}>
            <h2 style={{ fontSize: 36, fontWeight: 700, marginBottom: 12, letterSpacing: '-0.5px' }}>Deux fonctionnalités clés</h2>
            <p style={{ fontSize: 16, color: '#6B7280' }}>Automatisées par IA, validées par vous.</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(460px, 1fr))', gap: 28 }}>
            <FeatureCard
              icon={FileText}
              iconBg="#FFF4E6"
              iconColor="#E8850C"
              badge="Fonctionnalité 1"
              title="Analyse des dossiers locataires"
              description="Déposez les documents du candidat (fiches de paie, contrat, avis d'imposition). L'IA extrait toutes les données, calcule le score de solvabilité et détecte les incohérences en 2 minutes."
              points={[
                'Score de solvabilité sur 100',
                'Détection automatique de fraude',
                'Recommandation Accepter / Refuser / À vérifier',
                'Historique complet par candidat',
              ]}
            />
            <FeatureCard
              icon={BarChart2}
              iconBg="#F0FDF4"
              iconColor="#22C55E"
              badge="Fonctionnalité 2"
              title="Comparaison des états des lieux"
              description="Uploadez l'EDL d'entrée et de sortie. L'IA compare pièce par pièce les descriptions et les photos, génère la liste des dégradations et estime la retenue sur caution."
              points={[
                'Analyse texte + vision IA sur les photos',
                'Liste des dégradations par pièce',
                'Estimation automatique des coûts',
                'Export PDF du rapport',
              ]}
            />
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section style={{ padding: '80px 24px', background: '#F9FAFB' }}>
        <div style={{ maxWidth: 900, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 56 }}>
            <h2 style={{ fontSize: 36, fontWeight: 700, marginBottom: 12, letterSpacing: '-0.5px' }}>Comment ça marche ?</h2>
            <p style={{ fontSize: 16, color: '#6B7280' }}>Trois étapes, zéro complexité.</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 32, position: 'relative' }}>
            {[
              { n: '01', title: 'Upload', desc: 'Déposez les fichiers en glisser-déposer (PDF, photos, ZIP). Le système les réceptionne instantanément.' },
              { n: '02', title: 'Analyse IA', desc: 'Notre IA extrait les données, calcule les scores et compare les documents. Résultats en moins de 2 minutes.' },
              { n: '03', title: 'Résultats & validation', desc: 'Consultez le rapport complet, modifiez si besoin, validez ou exportez. Vous gardez le contrôle.' },
            ].map((step, i) => (
              <div key={i} style={{ background: '#fff', borderRadius: 16, padding: '32px 28px', border: '1px solid #E5E7EB', position: 'relative' }}>
                <div style={{ fontSize: 48, fontWeight: 800, color: '#F3F4F6', lineHeight: 1, marginBottom: 16, fontFamily: "'Poppins', sans-serif" }}>{step.n}</div>
                <h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 12, color: '#1A1A2E' }}>{step.title}</h3>
                <p style={{ fontSize: 15, color: '#6B7280', lineHeight: 1.7, margin: 0 }}>{step.desc}</p>
                {i < 2 && (
                  <div style={{ position: 'absolute', right: -22, top: '50%', transform: 'translateY(-50%)', zIndex: 10 }}>
                    <ArrowRight size={20} color="#D1D5DB" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIAL */}
      <section style={{ padding: '72px 24px', background: '#fff' }}>
        <div style={{ maxWidth: 700, margin: '0 auto', textAlign: 'center' }}>
          <div style={{ display: 'flex', justifyContent: 'center', gap: 4, marginBottom: 24 }}>
            {[...Array(5)].map((_, i) => <Star key={i} size={22} fill="#F59E0B" color="#F59E0B" />)}
          </div>
          <blockquote style={{ fontSize: 22, fontStyle: 'italic', color: '#1A1A2E', lineHeight: 1.6, marginBottom: 28, fontWeight: 500 }}>
            "LocaGest a transformé notre façon de travailler. Ce qui nous prenait une heure pour comparer deux états des lieux se fait maintenant en 5 minutes. L'IA repère des dégradations qu'on aurait pu rater."
          </blockquote>
          <div>
            <div style={{ fontWeight: 700, color: '#1A1A2E', fontSize: 15 }}>Marie Leclerc</div>
            <div style={{ color: '#9CA3AF', fontSize: 14 }}>Gestionnaire locative — Agence Immo Prestige, Lyon</div>
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section id="pricing" style={{ padding: '80px 24px', background: 'linear-gradient(160deg, #FFF4E6 0%, #FAFAF8 100%)' }}>
        <div style={{ maxWidth: 540, margin: '0 auto', textAlign: 'center' }}>
          <div style={{ marginBottom: 40 }}>
            <h2 style={{ fontSize: 36, fontWeight: 700, marginBottom: 12, letterSpacing: '-0.5px' }}>Tarif simple et transparent</h2>
            <p style={{ fontSize: 16, color: '#6B7280' }}>Un seul forfait, tout inclus.</p>
          </div>
          <div style={{ background: '#fff', borderRadius: 20, padding: '40px 40px', boxShadow: '0 8px 40px rgba(0,0,0,0.08)', border: '2px solid #E8850C', position: 'relative', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', top: 20, right: 20, background: '#E8850C', color: '#fff', borderRadius: 100, padding: '4px 14px', fontSize: 12, fontWeight: 700 }}>Offre pilote</div>
            <div style={{ marginBottom: 8 }}>
              <span style={{ fontSize: 52, fontWeight: 800, color: '#E8850C' }}>2 000€</span>
              <span style={{ fontSize: 16, color: '#9CA3AF', marginLeft: 4 }}>setup unique</span>
            </div>
            <div style={{ marginBottom: 28 }}>
              <span style={{ fontSize: 32, fontWeight: 700, color: '#1A1A2E' }}>+50€</span>
              <span style={{ fontSize: 15, color: '#9CA3AF', marginLeft: 4 }}>/mois</span>
            </div>
            <div style={{ background: '#F9FAFB', borderRadius: 12, padding: '16px', marginBottom: 28 }}>
              <div style={{ fontSize: 14, color: '#6B7280', marginBottom: 4 }}>ROI estimé</div>
              <div style={{ fontSize: 20, fontWeight: 700, color: '#22C55E' }}>×20 — 1 034€ économisés/mois</div>
            </div>
            {[
              'Analyse IA des dossiers locataires',
              'Comparaison intelligente des EDL',
              'Score de solvabilité automatique',
              'Détection d\'incohérences et fraudes',
              'Support inclus + mises à jour',
            ].map((f, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12, textAlign: 'left' }}>
                <CheckCircle size={18} color="#22C55E" />
                <span style={{ fontSize: 15, color: '#374151' }}>{f}</span>
              </div>
            ))}
            <button
              onClick={() => navigate('/dashboard')}
              style={{ width: '100%', background: '#E8850C', color: '#fff', border: 'none', borderRadius: 10, padding: '16px', fontWeight: 700, fontSize: 16, cursor: 'pointer', marginTop: 16, boxShadow: '0 4px 16px rgba(232,133,12,0.3)' }}
            >
              Voir la démonstration
            </button>
          </div>
        </div>
      </section>

      {/* ROI TABLE */}
      <section style={{ padding: '56px 24px', background: '#1A1A2E' }}>
        <div style={{ maxWidth: 800, margin: '0 auto' }}>
          <h2 style={{ fontSize: 30, fontWeight: 700, color: '#fff', textAlign: 'center', marginBottom: 40 }}>
            Le calcul est simple
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 2, borderRadius: 16, overflow: 'hidden' }}>
            {['Métrique', 'Avant', 'Avec LocaGest', 'Gain'].map((h, i) => (
              <div key={i} style={{ background: '#E8850C', padding: '14px 16px', fontWeight: 700, fontSize: 13, color: '#fff', textAlign: 'center' }}>{h}</div>
            ))}
            {[
              ['Temps / dossier', '15 min', '2 min', '-87%'],
              ['Temps / EDL', '45 min', '5 min', '-89%'],
              ['Heures / mois', '~60h', '~13h', '47h libérées'],
              ['Valeur / mois', '—', '—', '~1 034€'],
            ].map((row, ri) => row.map((cell, ci) => (
              <div key={`${ri}-${ci}`} style={{ background: ri % 2 === 0 ? '#2D2D40' : '#252535', padding: '14px 16px', fontSize: 14, color: ci === 3 ? '#22C55E' : '#E5E7EB', textAlign: 'center', fontWeight: ci === 3 ? 700 : 400 }}>
                {cell}
              </div>
            )))}
          </div>
        </div>
      </section>

      {/* CTA FINAL */}
      <section style={{ padding: '80px 24px', background: '#fff', textAlign: 'center' }}>
        <div style={{ maxWidth: 600, margin: '0 auto' }}>
          <TrendingUp size={40} color="#E8850C" style={{ marginBottom: 20 }} />
          <h2 style={{ fontSize: 36, fontWeight: 700, marginBottom: 16, letterSpacing: '-0.5px' }}>Prêt à gagner 47 heures par mois ?</h2>
          <p style={{ fontSize: 16, color: '#6B7280', marginBottom: 32 }}>Découvrez l'interface complète dès maintenant. Démo disponible en un clic.</p>
          <button
            onClick={() => navigate('/dashboard')}
            style={{ background: '#E8850C', color: '#fff', border: 'none', borderRadius: 10, padding: '18px 40px', fontWeight: 700, fontSize: 17, cursor: 'pointer', boxShadow: '0 4px 24px rgba(232,133,12,0.35)', display: 'inline-flex', alignItems: 'center', gap: 10 }}
          >
            Accéder à la démo <ArrowRight size={18} />
          </button>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ background: '#1A1A2E', padding: '40px 24px' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 16 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ width: 32, height: 32, background: 'linear-gradient(135deg, #E8850C, #F59E0B)', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Home size={16} color="#fff" />
            </div>
            <span style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 700, fontSize: 18, color: '#fff' }}>
              Loca<span style={{ color: '#E8850C' }}>Gest</span>
            </span>
          </div>
          <div style={{ color: '#6B7280', fontSize: 14 }}>
            © 2026 LocaGest — Gestion Locative Intelligente. Tous droits réservés.
          </div>
          <div style={{ display: 'flex', gap: 24 }}>
            {['Contact', 'Mentions légales', 'CGV'].map(l => (
              <span key={l} style={{ color: '#9CA3AF', fontSize: 14, cursor: 'pointer' }}>{l}</span>
            ))}
          </div>
        </div>
      </footer>
    </div>
  )
}

function FeatureCard({ icon: Icon, iconBg, iconColor, badge, title, description, points }) {
  return (
    <div style={{ background: '#fff', borderRadius: 20, padding: '36px 32px', border: '1px solid #E5E7EB', boxShadow: '0 2px 16px rgba(0,0,0,0.05)' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20 }}>
        <div style={{ width: 52, height: 52, background: iconBg, borderRadius: 14, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Icon size={24} color={iconColor} />
        </div>
        <span style={{ fontSize: 12, fontWeight: 600, color: iconColor, background: iconBg, borderRadius: 100, padding: '4px 12px' }}>{badge}</span>
      </div>
      <h3 style={{ fontSize: 22, fontWeight: 700, marginBottom: 14, color: '#1A1A2E', lineHeight: 1.3 }}>{title}</h3>
      <p style={{ fontSize: 15, color: '#6B7280', lineHeight: 1.7, marginBottom: 20 }}>{description}</p>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {points.map((p, i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <CheckCircle size={16} color={iconColor} />
            <span style={{ fontSize: 14, color: '#374151' }}>{p}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
