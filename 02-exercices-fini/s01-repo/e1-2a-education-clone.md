

M291 · Fiche d’atelier · e1-2a — Certification GitHub Education & Clonage Local dans VS Code
## F I C H E   ·   E 1   2 A   E D U C A T I O N   C L O N E
e1-2a — Certification GitHub Education &
Clonage Local dans VS Code
Module ICT 291 · Développer des interfaces utilisateurs (UI)
Durée estimée : 35 minutes (environ une période)
Environnement : Navigateur web puis Visual Studio Code (ou Cursor / GitHub Desktop)
Prérequis : Dépôt m291-prenom initialisé lors de l'atelier e1-1
## 1. Contexte & Scène Vécue
Dans toute structure de développement multimédia, l'édition de code ne s'effectue pas directement
dans l'interface web de GitHub. L'équipe travaille sur des stations locales dotées d'éditeurs spécialisés
offrant le confort d'un environnement réactif. Dès que vous devez manipuler simultanément une
structure HTML, une feuille de style CSS et des ressources graphiques, l'interface web montre ses
limites. Vous rapatriez donc le classeur sur votre machine locale pour travailler avec les outils
graphiques professionnels.
## 2. Intention Pédagogique & Objectifs
•Accès équitable aux technologies d'IA : Activer la procédure d'accréditation GitHub Education
avec vos identifiants scolaires suisses afin de bénéficier d'outils d'assistance sans frais.
•Modèle mental du clonage : Télécharger une réplique locale intégrale du dépôt distant pour
éditer vos fichiers hors ligne.
•Règle d'or de l'atelier : Piloter l'intégralité du cycle de versionnement (Stage → Commit → Push)
exclusivement via les interfaces visuelles, sans saisir la moindre ligne de commande dans un
terminal.
- Geste Concret Pas à Pas
Partie A : Candidature au pack GitHub Education (10 minutes)
## 1
Dans GitHub, ouvrez le menu de profil en haut à droite : Settings → Emails.
## 2
Ajoutez votre adresse e-mail scolaire officielle (fournie par votre école ou centre de formation).
Confirmez l'e-mail de validation reçu dans votre boîte de réception.
## 3
Rendez-vous sur le portail : github.com/settings/education/benefits.
## 4
Cliquez sur Start an application et déposez une photographie nette de votre carte
page 1

M291 · Fiche d’atelier · e1-2a — Certification GitHub Education & Clonage Local dans VS Code
d'apprentissage ou attestation scolaire datée.
## 5
Note d'organisation : La validation administrative peut requérir quelques jours. Vous
poursuivez immédiatement l'atelier sans attendre l'acceptation formelle.
Partie B : Clonage graphique dans Visual Studio Code (15 minutes)
## 1
Sur la page de votre dépôt https://github.com/<votre-pseudo>/m291-prenom, cliquez sur
le bouton vert Code.
## 2
Vérifiez que l'onglet HTTPS est sélectionné (et non SSH), puis copiez l'adresse URL
## (https://github.com/...git).
## 3
Lancez Visual Studio Code sur votre ordinateur.
## 4
Sur l'écran d'accueil de VS Code, cliquez sur Clone Repository (ou via le menu File →
Open... / panneau latéral Source Control).
## 5
Collez l'URL HTTPS copiée, validez avec la touche Entrée, puis sélectionnez un dossier de
destination sur votre disque (ex: Documents/ICT-291/).
## 6
À l'invite Would you like to open the cloned repository?, confirmez en cliquant sur Open.
## 7
Si une boîte de dialogue Workspace Trust s'affiche, validez en cliquant sur Yes, I trust the
authors.
Partie C : Premier commit local et synchronisation (10 minutes)
## 1
Dans l'explorateur de fichiers de VS Code (barre latérale gauche), ouvrez le fichier README.md.
## 2
Ajoutez une phrase décrivant votre environnement local (ex: Environnement de travail
local configuré avec succès dans Visual Studio Code.).
## 3
Enregistrez le fichier avec le raccourci standard (Ctrl + S sur Windows ou Cmd + S sur
macOS).
## 4
Ouvrez le panneau Source Control (icône représentant des branches dans la barre latérale).
## 5
Cliquez sur l'icône + en face de README.md pour préparer le fichier (Stage).
## 6
Saisissez votre message professionnel dans la zone de texte :
Valide la liaison locale de VS Code et documente la configuration dans le README.
page 2

M291 · Fiche d’atelier · e1-2a — Certification GitHub Education & Clonage Local dans VS Code
## 7
Cliquez sur le bouton bleu Commit, puis sur le bouton Sync Changes (ou l'icône de double
flèche circulaire).
- Vérification & Contre-Épreuve Objective
## 1
Retournez sur votre navigateur web et rechargez la page d'accueil de votre dépôt GitHub.
## 2
Observez la date du dernier commit : elle atteste que la modification effectuée depuis votre
éditeur local a été transmise avec succès sur les serveurs distants de GitHub.
## 3
Votre chaîne de production locale-distante est officiellement opérationnelle !
page 3