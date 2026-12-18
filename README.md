# Astro Immo

Vitrine Astro pour une agence immobilière de proximité à Rennes. « Rive & Quartiers » est une identité de démonstration. Voir [PROJECT.md](PROJECT.md) pour le brief et [AGENTS.md](AGENTS.md) pour les conventions.

## Démarrer

Node 24 recommandé. Depuis le dépôt :

```sh
npm ci
npm run dev
npm run check
npm run build
npm run dry-run
```

Ouvrir l’adresse indiquée par Astro (en général http://localhost:4321). Le dry-run Cloudflare ne publie rien.

## Personnaliser puis publier

- Remplacer l’identité, les coordonnées et le mode de démonstration dans `src/config/site.ts`, les rôles d’équipe par les informations autorisées, et les images générées dans `public/images/` par les visuels de l’agence et des biens.
- Remplacer le catalogue fictif dans `src/config/biens.ts` : vérifier les prix, les références, les diagnostics, les informations sur les honoraires et les autres éléments requis selon le type d’annonce. Ne pas publier des coordonnées de bien plus précises que nécessaire.
- Compléter la page des mentions avec l’agence : éditeur, hébergeur, carte professionnelle, barème, médiateur, informations de confidentialité et tout autre élément applicable. Des liens vers le Service Public et la DGCCRF sont proposés dans cette page.
- En démo, le formulaire ne transmet ni ne stocke rien. Une fois la démo désactivée et une adresse renseignée, il prépare un e-mail dans l’application du visiteur. Il ne valide pas un envoi serveur ni une réservation de visite. Si l’agence préfère une réception directe, connecter un endpoint éprouvé et mettre à jour l’information sur les données avant publication.
- Le catalogue et les fiches sont rendus en HTML. Leaflet gère la vue schématique et les marqueurs. Le fond OpenStreetMap est facultatif, chargé uniquement au clic, avec attribution et liste de secours. Avant un trafic important, choisir un service de tuiles adapté et vérifier sa politique d’utilisation.
- Définir `SITE_URL` avec l’origine HTTPS de production. Les titres, descriptions et métadonnées sociales sont propres à chaque page. En mode démo, les pages portent `noindex` et le sitemap est vide. En mode réel, le sitemap utilise `SITE_URL` et est déclaré dans `robots.txt`. Ne pas bloquer l’exploration pour masquer une préproduction : préférer un accès privé.
- Vérifier le nom du Worker, le compte Cloudflare et le rendu sur téléphone avant tout déploiement. Ne pas déployer sans validation.
