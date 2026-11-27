import { type Dispatch, type SetStateAction, useRef, useState } from 'react'
import { motion } from 'motion/react'
import { ArrowRight, BadgeCheck, Box, CircleCheck, ClipboardList, Mail, Minus, Package, Plug, Plus, Search, ShoppingBag, Store, Trash2 } from 'lucide-react'
import { BrowserFrame, Button, Concepts, Panel, Segmented, WPMark } from '../components/UI'
import { ProductImage, Storefront } from '../components/Storefront'
import { type PageData, type Plugin, type PluginState } from '../demo'
import { imageOptions, priceLabel, products as initialProducts, type DemoImage, type Product } from '../data'

const extensions = [
  ['contact', 'Formulaire Campus', 'Extension fictive', 'Ajoute un formulaire de contact.', Mail],
  ['seo', 'Visibilité Campus', 'Extension fictive', 'Ajoute des réglages pour les moteurs de recherche.', Search],
  ['woo', 'WooCommerce', 'Extension e-commerce', 'Ajoute un catalogue, un panier et des commandes.', ShoppingBag],
] as const

export function Plugins({ plugins, setPlugins, navigate }: { plugins: PluginState; setPlugins: Dispatch<SetStateAction<PluginState>>; navigate: (index: number) => void }) {
  const [notice, setNotice] = useState('')
  function change(id: Plugin, name: string) {
    const action = plugins[id] === 'missing' ? 'installed' : plugins[id] === 'installed' ? 'active' : 'installed'
    setPlugins(previous => ({ ...previous, [id]: action }))
    setNotice(plugins[id] === 'missing' ? `${name} est installé. Vous pouvez l’activer.` : action === 'active' ? `${name} est actif.` : `${name} est désactivé.`)
  }
  return <>
    <div className="split split--work">
      <Panel label="Gestion des extensions" icon={<Plug size={18} />}>
        <div className="stage">
          <div className="extension-foundation"><WPMark /><div><strong>WordPress · Noyau actif</strong><span>Thème actif · Astra dans cet exemple</span></div></div>
          {extensions.map(([id, name, type, description, Icon]) => {
            const state = plugins[id]
            const label = state === 'missing' ? 'Installer' : state === 'installed' ? 'Activer' : 'Désactiver'
            return <div className="extension" key={id}>
              <span className={`extension-icon extension-${id}`}><Icon size={22} /></span>
              <div><h3>{name}</h3><p>{description}</p><small>{type} · {state === 'missing' ? 'Disponible' : state === 'installed' ? 'Installée' : 'Active'}</small></div>
              <Button variant={state === 'installed' ? 'primary' : 'secondary'} aria-label={`${label} ${name}`} onClick={() => change(id, name)}>{label}</Button>
            </div>
          })}
          <p role="status" className="microcopy">{notice}</p>
        </div>
      </Panel>
      <Panel label="Fonctionnalités visibles" icon={<Store size={18} />}>
        <div className="stage">
          <h2>Atelier Campus</h2>
          <p>La page d’accueil est disponible avec WordPress et son thème.</p>
          <ul className="feature-list">
            <li><Mail size={18} /><span>Formulaire sur la page Contact</span><strong>{plugins.contact === 'active' ? 'Visible' : 'Absent'}</strong></li>
            <li><Search size={18} /><span>Réglages de titre et de description SEO</span><strong>{plugins.seo === 'active' ? 'Visibles' : 'Absents'}</strong></li>
            <li><ShoppingBag size={18} /><span>Catalogue et panier</span><strong>{plugins.woo === 'active' ? 'Visibles' : 'Absents'}</strong></li>
          </ul>
          {plugins.contact === 'active' && <div className="subpanel feature-preview"><strong>Contact</strong><p>Posez une question sur la papeterie.</p><label>Message fictif<textarea placeholder="Écrivez un exemple de message" maxLength={160} /></label></div>}
          {plugins.seo === 'active' && <div className="subpanel feature-preview"><label>Titre pour les moteurs de recherche<input defaultValue="Atelier Campus · Papeterie" maxLength={80} /></label></div>}
          {plugins.woo === 'active' && <Button variant="primary" onClick={() => navigate(8)}>Explorer la boutique</Button>}
        </div>
      </Panel>
    </div>
    <Concepts items={[
      ['Extension WordPress', 'C’est un module qui ajoute du code, des réglages ou des données à WordPress.', 'Elle répond à un besoin précis. Choisissez les extensions utiles et maintenez-les à jour.', 'Elle fonctionne dans WordPress. Elementor sert à la mise en page et WooCommerce à la vente.'],
    ]} />
  </>
}

const views = [['catalogue', 'Boutique'], ['cart', 'Panier'], ['admin', 'Gestion'] ] as const
type View = typeof views[number][0]
type Line = { product: Product; quantity: number }
type Order = { id: string; count: number; total: number; lines: Line[] }

export function WooCommerce({ enabled, enable, page, reduced }: { enabled: boolean; enable: () => void; page: PageData; reduced: boolean }) {
  const [view, setView] = useState<View>('catalogue')
  const [catalogue, setCatalogue] = useState(initialProducts)
  const [cart, setCart] = useState<Record<number, number>>({})
  const [orders, setOrders] = useState<Order[]>([])
  const [notice, setNotice] = useState('')
  const [checkout, setCheckout] = useState(false)
  const productId = useRef(4)
  const orderHeading = useRef<HTMLHeadingElement>(null)
  const lines = catalogue.flatMap(product => cart[product.id] ? [{ product, quantity: cart[product.id] }] : [])
  const count = lines.reduce((total, line) => total + line.quantity, 0)
  const total = lines.reduce((sum, line) => sum + Math.round(line.product.price * 100) * line.quantity, 0) / 100
  const storeStep = orders.length > 0 && count === 0 ? 3 : checkout && count > 0 ? 2 : count > 0 ? 1 : 0

  function changeQuantity(id: number, amount: number, announce = false) {
    setCart(previous => {
      const next = { ...previous }
      const newQuantity = Math.min(99, (next[id] ?? 0) + amount)
      if (newQuantity <= 0) delete next[id]
      else next[id] = newQuantity
      return next
    })
    setCheckout(false)
    if (announce) setNotice('Le panier a été mis à jour.')
  }

  function placeOrder() {
    if (!lines.length) return
    const id = 'AC-' + String(orders.length + 1).padStart(3, '0')
    setOrders(previous => [{ id, total, count, lines }, ...previous])
    setCart({})
    setCheckout(false)
    setNotice(`Commande fictive ${id} enregistrée. Retrouvez-la dans la liste des commandes.`)
    setView('admin')
    requestAnimationFrame(() => orderHeading.current?.focus())
  }

  return <>
    <Panel label="Atelier Campus · Démonstration boutique" icon={<ShoppingBag size={18} />}>
      <div className="stage commerce-stage">
        <div className="toolbar">
          {enabled ? <Segmented label="Zone de la boutique" value={view} options={views} onChange={setView} /> : <span className="small-label">Site vitrine · WooCommerce inactif</span>}
          {enabled ? <span className="status status--on"><CircleCheck size={16} /> WooCommerce actif</span> :
            <Button variant="primary" onClick={() => { enable(); setView('catalogue'); setNotice('WooCommerce actif. Le catalogue et le panier sont disponibles.') }}>Activer WooCommerce</Button>}
        </div>
        <p role="status" className="commerce-notice">{notice}</p>
        {(!enabled || view === 'catalogue') && <motion.div key={enabled ? 'store' : 'site'} initial={reduced ? false : { y: 5 }} animate={{ y: 0 }} transition={{ duration: reduced ? 0 : .32 }}>
          <BrowserFrame><Storefront title={page.title} body={page.body} store={enabled} catalogue={catalogue} cartCount={count} onCart={() => setView('cart')} onAdd={id => {
            changeQuantity(id, 1)
            const name = catalogue.find(product => product.id === id)?.name
            setNotice(cart[id] >= 99 ? `Quantité maximale atteinte pour ${name}.` : `${name} ajouté au panier (${Math.min(99, (cart[id] ?? 0) + 1)}).`)
          }} /></BrowserFrame>
        </motion.div>}
        {enabled && view === 'cart' && <div className="subpanel cart-panel">
          <h2>Panier d’Atelier Campus</h2>
          {lines.length === 0 ? <><p>Le panier est vide.</p><Button onClick={() => setView('catalogue')}>Voir le catalogue</Button></> : <>
            <ul className="cart-list">{lines.map(({ product, quantity }) => <li key={product.id}>
              <div className="cart-identity"><ProductImage image={product.image} /><div><strong>{product.name}</strong><span>{priceLabel(product.price)} / unité</span></div></div>
              <div className="quantity" role="group" aria-label={`Quantité de ${product.name}`}>
                <Button className="icon-button" aria-label={`Diminuer la quantité de ${product.name}`} onClick={() => changeQuantity(product.id, -1, true)}><Minus size={15} /></Button>
                <output aria-label="Quantité actuelle">{quantity}</output>
                <Button className="icon-button" aria-label={`Augmenter la quantité de ${product.name}`} disabled={quantity >= 99} onClick={() => changeQuantity(product.id, 1, true)}><Plus size={15} /></Button>
              </div>
              <Button className="icon-button" aria-label={`Retirer ${product.name} du panier`} onClick={() => changeQuantity(product.id, -quantity, true)}><Trash2 size={16} /></Button>
            </li>)}</ul>
            <p className="cart-total" aria-live="polite"><strong>Total du panier</strong><strong>{priceLabel(total)}</strong></p>
            {checkout ? <div className="checkout-box"><h3>Validation fictive</h3><p>La commande de démonstration sera enregistrée sans coordonnées ni paiement.</p><div className="button-row"><Button onClick={() => setCheckout(false)}>Retour au panier</Button><Button variant="primary" onClick={placeOrder}>Confirmer la commande fictive</Button></div></div> :
              <Button variant="primary" onClick={() => setCheckout(true)}>Simuler le passage en caisse</Button>}
          </>}
        </div>}
        {enabled && view === 'admin' && <div className="split split--equal commerce-admin">
          <div className="subpanel admin-products"><h2><Package size={20} /> Produits</h2>
            <form className="field-stack" onSubmit={event => {
              event.preventDefault()
              const form = event.currentTarget
              const data = new FormData(form)
              const name = String(data.get('name')).trim()
              const price = Number(data.get('price'))
              if (!name || !Number.isFinite(price) || price <= 0) return
              const product = { id: productId.current++, name, price, image: data.get('image') as DemoImage }
              setCatalogue(previous => [...previous, product])
              setNotice(`${name} ajouté au catalogue.`)
              form.reset()
            }}>
              <label>Nom du produit<input name="name" required maxLength={55} placeholder="Stylo Campus" /></label>
              <label>Prix en DH<input name="price" type="number" min="0.01" max="100000" step="0.01" required placeholder="25" /></label>
              <label>Visuel de démonstration<select aria-label="Visuel de démonstration" name="image">{Object.entries(imageOptions).map(([id, label]) => <option key={id} value={id}>{label}</option>)}</select></label>
              <Button type="submit" variant="primary"><Plus size={16} /> Ajouter au catalogue</Button>
            </form>
            <ul className="admin-product-list">{catalogue.map(product => <li key={product.id}><span>{product.name} · {priceLabel(product.price)}</span>
              <Button className="icon-button" aria-label={`Retirer ${product.name} du catalogue`} onClick={() => {
                setCatalogue(previous => previous.filter(item => item.id !== product.id))
                changeQuantity(product.id, -(cart[product.id] ?? 0))
                setNotice(`${product.name} retiré du catalogue et du panier.`)
              }}><Trash2 size={15} /></Button></li>)}</ul>
          </div>
          <div className="subpanel orders-pane"><h2 tabIndex={-1} ref={orderHeading}><ClipboardList size={21} /> Commandes fictives</h2>
            {orders.length === 0 ? <p>Les commandes validées dans le panier s’affichent ici.</p> :
              <ul className="orders-list">{orders.map(order => <li key={order.id}><BadgeCheck size={21} />
                <div><strong>{order.id} · Enregistrée</strong><p>{order.count} article{order.count > 1 ? 's' : ''} · {priceLabel(order.total)}</p>
                  <ul>{order.lines.map(line => <li key={line.product.id}>{line.quantity} × {line.product.name}</li>)}</ul>
                </div></li>)}</ul>}
          </div>
        </div>}
      </div>
    </Panel>
    <ol className="commerce-flow" aria-label="Parcours d’une commande">{['Produit', 'Panier', 'Validation', 'Commande enregistrée'].map((label, index) => <li key={label} aria-current={index === storeStep ? 'step' : undefined}><Box size={16} />{label}{index < 3 && <ArrowRight size={16} />}</li>)}</ol>
    <div className="note-box"><ShoppingBag size={20} /><p>Les prix et commandes sont fictifs. Une boutique réelle demande de configurer le paiement, la livraison, les taxes et les e-mails.</p></div>
    <Concepts items={[
      ['WooCommerce', 'C’est une extension de commerce pour WordPress. Elementor reste facultatif.', 'Elle gère par exemple le catalogue, les stocks, le panier et les commandes.', 'Elle fonctionne dans WordPress et utilise sa base. Le stockage précis des commandes dépend de la configuration.'],
    ]} />
  </>
}
