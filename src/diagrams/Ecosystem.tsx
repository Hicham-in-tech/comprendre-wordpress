import { useId } from 'react'
import { CodeXml, Database, Layers3, LayoutGrid, Monitor, Server, ShoppingBag } from 'lucide-react'

const addons = [
  { name: 'Astra', role: 'Thème', icon: Layers3, x: 47, ink: '#6845a4', paper: '#f2edfb', border: '#ddcff0' },
  { name: 'Elementor', role: 'Éditeur visuel', icon: LayoutGrid, x: 207, ink: '#9a3d65', paper: '#fbeef4', border: '#ecd0de' },
  { name: 'WooCommerce', role: 'E-commerce', icon: ShoppingBag, x: 367, ink: '#623991', paper: '#f3edfa', border: '#dfd0ed' },
]

export function Ecosystem() {
  const id = useId()
  const arrowId = `${id}-arrow`
  const gridId = `${id}-grid`
  return <svg className="ecosystem" viewBox="0 0 548 432" role="img" aria-labelledby={`${id}-title ${id}-desc`}>
    <title id={`${id}-title`}>Vue d’ensemble de l’écosystème WordPress</title>
    <desc id={`${id}-desc`}>Le navigateur contacte Apache. PHP exécute l’application WordPress hébergée en local. WordPress échange avec MariaDB et utilise un thème et des extensions pour produire le site Atelier Campus.</desc>
    <defs>
      <pattern id={gridId} width="16" height="16" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r=".8" fill="#b8cfdf" /></pattern>
      <marker id={arrowId} viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="m1 1 4 3-4 3" fill="none" stroke="#6287a6" strokeWidth="1.3" /></marker>
    </defs>
    <rect x="0" y="0" width="548" height="432" fill={`url(#${gridId})`} opacity=".78" />
    <rect x="28" y="103" width="492" height="244" rx="13" fill="#f6faff" fillOpacity=".72" stroke="#c99162" strokeDasharray="5 5" />
    <rect x="47" y="114" width="223" height="21" rx="4" fill="#fcf1e5" />
    <text x="58" y="129" className="ecosystem-label" fill="#8f4d23">XAMPP · ENVIRONNEMENT LOCAL</text>
    <path d="M274 78v65M274 187v26M298 242h43M172 269v12h-52v12M172 281h268v12M280 281v12M274 347v19" className="ecosystem-line" />
    <path d="M274 80v61M274 188v24M300 242h38M274 348v16" className="ecosystem-line" markerEnd={`url(#${arrowId})`} />
    <path d="M339 242h-38" className="ecosystem-line" markerEnd={`url(#${arrowId})`} />

    <g transform="translate(168 20)">
      <rect className="svg-paper" width="212" height="58" rx="8" />
      <rect x="13" y="12" width="34" height="34" rx="6" fill="#eaf2f9" />
      <Monitor x="21" y="20" size={18} color="#315e81" />
      <text x="58" y="25" className="ecosystem-name">Navigateur</text><text x="58" y="43" className="ecosystem-role">Client · localhost</text>
    </g>
    <g transform="translate(168 144)">
      <rect width="212" height="43" rx="7" fill="#fff8f0" stroke="#e0ba99" />
      <Server x="14" y="12" size={19} color="#a65b24" />
      <text x="44" y="27" className="ecosystem-name" fill="#78451e">Apache + PHP</text>
      <CodeXml x="175" y="12" size={19} color="#a65b24" />
    </g>
    <g transform="translate(47 214)">
      <rect width="251" height="55" rx="8" fill="#e9f3fc" stroke="#85b0d4" />
      <circle cx="29" cy="27.5" r="16" fill="#2271b1" /><image href="/assets/wordpress.svg" x="17" y="15.5" width="24" height="24" className="svg-wp" />
      <text x="54" y="24" className="ecosystem-name">WordPress</text><text x="54" y="42" className="ecosystem-role">Application hébergée · CMS</text>
    </g>
    <g transform="translate(342 214)">
      <rect width="159" height="55" rx="8" fill="#e9f6f5" stroke="#a7cece" />
      <Database x="12" y="16" size={24} color="#24666e" />
      <text x="46" y="24" className="ecosystem-name">MariaDB</text><text x="46" y="42" className="ecosystem-role">Base de données</text>
    </g>
    {addons.map(({ name, role, icon: Icon, x, ink, paper, border }) => <g key={name} transform={`translate(${x} 293)`}>
      <rect width="145" height="39" rx="6" fill={paper} stroke={border} />
      <Icon x="11" y="11" size={17} color={ink} />
      <text x="36" y="16" className="ecosystem-addon" fill={ink}>{name}</text>
      <text x="36" y="30" className="ecosystem-role">{role}</text>
    </g>)}
    <g transform="translate(147 367)">
      <rect width="254" height="50" rx="8" fill="#162f46" />
      <circle cx="24" cy="25" r="12" fill="#294b66" /><Monitor x="17" y="18" size={14} color="#e6f2fc" />
      <text x="46" y="23" className="ecosystem-name" fill="#fff">Atelier Campus</text>
      <text x="46" y="39" className="ecosystem-role ecosystem-role-light">Page affichée dans le navigateur</text>
    </g>
  </svg>
}
