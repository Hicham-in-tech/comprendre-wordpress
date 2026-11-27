export const sources = {
  wordpress: 'https://wordpress.org/documentation/',
  developer: 'https://learn.wordpress.org/course/beginner-wordpress-developer/',
  xampp: 'https://www.apachefriends.org/',
  xamppFaq: 'https://www.apachefriends.org/faq_windows.html',
  apache: 'https://httpd.apache.org/docs/',
  php: 'https://www.php.net/manual/en/tutorial.firstpage.php',
  requirements: 'https://wordpress.org/about/requirements/',
  installation: 'https://wordpress.org/documentation/article/faq-installation/',
  database: 'https://learn.wordpress.org/lesson/the-wordpress-database/',
  phpmyadmin: 'https://www.phpmyadmin.net/',
  blocks: 'https://wordpress.org/documentation/article/wordpress-block-editor/',
  glossary: 'https://wordpress.org/documentation/article/wordpress-glossary/',
  astra: 'https://wpastra.com/docs/recommended-settings-for-elementor/',
  elementor: 'https://wordpress.org/plugins/elementor/',
  elementorHelp: 'https://elementor.com/help/get-started-with-the-elementor-plugin/',
  storeSetup: 'https://woocommerce.com/document/start-with-woocommerce-in-5-steps/',
  store: 'https://woocommerce.com/documentation/woocommerce/',
  orders: 'https://woocommerce.com/document/high-performance-order-storage/',
  migration: 'https://developer.wordpress.org/advanced-administration/upgrade/migrating/',
  vercelWordPress: 'https://vercel.com/kb/guide/wordpress-with-vercel',
  aeonFreeSignup: 'https://web.aeonfree.com/signup',
} as const

type Chapter = {
  id: string
  short: string
  title: string
  description: string
  takeaway: string
  teacher: string
  links: ReadonlyArray<readonly [string, string]>
}

export const chapters: Chapter[] = [
  { id: 'introduction', short: 'Vue d’ensemble', title: 'Le résultat avant la technique', description: 'Partez de la boutique Atelier Campus et explorez les composants qui la font fonctionner.',
    takeaway: 'Un site WordPress est le résultat de plusieurs composants qui coopèrent.', teacher: 'Faites formuler une hypothèse avant d’ouvrir les coulisses. Demandez où le titre du Carnet Campus pourrait être conservé.',
    links: [['WordPress.org', sources.wordpress]] },
  { id: 'navigateur-serveur', short: 'Navigateur et serveur', title: 'Navigateur et serveur', description: 'Une page web commence par un échange. Suivez la demande du navigateur et la réponse du serveur.',
    takeaway: 'Le navigateur demande. Le serveur répond.', teacher: 'Demandez aux élèves de reformuler la différence entre un fichier HTML déjà présent et une page générée à la demande.',
    links: [['Apache HTTP Server', sources.apache], ['Manuel PHP', sources.php]] },
  { id: 'xampp', short: 'XAMPP en local', title: 'XAMPP, notre laboratoire local', description: 'Démarrez les services un par un et observez ce que le navigateur peut afficher sur localhost.',
    takeaway: 'XAMPP prépare un environnement pour travailler sur notre ordinateur.', teacher: 'Commencez avec les deux services arrêtés. Conservez Apache actif et arrêtez MariaDB pour comparer les deux types de pages.',
    links: [['Apache Friends', sources.xampp], ['FAQ XAMPP', sources.xamppFaq]] },
  { id: 'base-de-donnees', short: 'Base de données', title: 'MySQL et MariaDB, la mémoire du site', description: 'Ouvrez un enregistrement et observez ce que WordPress récupère pour afficher une page.',
    takeaway: 'La base conserve les données. phpMyAdmin permet de les administrer.', teacher: 'Les trois tables de la simulation sont des vues conceptuelles. Dans WordPress, les pages sont un type de publication. Le préfixe des tables peut varier.',
    links: [['Learn WordPress · Base de données', sources.database], ['phpMyAdmin', sources.phpmyadmin]] },
  { id: 'wordpress', short: 'Le CMS WordPress', title: 'WordPress, le cœur du CMS', description: 'Dans le tableau de bord, changez le titre d’une page puis publiez-le pour les visiteurs.',
    takeaway: 'WordPress organise et publie le contenu sans devoir tout programmer à la main.', teacher: 'Faites distinguer le brouillon, les données publiées et le rendu côté visiteur. Montrez où la configuration de connexion est renseignée pendant l’installation.',
    links: [['WordPress · Installation', sources.installation], ['Learn WordPress', sources.developer]] },
  { id: 'themes', short: 'Thèmes et Astra', title: 'Thèmes et Astra, l’apparence du site', description: 'Appliquez deux styles au même contenu et repérez les zones structurées par le thème.',
    takeaway: 'Le thème définit la présentation générale. Astra est un exemple de thème.', teacher: 'Un thème enfant peut hériter d’un thème parent et accueillir des personnalisations. Un changement de thème peut demander des ajustements de modèles ou de widgets.',
    links: [['WordPress · Glossaire', sources.glossary], ['Documentation Astra', sources.astra]] },
  { id: 'editeurs', short: 'Gutenberg et Elementor', title: 'Construire une page', description: 'Composez la page d’Atelier Campus dans deux espaces de travail. Le rendu évolue avec vos modifications.',
    takeaway: 'Gutenberg et Elementor servent à construire des contenus et des mises en page. Elementor est facultatif.', teacher: 'Faites ajouter un titre et un élément de contenu dans les deux éditeurs. Pour changer d’éditeur sur une vraie page, dupliquez-la puis vérifiez le résultat.',
    links: [['WordPress · Éditeur de blocs', sources.blocks], ['Aide Elementor', sources.elementorHelp]] },
  { id: 'extensions', short: 'Extensions WordPress', title: 'Étendre les capacités du site', description: 'Installez puis activez une extension pour observer ce qu’elle ajoute à Atelier Campus.',
    takeaway: 'Un thème habille le site. Une extension lui ajoute des capacités.', teacher: 'Demandez quel besoin justifie une extension. La compatibilité, les mises à jour et la maintenance comptent autant que la fonctionnalité.',
    links: [['WordPress · Glossaire', sources.glossary], ['Elementor · Répertoire WordPress', sources.elementor]] },
  { id: 'woocommerce', short: 'Boutique WooCommerce', title: 'WooCommerce, du site à la boutique', description: 'Explorez le catalogue, composez un panier puis suivez une commande fictive jusqu’à l’administration.',
    takeaway: 'WooCommerce apporte les fonctions de vente à WordPress.', teacher: 'Le stockage exact dépend de la configuration, par exemple avec HPOS. Une boutique réelle demande des réglages pour le paiement, les taxes, la livraison et l’envoi d’e-mails.',
    links: [['Documentation WooCommerce', sources.store], ['WooCommerce · Stockage des commandes', sources.orders]] },
  { id: 'architecture', short: 'Architecture animée', title: 'La grande architecture', description: 'Suivez une requête WordPress sans cache. Sélectionnez un composant pour connaître son rôle.',
    takeaway: 'Le serveur traite la demande, WordPress assemble la page et le navigateur l’affiche.', teacher: 'Distinguez la circulation des requêtes des contributions internes du thème et des extensions. Un cache peut raccourcir le trajet selon sa configuration.',
    links: [['Learn WordPress · Développement', sources.developer], ['Pré-requis WordPress', sources.requirements]] },
  { id: 'publication', short: 'Du local à Internet', title: 'Du localhost à Internet', description: 'Transférez les fichiers et les données du site vers un hébergement adapté, puis rendez-le accessible par un domaine.',
    takeaway: 'Publier un site exige un hébergement configuré, des fichiers et une base migrés, puis des vérifications.', teacher: 'Demandez ce qui change avec l’hébergement et ce qui conserve le même rôle. Les outils de base de données et l’environnement local restent protégés.',
    links: [['Guide de migration WordPress', sources.migration], ['Pré-requis WordPress', sources.requirements]] },
  { id: 'recapitulatif', short: 'Récapitulatif et quiz', title: 'Récapitulatif et quiz', description: 'Reliez les composants à leurs rôles et expliquez le parcours d’une page avec vos propres mots.',
    takeaway: 'Le serveur exécute, la base conserve, WordPress organise, le thème présente, les extensions enrichissent.', teacher: 'Terminez en faisant raconter le scénario de la boutique par un binôme. La fiche mémo tient sur une page imprimée.',
    links: [['Documentation WordPress', sources.wordpress]] },
]

export const installation = [
  'Installer XAMPP', 'Démarrer Apache et MariaDB', 'Créer la base et configurer la connexion', 'Installer et ouvrir WordPress',
  'Choisir un thème, par exemple Astra', 'Créer les pages avec Gutenberg ou Elementor', 'Ajouter WooCommerce si besoin', 'Tester puis, éventuellement, publier',
]

export const initialPage = {
  title: 'Bienvenue chez Atelier Campus',
  body: 'Des carnets et accessoires pensés pour les journées sur le campus.',
}

export type DemoImage = 'carnet' | 'sac' | 'trousse'
export type Product = { id: number; name: string; price: number; image: DemoImage }
export const products: Product[] = [
  { id: 1, name: 'Carnet Campus', price: 49, image: 'carnet' },
  { id: 2, name: 'Sac en toile', price: 79, image: 'sac' },
  { id: 3, name: 'Trousse Studio', price: 39, image: 'trousse' },
]
export const imageOptions: Record<DemoImage, string> = {
  carnet: 'Carnet bleu nuit', sac: 'Sac en toile écrue', trousse: 'Trousse en toile terracotta',
}
export const priceLabel = (value: number) => `${value.toLocaleString('fr-MA', { maximumFractionDigits: 2 })} DH`
