# Direction design — Maison Joudel (Orange)

Site vitrine éditorial de haute pâtisserie pour **Joudel — Boulangerie · Pâtisserie · Chocolaterie** (337 avenue de Champlain, 84100 Orange).

## Identité & Palette (relevée sur la boutique réelle)
- `--papier` `#FAF8F3` : papier coton chaud (laisse les pâtisseries détourées se fondre via `mix-blend-mode: multiply`)
- `--ivoire` `#F1EDE4` : alternance douce pour la maison
- `--encre` `#141411` : noir anthracite de la vitrine (interlude *Le rythme du four*, tiroir mobile, footer monumental)
- `--or` `#B08028` / `--or-clair` `#D4A94B` / `--or-texte` `#8A6115` : or laiton de l'enseigne et du monogramme `JF`
- `--or-aplat` `#C9A050` : or sable pour l'encart saisonnier (contraste encre > 7:1)
- `--mousse` `#466134` : vert du mur végétal intérieur, utilisé pour le statut d'ouverture en direct et la ligne *aujourd'hui*
- Teintes d'ambiance pastel désaturées par pâtisserie au survol de l'Herbier Sucré et dans la fiche de dégustation

## Typographie (polices locales WOFF2 variable — zéro requête tierce)
- **Cormorant Garamond** (300–500 + italique, `fonts/*.woff2`) : titres éditoriaux, citations clients, chiffres clés, horloge de l'atelier, wordmark footer
- **Jost** (300–600, `fonts/*.woff2`) : enseigne `JOUDEL`, micro-capitales espacées, navigation et corps de lecture

## Expérience & Motion (60 fps · zéro requête tierce)
1. **Rideau d'ouverture SVG** : tracé progressif au trait du monogramme vectoriel `JF` (`stroke-dashoffset`), compteur `00 → 100`, ouverture `clip-path`, puis montée masquée du `h1` et entrée sculpturale de la pièce hero.
2. **En-tête adaptatif & Son tactile opt-in** : bascule automatiquement en anthracite translucide + texte ivoire/or au-dessus des sections sombres (`#rythme` et footer), statut d'ouverture temps réel (`Europe/Paris`), et bouton `#bouton-son` (désactivé par défaut) synthétisant micro-tocs, souffle de tiroir et tintement discret via Web Audio API sans aucun fichier audio externe.
3. **Hero sculptural (`100svh`) & Pièce 3D Three.js** : affichage instantané de la tarte meringuée détourée (LCP optimal), puis mise à niveau progressive ~1,5 s après l'ouverture vers l'objet 3D PBR interactif (`three-vitrine.js` + `models/tarte-meringuee.glb` via Tripo Studio MCP, `MeshoptDecoder`, `RoomEnvironment`, ombre de contact douce) avec bascule conservée **Voir la photo réelle**.
4. **Scroll inertiel desktop & ruban cinétique** : molette lissée sans dépendance (coupée sur tactile, dialogue ouvert et `reduced-motion`), `playbackRate` du ruban modulé par la vitesse de scroll (pause complète au survol, WCAG 2.2.2).
5. **L'Herbier Sucré & Badges 3D** : mise en page éditoriale asymétrique avec parallaxe opposée, changement d'ambiance colorée du fond par pâtisserie, coins dorés au survol, et badges `3D` discrets sur les 3 pièces modélisées en volume.
6. **Fiche de dégustation plein écran (FLIP aller-retour + 3 modèles 3D)** : vol exact de l'image à l'ouverture **et** au retour vers sa carte, commutateur `Photo | Objet 3D · 360°` actif sur trois créations (`Tarte meringuée`, `Éclair chocolat-noisette`, `Saint-Honoré vanille`), parallaxe douce au pointeur, composition couche par couche, notes gustatives, swipe tactile et clavier.
7. **Interlude sombre *Le rythme du four*** : colonne sticky avec horloge typographique géante (`04 h 30 → 15 h 30`) et lueur atmosphérique évolutive (nuit → aube dorée → ambre → cuivre).
8. **La maison & Voix clients** : devanture HD (1286×896 WebP), compteurs clés, carrousel d'avis Google réels en italique monumental.
9. **Infos pratiques & Maquette 3D réelle d'Orange (WebGL)** : copie adresse/téléphone en un clic, horaires avec jour courant en mousse, diorama 3D architectural extrudé de **662 bâtiments réels OpenStreetMap** (`maquette3d.js` + `data/quartier-orange.js`) avec façade/vitrine illuminée de la Maison Joudel, platanes provençaux sur les grands axes, et calcul de plus court chemin réel vers l'arrêt Ventoux (1 min) et le Parking Arc (4 min).
10. **Accessibilité & Perf** : images WebP + fallback JPG, modèles GLB `Meshopt` + textures `1024×1024`, polices locales WOFF2, JSON-LD `Bakery`, lien d'évitement, curseur adaptatif (inversé sur fond sombre, rAF mis en veille à l'arrêt), `prefers-reduced-motion` total.
