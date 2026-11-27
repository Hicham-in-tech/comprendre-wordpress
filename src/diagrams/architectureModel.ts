import { CodeXml, Database, FolderOpen, Layers3, LayoutGrid, Monitor, Server, Settings2, ShoppingBag } from 'lucide-react'

export const nodes = {
  browser: { label: 'Navigateur', role: 'Client HTTP', group: 'Client', icon: Monitor, tone: 'blue', detail: 'Il demande la page et interprète le HTML. Il peut ensuite demander les fichiers CSS, le JavaScript et les images.' },
  server: { label: 'Apache', role: 'Serveur HTTP', group: 'Infrastructure', icon: Server, tone: 'orange', detail: 'Il reçoit la requête HTTP et sert un fichier ou transmet le traitement au moteur PHP configuré.' },
  wordpress: { label: 'PHP · WordPress', role: 'Application hébergée', group: 'Application', icon: CodeXml, tone: 'blue', detail: 'PHP exécute WordPress sur le serveur. Le CMS détermine le contenu, lit les données au besoin et assemble la réponse.' },
  database: { label: 'MariaDB / MySQL', role: 'Données du site', group: 'Données', icon: Database, tone: 'teal', detail: 'La base conserve notamment le contenu, les comptes, les options et les métadonnées. XAMPP fournit MariaDB.' },
  theme: { label: 'Astra', role: 'Thème actif', group: 'Présentation', icon: Layers3, tone: 'purple', detail: 'Le thème actif participe au rendu. Astra est un choix parmi d’autres thèmes WordPress.' },
  editor: { label: 'Elementor', role: 'Extension visuelle', group: 'Fonctionnalités', icon: LayoutGrid, tone: 'pink', detail: 'Cette extension facultative sert à construire visuellement des mises en page dans WordPress.' },
  store: { label: 'WooCommerce', role: 'Extension de vente', group: 'Fonctionnalités', icon: ShoppingBag, tone: 'purple', detail: 'WooCommerce fournit les fonctionnalités de vente. Un ajout au panier déclenche une interaction distincte du chargement initial de la page.' },
  files: { label: 'Fichiers et médias', role: 'Code et ressources', group: 'Fichiers', icon: FolderOpen, tone: 'blue', detail: 'Le code du CMS, des thèmes et des extensions ainsi que les images téléversées sont des fichiers. La base peut conserver leurs métadonnées.' },
  admin: { label: 'phpMyAdmin', role: 'Gestion facultative', group: 'Administration', icon: Settings2, tone: 'teal', detail: 'Cette interface administre la base par un accès distinct des requêtes des visiteurs.' },
}
export type NodeId = keyof typeof nodes
export const nodeIds = Object.keys(nodes) as NodeId[]

export const edges = {
  http: { from: 'browser', to: 'server', label: 'HTTP', relation: 'Le navigateur envoie une requête HTTP à Apache.' },
  html: { from: 'server', to: 'browser', label: 'HTML', relation: 'Apache renvoie la réponse au navigateur.' },
  php: { from: 'server', to: 'wordpress', label: 'PHP', relation: 'Apache transmet le traitement à PHP.' },
  output: { from: 'wordpress', to: 'server', label: 'Rendu', relation: 'WordPress et PHP produisent une réponse transmise à Apache.' },
  query: { from: 'wordpress', to: 'database', label: 'SQL', relation: 'WordPress interroge la base via PHP.' },
  rows: { from: 'database', to: 'wordpress', label: 'Données', relation: 'La base retourne à WordPress les données demandées.' },
  theme: { from: 'wordpress', to: 'theme', label: '', relation: 'Le thème actif contribue au rendu WordPress.' },
  editor: { from: 'wordpress', to: 'editor', label: '', relation: 'Elementor contribue à la mise en page si la page utilise cette extension.' },
  store: { from: 'wordpress', to: 'store', label: '', relation: 'WordPress appelle les fonctions WooCommerce quand elles s’appliquent.' },
  files: { from: 'wordpress', to: 'files', label: '', relation: 'WordPress charge du code et référence les médias nécessaires.' },
  admin: { from: 'admin', to: 'database', label: 'Administration', relation: 'phpMyAdmin se connecte à la base sur un chemin d’administration distinct.' },
} satisfies Record<string, { from: NodeId; to: NodeId; label: string; relation: string }>
export type EdgeId = keyof typeof edges
export const edgeIds = Object.keys(edges) as EdgeId[]

type Stage = { label: string; headline: string; detail: string; trace: string[]; nodes: NodeId[]; edges: EdgeId[] }
export const stages: Stage[] = [
  { label: 'Demande', headline: 'Le navigateur demande la page', detail: 'Le visiteur ouvre http://localhost/atelier-campus/. Le navigateur envoie une requête HTTP au serveur local.', trace: ['GET /atelier-campus/'], nodes: ['browser', 'server'], edges: ['http'] },
  { label: 'Exécution', headline: 'Apache transmet le traitement à PHP', detail: 'Apache reçoit la requête. Pour cette page dynamique, il confie le traitement à PHP, qui exécute WordPress côté serveur.', trace: ['Traiter la page avec WordPress'], nodes: ['server', 'wordpress'], edges: ['php'] },
  { label: 'Lecture', headline: 'WordPress consulte sa base', detail: 'WordPress détermine quelle page afficher. Si le contenu est nécessaire, il interroge la base de données via PHP.', trace: ['Lire la page Accueil'], nodes: ['wordpress', 'database'], edges: ['query'] },
  { label: 'Assemblage', headline: 'Les données et les composants se rejoignent', detail: 'La base retourne les informations utiles. Le thème actif contribue au rendu. Les extensions participent selon la page et ses fonctionnalités.', trace: ['Retour : titre et contenu', 'Appliquer le thème et les fonctions utiles'], nodes: ['database', 'wordpress', 'theme', 'editor', 'store'], edges: ['rows', 'theme', 'editor', 'store'] },
  { label: 'Réponse', headline: 'La page apparaît chez le visiteur', detail: 'WordPress et PHP génèrent le HTML. Apache l’envoie au navigateur, qui peut ensuite demander les CSS, le JavaScript et les images.', trace: ['200 OK — HTML', 'Charger les fichiers nécessaires'], nodes: ['wordpress', 'server', 'browser', 'files'], edges: ['output', 'html', 'files'] },
  { label: 'Panier', headline: 'Ajouter au panier déclenche une autre requête', detail: 'Cette interaction est distincte du chargement initial. WooCommerce actualise le panier dans WordPress. La validation peut ensuite enregistrer une commande.', trace: ['Ajouter Carnet Campus au panier', 'Panier mis à jour', 'Après validation : commande enregistrée'], nodes: ['browser', 'server', 'wordpress', 'store'], edges: ['http', 'php', 'store'] },
]

type Scenario = { id: string; label: string; detail: string; node: NodeId }
export const scenarios: Scenario[] = [
  { id: 'apache', label: 'Apache arrêté', detail: 'Le navigateur ne peut pas atteindre le serveur local. Les fichiers statiques et la page dynamique deviennent indisponibles.', node: 'server' },
  { id: 'database', label: 'Base arrêtée', detail: 'Apache peut encore servir un fichier statique. La page WordPress dynamique peut échouer quand elle consulte la base.', node: 'database' },
  { id: 'astra', label: 'Astra remplacé', detail: 'Le nouveau thème prend en charge la présentation. Les contenus restent dans WordPress, et la mise en page peut demander des ajustements.', node: 'theme' },
  { id: 'elementor', label: 'Elementor inactif', detail: 'Les pages WordPress ordinaires peuvent continuer de fonctionner. Les mises en page Elementor peuvent s’afficher différemment selon les contenus et les réglages.', node: 'editor' },
  { id: 'woo', label: 'WooCommerce inactif', detail: 'Les fonctions de boutique deviennent indisponibles. Le site de base peut rester accessible.', node: 'store' },
]
