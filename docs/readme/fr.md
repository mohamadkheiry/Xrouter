# Xrouter

Xrouter est la passerelle d’IA personnelle de Mohammad Reza Kheiry. Accédez à vos modèles locaux et à vos fournisseurs cloud depuis une seule adresse grâce à des API compatibles avec OpenAI, Gemini et Anthropic.

<div dir="ltr">

[English](../../README.md) · [فارسی](fa.md) · [العربية](ar.md) · [Deutsch](de.md) · [Español](es.md) · **Français** · [Português (Brasil)](pt-BR.md) · [Русский](ru.md) · [简体中文](zh-CN.md) · [日本語](ja.md) · [한국어](ko.md) · [繁體中文](zh-TW.md) · [Tiếng Việt](vi.md) · [Türkçe](tr.md) · [Italiano](it.md) · [Nederlands](nl.md) · [Polski](pl.md) · [Українська](uk.md) · [Português (Portugal)](pt-PT.md) · [עברית](he.md) · [اردو](ur.md) · [हिन्दी](hi.md) · [বাংলা](bn.md) · [Bahasa Indonesia](id.md) · [ខ្មែរ](km.md) · [Tagalog](tl.md) · [ไทย](th.md) · [Čeština](cs.md) · [Dansk](da.md) · [Ελληνικά](el.md) · [Suomi](fi.md) · [Magyar](hu.md) · [Norsk](no.md) · [Română](ro.md) · [Svenska](sv.md)

</div>

## Installation à partir du code source

Exécutez ces commandes dans le répertoire du projet avec Node.js 22 et npm.

```sh
npm install
npm run build
npm start
```

Une fois la compilation terminée, sous Windows, vous pouvez exécuter [Start-Xrouter.cmd](../../Start-Xrouter.cmd) à la place de `npm start`. Pour arrêter le serveur, utilisez `Ctrl+C`.

## Première connexion

1. Ouvrez le [Tableau de bord](http://127.0.0.1:21128/dashboard). L’interface s’affiche d’abord en persan. Choisissez une autre langue dans le menu des langues.
2. Le mot de passe initial se trouve dans le fichier `first-login.txt` du répertoire de données. Gardez-le confidentiel et définissez un nouveau mot de passe dans votre profil.
3. Dans [Fournisseurs](http://127.0.0.1:21128/dashboard/providers), associez un compte ou un service local. Créez une clé API distincte dans [Point de terminaison](http://127.0.0.1:21128/dashboard/endpoint).
4. Dans votre client compatible avec OpenAI, définissez `http://127.0.0.1:21128/v1` comme URL de base et saisissez la nouvelle clé API. Les modèles disponibles dépendent de vos fournisseurs et des autorisations de votre compte.
5. Dans l’[Explorateur d’API](http://127.0.0.1:21128/dashboard/xrouter), copiez un exemple de requête. Les exemples ne s’exécutent pas automatiquement. L’envoi d’une requête à un fournisseur payant peut entraîner des frais.

## Paramètres locaux

Par défaut, le serveur n’accepte que les connexions provenant de cet ordinateur. Utilisez `XROUTER_PORT` pour changer le port et `XROUTER_DATA_DIR` pour changer le répertoire de données. Pour choisir votre propre mot de passe initial, définissez `XROUTER_INITIAL_PASSWORD` avant de démarrer le serveur.

- Windows · `%APPDATA%\xrouter\first-login.txt`
- Linux / macOS · `~/.xrouter/first-login.txt`

Cette installation n’importe aucun compte ni aucune donnée de 9Router. Les mises à jour automatiques, l’envoi de données de télémétrie au projet d’origine et la publication automatique sont désactivés.

## Identifiants facultatifs des fournisseurs

Le code source public ne contient pas les identifiants client des services tiers. Avant le démarrage, définissez parmi les variables ci-dessous celles qui correspondent aux intégrations utilisées. Utilisez l’identifiant client obtenu lors de votre inscription OAuth. N’enregistrez jamais de secrets dans le dépôt.

```text
XROUTER_ANTIGRAVITY_CLIENT_ID
XROUTER_ANTIGRAVITY_CLIENT_SECRET
XROUTER_GOOGLE_AI_PLAN_CLIENT_ID
XROUTER_GOOGLE_AI_PLAN_CLIENT_SECRET
XROUTER_GOOGLE_CLIENT_ID
XROUTER_GOOGLE_CLIENT_SECRET
XROUTER_IFLOW_CLIENT_ID
XROUTER_IFLOW_CLIENT_SECRET
XROUTER_WINDSURF_FIREBASE_API_KEY
```

## Tests

Installez les dépendances de test séparément. La dernière commande nécessite que la compilation soit terminée et utilise un serveur de test local.

```sh
npm --prefix tests install
npm --prefix tests test -- unit/xrouter.test.js unit/xrouter-password.test.js unit/persian-locale.test.js unit/readme-locales.test.js
node tests/xrouter-loopback.cjs
```

## Contribuer à Xrouter

Nous accueillons avec plaisir les corrections de bugs, les nouvelles fonctionnalités, les contributions à la documentation et les traductions.

1. Créez un [fork](https://github.com/mohamadkheiry/Xrouter/fork) du dépôt, clonez-le et créez une branche à partir de la dernière version de `main`.
2. Limitez-vous à une seule modification. Ajoutez ou mettez à jour les tests si nécessaire et exécutez les vérifications pertinentes indiquées ci-dessus. Excluez les secrets, les paramètres locaux et les journaux privés.
3. Enregistrez vos modifications dans un commit et poussez la branche vers votre fork. Ouvrez [Comparer les forks](https://github.com/mohamadkheiry/Xrouter/compare) (**compare across forks**), choisissez votre fork et votre branche comme source et `mohamadkheiry/Xrouter:main` comme destination.
4. Sélectionnez **Create pull request**. Décrivez le problème, l’intérêt de la modification et ce que vous avez testé. Si vous avez modifié l’interface, joignez une capture d’écran sans données privées.

## Sources et licence

Xrouter repose sur [decolua/9router](https://github.com/decolua/9router) v0.6.5. Consultez les [modifications apportées](../../XROUTER-SOURCES.md), la [licence MIT](../../LICENSE) et la [documentation d’origine](../../README.upstream.md). Utilisez les commandes et le port indiqués sur cette page pour Xrouter.

Copyright (c) 2024–2026 decolua and contributors.
