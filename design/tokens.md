# Design tokens : documentation (S04-AV1)

\`design/tokens.css\` documente une proposition d'échelle :

- **Espacement :** \`--space-1\` à \`--space-6\`, par multiples de 8 px.
- **Typographie :** tailles exprimées en rem, avec des paliers de 12 à 32 px.
- **Interlignage :** variables pour le texte courant et les titres.

## État d'utilisation

Attention : ce fichier est actuellement une **référence documentaire**, pas un système de tokens entièrement appliqué au site. \`index.html\` ne le charge pas et les feuilles de style définissent encore directement plusieurs espacements et tailles.

Les tailles inférieures à 14 px qui étaient présentes dans les composants ciblés ont été corrigées dans \`style.css\` et \`design-d.css\`. Une prochaine itération pourrait intégrer les variables de typographie dans les feuilles actives, puis harmoniser progressivement les espacements sans réécrire le design.
