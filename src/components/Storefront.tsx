import { ArrowUpRight, BookOpen, ShoppingBag } from 'lucide-react'
import { imageOptions, initialPage, priceLabel, products, type DemoImage, type Product } from '../data'
import { Button } from './UI'

export function ProductImage({ image, eager = false }: { image: DemoImage; eager?: boolean }) {
  return <img className="product-image" src={`/assets/${image}.webp`} alt={imageOptions[image]} width="640" height="640" loading={eager ? 'eager' : 'lazy'} decoding="async" />
}

export function Storefront({ title = initialPage.title, body = initialPage.body, catalogue = products, store = true, onAdd, cartCount = 0, onCart }: {
  title?: string; body?: string; catalogue?: Product[]; store?: boolean; onAdd?: (id: number) => void; cartCount?: number; onCart?: () => void
}) {
  return <div className="storefront">
    <div className="shop-nav">
      <span className="shop-wordmark"><BookOpen size={19} aria-hidden="true" /> Atelier Campus</span>
      <div><span>Accueil</span>{store && <><span>Boutique</span>{onCart ?
        <Button variant="quiet" aria-label={`Panier (${cartCount})`} onClick={onCart}><ShoppingBag size={15} /> Panier <span className="cart-count" key={cartCount}>({cartCount})</span></Button> : <span><ShoppingBag size={15} aria-hidden="true" /> Panier</span>}</>}</div>
    </div>
    <div className="shop-hero">
      <div><span>La papeterie du campus</span><h3>{title}</h3><p>{body}</p></div>
      <ProductImage image="carnet" eager />
    </div>
    {store && <div className="shop-products">
      <h3>Les essentiels du campus</h3>
      {catalogue.length === 0 && <p>Le catalogue est vide. Ajoutez un produit dans la gestion de la boutique.</p>}
      <div className="product-grid">{catalogue.map(product => <article className="product-card" key={product.id}>
        <ProductImage image={product.image} />
        <div><h4>{product.name}</h4><p>{priceLabel(product.price)}</p></div>
        {onAdd && <Button aria-label={`Ajouter ${product.name} au panier`} onClick={() => onAdd(product.id)}><span>Ajouter au panier</span><ArrowUpRight size={15} /></Button>}
      </article>)}</div>
    </div>}
  </div>
}
