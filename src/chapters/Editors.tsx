import { useRef, useState } from 'react'
import { ArrowDown, ArrowUp, Image as ImageIcon, LayoutGrid, MousePointer2, PanelsTopLeft, Plus, RectangleHorizontal, Text, Trash2, Type } from 'lucide-react'
import { BrowserFrame, Button, Concepts, Panel, Segmented } from '../components/UI'
import { ProductImage } from '../components/Storefront'
import { imageOptions, type DemoImage } from '../data'
import type { PageData } from '../demo'

const tools = {
  heading: { label: 'Titre', icon: Type, value: 'Nouveau titre' },
  paragraph: { label: 'Paragraphe', icon: Text, value: 'Votre texte ici.' },
  section: { label: 'Section', icon: LayoutGrid, value: 'Découvrir la collection' },
  image: { label: 'Image', icon: ImageIcon, value: 'carnet' },
  button: { label: 'Bouton', icon: RectangleHorizontal, value: 'Voir la collection' },
}
type Kind = keyof typeof tools
type Style = 'default' | 'ink' | 'blue' | 'violet'
type Block = { id: number; kind: Kind; value: string; style: Style; alignment: 'left' | 'center' | 'right' }
type Editor = 'blocks' | 'elementor'
const editorOptions = [['blocks', 'Gutenberg'], ['elementor', 'Elementor']] as const

const styleOptions = [['default', 'Par défaut'], ['ink', 'Encre'], ['blue', 'Bleu'], ['violet', 'Violet']] as const
const makeBlock = (id: number, kind: Kind, value: string): Block => ({ id, kind, value, style: 'default', alignment: 'left' })

export function Editors({ page }: { page: PageData }) {
  const [mode, setMode] = useState<Editor>('blocks')
  const [documents, setDocuments] = useState<Record<Editor, Block[]>>(() => ({
    blocks: [makeBlock(1, 'heading', page.title), makeBlock(2, 'paragraph', page.body)],
    elementor: [makeBlock(1, 'heading', page.title), makeBlock(2, 'paragraph', page.body)],
  }))
  const [selected, setSelected] = useState<Record<Editor, number | null>>({ blocks: 1, elementor: 1 })
  const [feedback, setFeedback] = useState('')
  const nextId = useRef(3)
  const items = documents[mode]
  const currentIndex = items.findIndex(item => item.id === selected[mode])
  const current = items[currentIndex]
  const elementor = mode === 'elementor'
  const available: Kind[] = elementor ? ['section', 'heading', 'paragraph', 'image', 'button'] : ['heading', 'paragraph']

  function replace(blocks: Block[]) {
    setDocuments(previous => ({ ...previous, [mode]: blocks }))
  }
  function choose(id: number | null) {
    setSelected(previous => ({ ...previous, [mode]: id }))
  }
  function add(kind: Kind) {
    const block = makeBlock(nextId.current++, kind, tools[kind].value)
    replace([...items, block])
    choose(block.id)
    setFeedback(`${tools[kind].label} ajouté à la page.`)
  }
  function edit(changes: Partial<Block>) {
    replace(items.map(item => item.id === current.id ? { ...item, ...changes } : item))
  }
  function move(offset: number) {
    const target = currentIndex + offset
    if (target < 0 || target >= items.length) return
    const next = [...items]
    next.splice(currentIndex, 1)
    next.splice(target, 0, current)
    replace(next)
    setFeedback(`${tools[current.kind].label} déplacé en position ${target + 1}.`)
  }
  function remove() {
    const next = items.filter(item => item.id !== current.id)
    replace(next)
    choose(next[Math.min(currentIndex, next.length - 1)]?.id ?? null)
    setFeedback(`${tools[current.kind].label} retiré de la page.`)
  }

  return <>
    <div className="editor-switch">
      <Segmented label="Éditeur à simuler" value={mode} options={editorOptions} onChange={value => { setMode(value); setFeedback('') }} />
      <span className="small-label">{elementor ? 'Extension facultative' : 'Éditeur intégré à WordPress'}</span>
    </div>
    <Panel label={elementor ? 'Elementor · Éditeur visuel' : 'Gutenberg · Éditeur de blocs'} className={elementor ? 'editor-panel is-elementor' : 'editor-panel'} icon={<PanelsTopLeft size={18} />}>
      <div className="editor-layout">
        <div className="editor-tools">
          <h2>{elementor ? 'Éléments' : 'Blocs'}</h2>
          <div className="editor-palette" role="group" aria-label={elementor ? 'Insérer un élément' : 'Insérer un bloc'}>
            {available.map(kind => {
              const Icon = tools[kind].icon
              return <Button key={kind} onClick={() => add(kind)} aria-label={`Ajouter un élément ${tools[kind].label.toLowerCase()}`}><Icon size={19} /><span>{tools[kind].label}</span><Plus size={13} /></Button>
            })}
          </div>
          {current && <div className="editor-inspector">
            <h3><MousePointer2 size={15} /> {tools[current.kind].label} sélectionné</h3>
            {current.kind === 'image' ? <label>Fichier image<select aria-label="Fichier image" value={current.value} onChange={event => edit({ value: event.target.value })}>
              {Object.entries(imageOptions).map(([id, label]) => <option key={id} value={id}>{label}</option>)}</select></label> :
              <label>{current.kind === 'button' ? 'Libellé du bouton' : 'Texte de l’élément'}<textarea rows={2} maxLength={160} value={current.value} onChange={event => edit({ value: event.target.value })} /></label>}
            {elementor && <div className="editor-style">
              <label>Style<select aria-label="Style" value={current.style} onChange={event => edit({ style: event.target.value as Style })}>{styleOptions.map(([value, label]) => <option value={value} key={value}>{label}</option>)}</select></label>
              <label>Alignement<select aria-label="Alignement" value={current.alignment} onChange={event => edit({ alignment: event.target.value as Block['alignment'] })}><option value="left">Gauche</option><option value="center">Centre</option><option value="right">Droite</option></select></label>
            </div>}
            <div className="button-row">
              <Button className="icon-button" aria-label="Monter l’élément" title="Monter l’élément" onClick={() => move(-1)} disabled={currentIndex === 0}><ArrowUp size={16} /></Button>
              <Button className="icon-button" aria-label="Descendre l’élément" title="Descendre l’élément" onClick={() => move(1)} disabled={currentIndex === items.length - 1}><ArrowDown size={16} /></Button>
              <Button className="icon-button" aria-label="Retirer l’élément" title="Retirer l’élément" onClick={remove}><Trash2 size={16} /></Button>
            </div>
          </div>}
        </div>
        <div className="editor-canvas">
          <div className="comparison-label"><strong>Aperçu de la page</strong><span>Mise à jour en direct</span></div>
          <BrowserFrame><div className="canvas-page">
            <span className="canvas-brand">Atelier Campus</span>
            {items.length === 0 && <p>Ajoutez un élément pour composer la page.</p>}
            {items.map((block, index) => {
              const text = block.value.trim() || 'Texte vide';
              return <button type="button" key={block.id} className={`canvas-block canvas-${block.kind} canvas-style-${block.style}`} aria-pressed={current?.id === block.id} aria-label={`Sélectionner ${tools[block.kind].label.toLowerCase()} ${index + 1}`} onClick={() => choose(block.id)} style={{ textAlign: block.alignment }}>
                {block.kind === 'image' ? <ProductImage image={block.value as DemoImage} /> : <span>{text}</span>}
              </button>
            })}
          </div></BrowserFrame>
          <p role="status" className="microcopy">{feedback}</p>
        </div>
      </div>
    </Panel>
    <div className="note-box"><PanelsTopLeft size={22} /><div><strong>Deux brouillons de la même page</strong>
      <p>Les vrais éditeurs stockent et rendent leurs mises en page différemment. Avant de changer d’éditeur sur une page existante, testez sur une copie.</p></div></div>
    <Concepts items={[
      ['Gutenberg', 'C’est l’éditeur de blocs intégré à WordPress.', 'Il permet de composer une page avec des blocs de contenu.', 'WordPress enregistre les blocs et les affiche dans le thème actif.'],
      ['Elementor', 'C’est une extension facultative qui propose un éditeur visuel.', 'Sa version gratuite propose des outils de mise en page. Certaines fonctions avancées de Theme Builder peuvent demander Elementor Pro.', 'Il fonctionne dans WordPress avec le thème actif, par exemple Astra.'],
    ]} />
  </>
}
