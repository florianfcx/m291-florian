# User flow : enregistrer une séance

**Persona :** Arthur, 15 ans, rameur compétitif.

**Tâche :** noter son entraînement juste après la séance depuis son téléphone.

1. Arthur ouvre AvironLog et se connecte.
   - En mode serveur, il saisit son nom d'utilisateur et son mot de passe.
   - En mode démo, le mot de passe n'est pas vérifié ; l'interface l'indique.
2. Il ouvre « Nouvel entraînement ».
3. Il choisit Indoor ou Sur l'eau, puis le type de séance.
4. Il saisit la date, la durée, la distance et la cadence. Pour une sortie sur l'eau, il indique aussi le parcours et le bateau ; la météo reste facultative.
5. Il consulte éventuellement les séances similaires affichées selon la catégorie et le type choisis.
6. Il appuie sur « Enregistrer la séance ».

## Deux issues possibles

- **Erreur :** le formulaire reste affiché, les champs à corriger sont signalés dans \`#erreurs\`, et Arthur peut accéder directement au champ concerné.
- **Succès :** une confirmation avec une coche apparaît ; la séance est enregistrée et peut être consultée dans le détail ou dans la liste.

Le parcours principal comporte six étapes. L'erreur de validation est un chemin alternatif, pas une étape obligatoire.
