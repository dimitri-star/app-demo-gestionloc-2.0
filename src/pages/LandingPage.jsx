import { useNavigate } from 'react-router-dom'
import {
  Home,
  ArrowRight,
  Play,
  Target,
  Cpu,
  Star,
  FileText,
  BarChart3,
  Building2,
} from 'lucide-react'

// Mini stats pour la carte
const StatItem = ({ value, label }) => (
  <div className="flex flex-col items-center justify-center">
    <span className="text-lg font-bold text-[#1A1A2E] sm:text-xl">{value}</span>
    <span className="text-[10px] uppercase tracking-wider text-[#6B7280] font-medium sm:text-xs mt-0.5">{label}</span>
  </div>
)

export default function LandingPage() {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen flex flex-col" style={{ fontFamily: "'Inter', sans-serif", backgroundColor: '#FAFAF8', color: '#1A1A2E' }}>

      {/* NAV */}
      <nav className="sticky top-0 z-50 bg-white border-b border-[#E5E7EB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between h-16">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-lg flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #E8850C, #F59E0B)' }}>
              <Home size={18} color="#fff" />
            </div>
            <span className="font-semibold text-lg tracking-tight" style={{ fontFamily: "'Poppins', sans-serif", color: '#1A1A2E' }}>
              Loca<span style={{ color: '#E8850C' }}>Gest</span>
            </span>
          </div>
          <button
            onClick={() => navigate('/dashboard')}
            className="flex items-center gap-1.5 rounded-lg font-semibold text-sm text-white px-5 py-2.5 transition-all hover:opacity-90 active:scale-[0.98]"
            style={{ background: '#E8850C' }}
          >
            Accéder à l'app <ArrowRight size={15} />
          </button>
        </div>
      </nav>

      {/* HERO — deux colonnes + infos type glassmorphism */}
      <section
        className="flex-1 flex items-center py-16 sm:py-20 md:py-24"
        style={{ background: 'linear-gradient(160deg, #FFF4E6 0%, #FAFAF8 60%)' }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-8 items-center">
            {/* --- COLONNE GAUCHE --- */}
            <div className="lg:col-span-7 flex flex-col justify-center space-y-6">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 rounded-full border border-[#E8850C]/30 bg-white/80 px-3 py-1.5 shadow-sm backdrop-blur-sm w-fit">
                <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
                <span className="text-xs font-semibold uppercase tracking-wider text-[#B45309]">
                  Solution IA — Gestion locative
                </span>
              </div>

              {/* Titre */}
              <h1 className="font-bold tracking-tight leading-tight text-[#1A1A2E]" style={{ fontFamily: "'Poppins', sans-serif", fontSize: 'clamp(2rem, 5vw, 3.25rem)' }}>
                Gestion locative<br />
                <span className="bg-gradient-to-br from-[#E8850C] to-[#B45309] bg-clip-text text-transparent">
                  intelligente
                </span>
                <br />
                en quelques clics
              </h1>

              {/* Description */}
              <p className="max-w-xl text-base sm:text-lg text-[#6B7280] leading-relaxed">
                Analyse des dossiers locataires et comparaison des états des lieux simplifiées par l'IA. 
                Gagnez du temps sur le contrôle administratif et les EDL.
              </p>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  onClick={() => navigate('/dashboard')}
                  className="group inline-flex items-center justify-center gap-2 rounded-xl text-white font-semibold text-base px-6 py-3.5 transition-all hover:scale-[1.02] active:scale-[0.98] shadow-lg"
                  style={{ background: '#E8850C', boxShadow: '0 4px 20px rgba(232,133,12,0.35)' }}
                >
                  Accéder à l'application
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                </button>
                <button
                  onClick={() => document.getElementById('features').scrollIntoView({ behavior: 'smooth' })}
                  className="group inline-flex items-center justify-center gap-2 rounded-xl border-2 border-[#E5E7EB] bg-white font-semibold text-base px-6 py-3.5 text-[#1A1A2E] transition-colors hover:border-[#E8850C]/50 hover:bg-[#FFF4E6]/50"
                >
                  <Play className="w-4 h-4" />
                  Découvrir les fonctionnalités
                </button>
              </div>
            </div>

            {/* --- COLONNE DROITE — Carte stats type glassmorphism --- */}
            <div className="lg:col-span-5 flex flex-col gap-6">
              <div className="relative overflow-hidden rounded-2xl border border-white/80 bg-white/70 p-6 sm:p-8 shadow-xl backdrop-blur-md">
                <div className="absolute top-0 right-0 -mr-12 -mt-12 h-32 w-32 rounded-full bg-[#E8850C]/10 blur-2xl pointer-events-none" />
                <div className="relative z-10">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#FFF4E6] border border-[#E8850C]/20">
                      <Target className="h-6 w-6 text-[#E8850C]" />
                    </div>
                    <div>
                      <div className="text-2xl sm:text-3xl font-bold tracking-tight text-[#1A1A2E]">150+</div>
                      <div className="text-sm text-[#6B7280]">Dossiers analysés</div>
                    </div>
                  </div>

                  {/* Barre de progression — Précision IA */}
                  <div className="space-y-2 mb-6">
                    <div className="flex justify-between text-sm">
                      <span className="text-[#6B7280]">Précision IA</span>
                      <span className="font-semibold text-[#1A1A2E]">98%</span>
                    </div>
                    <div className="h-2 w-full overflow-hidden rounded-full bg-[#E5E7EB]">
                      <div
                        className="h-full rounded-full"
                        style={{ width: '98%', background: 'linear-gradient(90deg, #E8850C, #F59E0B)' }}
                      />
                    </div>
                  </div>

                  <div className="h-px w-full bg-[#E5E7EB] my-5" />

                  {/* Mini stats */}
                  <div className="grid grid-cols-3 gap-2 text-center">
                    <StatItem value="47h" label="Gagnées / mois" />
                    <StatItem value="2 min" label="Par dossier" />
                    <StatItem value="100%" label="Sécurisé" />
                  </div>

                  {/* Pills */}
                  <div className="mt-6 flex flex-wrap gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#22C55E]/40 bg-[#F0FDF4] px-3 py-1 text-[10px] font-medium tracking-wide text-[#166534]">
                      <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500" />
                      </span>
                      ACTIF
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E8850C]/40 bg-[#FFF4E6] px-3 py-1 text-[10px] font-medium tracking-wide text-[#B45309]">
                      <Cpu className="w-3 h-3" />
                      IA
                    </span>
                  </div>
                </div>
              </div>

              {/* Bandeau "Utilisé par des professionnels" — marquee simple */}
              <div className="rounded-2xl border border-[#E5E7EB] bg-white/60 py-5 px-6 backdrop-blur-sm">
                <p className="mb-4 text-xs font-medium uppercase tracking-wider text-[#6B7280] text-center">
                  Au service des professionnels
                </p>
                <div className="flex flex-wrap justify-center items-center gap-6 sm:gap-8 text-[#1A1A2E]">
                  {[
                    { icon: FileText, label: 'Dossiers locataires' },
                    { icon: BarChart3, label: 'États des lieux' },
                    { icon: Building2, label: 'Agences & syndics' },
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-2 opacity-80 hover:opacity-100 transition-opacity">
                      <item.icon className="w-5 h-5 text-[#E8850C]" />
                      <span className="text-sm font-medium">{item.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section raccourcie "Fonctionnalités" pour le scroll du CTA */}
      <section id="features" className="py-16 bg-white border-t border-[#E5E7EB]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-2xl font-bold text-[#1A1A2E] mb-3">Deux modules au cœur de l'app</h2>
          <p className="text-[#6B7280] mb-10 max-w-xl mx-auto">
            Analyse des dossiers candidats et comparaison des EDL entrée/sortie, le tout assisté par l'IA.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="rounded-xl border border-[#E5E7EB] bg-[#FAFAF8] p-6 text-left">
              <FileText className="w-10 h-10 text-[#E8850C] mb-3" />
              <h3 className="font-semibold text-[#1A1A2E] mb-2">Dossiers locataires</h3>
              <p className="text-sm text-[#6B7280]">Score de solvabilité, détection d'incohérences, recommandation Accepter / Refuser.</p>
            </div>
            <div className="rounded-xl border border-[#E5E7EB] bg-[#FAFAF8] p-6 text-left">
              <BarChart3 className="w-10 h-10 text-[#E8850C] mb-3" />
              <h3 className="font-semibold text-[#1A1A2E] mb-2">États des lieux</h3>
              <p className="text-sm text-[#6B7280]">Comparaison entrée/sortie, liste des dégradations, estimation retenue sur caution.</p>
            </div>
          </div>
          <button
            onClick={() => navigate('/dashboard')}
            className="mt-10 inline-flex items-center gap-2 rounded-xl font-semibold text-white px-6 py-3 transition-all hover:opacity-90"
            style={{ background: '#E8850C' }}
          >
            Accéder à l'application <ArrowRight size={18} />
          </button>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#1A1A2E] py-6">
        <div className="max-w-7xl mx-auto px-4 flex justify-center">
          <span className="text-[#9CA3AF] text-sm">
            © {new Date().getFullYear()} LocaGest — Gestion locative
          </span>
        </div>
      </footer>
    </div>
  )
}
