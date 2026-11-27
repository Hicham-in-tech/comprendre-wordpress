import { useState } from 'react'
import { motion } from 'motion/react'
import { ArrowRight, Check, CircleCheck, Cloud, Database, FolderOpen, GitBranch, Globe, Laptop, Lock, Printer, RotateCcw } from 'lucide-react'
import { BrowserFrame, Button, Concepts, Panel, SourceLinks } from '../components/UI'
import { ArchitectureGraph } from '../diagrams/ArchitectureGraph'
import { nodeIds, nodes, type NodeId } from '../diagrams/architectureModel'
import { sources } from '../data'

const migration = [
  ['Sauvegarder', 'Préparez une copie des fichiers WordPress et de la base. Vérifiez que la sauvegarde peut être restaurée.'],
  ['Transférer', 'Copiez les fichiers et importez la base sur un hébergement dont le serveur web, PHP et la base sont compatibles et maintenus.'],
  ['Relier le domaine', 'Pointez le domaine vers l’hébergement, configurez HTTPS et adaptez les URL WordPress et la configuration de connexion.'],
  ['Tester le site', 'Vérifiez les pages, les images, les formulaires et le panier. Contrôlez les accès, les mises à jour et les sauvegardes.'],
] as const

function HostingGuides() {
  return <section className="hosting-guides spaced" aria-labelledby="hosting-guides-title">
    <h2 id="hosting-guides-title">Publier un vrai site WordPress</h2>
    <p>Choisissez selon ce que vous souhaitez mettre en ligne. Pour une démonstration en classe, l’enseignant peut utiliser son propre compte admissible. Vercel fixe l’âge minimum à 16 ans. AeonFree exige l’âge légal pour conclure un contrat.</p>
    <div className="split split--equal">
      <article className="subpanel hosting-guide" aria-labelledby="vercel-guide-title">
        <div>
          <p className="small-label">Interface publique sous Next.js</p>
          <h3 id="vercel-guide-title">Vercel</h3>
          <p>Dans ce montage, appelé <em>headless</em>, Vercel héberge ce que voient les visiteurs. WordPress, son administration et sa base restent chez un hébergeur WordPress.</p>
        </div>
        <a className="button button--primary" href={sources.vercelWordPress} target="_blank" rel="noopener noreferrer" aria-label="Lire le guide Vercel (nouvel onglet)">Lire le guide Vercel</a>
        <ol className="hosting-steps">
          <li><strong>Préparer WordPress.</strong> Mettez le CMS en ligne chez un hébergeur PHP et MySQL ou MariaDB. Utilisez une adresse HTTPS accessible depuis Vercel.</li>
          <li><strong>Activer WPGraphQL.</strong> Installez cette extension depuis l’administration WordPress. Relevez l’adresse de l’API dans ses réglages, par exemple <code>https://cms.exemple.com/graphql</code>.</li>
          <li><strong>Déployer le modèle.</strong> Suivez l’exemple <code>cms-wordpress</code> du guide, puis importez le dépôt de l’interface Next.js dans Vercel. Indiquez l’adresse de l’API dans la variable <code>WORDPRESS_API_URL</code> et lancez le déploiement.</li>
          <li><strong>Vérifier le résultat.</strong> Ouvrez l’adresse <code>.vercel.app</code> et vérifiez qu’un article publié dans WordPress s’affiche.</li>
        </ol>
        <p className="microcopy">Les mises en page Astra ou Elementor et le panier WooCommerce demandent une intégration spécifique dans cette interface.</p>
      </article>

      <article className="subpanel hosting-guide" aria-labelledby="aeonfree-guide-title">
        <div>
          <p className="small-label">Installation WordPress avec PHP et MySQL</p>
          <h3 id="aeonfree-guide-title">AeonFree</h3>
          <p>AeonFree propose un hébergement où le site public, l’administration WordPress et la base fonctionnent ensemble.</p>
        </div>
        <a className="button button--primary" href={sources.aeonFreeSignup} target="_blank" rel="noopener noreferrer" aria-label="Ouvrir l’inscription AeonFree (nouvel onglet)">Ouvrir l’inscription AeonFree</a>
        <ol className="hosting-steps">
          <li><strong>Préparer l’hébergement.</strong> Une fois le compte AeonFree activé par e-mail, créez un hébergement depuis le tableau de bord et choisissez un sous-domaine ou un domaine que vous possédez.</li>
          <li><strong>Installer un site neuf.</strong> Dans le panneau d’hébergement, ouvrez Softaculous, choisissez WordPress puis lancez l’installation. Choisissez le domaine et laissez le champ <em>In Directory</em> vide pour installer le site à la racine.</li>
          <li><strong>Ouvrir le site.</strong> Configurez le certificat HTTPS pour le domaine et vérifiez l’accueil ainsi que l’accès à <code>/wp-admin/</code>. Testez les pages, les images et les extensions utiles au projet.</li>
        </ol>
        <details className="disclosure">
          <summary>Migrer un site XAMPP existant</summary>
          <ol>
            <li>Sauvegardez les fichiers WordPress et exportez la base au format SQL depuis phpMyAdmin en local.</li>
            <li>Créez une base MySQL sur l’hébergement, puis importez l’export dans son phpMyAdmin. Transférez les fichiers WordPress dans le dossier public du domaine indiqué par le panneau.</li>
            <li>Renseignez les nouveaux paramètres de connexion dans <code>wp-config.php</code> sur l’hébergement. Mettez à jour les anciennes URL avec un outil de migration WordPress, puis testez le site en HTTPS.</li>
          </ol>
          <p>Gardez les sauvegardes, les exports SQL et les identifiants hors du dépôt public et du dossier web.</p>
        </details>
      </article>
    </div>
  </section>
}

export function Publish({ reduced }: { reduced: boolean }) {
  const [step, setStep] = useState(0)
  const ready = step >= 2
  return <>
    <Panel label="Migration d’Atelier Campus" icon={<Cloud size={18} />}>
      <div className="stage">
        <div className="migration-grid">
          <div className="migration-end">
            <h2><Laptop size={23} /> localhost</h2><p>Sur votre ordinateur</p>
            <BrowserFrame url="http://localhost/atelier-campus/"><div className="migration-pieces"><span><FolderOpen size={18} /> Fichiers</span><span><Database size={18} /> Base locale</span></div></BrowserFrame>
            <p className="microcopy">Apache et PHP · WordPress · MariaDB</p>
          </div>
          <div className="migration-transfer" aria-hidden="true"><ArrowRight size={25} />
            {step >= 1 && <motion.div key={step} initial={reduced ? false : { x: -30, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ duration: reduced ? 0 : .65 }}><FolderOpen size={19} /><Database size={18} /></motion.div>}
          </div>
          <div className="migration-end">
            <h2><Globe size={23} /> www.exemple.com</h2><p>Adresse publique illustrative</p>
            <BrowserFrame url={ready ? 'https://www.exemple.com/' : 'Hébergement distant'} secure={ready}><div className="migration-pieces">
              {step >= 1 ? <><span><FolderOpen size={18} /> Fichiers copiés</span><span><Database size={18} /> Base importée</span></> : <span><Cloud size={18} /> Environnement à préparer</span>}
            </div></BrowserFrame>
            <p className="microcopy">{ready ? 'Domaine et HTTPS configurés (simulation)' : 'Serveur web · PHP · Base compatible'}</p>
          </div>
        </div>
        <div className="migration-steps" role="group" aria-label="Étapes de mise en ligne">
          {migration.map(([label], index) => <Button key={label} aria-current={step === index ? 'step' : undefined} onClick={() => setStep(index)}><span>{index < step ? <Check size={15} /> : index + 1}</span>{label}</Button>)}
        </div>
        <div className="arch-readout" aria-live="polite"><h3>{migration[step][0]}</h3><p>{migration[step][1]}</p></div>
      </div>
    </Panel>
    <div className="note-box"><Lock size={21} /><p>Sur un hébergement, le serveur, PHP et la base gardent leurs rôles. Utilisez un environnement de production adapté et gardez XAMPP, la base locale et son administration à l’abri des accès publics.</p></div>
    <HostingGuides />
    <Concepts items={[
      ['Hébergement', 'C’est l’environnement distant où tournent le serveur web, PHP et la base compatible.', 'Il permet de rendre le site accessible depuis Internet.', 'Le navigateur joint le serveur par le domaine. WordPress utilise les fichiers et la base du site hébergé.'],
      ['Domaine et HTTPS', 'Le domaine fournit l’adresse du site. HTTPS protège les échanges HTTP en transit.', 'Ils rendent le site identifiable et sécurisent la connexion.', 'Le domaine permet de trouver le serveur, qui présente un certificat lors de la connexion HTTPS.'],
    ]} />
  </>
}

const matching = [
  ['Apache', 'Traiter les échanges HTTP'],
  ['MariaDB', 'Conserver les données'],
  ['WordPress', 'Organiser et publier le contenu'],
  ['Astra', 'Définir la présentation'],
  ['Elementor', 'Construire une mise en page visuelle'],
  ['WooCommerce', 'Gérer un catalogue et des commandes'],
  ['phpMyAdmin', 'Administrer la base'],
  ['PHP', 'Exécuter le code côté serveur'],
]
const roleOrder = [4, 6, 2, 0, 7, 1, 5, 3]

const questions = [
  { prompt: 'Dans notre laboratoire, qui reçoit la requête HTTP ?', choices: ['Astra', 'Apache', 'MariaDB'], correct: 1, explanation: 'Apache écoute les requêtes HTTP et sert ou transmet la ressource demandée.' },
  { prompt: 'Où WordPress conserve-t-il le titre et le texte de la page d’accueil ?', choices: ['Dans le thème', 'Dans le navigateur', 'Dans la base de données'], correct: 2, explanation: 'Le titre et le texte sont des données structurées. Les fichiers image se trouvent généralement dans le dossier des médias.' },
  { prompt: 'À quelle catégorie appartient Astra ?', choices: ['Un thème', 'Un CMS', 'Un moteur de base de données'], correct: 0, explanation: 'Astra règle la présentation du site. WordPress organise son contenu.' },
  { prompt: 'Peut-on créer des pages WordPress sans activer Elementor ?', choices: ['Oui, avec l’éditeur de blocs intégré', 'Seulement si WooCommerce est installé', 'Seulement avec phpMyAdmin'], correct: 0, explanation: 'Gutenberg est intégré à WordPress. Elementor est une extension facultative.' },
  { prompt: 'Quel outil ajoute le panier et les commandes ?', choices: ['Apache', 'Elementor', 'WooCommerce'], correct: 2, explanation: 'WooCommerce ajoute les fonctions de commerce à WordPress.' },
  { prompt: 'Quel est le rôle de phpMyAdmin ?', choices: ['Servir la page d’accueil', 'Administrer la base de données', 'Conserver les produits à la place de MariaDB'], correct: 1, explanation: 'phpMyAdmin est une interface qui se connecte à la base pour l’administrer.' },
  { prompt: 'Quel environnement convient pour publier la boutique ?', choices: ['Le panneau XAMPP local exposé à Internet', 'L’ordinateur des visiteurs', 'Un hébergement de production configuré'], correct: 2, explanation: 'XAMPP est prévu pour le développement local. Le site public exige notamment HTTPS, accès protégés et logiciel maintenu.' },
  { prompt: 'Quel est le rôle de PHP lorsque WordPress génère la page ?', choices: ['Exécuter le code WordPress sur le serveur', 'Afficher le HTML dans le navigateur', 'Décider de la couleur du thème'], correct: 0, explanation: 'PHP exécute le code sur le serveur. Le navigateur reçoit le HTML produit pour la page.' },
]

const glossary = [
  ['CMS', 'Système de gestion de contenu. WordPress en est un exemple.'],
  ['HTTP', 'Protocole utilisé par le navigateur et le serveur pour échanger des requêtes et des réponses.'],
  ['HTML', 'Langage qui décrit la structure du document affiché par le navigateur.'],
  ['Localhost', 'Nom qui désigne l’ordinateur où l’on travaille.'],
  ['Base relationnelle', 'Données structurées en tables, gérées par un système comme MariaDB ou MySQL.'],
  ['Extension', 'Module qui ajoute des fonctionnalités à WordPress.'],
  ['HTTPS', 'Version sécurisée des échanges HTTP.'],
]

export function Recap() {
  const [node, setNode] = useState<NodeId>('browser')
  const [technology, setTechnology] = useState('')
  const [role, setRole] = useState('')
  const [pairs, setPairs] = useState<number[]>([])
  const [matchFeedback, setMatchFeedback] = useState('')
  const [answers, setAnswers] = useState<Record<number, number>>({})
  const score = questions.reduce((count, item, index) => count + Number(answers[index] === item.correct), 0)

  return <>
    <Panel label="La carte de l’écosystème" icon={<GitBranch size={18} />} action={<span className="small-label">Récapitulatif</span>}>
      <div className="stage">
        <div className="recap-map"><ArchitectureGraph selected={node} onSelect={setNode} /></div>
        <div className="recap-node-buttons" role="group" aria-label="Composants de la carte">{nodeIds.map(id => <Button key={id} aria-pressed={id === node} onClick={() => setNode(id)}>{nodes[id].label}</Button>)}</div>
        <div className="arch-readout" aria-live="polite"><h2>{nodes[node].label}</h2><p>{nodes[node].detail}</p></div>
      </div>
    </Panel>
    <div className="split split--equal spaced">
      <div className="subpanel"><h3>Pour faire tourner WordPress</h3><p>Une installation auto-hébergée utilise un serveur web, PHP, une base compatible et un thème actif. Gutenberg est fourni avec le CMS.</p></div>
      <div className="subpanel"><h3>Selon les besoins du site</h3><p>XAMPP est un choix pour le travail en local. Astra est un thème possible. phpMyAdmin, Elementor et WooCommerce s’ajoutent pour des usages précis.</p></div>
    </div>
    <section className="practice-section" aria-labelledby="match-title">
      <h2 id="match-title">Associer chaque outil à son rôle</h2>
      <p>Sélectionnez une technologie et un rôle, puis vérifiez votre association.</p>
      <form className="matching-form" onSubmit={event => {
        event.preventDefault()
        if (technology === '' || role === '') return
        if (technology === role) {
          setPairs(previous => [...previous, Number(technology)])
          setMatchFeedback(`Correct. ${matching[Number(technology)][0]} · ${matching[Number(technology)][1]}.`)
          setTechnology('')
          setRole('')
        } else setMatchFeedback('Ces deux éléments ne correspondent pas. Essayez un autre rôle.')
      }}>
        <label>Technologie<select aria-label="Technologie" value={technology} onChange={event => setTechnology(event.target.value)}><option value="">Choisir un outil</option>
          {matching.map(([name], index) => pairs.includes(index) ? null : <option key={name} value={index}>{name}</option>)}</select></label>
        <label>Rôle<select aria-label="Rôle" value={role} onChange={event => setRole(event.target.value)}><option value="">Choisir un rôle</option>
          {roleOrder.map(index => pairs.includes(index) ? null : <option key={index} value={index}>{matching[index][1]}</option>)}</select></label>
        <Button type="submit" variant="primary" disabled={!technology || !role}>Vérifier</Button>
      </form>
      <p role="status" className="practice-feedback">{pairs.length} / {matching.length} associations. {matchFeedback}</p>
      {pairs.length > 0 && <ul className="matched-list">{pairs.map(index => <li key={index}><Check size={16} /><strong>{matching[index][0]}</strong> · {matching[index][1]}</li>)}</ul>}
    </section>
    <section className="practice-section" aria-labelledby="quiz-title">
      <div className="toolbar"><h2 id="quiz-title">Vérification des acquis</h2><Button onClick={() => { setAnswers({}); setPairs([]); setTechnology(''); setRole(''); setMatchFeedback('') }}><RotateCcw size={16} /> Réinitialiser les exercices</Button></div>
      <p className="score" aria-live="polite"><CircleCheck size={20} /> {score} / {questions.length} bonnes réponses · {Object.keys(answers).length} réponses données</p>
      <div className="quiz-grid">{questions.map((item, index) => <fieldset className="quiz-question" key={item.prompt}>
        <legend>{index + 1}. {item.prompt}</legend>
        {item.choices.map((choice, option) => <label className="quiz-option" key={choice}><input type="radio" name={`question-${index}`} checked={answers[index] === option} onChange={() => setAnswers(previous => ({ ...previous, [index]: option }))} />{choice}</label>)}
        <div aria-live="polite">{answers[index] !== undefined && <p className={`quiz-feedback ${answers[index] === item.correct ? 'quiz-correct' : 'quiz-incorrect'}`}><strong>{answers[index] === item.correct ? 'Correct.' : 'À revoir.'}</strong> {item.explanation}</p>}</div>
      </fieldset>)}</div>
    </section>
    <section className="practice-section memo-section" aria-labelledby="memo-title">
      <div className="toolbar"><h2 id="memo-title">Fiche mémo</h2><Button variant="primary" onClick={() => window.print()}><Printer size={18} /> Imprimer la fiche mémo</Button></div>
      <p>Retrouvez le trajet d’une page, les rôles des outils et le parcours d’installation sur une page à imprimer.</p>
      <details className="disclosure"><summary>Glossaire</summary><dl>{glossary.map(([term, definition]) => <div key={term}><dt>{term}</dt><dd>{definition}</dd></div>)}</dl></details>
      <SourceLinks links={[[ 'Learn WordPress', sources.developer ], [ 'Apache Friends', sources.xampp ], [ 'Aide Elementor', sources.elementorHelp ], [ 'WooCommerce', sources.store ]]} />
    </section>
  </>
}

export function PrintMemo() {
  return <article className="print-memo" aria-labelledby="print-title">
    <h1 id="print-title">Comprendre WordPress · Fiche mémo</h1>
    <p>Atelier Campus, du serveur local à la boutique en ligne</p>
    <h2>Le trajet d’une page dynamique sans cache</h2>
    <p>Navigateur → Apache → PHP et WordPress ↔ MariaDB / MySQL. Le thème et les extensions contribuent au rendu. Apache renvoie le HTML au navigateur.</p>
    <h2>Les rôles</h2>
    <div className="print-roles"><dl>
      <dt>XAMPP</dt><dd>Environnement local possible avec Apache, PHP et MariaDB.</dd>
      <dt>Apache et PHP</dt><dd>Le serveur traite les requêtes. PHP exécute le code WordPress côté serveur.</dd>
      <dt>WordPress</dt><dd>CMS libre qui organise et publie le contenu.</dd>
      <dt>MySQL ou MariaDB</dt><dd>Base qui conserve le contenu, les réglages et les métadonnées.</dd>
      <dt>phpMyAdmin</dt><dd>Interface facultative qui administre la base sur un chemin distinct.</dd>
      <dt>Astra</dt><dd>Exemple de thème qui structure la présentation.</dd>
      <dt>Gutenberg et Elementor</dt><dd>Éditeur de blocs intégré et extension visuelle facultative.</dd>
      <dt>WooCommerce</dt><dd>Extension de vente. Produit → panier → validation → commande.</dd>
    </dl></div>
    <h2>Préparer le site puis le publier</h2>
    <p>Démarrer les services, placer les fichiers WordPress dans la racine web, créer la base, configurer la connexion puis terminer l’installation. Choisir un thème, créer les pages, ajouter WooCommerce si nécessaire et tester.</p>
    <p>Pour la mise en ligne, sauvegarder puis transférer les fichiers et la base. Relier le domaine, activer HTTPS, adapter les URL et tester sur l’hébergement. Les outils locaux restent protégés.</p>
    <h2>Glossaire</h2>
    <dl className="print-glossary">{glossary.map(([term, definition]) => <div key={term}><dt>{term}</dt><dd>{definition}</dd></div>)}</dl>
    <p><strong>Le serveur exécute, la base conserve, WordPress organise, le thème présente, les extensions enrichissent.</strong></p>
    <p>Ressources · wordpress.org/documentation/ · apachefriends.org · woocommerce.com/documentation/</p>
  </article>
}
