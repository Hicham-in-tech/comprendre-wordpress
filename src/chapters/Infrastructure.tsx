import { useEffect, useState } from 'react'
import { ArrowLeft, ArrowRight, Braces, CircleCheck, CircleMinus, Database, FileCode, Globe, Monitor, Network as NetworkIcon, Power, Server } from 'lucide-react'
import { BrowserFrame, Button, Concepts, Panel, Segmented } from '../components/UI'

type PageKind = 'dynamic' | 'static'
const kinds = [['dynamic', 'Page WordPress'], ['static', 'Fichier statique']] as const

export function Network({ active, reduced }: { active: boolean; reduced: boolean }) {
  const [kind, setKind] = useState<PageKind>('dynamic')
  const [phase, setPhase] = useState(0)
  const [run, setRun] = useState(0)
  const file = kind === 'dynamic' ? '/atelier-campus/' : '/atelier-campus.html'

  useEffect(() => {
    if (!active || phase !== 1) return
    const timer = window.setTimeout(() => setPhase(2), reduced ? 0 : 950)
    return () => window.clearTimeout(timer)
  }, [active, phase, reduced, run])

  function load() {
    setRun(run + 1)
    setPhase(reduced ? 2 : 1)
  }

  return <>
    <Panel label="Un aller-retour HTTP" icon={<NetworkIcon size={18} />}>
      <div className="stage">
        <div className="toolbar"><Segmented label="Type de ressource" value={kind} options={kinds} onChange={value => { setKind(value); setPhase(0) }} />
          <Button variant="primary" onClick={load}><Globe size={17} /> Charger la page</Button></div>
        <div className="http-graphic" aria-label="Le navigateur envoie une requête et le serveur renvoie une réponse">
          <div className="http-node"><Monitor /><strong>Navigateur</strong><span>Client</span></div>
          <div className="http-edges">
            <div className={`http-edge ${phase === 1 ? 'edge-active' : ''}`}><code>GET {file}</code><div><ArrowRight size={17} />{active && !reduced && phase === 1 && <i key={run} />}</div></div>
            <div className={`http-edge http-return ${phase === 2 ? 'edge-active' : ''}`}><div><ArrowLeft size={17} />{active && !reduced && phase === 2 && <i key={run} />}</div><code>200 OK · HTML</code></div>
          </div>
          <div className="http-node"><Server /><strong>Apache</strong><span>Serveur HTTP</span></div>
        </div>
        <div className="split split--equal">
          <div className="subpanel" aria-live="polite"><span className="small-label">Côté serveur</span><h3>{kind === 'static' ? 'Un fichier déjà prêt' : 'Une page générée à la demande'}</h3>
            <p>{kind === 'static' ? 'Apache lit le fichier HTML et le renvoie directement.' : 'Apache confie le traitement à PHP. WordPress construit le HTML à partir du contenu et des réglages.'}</p></div>
          <BrowserFrame url={`localhost${file}`}><div className="mini-page" aria-live="polite">
            {phase === 2 ? <><span>200 OK · HTML reçu</span><strong>Atelier Campus</strong><p>Découvrez les essentiels du campus.</p></> : <><span>Aperçu du navigateur</span><p>{phase === 1 ? 'Requête envoyée. En attente de la réponse…' : 'Chargez la page pour afficher le résultat.'}</p></>}
          </div></BrowserFrame>
        </div>
      </div>
    </Panel>
    <Concepts items={[
      ['Navigateur', 'C’est le client qui demande et affiche une page.', 'Il permet de consulter le site et d’interagir avec lui.', 'Il échange des requêtes et des réponses HTTP avec le serveur web.'],
      ['Apache', 'C’est un serveur web.', 'Il sert des fichiers ou transmet les requêtes à traiter par PHP.', 'Il répond au navigateur et travaille avec le moteur PHP configuré.'],
      ['PHP', 'C’est un langage et un moteur d’exécution côté serveur.', 'Il exécute le code WordPress qui peut produire du HTML.', 'Le serveur web lui confie le traitement. WordPress utilise PHP pour interroger la base au besoin.'],
    ]} />
  </>
}

export function Xampp() {
  const [apache, setApache] = useState(false)
  const [database, setDatabase] = useState(false)
  const [kind, setKind] = useState<PageKind>('dynamic')
  const ready = apache && (database || kind === 'static')
  const result = !apache ? 'Apache est arrêté. Le navigateur ne peut pas joindre le serveur local.' :
    !ready ? 'Apache répond. La page WordPress ne peut pas récupérer son contenu tant que la base est arrêtée.' :
    kind === 'static' ? 'Apache sert le fichier HTML directement, sans interroger la base.' : 'Apache et MariaDB sont actifs. WordPress peut lire le contenu et générer la page.'
  return <>
    <div className="split split--equal">
      <Panel label="Panneau de contrôle XAMPP" className="xampp-panel" icon={<Power size={18} />}>
        <div className="stage">
          <div className="stage-heading"><div><h2>Services locaux</h2><p>Démarrez Apache et MariaDB pour ouvrir la page WordPress.</p></div></div>
          <div className="service-list">
            {([
              ['Apache', 'Serveur web HTTP', apache, setApache, Server],
              ['MySQL', 'MariaDB dans XAMPP', database, setDatabase, Database],
            ] as const).map(([name, subtitle, on, setOn, Icon]) => <div className="service-row" key={name}>
              <span className="service-icon"><Icon size={21} /></span><div className="service-name"><strong>{name}</strong><span>{subtitle}</span></div>
              <span className={`status ${on ? 'status--on' : ''}`}>{on ? <CircleCheck size={15} /> : <CircleMinus size={15} />}{on ? 'Actif' : 'Arrêté'}</span>
              <Button aria-label={`${on ? 'Arrêter' : 'Démarrer'} ${name === 'MySQL' ? 'MariaDB' : name}`} onClick={() => setOn(!on)}>{on ? 'Arrêter' : 'Démarrer'}</Button>
            </div>)}
          </div>
          <div className="info-inline"><Braces size={19} /><p><strong>PHP</strong> est le moteur qui exécute WordPress quand Apache lui transmet la requête.</p></div>
          <p className="microcopy">Le panneau XAMPP peut afficher « MySQL » pour commander le serveur MariaDB fourni.</p>
        </div>
      </Panel>
      <Panel label="Aperçu sur localhost" icon={<Monitor size={18} />}>
        <div className="stage localhost-stage">
          <Segmented label="Page à consulter" options={kinds} value={kind} onChange={setKind} />
          <BrowserFrame url={kind === 'dynamic' ? 'http://localhost/atelier-campus/' : 'http://localhost/index.html'}>
            <div className={`preview-result ${ready ? 'preview-result--ok' : ''}`} role="status">
              {ready ? <CircleCheck size={24} /> : <CircleMinus size={24} />}
              <strong>{ready ? 'Page disponible' : apache ? 'Base inaccessible' : 'Serveur indisponible'}</strong>
              <p>{result}</p>{ready && <span className="preview-title">Atelier Campus</span>}
            </div>
          </BrowserFrame>
          <div className="service-path" aria-label="Services actuellement disponibles">
            <span className={apache ? 'service-up' : ''}>Navigateur <ArrowRight size={15} /> Apache</span>
            <span className={apache && database ? 'service-up' : ''}><ArrowRight size={15} /> PHP / WordPress <ArrowRight size={15} /> MariaDB</span>
          </div>
        </div>
      </Panel>
    </div>
    <div className="note-box"><FileCode size={19} /><div><strong>Adresses de démonstration</strong><p><code>http://localhost/</code> et <code>http://localhost/phpmyadmin/</code></p></div></div>
    <Concepts items={[
      ['XAMPP', 'C’est un ensemble d’outils pour le développement local.', 'Il regroupe les services utiles sur l’ordinateur. D’autres environnements locaux conviennent aussi à WordPress.', 'Apache y reçoit les demandes du navigateur. PHP et MariaDB servent l’application hébergée.'],
      ['localhost', 'Ce nom désigne l’ordinateur sur lequel on travaille.', 'Il permet de tester un site localement.', 'Le navigateur contacte le serveur web qui tourne sur cette même machine.'],
    ]} />
  </>
}
