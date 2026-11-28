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

## Expérience & Motion (zéro dépendance, 60 fps)
1. **Rideau d'ouverture SVG** : tracé progressif au trait du monogramme vectoriel `JF` (`stroke-dashoffset`), compteur `00 → 100`, ouverture `clip-path`, puis montée masquée du `h1` et entrée sculpturale de la pièce hero.
2. **En-tête adaptatif** : bascule automatiquement en anthracite translucide + texte ivoire/or au-dessus des sections sombres (`#rythme` et footer) + statut d'ouverture temps réel (`Europe/Paris`).
3. **Hero sculptural (`100svh`) & Pièce 3D Three.js** : tarte meringuée détourée flottante dans un sceau typographique rotatif, parallaxe magnétique en profondeur au mouvement de la souris, rotation continue au scroll, et bascule interactive **Vue 3D · 360°** (`three-vitrine.js` + `models/tarte-meringuee.glb` généré via Tripo Studio MCP, `MeshoptDecoder`, éclairage studio `RoomEnvironment`, ombre de contact douce).
4. **Scroll inertiel desktop & ruban cinétique** : molette lissée sans dépendance (coupée sur tactile, dialogue ouvert et `reduced-motion`), `playbackRate` du ruban modulé par la vitesse de scroll (pause complète au survol, WCAG 2.2.2).
5. **L'Herbier Sucré** : mise en page éditoriale asymétrique avec parallaxe opposée, changement d'ambiance colorée du fond par pâtisserie et coins dorés au survol.
6. **Fiche de dégustation plein écran (FLIP aller-retour + 3D)** : vol exact de l'image à l'ouverture **et** au retour vers sa carte, commutateur `Photo | Objet 3D · 360°` sur la Tarte meringuée, parallaxe douce au pointeur, composition couche par couche, notes gustatives, swipe tactile et clavier.
7. **Interlude sombre *Le rythme du four*** : colonne sticky avec horloge typographique géante (`04 h 30 → 15 h 30`) et lueur atmosphérique évolutive (nuit → aube dorée → ambre → cuivre).
8. **La maison & Voix clients** : devanture HD (1286×896 WebP), compteurs clés, carrousel d'avis Google réels en italique monumental.
9. **Infos pratiques & plan vectoriel interactif** : copie adresse/téléphone en un clic, horaires avec jour courant en mousse, carte vectorielle avec tracé animé des trajets piétons (Ventoux 1 min / Parking Arc 4 min), footer monumental `JOUDEL`.
10. **Accessibilité & Perf** : images WebP + fallback JPG, polices locales WOFF2, JSON-LD `Bakery`, lien d'évitement, curseur adaptatif (inversé sur fond sombre, rAF mis en veille à l'arrêt), `prefers-reduced-motion` total.
