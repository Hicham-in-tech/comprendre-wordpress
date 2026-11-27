import { type ComponentProps, type ReactNode } from 'react'
import { ArrowUpRight, BookOpen, CircleHelp, Lightbulb, Lock, PanelsTopLeft } from 'lucide-react'

export function WPMark({ className = '' }: { className?: string }) {
  return <img className={`wp-mark ${className}`} src="/assets/wordpress.svg" width="32" height="32" alt="" />
}

export function Button({ className = '', variant = 'secondary', ...props }: ComponentProps<'button'> & { variant?: 'primary' | 'secondary' | 'quiet' }) {
  return <button type="button" className={`button button--${variant} ${className}`} {...props} />
}

export function Badge({ children = 'Simulation' }: { children?: ReactNode }) {
  return <span className="badge">{children}</span>
}

export function Panel({ label, icon, children, className = '', action }: { label: string; icon?: ReactNode; children: ReactNode; className?: string; action?: ReactNode }) {
  return <section className={`panel ${className}`} aria-label={label}>
    <div className="panel-bar"><span>{icon}{label}</span>{action ?? <Badge />}</div>
    {children}
  </section>
}

export function BrowserFrame({ children, url = 'localhost/atelier-campus/', secure = false, className = '' }: { children: ReactNode; url?: string; secure?: boolean; className?: string }) {
  return <div className={`browser ${className}`}>
    <div className="browser-bar"><span className="window-dots" aria-hidden="true"><i /><i /><i /></span>
      <span className="browser-url">{secure ? <Lock size={12} /> : <PanelsTopLeft size={13} />}<span>{url}</span></span>
      <span className="browser-spacer" aria-hidden="true" />
    </div>
    {children}
  </div>
}

export function Segmented<T extends string>({ label, value, options, onChange }: { label: string; value: T; options: ReadonlyArray<readonly [T, string]>; onChange: (value: T) => void }) {
  return <div className="segmented" role="group" aria-label={label}>
    {options.map(([id, text]) => <Button key={id} aria-pressed={id === value} onClick={() => onChange(id)}>{text}</Button>)}
  </div>
}

export function Takeaway({ children }: { children: ReactNode }) {
  return <div className="takeaway"><Lightbulb size={22} aria-hidden="true"/><div><strong>À retenir</strong><p>{children}</p></div></div>
}

export function TeacherNote({ children }: { children: ReactNode }) {
  return <details className="disclosure"><summary><CircleHelp size={18} aria-hidden="true" /> Note pédagogique</summary><p>{children}</p></details>
}

export function SourceLinks({ links }: { links: ReadonlyArray<readonly [string, string]> }) {
  return <div className="source-links"><BookOpen size={16} aria-hidden="true" /><span>Sources officielles</span>{links.map(([label, url]) =>
    <a key={url} href={url} target="_blank" rel="noopener noreferrer" aria-label={`${label} (nouvel onglet)`}>{label}<ArrowUpRight size={13} aria-hidden="true" /></a>,
  )}</div>
}

export function Concepts({ items }: { items: Array<[string, string, string, string]> }) {
  return <div className="concepts">{items.map(([name, definition, purpose, communicates]) =>
    <details className="disclosure" key={name}><summary>{name}</summary>
      <dl><dt>Qu’est-ce que c’est ?</dt><dd>{definition}</dd>
        <dt>Pourquoi l’utiliser ?</dt><dd>{purpose}</dd>
        <dt>Avec quoi communique-t-il ?</dt><dd>{communicates}</dd></dl>
    </details>,
  )}</div>
}
