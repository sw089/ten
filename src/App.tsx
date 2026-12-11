import { useState } from 'react'

type Tab = 'accueil' | 'planning' | 'scolarite' | 'prof' | 'profil'

const TABS: { id: Tab; label: string; icon: string }[] = [
  { id: 'accueil', label: 'Accueil', icon: 'M3 11l9-8 9 8v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z' },
  { id: 'planning', label: 'Planning', icon: 'M4 5h16v15H4zM4 10h16M9 3v4M15 3v4' },
  { id: 'scolarite', label: 'Scolarité', icon: 'M4 19V5M4 19h16M8 15v-4M12 15V8M16 15v-6' },
  { id: 'prof', label: 'Prof IA', icon: 'M4 5h16v11H9l-5 4z' },
  { id: 'profil', label: 'Profil', icon: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21c0-4 4-6 8-6s8 2 8 6' },
]

function Demo() {
  return <span className="demo">démo</span>
}

function Card({ title, children, demo = true }: { title: string; children: React.ReactNode; demo?: boolean }) {
  return (
    <section className="card">
      <header>
        <h2>{title}</h2>
        {demo && <Demo />}
      </header>
      {children}
    </section>
  )
}

function Accueil() {
  return (
    <>
      <h1>Ma journée</h1>
      <p className="muted">Données d’exemple, pas encore reliées à Pronote.</p>
      <Card title="Prochain cours">
        <p className="big">Mathématiques</p>
        <p className="muted">9h30 · Salle B204</p>
      </Card>
      <Card title="Dernières notes">
        <div className="row"><span>Physique-chimie</span><strong>15 / 20</strong></div>
        <div className="row"><span>Histoire</span><strong>12 / 20</strong></div>
      </Card>
      <Card title="Professeur absent">
        <p>Français · 8h00 annulé</p>
      </Card>
      <Card title="Suggestion">
        <p>Tu as un devoir de physique à rendre. Commence par celui-là.</p>
      </Card>
    </>
  )
}

function Planning() {
  return (
    <>
      <h1>Planning</h1>
      <Card title="Aujourd’hui">
        <div className="row"><span>9h30</span><span>Mathématiques</span></div>
        <div className="row"><span>11h30</span><span>Anglais</span></div>
        <div className="row"><span>14h00</span><span>Histoire</span></div>
      </Card>
    </>
  )
}

function Scolarite() {
  return (
    <>
      <h1>Scolarité</h1>
      <Card title="Moyennes">
        <div className="row"><span>Mathématiques</span><strong>13,4</strong></div>
        <div className="row"><span>Physique-chimie</span><strong>14,1</strong></div>
        <div className="row"><span>Histoire</span><strong>12,0</strong></div>
      </Card>
      <Card title="Devoirs">
        <div className="row"><span>Exercice de physique</span><span className="muted">demain</span></div>
      </Card>
    </>
  )
}

function Prof() {
  return (
    <>
      <h1>Prof IA</h1>
      <Card title="Bientôt" demo={false}>
        <p className="muted">Ton professeur particulier arrivera ici.</p>
      </Card>
    </>
  )
}

function Profil() {
  return (
    <>
      <h1>Profil</h1>
      <Card title="Réglages" demo={false}>
        <div className="row"><span>Connexion Pronote</span><span className="muted">à venir</span></div>
        <div className="row"><span>Réveil</span><span className="muted">à venir</span></div>
        <div className="row"><span>Notifications</span><span className="muted">à venir</span></div>
      </Card>
    </>
  )
}

export default function App() {
  const [tab, setTab] = useState<Tab>('accueil')

  return (
    <div className="app">
      <main>
        {tab === 'accueil' && <Accueil />}
        {tab === 'planning' && <Planning />}
        {tab === 'scolarite' && <Scolarite />}
        {tab === 'prof' && <Prof />}
        {tab === 'profil' && <Profil />}
      </main>
      <nav>
        {TABS.map((t) => (
          <button key={t.id} className={tab === t.id ? 'active' : ''} onClick={() => setTab(t.id)}>
            <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <path d={t.icon} />
            </svg>
            <span>{t.label}</span>
          </button>
        ))}
      </nav>
    </div>
  )
}