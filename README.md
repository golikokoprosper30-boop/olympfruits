# Site OlympFruits (olympfruits.com)

Site vitrine bilingue (FR/EN) en HTML, CSS et JavaScript, sans outil de compilation et sans serveur payant.
Slogan : *Connecting Agricultural Producers to Global Markets.*

> Les étapes de publication ci-dessous (Cloudflare, GitHub, LWS) dépendent d'interfaces qui changent souvent. Les noms de boutons peuvent différer un peu : suis le sens, et vérifie dans l'aide officielle de chaque service en cas de doute.

---

## 1. Contenu du projet

```
index.html            Accueil
about.html            À propos
products.html         Catalogue + filtres
product.html          Fiche produit (product?id=mango)
suppliers.html        Devenir fournisseur (formulaire)
buyers.html           Acheteurs / demande de devis (formulaire)
contact.html          Contact (formulaire)
legal.html            Mentions légales (à compléter)
privacy.html          Confidentialité (à compléter)
404.html              Page introuvable
sitemap.xml, robots.txt, _headers   SEO et sécurité de base
css/style.css         Tout le design (couleurs en haut du fichier)
js/site-config.js     TES INFORMATIONS (numéro, e-mail, produits, légal)
js/language*.js       Tous les textes FR et EN
js/main.js            Menu, langue, produits, bouton WhatsApp
js/forms.js           Formulaires
assets/images/        Tes photos
```

## 2. Tester sur ton ordinateur

1. Installe VS Code, puis l'extension **Live Server** (Ritwick Dey).
2. Ouvre le dossier du site (Fichier > Ouvrir le dossier).
3. Clic droit sur `index.html` > Open with Live Server.

Limite : en local, les liens du menu sans `.html` (`/about`) donnent « Cannot GET ». C'est normal. Ils fonctionnent une fois le site publié. Pour voir une page en local, ouvre directement son fichier (`about.html`) avec Live Server.

## 3. Avant de publier : à compléter

Ouvre `js/site-config.js` et remplace :

| Ligne | À mettre |
|---|---|
| `whatsapp` | Ton numéro au format international, sans `+` ni espaces (ex. `225XXXXXXXXXX`) |
| `whatsappDisplay` | Le même numéro, tel qu'il doit s'afficher |
| `email` | Ton adresse réelle (une adresse Gmail dédiée convient au début) |
| `social` | Tes liens Facebook, LinkedIn, Instagram (vide = masqué) |
| `manager` | Ton nom (et une courte présentation facultative) pour la page About |
| `legal` | Nom, statut, numéro d'enregistrement, responsable, adresse |
| `formEndpoint` | Voir la section 6 (facultatif) |

Dans `privacy.html`, complète les passages `[…]` (durée de conservation, service de formulaire). Fais vérifier les deux pages légales : ce sont des modèles, pas un avis juridique.

Ajoute enfin tes photos (section 4).

## 4. Modifier le site

**Textes** : dans `js/language.js` (accueil), `language-pages.js` (About, Products), `language-forms.js` (formulaires), `language-legal.js` (contact, légal). Chaque texte existe en `en` et en `fr` : modifie les deux.

**Produits** : dans `site-config.js`, la liste `products`.
- Disponibilité : `"toConfirm"` (sur demande), `"inSeason"` ou `"outSeason"`.
- Ajouter un produit : une nouvelle ligne `{ id: "papaya", cat: "fruit", img: "papaya.jpg", availability: "toConfirm" }`, puis ses textes dans les deux langues : `p.papaya` (nom, dans `language.js`) et `d.papaya` (description, dans `language-pages.js`).

**Photos** : mets-les dans `assets/images/` avec ces noms exacts : `hero.jpg`, `pineapple.jpg`, `mango.jpg`, `coconut.jpg`, `banana.jpg`, `fruits.jpg`, `vegetables.jpg`, plus `manager.jpg` (portrait du gérant, page About, format vertical ~800x1000).
- Format paysage (4:3 pour les produits, large pour `hero.jpg`).
- Compresse-les avant (idéalement moins de 300 Ko chacune ; `squoosh.app` est gratuit) pour que le site reste rapide.
- Utilise tes propres photos ou des photos libres de droits dont tu as vérifié la licence.

**Couleurs** : en haut de `css/style.css`, bloc `:root` (`--green`, `--leaf`, `--gold`).

**Ajouter une page** : copie `about.html`, change le contenu, ajoute-la dans la liste `pages` de `js/main.js` et dans `sitemap.xml`.

## 5. Publier gratuitement (GitHub + Cloudflare Pages)

1. Crée un compte sur **github.com**, puis un dépôt (New repository), par exemple `olympfruits-site`.
2. Dans le dépôt : Add file > Upload files. Envoie **le contenu** du dossier du site (pas le dossier lui-même : `index.html` doit être à la racine du dépôt). Valide (Commit).
3. Crée un compte sur **cloudflare.com**. Dans le tableau de bord : Workers & Pages > Create > Pages > Connect to Git. Autorise GitHub et choisis ton dépôt.
4. Réglages : framework **None**, commande de build **vide**, dossier de sortie **vide ou `/`**. Lance le déploiement.
5. Tu obtiens une adresse `quelquechose.pages.dev`. Teste toutes les pages dessus.

À chaque modification : tu remplaces les fichiers dans GitHub (Upload files) et Cloudflare republie tout seul en quelques minutes.

Variante sans GitHub : Cloudflare Pages propose aussi un envoi direct des fichiers (« Direct Upload »). Je ne suis pas certain que ce soit toujours proposé de la même façon : vérifie dans l'interface.

## 6. Recevoir les demandes par e-mail (facultatif)

Par défaut, les formulaires ouvrent WhatsApp avec un message prérempli. Pour recevoir aussi des e-mails :
1. Crée un compte sur un service gratuit de formulaires (Formspree ou Web3Forms, par exemple). Vérifie leurs limites gratuites, que je ne connais pas avec certitude.
2. Copie l'adresse d'envoi qu'ils te donnent dans `formEndpoint` (et la clé dans `formAccessKey` si le service en demande une).
3. Fais un envoi de test.

Les photos ne peuvent pas être jointes : le fournisseur les envoie sur WhatsApp après son envoi.

## 7. Connecter olympfruits.com (acheté chez LWS)

Méthode généralement recommandée : faire gérer le domaine par Cloudflare (gratuit), tout en le gardant chez LWS.

1. Dans Cloudflare : Add a site > `olympfruits.com` > offre **Free**. Cloudflare te donne **deux serveurs de noms** (nameservers).
2. Chez LWS : espace client > ton domaine > serveurs DNS / serveurs de noms > remplace ceux de LWS par les deux de Cloudflare. L'effet peut prendre de quelques minutes à 24 h, parfois plus.
3. Dans Cloudflare Pages : ton projet > Custom domains > Set up a custom domain > `olympfruits.com`, puis aussi `www.olympfruits.com`. Cloudflare crée les enregistrements DNS et le certificat HTTPS.
4. Attends que l'état passe à « Active », puis teste `https://olympfruits.com`.

Pourquoi les serveurs de noms : à ma connaissance, Cloudflare Pages demande que le domaine principal (sans `www`) soit géré par Cloudflare. À vérifier dans leur documentation « Custom domains ».

Les fichiers du site utilisent déjà `https://olympfruits.com` (canonique, sitemap, Open Graph), il n'y a rien à changer.

## 8. Après la mise en ligne

- [ ] Tester chaque page sur téléphone (menu, FR/EN, formulaires, bouton WhatsApp).
- [ ] Envoyer un message test depuis chaque formulaire.
- [ ] Créer une fiche **Google Business Profile** (gratuite).
- [ ] Ajouter le site dans **Google Search Console** et envoyer `https://olympfruits.com/sitemap.xml`.
- [ ] Mettre à jour `lastmod` dans `sitemap.xml` quand tu changes beaucoup de contenu.

## 9. Limites connues

- Pas de vraies photos fournies : à ajouter.
- Pas de statistiques de visite (aucun outil installé, pour respecter le 0 FCFA et la confidentialité).
- Les polices viennent de Google Fonts.
- L'e-mail professionnel (`contact@olympfruits.com`) n'est pas inclus avec le domaine.
- Les formulaires gratuits peuvent limiter le nombre de demandes par mois.
- Protection anti-abus : un champ piège invisible seulement. Contre les abus plus sérieux, il faudrait un outil de captcha (par exemple Cloudflare Turnstile, gratuit à ma connaissance).

## 10. Problèmes fréquents

| Symptôme | Cause et solution |
|---|---|
| Page sans style en local | Ouvrir avec Live Server, pas en double-clic |
| `Cannot GET /about` en local | Normal en local, ouvre `about.html` ; en ligne ça marche |
| Cases vertes à la place des photos | Photos absentes ou noms de fichiers différents |
| Texte qui s'affiche en clé (`p.mango`) | Texte manquant dans les fichiers `language*.js` |
| Message WhatsApp vers un mauvais numéro | `whatsapp` non rempli dans `site-config.js` |
| Modification invisible en ligne | Attendre le redéploiement, puis vider le cache (Ctrl+F5) |
