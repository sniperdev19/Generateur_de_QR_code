# 🔳 Générateur de QR Code

> Projet 1/30 — **30 jours, 30 projets**

Une interface web simple et élégante pour transformer n'importe quel texte ou URL en image QR Code, téléchargeable en un clic.

---

## 📸 Aperçu

![Aperçu du générateur de QR Code](preview.png)

---

## ✨ Fonctionnalités

- 🔳 Génération instantanée de QR Code à partir de texte ou d'une URL
- 🎨 Personnalisation de la couleur du QR Code et du fond
- 📐 4 tailles disponibles : 128px, 200px, 300px, 400px
- ⬇️ Téléchargement du QR Code en image PNG
- ⌨️ Raccourci clavier `Ctrl + Entrée` pour générer rapidement
- 📱 Interface responsive (mobile-friendly)

---

## 🛠️ Technologies utilisées

| Technologie | Rôle |
|---|---|
| HTML5 | Structure de la page |
| CSS3 | Design (glassmorphism, dégradés, animations) |
| JavaScript (Vanilla) | Logique de génération et téléchargement |
| [QRCode.js](https://github.com/davidshimjs/qrcodejs) | Génération du QR Code (CDN) |

---

## 🚀 Lancement

Aucune installation requise. Il suffit d'ouvrir le fichier dans un navigateur :

```bash
# Via WAMP / serveur local
http://localhost/PROJETS/Generateur_de_QR_code/

# Ou directement
Ouvrir index.html dans votre navigateur
```

---

## 📁 Structure du projet

```
1_Generateur_de_QR_code/
├── index.html   # Structure HTML
├── style.css    # Styles et mise en page
├── script.js    # Logique JavaScript
└── README.md    # Ce fichier
```

---

## 📖 Utilisation

1. Saisissez un **texte** ou une **URL** dans le champ prévu
2. Choisissez la **taille**, la **couleur** et la **couleur de fond**
3. Cliquez sur **Générer** (ou `Ctrl + Entrée`)
4. Cliquez sur **⬇ Télécharger le QR Code** pour sauvegarder l'image

---

## 📅 Contexte

Ce projet fait partie du défi **"30 jours, 30 projets"** — un projet web réalisé chaque jour pour pratiquer et progresser en développement front-end.
