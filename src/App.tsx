import { useEffect, useRef, useState, type ReactNode } from 'react'
import { BookOpen, ChevronLeft, ChevronRight, CircleHelp, Menu, Monitor, PanelLeft, RotateCcw, Waves, X } from 'lucide-react'
import { MotionConfig } from 'motion/react'
import { chapters, initialPage } from './data'
import { initialPlugins, type PluginState } from './demo'
import { Button, SourceLinks, Takeaway, TeacherNote } from './components/UI'
import { Introduction } from './chapters/Introduction'
import { Network, Xampp } from './chapters/Infrastructure'
import { DatabaseChapter, CMS, ThemeChapter } from './chapters/Content'
import { Editors } from './chapters/Editors'
import { Plugins, WooCommerce } from './chapters/Commerce'
import { Architecture } from './chapters/Architecture'
import { Publish, Recap, PrintMemo } from './chapters/Conclusion'

const getChapter = () => Math.max(0, chapters.findIndex(chapter => '#' + chapter.id === window.location.hash))
const motionKey = 'comprendre-wordpress:animations-reduites'

function readMotionPreference() {
  try { return localStorage.getItem(motionKey) === 'true' } catch { return false }
}

function Modal({ title, children, onClose }: { title: string; children: ReactNode; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const element = dialog.current
    element?.showModal()
    return () => element?.close()
  }, [])
  return <dialog ref={dialog} className="dialog" aria-labelledby="dialog-title" onCancel={event => { event.preventDefault(); onClose() }} onClick={event => { if (event.target === event.currentTarget) onClose() }}>
    <div className="dialog-content">
      <div className="dialog-header"><h2 id="dialog-title">{title}</h2><Button variant="quiet" className="icon-button" aria-label="Fermer" onClick={onClose}><X size={20} /></Button></div>
      {children}
    </div>
  </dialog>
}

export function App() {
  const [index, setIndex] = useState(getChapter)
  const [visited, setVisited] = useState(() => new Set([getChapter()]))
  const [reset, setReset] = useState(0)
  const [page, setPage] = useState(initialPage)
  const [plugins, setPlugins] = useState<PluginState>(initialPlugins)
  const [menuOpen, setMenuOpen] = useState(false)
  const [dialog, setDialog] = useState<'help' | 'reset' | null>(null)
  const [presentation, setPresentation] = useState(false)
  const [manualMotion, setManualMotion] = useState(readMotionPreference)
  const [systemMotion, setSystemMotion] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const reduced = manualMotion || systemMotion
  const activeChapter = useRef(index)
  const chapter = chapters[index]
  const progress = (index + 1) / chapters.length * 100

  function selectChapter(target: number) {
    if (activeChapter.current === target) {
      setMenuOpen(false)
      if (document.activeElement instanceof HTMLElement && document.activeElement.closest('.sidebar')) {
        requestAnimationFrame(() => document.getElementById('heading-' + chapters[target].id)?.focus({ preventScroll: true }))
      }
      return
    }
    activeChapter.current = target
    setVisited(previous => new Set([...previous, target]))
    setIndex(target)
    setMenuOpen(false)
    window.scrollTo({ top: 0, behavior: 'instant' })
    requestAnimationFrame(() => document.getElementById('heading-' + chapters[target].id)?.focus({ preventScroll: true }))
  }

  function navigate(target: number) {
    if (target < 0 || target >= chapters.length) return
    if (window.location.hash !== '#' + chapters[target].id) history.pushState(null, '', '#' + chapters[target].id)
    selectChapter(target)
  }

  useEffect(() => {
    const onLocation = () => selectChapter(getChapter())
    window.addEventListener('hashchange', onLocation)
    window.addEventListener('popstate', onLocation)
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    const sync = () => setSystemMotion(media.matches)
    media.addEventListener('change', sync)
    const fullscreen = () => {
      if (!document.fullscreenElement) {
        setPresentation(false)
        setMenuOpen(false)
      }
    }
    document.addEventListener('fullscreenchange', fullscreen)
    return () => {
      window.removeEventListener('hashchange', onLocation)
      window.removeEventListener('popstate', onLocation)
      media.removeEventListener('change', sync)
      document.removeEventListener('fullscreenchange', fullscreen)
    }
  }, [])

  useEffect(() => {
    document.title = index === 0 ? 'Comprendre WordPress · Cours interactif' : chapter.short + ' · Comprendre WordPress'
  }, [chapter, index])

  useEffect(() => {
    if (menuOpen) document.querySelector<HTMLAnchorElement>('.sidebar a[aria-current="step"]')?.focus()
  }, [menuOpen])

  function closeMenu() {
    setMenuOpen(false)
    document.getElementById('chapter-menu')?.focus()
  }

  function toggleMotion() {
    const value = !manualMotion
    setManualMotion(value)
    try { localStorage.setItem(motionKey, String(value)) } catch { /* Optional preference. */ }
  }

  async function togglePresentation() {
    if (presentation) {
      setPresentation(false)
      setMenuOpen(false)
      if (document.fullscreenElement) await document.exitFullscreen().catch(() => undefined)
      return
    }
    setPresentation(true)
    if (document.documentElement.requestFullscreen) await document.documentElement.requestFullscreen().catch(() => undefined)
  }

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.key === 'Escape' && !dialog) {
        if (menuOpen) closeMenu()
        else if (presentation && !document.fullscreenElement) setPresentation(false)
        return
      }
      if (dialog || menuOpen || event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return
      if (event.target instanceof Element && event.target.closest('button, a, input, textarea, select, summary, [contenteditable], [role="button"]')) return
      if (event.key === 'ArrowRight' || event.key === 'PageDown') {
        event.preventDefault()
        navigate(index + 1)
      }
      if (event.key === 'ArrowLeft' || event.key === 'PageUp') {
        event.preventDefault()
        navigate(index - 1)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [index, dialog, menuOpen, presentation])

  function resetCourse() {
    setReset(value => value + 1)
    setPage(initialPage)
    setPlugins(initialPlugins)
    setVisited(new Set([index]))
    setDialog(null)
  }

  const scenes = [
    <Introduction navigate={navigate} reduced={reduced} />,
    <Network active={index === 1} reduced={reduced} />,
    <Xampp />,
    <DatabaseChapter />,
    <CMS page={page} onPublish={setPage} reduced={reduced} />,
    <ThemeChapter page={page} reduced={reduced} />,
    <Editors page={page} />,
    <Plugins plugins={plugins} setPlugins={setPlugins} navigate={navigate} />,
    <WooCommerce enabled={plugins.woo === 'active'} enable={() => setPlugins(previous => ({ ...previous, woo: 'active' }))} page={page} reduced={reduced} />,
    <Architecture active={index === 9} reduced={reduced} />,
    <Publish reduced={reduced} />,
    <Recap />,
  ]

  return <MotionConfig reducedMotion={reduced ? 'always' : 'never'}>
    <div className={`app ${presentation ? 'presentation' : ''}`} data-reduced={reduced}>
      <a className="skip-link" href="#lesson" onClick={event => { event.preventDefault(); document.getElementById('heading-' + chapter.id)?.focus() }}>Aller au chapitre</a>
      <header className="topbar">
        <div className="topbar-brand">
          <Button id="chapter-menu" className="icon-button menu-trigger" variant="quiet" aria-label={menuOpen ? 'Fermer le sommaire' : 'Ouvrir le sommaire'} aria-expanded={menuOpen} aria-controls="course-sidebar" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X size={21} /> : <Menu size={21} />}</Button>
          <a className="wordmark" href="#introduction" onClick={event => { event.preventDefault(); navigate(0) }}><span className="brand-icon"><BookOpen size={20} aria-hidden="true" /></span><span>Comprendre <strong>WordPress</strong></span></a>
        </div>
        <div className="topbar-content">
          <span className="topbar-path"><BookOpen size={16} aria-hidden="true" /> Parcours pédagogique <ChevronRight size={14} aria-hidden="true" /> <strong>{chapter.short}</strong></span>
          <div className="topbar-controls">
            <Button variant="quiet" className="header-action" aria-pressed={reduced} aria-disabled={systemMotion} aria-label="Réduire les animations" title={systemMotion ? 'Le système demande des animations réduites' : 'Réduire les animations'} onClick={() => { if (!systemMotion) toggleMotion() }}><Waves size={18} /><span>Réduire les animations</span></Button>
            <Button className="icon-button help-trigger" variant="quiet" aria-label="Aide et raccourcis" title="Aide et raccourcis" onClick={() => setDialog('help')}><CircleHelp size={19} /></Button>
            <Button className="presentation-trigger" aria-label={presentation ? 'Quitter la présentation' : 'Mode présentation'} onClick={() => { void togglePresentation() }}><Monitor size={18} /><span>{presentation ? 'Quitter la présentation' : 'Mode présentation'}</span></Button>
          </div>
        </div>
      </header>

      {menuOpen && <button type="button" className="sidebar-overlay" tabIndex={-1} aria-label="Fermer le sommaire" onClick={closeMenu} />}
      <aside id="course-sidebar" className={`sidebar ${menuOpen ? 'sidebar-open' : ''}`}>
        <nav aria-label="Chapitres du cours">
          <div className="side-title"><PanelLeft size={16} aria-hidden="true" /> Sommaire du cours</div>
          {['Les bases', 'Construire le site', 'Mettre en pratique'].map((name, group) => <div className="nav-group" key={name}>
            <div className="nav-group-label">{name}</div>
            {chapters.slice(group * 4, group * 4 + 4).map((entry, offset) => {
              const number = group * 4 + offset
              return <a key={entry.id} href={'#' + entry.id} aria-current={number === index ? 'step' : undefined} onClick={event => {
                if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
                event.preventDefault()
                navigate(number)
              }}><span>{String(number + 1).padStart(2, '0')}</span>{entry.short}</a>
            })}
          </div>)}
        </nav>
        <div className="side-bottom">
          <div className="progress-label"><span>Progression du cours</span><strong>{index + 1} / {chapters.length}</strong></div>
          <div className="progress-track" role="progressbar" aria-label="Progression du cours" aria-valuenow={index + 1} aria-valuemin={0} aria-valuemax={chapters.length} aria-valuetext={`Chapitre ${index + 1} sur ${chapters.length}`}><i style={{ width: progress + '%' }} /></div>
        </div>
      </aside>

      <main className="main-content" id="lesson" inert={menuOpen}>
        <div className="lesson-wrap">
          {chapters.map((item, number) => visited.has(number) && <section key={item.id + reset} className="lesson" hidden={index !== number} aria-labelledby={'heading-' + item.id}>
            {number > 0 && <div className="chapter-heading">
              <div className="eyebrow">Chapitre {String(number + 1).padStart(2, '0')} / {chapters.length}</div>
              <h1 id={'heading-' + item.id} tabIndex={-1}>{item.title}</h1>
              <p>{item.description}</p>
            </div>}
            {scenes[number]}
            <Takeaway>{item.takeaway}</Takeaway>
            <TeacherNote>{item.teacher}</TeacherNote>
            <SourceLinks links={item.links} />
          </section>)}
          <nav className="chapter-pagination" aria-label="Navigation entre les chapitres">
            <Button onClick={() => navigate(index - 1)} disabled={index === 0}><ChevronLeft size={17} /> Chapitre précédent</Button>
            {index < chapters.length - 1 ? <Button variant="primary" onClick={() => navigate(index + 1)}>Chapitre suivant <ChevronRight size={17} /></Button> : <Button variant="primary" onClick={() => navigate(0)}>Retour à l’introduction</Button>}
          </nav>
          <footer className="site-footer"><span>Support pédagogique indépendant · Atelier Campus est fictif</span><Button variant="quiet" onClick={() => setDialog('reset')}><RotateCcw size={16} /> Réinitialiser les simulations</Button></footer>
        </div>
      </main>
      <PrintMemo />
      {dialog === 'help' && <Modal title="Aide et raccourcis" onClose={() => setDialog(null)}>
        <p>Utilisez le sommaire ou les boutons de navigation pour passer d’un chapitre à l’autre. Les changements dans les simulations restent disponibles pendant la visite.</p>
        <dl className="shortcut-list">
          <dt><kbd>←</kbd> <kbd>→</kbd> ou <kbd>Page préc.</kbd> <kbd>Page suiv.</kbd></dt><dd>Changer de chapitre si aucun contrôle interactif n’est sélectionné.</dd>
          <dt><kbd>Tab</kbd> <kbd>Entrée</kbd></dt><dd>Accéder aux contrôles et les activer. Espace active aussi la lecture ou la pause lorsque ce bouton est sélectionné.</dd>
          <dt><kbd>Échap</kbd></dt><dd>Fermer une fenêtre, le sommaire sur mobile ou le plein écran.</dd>
        </dl>
        <p>Le mode présentation agrandit les textes. Vous pouvez réduire les animations depuis la barre supérieure.</p>
      </Modal>}
      {dialog === 'reset' && <Modal title="Réinitialiser les simulations ?" onClose={() => setDialog(null)}>
        <p>Les modifications d’Atelier Campus et les réponses du quiz seront effacées.</p>
        <div className="button-row"><Button onClick={() => setDialog(null)}>Annuler</Button><Button variant="primary" onClick={resetCourse}>Réinitialiser</Button></div>
      </Modal>}
    </div>
  </MotionConfig>
}
