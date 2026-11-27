import { useEffect, useState } from 'react'
import { ChevronLeft, ChevronRight, CircleHelp, GitBranch, List, Network, Pause, Play, RotateCcw, Terminal } from 'lucide-react'
import { ArchitectureGraph } from '../diagrams/ArchitectureGraph'
import { edgeIds, edges, nodeIds, nodes, scenarios, stages, type NodeId } from '../diagrams/architectureModel'
import { Button, Panel, Segmented } from '../components/UI'
import { installation } from '../data'

const modes = [['flow', 'Suivre la requête'], ['scenario', 'Que se passe-t-il si… ?']] as const
type Mode = typeof modes[number][0]

export function Architecture({ active, reduced }: { active: boolean; reduced: boolean }) {
  const [mode, setMode] = useState<Mode>('flow')
  const [step, setStep] = useState(0)
  const [playback, setPlayback] = useState<'manual' | 'playing' | 'paused'>('manual')
  const [run, setRun] = useState(0)
  const [speed, setSpeed] = useState(1)
  const [node, setNode] = useState<NodeId>('browser')
  const [scenarioId, setScenarioId] = useState('apache')
  const [list, setList] = useState(false)
  const [compact, setCompact] = useState(() => window.matchMedia('(max-width: 650px)').matches)
  const stage = stages[step]
  const scenario = scenarios.find(item => item.id === scenarioId)!
  const component = nodes[node]
  const inFlow = mode === 'flow'
  const atEnd = step === stages.length - 1

  useEffect(() => {
    const media = window.matchMedia('(max-width: 650px)')
    const sync = () => setCompact(media.matches)
    media.addEventListener('change', sync)
    return () => media.removeEventListener('change', sync)
  }, [])

  const playing = playback === 'playing' && active && !reduced
  useEffect(() => {
    if (!active || reduced) setPlayback(previous => previous === 'playing' ? 'paused' : previous)
  }, [active, reduced])

  useEffect(() => {
    if (!inFlow || !playing) return
    const timer = window.setTimeout(() => {
      if (atEnd) setPlayback('manual')
      else {
        setStep(step + 1)
        setRun(value => value + 1)
      }
    }, 3800 / speed)
    return () => window.clearTimeout(timer)
  }, [atEnd, inFlow, playing, speed, step, run])

  function goTo(next: number) {
    setPlayback('manual')
    setStep(next)
    setRun(run + 1)
  }

  return <>
    <Panel label="Laboratoire de requêtes" className="architecture-panel" icon={<Network size={18} />}>
      <div className="stage arch-stage">
        <div className="toolbar arch-toolbar">
          <Segmented label="Mode d’exploration" value={mode} options={modes} onChange={value => { setMode(value); setPlayback('manual'); if (value === 'scenario') setNode(scenario.node) }} />
          <Button variant="quiet" aria-pressed={list} onClick={() => setList(!list)}>{list ? <Network size={17} /> : <List size={17} />}{list ? 'Voir le schéma' : 'Vue en liste'}</Button>
        </div>
        {inFlow ? <>
          <div className="architecture-stepper" role="group" aria-label="Étapes de la requête">{stages.map((item, index) => <Button key={item.label} aria-current={index === step ? 'step' : undefined} aria-label={`Étape ${index + 1} · ${item.label}`} onClick={() => goTo(index)}><span>{index + 1}</span><span>{item.label}</span></Button>)}</div>
          <div className="arch-controls">
            <Button disabled={step === 0} onClick={() => goTo(step - 1)}><ChevronLeft size={17} /> Précédent</Button>
            <Button variant="primary" disabled={atEnd} onClick={() => goTo(step + 1)}>Suivant <ChevronRight size={17} /></Button>
            <Button onClick={() => { setStep(0); setRun(run + 1); setPlayback(reduced ? 'manual' : 'playing') }}><RotateCcw size={16} /> Rejouer</Button>
            <Button disabled={reduced} aria-pressed={playing} onClick={() => {
              if (playing) { setPlayback('paused'); return }
              if (atEnd && playback !== 'paused') setStep(0)
              if (playback !== 'paused') setRun(run + 1)
              setPlayback('playing')
            }}>{playing ? <Pause size={16} /> : <Play size={16} />}{playing ? 'Pause' : 'Lecture'}</Button>
            <label className="speed-control">Vitesse<select aria-label="Vitesse" value={speed} disabled={reduced} onChange={event => { setSpeed(Number(event.target.value)); setRun(run + 1) }}><option value={1}>1×</option><option value={0.5}>0,5×</option></select></label>
          </div>
        </> : <div className="scenario-control">
          <label>Scénario<select aria-label="Scénario" value={scenarioId} onChange={event => { const next = scenarios.find(item => item.id === event.target.value)!; setScenarioId(next.id); setNode(next.node) }}>
            {scenarios.map(item => <option key={item.id} value={item.id}>{item.label}</option>)}
          </select></label>
        </div>}
        <div className="arch-body">
          <div className="arch-readout" aria-live="polite">
            <span className="small-label">{inFlow ? `Étape ${step + 1} sur ${stages.length}` : 'Conséquence sur le site'}</span>
            <h2>{inFlow ? stage.headline : scenario.label}</h2>
            <p>{inFlow ? stage.detail : scenario.detail}</p>
          </div>
          <div className="arch-map">
            {list ? <div className="arch-list">
              <h3>Composants du système</h3>
              <p>Dans XAMPP, WordPress est l’application hébergée. Apache, PHP et MariaDB font partie de l’environnement.</p>
              <div role="group" aria-label="Composants de l’architecture">{nodeIds.map(key => <Button key={key} aria-pressed={node === key} onClick={() => setNode(key)}>{nodes[key].label}<small>{nodes[key].group}{(inFlow && stage.nodes.includes(key)) ? ' · Étape active' : !inFlow && scenario.node === key ? ' · Composant modifié' : ''}</small></Button>)}</div>
            </div> :
              <ArchitectureGraph key={`${compact}-${run}`} activeNodes={inFlow ? stage.nodes : undefined} activeEdges={inFlow ? stage.edges : undefined} selected={node} interrupted={inFlow ? undefined : scenario.node}
                onSelect={setNode} packet={active && !reduced && inFlow} paused={playback === 'paused'} speed={speed} compact={compact} />}
          </div>
          <div className="arch-inspector" aria-live="polite">
            <div><CircleHelp size={17} /><span className="small-label">{component.group}</span></div>
            <h3>{component.label}</h3><p>{component.detail}</p>
          </div>
        </div>
        <div className="arch-footnote"><span><i className="legend-active" /> Échange de l’étape</span><span><i className="legend-admin" /> Accès d’administration</span><span>Contour pointillé · composant sélectionné</span><span>Liaisons sans flèche · rôle dans WordPress</span></div>
        {inFlow && reduced && <p className="microcopy arch-motion-note">Animations réduites. Utilisez les étapes ou les boutons Précédent et Suivant.</p>}
        {inFlow && <details className="disclosure"><summary><Terminal size={17} /> Trace de données</summary><p>Exemples pédagogiques simplifiés</p><ul className="trace-list">{stage.trace.map(line => <li key={line}><code>{line}</code></li>)}</ul></details>}
        <details className="disclosure"><summary><GitBranch size={17} /> Connexions et étapes en texte</summary>
          <h3>Les connexions</h3><ul>{edgeIds.map(key => <li key={key}>{edges[key].relation}</li>)}</ul>
          <h3>Le trajet d’une page</h3><ol>{stages.map(item => <li key={item.label}><strong>{item.headline}.</strong> {item.detail}</li>)}</ol>
        </details>
      </div>
    </Panel>
    <p className="note-box"><Network size={20} /> Selon sa configuration, un cache peut répondre avec un contenu déjà préparé, ce qui raccourcit le trajet.</p>
    <Panel label="Installer et créer le site" icon={<GitBranch size={18} />} action={<span className="small-label">Parcours proposé</span>}>
      <div className="stage"><p>Ces étapes servent à préparer le site. Le schéma précédent explique les échanges une fois le site en service.</p>
        <ol className="timeline">{installation.map((item, index) => <li key={item}><span>{index + 1}</span>{item}</li>)}</ol>
      </div>
    </Panel>
  </>
}
