import { BookOpen, Clock3, GitBranch, Layers3, Store } from 'lucide-react'
import { useRef, useState } from 'react'
import { motion } from 'motion/react'
import { BrowserFrame, Button, Panel } from '../components/UI'
import { Storefront } from '../components/Storefront'
import { Ecosystem } from '../diagrams/Ecosystem'

const outcomes = [
  [Layers3, 'Identifier les composants', 'Serveur, CMS, thème et extensions'],
  [GitBranch, 'Suivre une requête', 'Du navigateur à la base de données'],
  [Store, 'Créer une boutique', 'De la page à la première commande'],
] as const

export function Introduction({ navigate, reduced }: { navigate: (index: number) => void; reduced: boolean }) {
  const [backstage, setBackstage] = useState(false)
  const scene = useRef<HTMLElement>(null)
  const question = useRef<HTMLHeadingElement>(null)

  function start() {
    scene.current?.scrollIntoView({ behavior: reduced ? 'instant' : 'smooth' })
    question.current?.focus({ preventScroll: true })
  }
  return <>
    <div className="hero">
      <div className="hero-copy">
        <div className="hero-tags"><span className="hero-badge"><BookOpen size={15} /> Cours interactif</span><span className="duration"><Clock3 size={15} /> 12–18 min</span></div>
        <h1 id="heading-introduction" tabIndex={-1}>Comprendre<br className="hero-break" /> l’écosystème<br className="hero-break" /> <span>WordPress</span></h1>
        <p>Du serveur local à la boutique en ligne. Explorez les outils qui font fonctionner un site à travers un exemple concret.</p>
        <div className="hero-actions">
          <Button variant="primary" onClick={start}>Commencer la visite</Button>
          <Button variant="quiet" onClick={() => navigate(9)}>Explorer l’architecture</Button>
        </div>
      </div>
      <figure className="hero-figure">
        <div className="hero-figure-header"><span><GitBranch size={17} /> L’écosystème en un coup d’œil</span><span className="figure-context">Vue simplifiée</span></div>
        <Ecosystem />
      </figure>
    </div>
    <div className="outcomes" aria-label="Objectifs du cours">{outcomes.map(([Icon, title, detail]) => <div key={title}>
      <span className="outcome-icon"><Icon size={20} /></span><div><strong>{title}</strong><p>{detail}</p></div>
    </div>)}</div>
    <section className="intro-scene" ref={scene} aria-labelledby="atelier-heading">
      <div className="intro-explainer">
        <div className="eyebrow">01 / Le résultat avant la technique</div>
        <h2 id="atelier-heading" tabIndex={-1} ref={question}>Que se passe-t-il derrière cette page ?</h2>
        <p>Atelier Campus est une boutique fictive de papeterie. Explorez les couches qui font passer les données et les réglages du site à la page visible par les visiteurs.</p>
        <Button aria-expanded={backstage} aria-controls="coulisses" onClick={() => setBackstage(!backstage)}><Layers3 size={17} />{backstage ? 'Masquer les coulisses' : 'Voir les coulisses'}</Button>
      </div>
      <div>
        <Panel label="Le site Atelier Campus" icon={<Store size={17} />}><BrowserFrame><Storefront /></BrowserFrame></Panel>
        <div id="coulisses" hidden={!backstage}>
          {backstage && <div className="layer-stack">{[
            ['Présentation', 'Astra donne sa structure à la page.'],
            ['Application et boutique', 'WordPress organise le contenu. WooCommerce fournit le catalogue et le panier.'],
            ['Fichiers et données', 'La base conserve titres et réglages. Les fichiers contiennent le code et les images.'],
            ['Environnement local', 'Apache répond aux requêtes et PHP exécute le code WordPress.'],
          ].map(([name, text], index) => <motion.div key={name} initial={reduced ? false : { opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: reduced ? 0 : index * .075, duration: reduced ? 0 : .28 }}>
            <strong>{name}</strong><p>{text}</p>
          </motion.div>)}</div>}
        </div>
      </div>
    </section>
  </>
}
