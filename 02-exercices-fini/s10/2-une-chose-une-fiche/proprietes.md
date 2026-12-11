# Les propriétés de disque.json

Une ligne par propriété. Une propriété, c'est une étiquette et sa valeur.

| Étiquette | Valeur | Sorte de valeur (texte, nombre, vrai/faux) |
| --- | --- | --- |
| `id` | 1 | nombre |
| `titre` | "Lumières du Léman" | texte |
| `artiste` | "Les Voix du Jorat" | texte |
| `annee` | 2019 | nombre |
| `morceaux` | 11 | nombre |
| `vinyle` | true | vrai/faux |

## Pourquoi `"duree": "1 h 52"` est valide mais ne se trie pas

C'est un texte : un programme le compare lettre par lettre ("1 h 35" viendrait avant "1 h 52", mais "10 min" avant "9 min"). En minutes, `112` et `95` sont des nombres et se trient du plus court au plus long.
