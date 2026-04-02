# 🎮 FizzBuzz — Le Jeu des Multiples

Un mini-jeu interactif basé sur le célèbre exercice **FizzBuzz**, développé en HTML, CSS et JavaScript vanilla.

---

## 📖 Description

FizzBuzz est un jeu de logique où l'utilisateur entre un nombre et obtient un résultat selon les règles des multiples :

| Résultat   | Condition         |
|------------|-------------------|
| **FIZZ**   | Multiple de 5     |
| **BUZZ**   | Multiple de 10    |
| **FIZZBUZZ** | Multiple de 15  |

---

## 🗂️ Structure du projet

```
fizzbuzz/
├── Fizzbuzz.html       # Page principale du jeu
├── style/
│   └── index.css       # Styles de l'interface
└── config.Js           # Logique du jeu (vérification des multiples)
```

---

## 🚀 Lancement

Aucune installation requise. Il suffit d'ouvrir le fichier `Fizzbuzz.html` dans un navigateur web.

```bash
# Exemple avec un navigateur depuis le terminal
open Fizzbuzz.html       # macOS
xdg-open Fizzbuzz.html   # Linux
start Fizzbuzz.html      # Windows
```

---

## 🎯 Fonctionnement

1. L'utilisateur saisit un nombre dans le champ de texte.
2. Il clique sur le bouton **GO**.
3. Le résultat s'affiche dans la zone de résultat :
   - **FIZZ** si le nombre est un multiple de 5
   - **BUZZ** si le nombre est un multiple de 10
   - **FIZZBUZZ** si le nombre est un multiple de 15
   - Le **nombre lui-même** dans les autres cas

---

## 🛠️ Technologies utilisées

- **HTML5** — Structure de la page
- **CSS3** — Mise en forme et styles (`style/index.css`)
- **JavaScript** — Logique du jeu (`config.Js`)

---

## 📌 Règles du jeu (rappel)

> - Tout multiple de **5** → **FIZZ**
> - Tout multiple de **10** → **BUZZ**
> - Tout multiple de **15** → **FIZZBUZZ**
> - Tout autre nombre → affichage du nombre

---

## 👤 Auteur

Projet développé à titre éducatif pour pratiquer les bases du développement web et la logique de programmation.

---

## 📄 Licence

Ce projet est libre d'utilisation à des fins personnelles et éducatives.
