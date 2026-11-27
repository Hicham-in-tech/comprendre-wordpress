import { useState } from 'react'
import { motion } from 'motion/react'
import { ArrowRight, ArrowLeftRight, Check, ClipboardList, Database, FileImage, FileText, FolderOpen, LayoutDashboard, Layers3, Paintbrush, Plug, Settings2 } from 'lucide-react'
import { BrowserFrame, Button, Concepts, Panel, Segmented, WPMark } from '../components/UI'
import { ProductImage } from '../components/Storefront'
import { initialPage } from '../data'
import type { PageData } from '../demo'

const tableNames = [['pages', 'Pages'], ['users', 'Utilisateurs'], ['options', 'Options']] as const
type TableName = typeof tableNames[number][0]
type RecordRow = { id: number; title: string; value: string }
const records: Record<TableName, RecordRow[]> = {
  pages: [{ id: 1, title: 'Accueil', value: initialPage.body }, { id: 2, title: 'À propos', value: 'Atelier Campus imagine des accessoires simples pour les études.' }],
  users: [{ id: 1, title: 'Membre de démo', value: 'Responsable du site' }],
  options: [{ id: 1, title: 'Nom du site', value: 'Atelier Campus' }, { id: 2, title: 'Langue', value: 'Français' }],
}

export function DatabaseChapter() {
  const [table, setTable] = useState<TableName>('pages')
  const [rows, setRows] = useState(records)
  const [selected, setSelected] = useState(1)
  const [preview, setPreview] = useState<RecordRow | null>(null)
  const [edit, setEdit] = useState(false)
  const [admin, setAdmin] = useState(false)
  const [created, setCreated] = useState(false)
  const active = rows[table].find(row => row.id === selected)!
  const columns = table === 'pages' ? ['Titre', 'Contenu'] : table === 'users' ? ['Compte fictif', 'Rôle'] : ['Clé', 'Valeur']

  function choose(id: number) {
    setSelected(id)
    if (table === 'pages') setPreview(rows.pages.find(row => row.id === id) ?? null)
  }

  return <>
    <Panel label="Données d’Atelier Campus" icon={<Database size={18} />}>
      <div className="stage">
        <div className="data-flow" aria-label="WordPress lit et écrit dans la base. phpMyAdmin administre la base par un chemin distinct.">
          <div><WPMark /><strong>WordPress</strong></div><span><ArrowLeftRight size={21} /> Lecture / écriture</span>
          <div><Database size={25} /><strong>MariaDB ou MySQL</strong></div><span className="admin-edge"><ArrowRight className="reverse-arrow" size={19} /> Administration</span>
          <div><Settings2 size={24} /><strong>phpMyAdmin</strong></div>
        </div>
        <div className="split split--equal">
          <div className="data-table-area">
            <Segmented label="Vue des données" value={table} options={tableNames} onChange={value => { setTable(value); setSelected(rows[value][0].id); setEdit(false) }} />
            <table><caption className="sr-only">Table illustrative. Les libellés sont simplifiés.</caption><thead><tr><th>ID</th><th>{columns[0]}</th><th>{columns[1]}</th></tr></thead>
              <tbody>{rows[table].map(row => <tr key={row.id} className={selected === row.id ? 'selected-row' : ''}><td>{row.id}</td><td><button className="text-button" aria-pressed={selected === row.id} onClick={() => choose(row.id)}>{row.title}</button></td><td>{row.value}</td></tr>)}</tbody>
            </table>
            <Button aria-expanded={edit} onClick={() => setEdit(!edit)}>{edit ? 'Fermer l’édition' : 'Modifier la valeur de l’enregistrement'}</Button>
            {edit && <form className="field-stack" key={`${table}-${selected}`} onSubmit={event => {
              event.preventDefault()
              const value = String(new FormData(event.currentTarget).get('value')).trim()
              if (!value) return
              const updated = { ...active, value }
              setRows(previous => ({ ...previous, [table]: previous[table].map(row => row.id === selected ? updated : row) }))
              if (table === 'pages') setPreview(updated)
              setEdit(false)
            }}><label>{columns[1]}<textarea aria-label={columns[1]} name="value" defaultValue={active.value} required maxLength={150} /></label><Button type="submit" variant="primary">Enregistrer</Button></form>}
          </div>
          <BrowserFrame><div className="mini-page" aria-live="polite">
            <span>{preview ? 'Enregistrement chargé' : 'Aperçu du site'}</span><strong>{preview?.title ?? 'Atelier Campus'}</strong>
            <p>{preview?.value ?? 'Choisissez Accueil ou À propos pour récupérer le contenu de la page.'}</p>
          </div></BrowserFrame>
        </div>
      </div>
    </Panel>
    <div className="split split--equal spaced">
      <div className="subpanel"><FileImage size={23} /><h3>Un média, deux emplacements</h3><p>Le fichier image est généralement dans <code>wp-content/uploads/</code>. La base enregistre par exemple son chemin, son titre et son texte alternatif.</p><code className="code-line">carnet.webp · Carnet Campus · Carnet bleu nuit</code></div>
      <div className="subpanel"><Settings2 size={23} /><h3>phpMyAdmin · Simulation</h3>
        <p>Console d’administration. Les actions de cette démo sont fictives.</p>
        <div className="button-row"><Button aria-pressed={admin} onClick={() => setAdmin(!admin)}>{admin ? 'Revenir en lecture seule' : 'Autoriser la création fictive'}</Button>
          {admin && !created && <Button variant="primary" onClick={() => setCreated(true)}>Créer atelier_campus</Button>}</div>
        <p role="status">{created ? <>Base <code>atelier_campus</code> créée.</> : admin ? 'Création disponible.' : 'Mode lecture seule.'}</p>
      </div>
    </div>
    <Concepts items={[
      ['MySQL et MariaDB', 'Ce sont deux systèmes de bases de données relationnelles compatibles avec WordPress.', 'Ils conservent les pages, les utilisateurs, les options et des métadonnées.', 'WordPress lit ou écrit les données via PHP, selon les besoins.'],
      ['phpMyAdmin', 'C’est une interface graphique d’administration.', 'Elle permet notamment de créer une base et d’examiner ses tables.', 'Elle se connecte à la base par un chemin distinct de celui des visiteurs.'],
    ]} />
  </>
}

const adminItems = [
  ['Tableau de bord', LayoutDashboard, 'Les raccourcis vers la gestion du site.'],
  ['Articles', FileText, 'Les publications datées, comme les actualités du campus.'],
  ['Pages', ClipboardList, 'Les contenus durables, comme la page d’accueil.'],
  ['Médias', FileImage, 'Les images téléversées et leurs informations.'],
  ['Apparence', Paintbrush, 'Le thème actif et la présentation du site.'],
  ['Extensions', Plug, 'Les fonctionnalités ajoutées au CMS.'],
  ['Réglages', Settings2, 'Les paramètres généraux, comme le nom et la langue du site.'],
] as const
const installChecks = ['Démarrer Apache et MariaDB', 'Placer les fichiers dans la racine web locale', 'Créer la base atelier_campus', 'Configurer la connexion à la base', 'Terminer l’installation']

export function CMS({ page, onPublish, reduced }: { page: PageData; onPublish: (page: PageData) => void; reduced: boolean }) {
  const [area, setArea] = useState<typeof adminItems[number][0]>('Pages')
  const [draft, setDraft] = useState(page.title)
  const [saved, setSaved] = useState(page.title)
  const [message, setMessage] = useState('')
  const [publishCount, setPublishCount] = useState(0)
  const description = adminItems.find(item => item[0] === area)?.[2]
  const validTitle = draft.trim()

  return <>
    <div className="split split--work">
      <Panel label="Administration WordPress" className="wp-admin-panel" icon={<WPMark />}>
        <div className="admin-layout">
          <div className="admin-nav" role="group" aria-label="Zones d’administration">{adminItems.map(([name, Icon]) => <button type="button" key={name} aria-pressed={name === area} onClick={() => setArea(name)}><Icon size={16} /> {name}</button>)}</div>
          <div className="admin-body">
            <h2>{area}</h2><p>{description}</p>
            {area === 'Pages' && <form className="field-stack" onSubmit={event => {
              event.preventDefault()
              if (!validTitle) return
              setSaved(validTitle)
              onPublish({ ...page, title: validTitle })
              setMessage('Page publiée. Le titre est visible côté visiteur.')
              setPublishCount(value => value + 1)
            }}>
              <label>Titre de la page<input value={draft} onChange={event => { setDraft(event.target.value); setMessage('') }} maxLength={85} required /></label>
              <p className="microcopy">Brouillon enregistré · {saved}</p>
              <div className="button-row">
                <Button disabled={!validTitle} onClick={() => { setSaved(validTitle); setMessage('Brouillon enregistré. Le site public garde le dernier titre publié.') }}>Enregistrer</Button>
                <Button variant="primary" type="submit" disabled={!validTitle}>Publier</Button>
              </div>
            </form>}
            {area === 'Médias' && <div className="admin-media"><ProductImage image="carnet" /><span><code>carnet.webp</code></span></div>}
            {area === 'Tableau de bord' && <Button onClick={() => setArea('Pages')}>Ouvrir la page d’accueil</Button>}
            {area === 'Réglages' && <p><strong>Nom du site</strong> · Atelier Campus</p>}
            <p className="inline-feedback" role="status">{message}</p>
          </div>
        </div>
      </Panel>
      <Panel label="Vue visiteur" icon={<LayoutDashboard size={18} />}>
        <div className="stage">
          <BrowserFrame><motion.div key={publishCount} className="mini-page published-page" initial={publishCount && !reduced ? { backgroundColor: '#dcedfa' } : false} animate={{ backgroundColor: '#f6f9fc' }} transition={{ duration: reduced ? 0 : .55 }}>
            <span>Atelier Campus · Accueil</span><strong>{page.title}</strong><p>{page.body}</p>
          </motion.div></BrowserFrame>
          <p className="microcopy">Le contenu est publié depuis le CMS. Les médias restent des fichiers et le thème applique la présentation.</p>
        </div>
      </Panel>
    </div>
    <div className="subpanel spaced"><h3><FolderOpen size={21} /> Installation locale</h3>
      <ol className="compact-steps">{installChecks.map(item => <li key={item}>{item}</li>)}</ol>
      <p>Exemple de racine web sous Windows avec XAMPP <code>C:\xampp\htdocs\atelier-campus\</code>. Le chemin varie selon le système et la configuration.</p>
    </div>
    <Concepts items={[
      ['WordPress', 'C’est un CMS libre, une application PHP de gestion de contenu.', 'Il aide à créer, organiser et publier des pages, des articles et des médias.', 'Il s’appuie sur le serveur web, PHP et la base, et charge le thème et les extensions.'],
    ]} />
  </>
}

const themeOptions = [['classic', 'Thème classique'], ['astra', 'Astra']] as const
type Theme = typeof themeOptions[number][0]

export function ThemeChapter({ page, reduced }: { page: PageData; reduced: boolean }) {
  const [theme, setTheme] = useState<Theme>('classic')
  const [anatomy, setAnatomy] = useState(false)
  return <>
    <Panel label="Comparateur de thèmes" icon={<Layers3 size={18} />}>
      <div className="stage">
        <div className="toolbar">
          <Segmented label="Thème actif" value={theme} options={themeOptions} onChange={setTheme} />
          <Button aria-pressed={anatomy} onClick={() => setAnatomy(!anatomy)}>{anatomy ? 'Masquer les zones' : 'Repérer les zones'}</Button>
        </div>
        <div className="split split--equal">
          {themeOptions.map(([id, name]) => <div key={id}>
            <div className="comparison-label"><strong>{name}</strong>{theme === id ? <span><Check size={15} /> Actif</span> : <span>Aperçu</span>}</div>
            <BrowserFrame className={theme === id ? 'theme-active' : ''}>
              <motion.div key={theme === id ? 'active' : 'preview'} className={`theme-preview theme-${id} ${anatomy ? 'with-anatomy' : ''}`} initial={reduced ? false : { y: 3 }} animate={{ y: 0 }} transition={{ duration: reduced ? 0 : .28 }}>
                <div className="theme-header">{anatomy && <small>En-tête</small>}<strong>Atelier Campus</strong><span>Accueil</span></div>
                <div className="theme-content">{anatomy && <small>Zone de contenu</small>}<div><h3>{page.title}</h3><p>{page.body}</p></div><ProductImage image="carnet" /></div>
                <div className="theme-footer">{anatomy && <small>Pied de page</small>}Atelier Campus · Papeterie</div>
              </motion.div>
            </BrowserFrame>
          </div>)}
        </div>
        <p className="microcopy" role="status">{theme === 'astra' ? 'Astra est le thème actif.' : 'Le thème classique est actif.'} WordPress applique un seul thème à la fois. Les deux aperçus utilisent le même titre, le même texte et le même média.</p>
      </div>
    </Panel>
    <Concepts items={[
      ['Thème WordPress', 'Il définit la présentation globale, les modèles et les styles.', 'Il donne une structure et une cohérence visuelle au site.', 'WordPress l’utilise au moment de rendre les pages.'],
      ['Astra', 'C’est un thème WordPress parmi d’autres.', 'Il propose des réglages globaux de style et peut être utilisé avec Elementor. Les modèles de démarrage peuvent venir d’une extension distincte.', 'Il s’appuie sur WordPress et compose la présentation autour du contenu.'],
    ]} />
  </>
}
