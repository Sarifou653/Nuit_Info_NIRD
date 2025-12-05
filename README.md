# 🛡️ NIRD - Le Village Numérique Résistant

Application web interactive créée pour la **Nuit de l'Info 2025** sur le thème "Le Village Numérique Résistant : Comment les établissements scolaires peuvent tenir tête aux Big Tech ?"

## 📋 Description

Cette application web permet au public (élèves, enseignants, familles, collectivités) de comprendre comment un établissement peut réduire ses dépendances numériques et entrer dans la démarche NIRD (Numérique Inclusif, Responsable et Durable), de manière progressive, réaliste et motivante.

L'application offre une **expérience ludique, engageante et pédagogique** pour :
- Sensibiliser aux enjeux de la dépendance aux Big Tech
- Comprendre les trois piliers de NIRD : Inclusif, Responsable, Durable
- Découvrir les solutions concrètes et progressives
- Rejoindre une communauté d'établissements en transition

## 🎯 Thématique : David contre Goliath

L'application utilise la métaphore du village d'Astérix qui résiste à un empire numérique puissant (Goliath). Les établissements scolaires peuvent, comme Astérix et son village, devenir :
- **Ingénieux** : Trouver des solutions créatives
- **Autonomes** : Réduire la dépendance aux Big Tech
- **Créatifs** : Innover dans leur approche pédagogique

## ✨ Fonctionnalités Principales

### 1. **Système de Gamification Narrative** 🎮
- **Énigmes interactives** : Résoudre les énigmes de la résistance numérique
- **Scénarios de choix** : Prendre des décisions stratégiques pour la transition
- **Quiz pédagogique** : Tester ses connaissances sur NIRD
- **Système de résistance** : Barre de progression "Niveau de Résistance" (Novice → Maître NIRD)

### 2. **Contenu Pédagogique Complet** 📚
- **Histoire de l'Empire vs Village** : Présentation des enjeux
- **6 Activités principales de NIRD** :
  - Sensibilisation à la sobriété numérique
  - Encouragement du réemploi et reconditionnement
  - Promotion de Linux et logiciels libres
  - Mutualisation via la Forge des communs
  - Accompagnement à la transition numérique
  - Co-construction de solutions locales

### 3. **Roadmap Interactive** 🗺️
Parcours progressif en 6 étapes pour une établissement qui commence sa transition NIRD

### 4. **Solutions NIRD** 💡
- Linux contre l'obsolescence (🐧)
- Réemploi et reconditionnement (♻️)
- Logiciels libres (🔓)
- Sobriété numérique (🌿)
- Mutualisation des ressources (🤝)
- Solutions locales (🏠)

### 5. **Simulateur d'Économies** 💰
Outil interactif pour calculer les économies potentielles :
- Économies sur les licences logicielles
- Nombre d'ordinateurs réutilisables
- Impact économique total estimé

### 6. **Communauté et Ressources** 🌐
- Informations détaillées sur les acteurs NIRD
- Témoignages du lycée Carnot
- Ressources officielles et médias
- Lien vers le site officiel NIRD et la Forge des communs

## 🎨 Design et UX

- **Design moderne et attractif** : Utilisation de gradients, animations fluides et layout responsive
- **Navigation intuitive** : Menu fixe, sections bien organisées, smooth scroll
- **Accessibilité** : Contraste approprié, police lisible, dimensions d'interaction généreuses
- **Animations engageantes** : Transitions fluides, feedback visuels, iconographie riche

## 📊 Contenu Structuré

### 1. Navigation (Navbar)
- Logo NIRD animé
- Menu de navigation avec ancres
- Menu hamburger responsive

### 2. Sections Principales

- **Hero** : Présentation accrochante avec appel à l'action
- **Histoire** : L'Empire Numérique vs Le Village Résistant
- **Défis** : Système gamifié multi-modes (énigmes, scénarios, quiz)
- **Roadmap** : Étapes de transition progressive
- **Solutions** : 6 solutions NIRD avec détails
- **Simulateur** : Outil de calcul interactif
- **Communauté** : Détails sur NIRD, acteurs, ressources
- **Footer** : Informations et mentions légales

## 🛠️ Technologies

- **HTML5** : Structure sémantique
- **CSS3** : Design responsive, gradients, animations, flexbox, grid
- **JavaScript (ES6+)** : Interactivité sans dépendances externes
- **Polices** : Google Fonts (Inter)
- **Icônes** : Emoji natifs pour un rendu universel

## ⚙️ Installation

### Déploiement Local

```bash
# Option 1 : Ouvrir directement dans un navigateur
# Clic droit sur index.html → Ouvrir avec → Navigateur

# Option 2 : Serveur local Python 3
python -m http.server 8000
# Puis accédez à http://localhost:8000

# Option 3 : Serveur local Node.js
npx http-server
# Puis accédez à http://localhost:8080

# Option 4 : Serveur local PHP
php -S localhost:8000
# Puis accédez à http://localhost:8000
```

### Déploiement en Production

#### GitHub Pages
```bash
git init
git add .
git commit -m "Initial commit - NIRD project"
git remote add origin https://github.com/votre-username/nird.git
git push -u origin main
```

Puis activez GitHub Pages dans les paramètres du repository.

#### Netlify
1. Allez sur [Netlify.com](https://www.netlify.com/)
2. Connectez-vous avec GitHub
3. Sélectionnez ce repository
4. Cliquez sur "Deploy"

#### Vercel
```bash
npm i -g vercel
vercel
```

#### Hébergeur web classique
Uploadez les fichiers via FTP/SFTP sur votre serveur web.

## 📝 Contenu Principal

### Trois Piliers de NIRD
- **🤝 Inclusif** : Numérique accessible à tous
- **🌱 Responsable** : Respectueux et éthique
- **♻️ Durable** : Solutions pérennes et autonomes

### Problèmes de l'Empire Numérique
- 💸 Licences coûteuses
- 🗑️ Obsolescence programmée
- 🌍 Données stockées hors UE
- 🔒 Écosystèmes fermés

### Acteurs de NIRD
- 👨‍🎓 Élèves et éco-délégués
- 👩‍🏫 Enseignants
- 🏫 Directions d'établissements
- 💻 Techniciens et administrateurs
- 🤝 Associations partenaires
- 🏛️ Collectivités territoriales

## 🔗 Ressources

- **Site officiel NIRD** : https://nird.forge.apps.education.fr/
- **Forge des communs** : https://forge.apps.education.fr/
- **Lycée Carnot (origine du projet)** : Bruay-la-Buissière (Hauts-de-France)

### Médias de Référence
- France 3 Alpes : Windows 11 : l'alternative libre (2 min)
- France Inter : Mises à jour de Windows et obsolescence programmée (4 min)
- France Info : L'État obligé de jeter des ordinateurs (3 min)

## 📄 Licence

Ce projet est distribué sous licence **MIT**.

Voir le fichier [LICENSE](LICENSE) pour plus de détails.

### Esprit de la Licence

Cette application respecte l'esprit de NIRD :
- ✅ Libre et gratuite
- ✅ Modifiable et améliorable
- ✅ Partage encouragé
- ✅ Ressources libres de droit

## 🤝 Contribution

Les contributions sont les bienvenues ! Pour contribuer :

1. **Fork** ce repository
2. Créez une branche (`git checkout -b feature/my-feature`)
3. Commitez vos changements (`git commit -am 'Add my feature'`)
4. Pushez vers la branche (`git push origin feature/my-feature`)
5. Ouvrez une Pull Request

Respectez l'esprit NIRD dans vos contributions !

## 👥 Crédits

Créé pour la **Nuit de l'Info 2025** sur le sujet du Village Numérique Résistant.

Merci à :
- Le collectif enseignant NIRD
- La Direction du numérique pour l'éducation
- Le lycée Carnot de Bruay-la-Buissière
- La communauté du logiciel libre
- La Forge des communs numériques éducatifs

## 📞 Support

Pour des questions sur NIRD ou cette application :
- Visitez : https://nird.forge.apps.education.fr/
- Consultez la Forge des communs
- Contactez le collectif enseignant NIRD

---

**Soyez les Astérix du numérique ! Résistez à l'empire ! 🛡️**

*"L'important est de transmettre l'esprit de résistance numérique propre à NIRD : ingénieux, autonome, et créatif."*

#### Option 3 : Vercel
1. Créez un compte sur [Vercel](https://vercel.com/)
2. Importez le projet
3. Déployez en un clic

#### Option 4 : Autres hébergeurs
- **Surge.sh** : `surge`
- **Firebase Hosting** : `firebase deploy`
- **GitLab Pages**
- Tout hébergeur web statique

## 📁 Structure du projet

```
.
├── index.html          # Page principale
├── styles.css          # Styles CSS
├── script.js           # Logique JavaScript
└── README.md           # Documentation
```

## 🛠️ Technologies utilisées

- **HTML5** : Structure sémantique
- **CSS3** : Styles modernes avec animations et responsive design
- **JavaScript (Vanilla)** : Interactivité sans dépendances
- **Google Fonts** : Police Inter (chargée depuis CDN)

## 📝 Licence

Ce projet est sous **licence libre** (Licence MIT).

```
Licence MIT

Copyright (c) 2025 Mr Bots - Nuit de l'Info 2025 - Projet NIRD

L'autorisation est accordée, gratuitement, à toute personne obtenant une copie
de ce logiciel et des fichiers de documentation associés (le "Logiciel"), de traiter
le Logiciel sans restriction, y compris sans limitation les droits
d'utiliser, copier, modifier, fusionner, publier, distribuer, sous-licencier et/ou vendre
des copies du Logiciel, et de permettre aux personnes auxquelles le Logiciel est
fourni de le faire, sous réserve des conditions suivantes :

L'avis de copyright ci-dessus et cet avis d'autorisation doivent être inclus dans toutes
les copies ou parties substantielles du Logiciel.

LE LOGICIEL EST FOURNI "TEL QUEL", SANS GARANTIE D'AUCUNE SORTE, EXPRESSE OU
IMPLICITE, Y COMPRIS MAIS SANS S'Y LIMITER LES GARANTIES DE QUALITÉ MARCHANDE,
D'ADÉQUATION À UN USAGE PARTICULIER ET D'ABSENCE DE CONTREFAÇON. EN AUCUN CAS LES
AUTEURS OU TITULAIRES DU DROIT D'AUTEUR NE POURRONT ÊTRE TENUS RESPONSABLES DE TOUTE RÉCLAMATION,
DOMMAGE OU AUTRE RESPONSABILITÉ, QUE CE SOIT DANS UNE ACTION EN CONTRAT, DÉLIT OU AUTRE,
DÉCOULANT DE, HORS DE OU EN RELATION AVEC LE LOGICIEL OU L'UTILISATION OU D'AUTRES OPÉRATIONS
DANS LE LOGICIEL.
```

## 🎯 Objectifs du projet

- ✅ Sensibiliser aux enjeux de la dépendance numérique
- ✅ Présenter la démarche NIRD de manière accessible
- ✅ Proposer une expérience ludique et engageante
- ✅ Faciliter la compréhension des solutions alternatives
- ✅ Encourager l'adoption de pratiques numériques responsables

## 🔗 Ressources NIRD

- **Site officiel** : https://nird.forge.apps.education.fr/
- **Forge des communs** : https://forge.apps.education.fr/

## 👥 Auteurs

**Mr Bots** - Créé dans le cadre de la **Nuit de l'Info 2025** - Défi International

## 📞 Contact

Pour toute question sur le projet NIRD, consultez le site officiel ou contactez le collectif enseignant NIRD.

---

**Bonne Nuit de l'Info 2025 ! 🎉**

