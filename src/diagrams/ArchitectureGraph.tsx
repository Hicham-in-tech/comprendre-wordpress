import { useId, useLayoutEffect, useRef } from 'react'
import { edgeIds, edges, nodeIds, nodes, type EdgeId, type NodeId } from './architectureModel'

type Geometry = readonly [number, number, number, number]
const wide: Record<NodeId, Geometry> = {
  browser: [15, 128, 152, 60], server: [192, 128, 146, 60], wordpress: [386, 128, 192, 60], database: [647, 128, 193, 60],
  theme: [192, 255, 125, 54], editor: [329, 255, 146, 54], store: [487, 255, 163, 54], files: [662, 255, 178, 54],
  admin: [647, 357, 193, 55],
}
const narrow: Record<NodeId, Geometry> = {
  browser: [77, 13, 174, 52], server: [77, 132, 174, 52], wordpress: [77, 221, 174, 52], database: [77, 311, 174, 52],
  theme: [17, 435, 142, 49], editor: [169, 435, 142, 49], store: [17, 520, 142, 49], files: [169, 520, 142, 49],
  admin: [77, 618, 174, 51],
}
type EdgeGeometry = readonly [string, number?, number?]
const wideEdges: Record<EdgeId, EdgeGeometry> = {
  http: ['M167 145H190', 178, 117], html: ['M192 170H169', 180, 202],
  php: ['M338 145H384', 362, 117], output: ['M386 170H341', 362, 202],
  query: ['M578 145H645', 614, 117], rows: ['M647 170H580', 612, 202],
  theme: ['M482 188V227H255V253'], editor: ['M482 188V234H402V253'], store: ['M482 188V237H568V253'], files: ['M482 188V230H751V253'],
  admin: ['M840 385H868V156H842', 758, 346],
}
const narrowEdges: Record<EdgeId, EdgeGeometry> = {
  http: ['M152 65V130', 130, 96], html: ['M176 132V67', 200, 96],
  php: ['M152 184V219', 128, 209], output: ['M176 221V186', 202, 209],
  query: ['M152 273V309', 126, 298], rows: ['M176 311V275', 211, 298],
  theme: ['M77 248H46V413H88V433'], editor: ['M251 248H277V413H240V433'],
  store: ['M77 248H10V500H88V518'], files: ['M251 248H318V500H240V518'],
  admin: ['M251 643H326V337H253', 164, 604],
}
type GraphProps = {
  activeNodes?: NodeId[]; activeEdges?: EdgeId[]; selected?: NodeId; interrupted?: NodeId; onSelect?: (id: NodeId) => void
  packet?: boolean; paused?: boolean; speed?: number; compact?: boolean
}

export function ArchitectureGraph({ activeNodes, activeEdges, selected, interrupted, onSelect, packet = false, paused = false, speed = 1, compact = false }: GraphProps) {
  const id = useId()
  const svg = useRef<SVGSVGElement>(null)
  useLayoutEffect(() => {
    if (paused) svg.current?.pauseAnimations?.()
    else svg.current?.unpauseAnimations?.()
  }, [paused])

  const interactive = Boolean(onSelect)
  const arrow = id + '-arrow'
  const arrowActive = id + '-arrow-active'
  const grid = id + '-grid'
  const geometry = compact ? narrow : wide
  const edgeGeometry = compact ? narrowEdges : wideEdges
  const width = compact ? 332 : 886
  const height = compact ? 682 : 430
  const directed = ['http', 'html', 'php', 'output', 'query', 'rows', 'admin']
  const packets = activeEdges?.filter(key => directed.includes(key) || key === 'store' && activeEdges.includes('http')) ?? []

  return <svg ref={svg} viewBox={`0 0 ${width} ${height}`} className={`arch-svg ${compact ? 'arch-svg--compact' : ''}`} role={interactive ? 'group' : 'img'} aria-labelledby={id + '-title'} aria-describedby={id + '-desc'}>
    <title id={id + '-title'}>Architecture locale d’Atelier Campus</title>
    <desc id={id + '-desc'}>Le navigateur échange avec Apache, puis PHP exécute WordPress. WordPress communique avec la base et utilise le thème, les extensions et les fichiers. phpMyAdmin suit un chemin d’administration distinct.</desc>
    <defs>
      <pattern id={grid} width="15" height="15" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r=".8" fill="#b9cddc" /></pattern>
      <marker id={arrow} viewBox="0 0 7 7" refX="6" refY="3.5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L7 3.5 0 7Z" fill="#647e95" /></marker>
      <marker id={arrowActive} viewBox="0 0 7 7" refX="6" refY="3.5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L7 3.5 0 7Z" fill="#2271b1" /></marker>
    </defs>
    <rect width={width} height={height} rx="9" fill="#f4f8fc" />
    <rect width={width} height={height} rx="9" fill={`url(#${grid})`} opacity=".75" />
    <rect x={compact ? 5 : 179} y={compact ? 105 : 55} width={compact ? 322 : 673} height={compact ? 476 : 273} rx="11" fill="#fcfdfe" fillOpacity=".85" stroke="#b37e58" strokeDasharray="6 5" />
    <text x={compact ? 15 : 194} y={compact ? 122 : 76} className="arch-boundary">{compact ? 'XAMPP · LOCAL' : 'XAMPP · ENVIRONNEMENT LOCAL'}</text>
    {!compact && <text x="194" y="97" className="arch-note">Apache, PHP et MariaDB sont fournis. WordPress est installé dans cet environnement.</text>}
    {edgeIds.map(key => {
      const [path, x, y] = edgeGeometry[key]
      const hot = activeEdges?.includes(key)
      const stopped = interrupted !== undefined && (edges[key].from === interrupted || edges[key].to === interrupted)
      const muted = activeEdges && !hot
      return <g key={key} aria-hidden="true">
        <path d={path} className={`arch-edge ${hot ? 'arch-edge--hot' : ''} ${stopped ? 'arch-edge--off' : ''} ${key === 'admin' ? 'arch-edge--admin' : ''}`}
          markerEnd={directed.includes(key) ? `url(#${hot ? arrowActive : arrow})` : undefined} />
        {x !== undefined && <text x={x} y={y} textAnchor="middle" className={`arch-edge-label ${muted ? '' : 'arch-edge-label--hot'}`}>{edges[key].label}</text>}
      </g>
    })}
    {nodeIds.map(key => {
      const { label, role, icon: Icon, tone } = nodes[key]
      const [x, y, w, h] = geometry[key]
      const hot = !activeNodes || activeNodes.includes(key)
      const isSelected = key === selected
      const off = key === interrupted
      const iconSize = compact ? 18 : 22
      return <g key={key} transform={`translate(${x} ${y})`} className={`arch-node arch-node--${key} arch-tone-${tone} ${hot ? 'arch-node--hot' : ''} ${isSelected ? 'arch-node--selected' : ''} ${off ? 'arch-node--off' : ''}`}
        role={interactive ? 'button' : undefined} tabIndex={interactive ? 0 : undefined} aria-label={interactive ? label + ', ' + (off ? 'indisponible ou remplacé' : role) : undefined} aria-pressed={interactive ? isSelected : undefined}
        onClick={interactive ? () => onSelect?.(key) : undefined}
        onKeyDown={interactive ? event => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); onSelect?.(key) } } : undefined}>
        <rect className="arch-node-body" width={w} height={h} rx="7" />
        <rect className="arch-icon-bg" x="9" y={(h - 30) / 2} width="30" height="30" rx="6" />
        {key === 'wordpress' ? <image href="/assets/wordpress.svg" x="11" y={(h - 26) / 2} width="26" height="26" /> :
          <Icon x={24 - iconSize / 2} y={(h - iconSize) / 2} size={iconSize} className="arch-icon" />}
        <text x={compact ? 45 : 47} y={h / 2 - 3} className="arch-node-title">{label}</text>
        <text x={compact ? 45 : 47} y={h / 2 + 14} className="arch-node-role">{off ? 'Modifié' : role}</text>
      </g>
    })}
    {packet && packets.map((edge, index) => <circle key={edge} r="5.5" fill="#2271b1" stroke="white" strokeWidth="1.7" opacity="0" aria-hidden="true">
      <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.12;.85;1" dur={`${1 / speed}s`} begin={`${index * .63 / speed}s`} />
      <animateMotion path={edgeGeometry[edge][0]} dur={`${1 / speed}s`} begin={`${index * .63 / speed}s`} />
    </circle>)}
  </svg>
}
