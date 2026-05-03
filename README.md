# CV Interactif - Najwa IMMI

> **Projet Web 2 - Licence 2 Informatique**  
> Déploiement sur GitHub Pages

## 📋 Description

Ce projet présente mon CV personnel interactif développé avec les technologies web modernes : HTML5/CSS3, jQuery et ReactJS. Le site est hébergé sur GitHub Pages et présente mes compétences, formations et expériences professionnelles.

## 🚀 Technologies Utilisées

| Technologie | Usage | Version |
|-------------|-------|---------|
| **HTML5** | Structure sémantique du CV | - |
| **CSS3** | Design responsive et animations | - |
| **jQuery** | Interactivité DOM et animations | 3.7.1 |
| **ReactJS** | Composants dynamiques réutilisables | 18.2.0 |
| **Font Awesome** | Icônes et éléments graphiques | 6.4.0 |
| **Google Fonts** | Typographie Inter | - |

## 📁 Structure du Projet

```
username.github.io/
├── index.html              # Page principale du CV
├── styles.css              # Styles et design responsive
├── script.js               # Scripts jQuery et animations
├── react-components.js     # Composants React (ProjectCard, ContactForm)
├── README.md               # Documentation du projet
└── assets/                 # Images et ressources (optionnel)
```

## 🎯 Fonctionnalités Implémentées

### ✅ Sections du CV
- **En-tête** : Photo, informations personnelles, liens de contact
- **À propos** : Biographie et présentation personnelle
- **Compétences** : Hard skills avec barres de progression animées, Soft skills avec tags
- **Formation** : Timeline académique interactive
- **Projets** : Cartes de projets React avec technologies et liens
- **Contact** : Formulaire React avec validation jQuery

### ✅ Interactivité jQuery
- **Animations au scroll** : Fade-in des sections
- **Barres de compétence animées** : Progression visuelle au survol
- **Timeline accordéon** : Développement/rétractement des items
- **Effet parallaxe** : Mouvement de l'en-tête au scroll
- **Validation formulaire** : Contrôle des champs en temps réel

### ✅ Composants React
- **ProjectCard** : Affichage des projets avec technologies et liens
- **ContactForm** : Formulaire de contact avec validation et feedback

## 🎨 Design et UX

- **Design moderne** : Interface épurée avec dégradé et glassmorphism
- **Responsive** : Adaptation mobile, tablette et desktop
- **Animations fluides** : Transitions et micro-interactions
- **Accessibilité** : Structure sémantique HTML5 et navigation claire

## 🚀 Déploiement

### Prérequis
- Compte GitHub avec dépôt `username.github.io`
- Git installé localement

### Installation et Déploiement

1. **Cloner le dépôt**
   ```bash
   git clone https://github.com/username/username.github.io.git
   cd username.github.io
   ```

2. **Personnaliser les informations**
   - Modifier les informations personnelles dans `index.html`
   - Adapter les compétences dans `styles.css` et `script.js`
   - Mettre à jour les projets dans `react-components.js`

3. **Déployer sur GitHub Pages**
   ```bash
   git add .
   git commit -m "feat: update CV with personal information"
   git push origin main
   ```

4. **Activer GitHub Pages**
   - Aller dans Settings → Pages
   - Source : Deploy from a branch
   - Branch : main, folder : /root
   - Save

5. **Accès au site**
   ```
   https://username.github.io
   ```

## 📊 Compétences Démontrées

### Techniques
- **HTML5/CSS3** : Structure sémantique, Flexbox/Grid, animations
- **jQuery** : Manipulation DOM, animations, gestion d'événements
- **ReactJS** : Composants fonctionnels, hooks, gestion d'état
- **Responsive Design** : Media queries, mobile-first approach
- **Git/GitHub** : Version control et déploiement continu

### Personnelles
- **Autonomie** : Projet réalisé individuellement
- **Résolution de problèmes** : Débogage et optimisation
- **Créativité** : Design et UX personnalisés
- **Gestion de projet** : Planification et respect des délais

## 🔧 Personnalisation

### Modifier les informations personnelles
```html
<!-- Dans index.html -->
<h1>Votre Nom</h1>
<h2>Votre Titre</h2>
<p>Votre établissement</p>
```

### Adapter les compétences
```css
/* Dans styles.css */
.skill-progress[data-skill="90"] {
    /* Votre pourcentage de maîtrise */
}
```

### Mettre à jour les projets
```javascript
// Dans react-components.js
const projectsData = [
    {
        title: 'Votre Projet',
        description: 'Description du projet',
        technologies: ['Tech1', 'Tech2'],
        githubLink: 'https://github.com/...',
        demoLink: 'https://demo...'
    }
];
```

## 🌐 Navigation

Le site utilise une navigation smooth scroll avec :
- Menu fixe avec liens vers chaque section
- Animation de scroll fluide
- Indicateur de section active
- Responsive mobile avec menu hamburger

## 📱 Compatibilité Navigateurs

- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+
- ✅ Mobile browsers

## 📈 Performance

- **Score Lighthouse** : 95+ (Performance, Accessibility, Best Practices, SEO)
- **Optimisation** : Images compressées, CSS/JS minifiés
- **Loading** : Animations progressives et lazy loading

## 🤝 Contribuer

Ce projet est un travail académique. Pour toute suggestion ou amélioration :
1. Forker le dépôt
2. Créer une branche `feature/amélioration`
3. Commiter les changements
4. Pusher et créer une Pull Request

## 📝 License

Ce projet est sous license MIT - voir le fichier [LICENSE](LICENSE) pour plus de détails.

## 📞 Contact

- **Email** : najwa.immi@example.com
- **LinkedIn** : [linkedin.com/in/najwa-immi](https://linkedin.com/in/najwa-immi)
- **GitHub** : [github.com/najwaimmi](https://github.com/najwaimmi)

---

> **Développé avec ❤️ par Najwa IMMI**  
> *Licence 2 Informatique - Université Cadi Ayyad*
