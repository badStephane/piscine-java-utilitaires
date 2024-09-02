# Piscine Java - Gestion des Exercices

Ce projet contient des scripts et des fichiers Makefile pour automatiser la création, la gestion, et l'organisation des exercices de la "Piscine Java". Les exercices sont organisés par quêtes, et chaque quête peut contenir plusieurs exercices.

## Structure du Répertoire

Le projet est structuré de la manière suivante :

- `Makefile` : Contient des tâches pour créer, compiler, exécuter, et nettoyer les fichiers d'exercices.
- `moveDirectories.js` : Script Node.js pour déplacer les répertoires d'exercices dans leurs quêtes respectives.
- `downloadAndExtract.js` : Script Node.js pour télécharger les fichiers README, extraire les classes Java, et créer les fichiers nécessaires pour chaque exercice.

## Utilisation du Makefile

Le `Makefile` est utilisé pour automatiser les tâches courantes, telles que la création d'exercices, la compilation, et l'exécution. Voici les principales commandes disponibles :

### Commandes Disponibles

- **Compiler un exercice** :

```bash
     make EXERCISE_NAME=NomExercice compile
```

Compile le fichier Java de l'exercice spécifié.

- **Exécuter un exercice** :

```bash
     make EXERCISE_NAME=NomExercice run
```

Exécute le fichier ExerciseRunner.java pour tester l'exercice.

- **Nettoyer les fichiers de compilation** :

```bash
     make clean
```

Supprime les fichiers générés lors de la compilation.

- **Gérer le dépôt Git** :

```bash
    make git
```

Ajoute les changements dans le répertoire de l'exercice au dépôt Git, les commite avec un message par défaut, et les pousse sur le dépôt distant.

## Script de Déplacement des Exercices

Le fichier move.js est un script Node.js qui permet de déplacer les répertoires d'exercices dans leurs quêtes respectives en fonction des informations contenues dans allQuests.json.

## Utilisation

Exécutez le script avec Node.js :

```bash
    node move.js
```

Le script va créer les répertoires de quêtes si nécessaire, et déplacer les répertoires d'exercices dans les quêtes appropriées.

## Script de Téléchargement et d'Extraction

Le script downloadAndExtract.js télécharge le fichier README.md d'un exercice depuis une URL spécifiée, extrait les classes Java, et crée les fichiers nécessaires pour l'exercice.

## Utilisation

Exécutez le script avec Node.js en passant le nom de l'exercice en argument :

```bash
    node downloadAndExtract.js NomExercice
```

Le script va créer un répertoire pour l'exercice, télécharger le fichier 
`README.md`, et extraire les classes Java pour les créer dans le répertoire de l'exercice.

# Démonstration avec `EXERCISE_NAME=Chifoumi`

## 1. Créer un exercice `Chifoumi` avec le Makefile

Utilisez la commande suivante pour créer l'exercice `Chifoumi` :

```bash
     node downloadAndExtract.js Chifoumi
```

Cette commande va :

- Créer un répertoire nommé `Chifoumi`.
- Générer un fichier `Chifoumi/Chifoumi.java` avec une classe Java de base et y mettre ce qui est dans le README.md.
- Générer un fichier `Chifoumi/ExerciseRunner.java` avec comme contenu ce qui se trouve dans le README.md pour tester l'exercice.

## 2. Compiler l'exercice `Chifoumi`

Après avoir créé les fichiers, compilez l'exercice avec la commande :

```bash
     make EXERCISE_NAME=Chifoumi compile
```

Cette commande va compiler les fichiers Java dans le répertoire `Chifoumi/build`.

## 3. Tester l'exercice `Chifoumi`

Exécutez le fichier `ExerciseRunner.java` pour tester votre code :

```bash
     make EXERCISE_NAME=Chifoumi run
```

## 4. Compiler et executer en même temps

```bash
     make EXERCISE_NAME=Chifoumi
```

## 5. Commit l'exercice

```bash
     make EXERCISE_NAME=Chifoumi git
```     


Cette commande va exécuter le code Java compilé.

## 6. Organiser les fichiers avec `move.js`

Si vous avez plusieurs exercices et que vous voulez les organiser par quêtes, vous pouvez utiliser le script `move.js`.

## Exemple de contenu pour `Chifoumi.java`

Le fichier `Chifoumi/Chifoumi.java` pourrait ressembler à ceci :

```java
public class Chifoumi {

    public enum ChifoumiAction {
        ROCK, PAPER, SCISSOR
    }

    public static ChifoumiAction getActionBeatenBy(ChifoumiAction chifoumiAction) {
        switch (chifoumiAction) {
            case ROCK:
                return ChifoumiAction.PAPER;
            case PAPER:
                return ChifoumiAction.SCISSOR;
            case SCISSOR:
                return ChifoumiAction.ROCK;
            default:
                throw new AssertionError();
        }
    }
}
```

## Exemple de contenu pour `ExerciseRunner.java`

Le fichier `Chifoumi/ExerciseRunner.java` pourrait ressembler à ceci :

```java
public class ExerciseRunner {

    public static void main(String[] args) {
        System.out.println(Chifoumi.getActionBeatenBy(Chifoumi.ChifoumiAction.ROCK));
        System.out.println(Chifoumi.getActionBeatenBy(Chifoumi.ChifoumiAction.PAPER));
        System.out.println(Chifoumi.getActionBeatenBy(Chifoumi.ChifoumiAction.SCISSOR));
    }
}
```

## 7. Vérifier les résultats

Après avoir exécuté le script avec la commande `make EXERCISE_NAME=Chifoumi run`, vous devriez voir le résultat dans le terminal, qui pourrait ressembler à :

```plaintext
PAPER
SCISSOR
ROCK
```

## 8. Organiser les fichiers dans des répertoires

Si vous avez un fichier `allQuests.json` qui contient la structure des quêtes et des exercices, vous pouvez exécuter le script `move.js` pour organiser les exercices dans leurs répertoires respectifs.

```bash
     node move.js
```

Cela va créer les répertoires de quêtes et déplacer les répertoires d'exercices dans les quêtes appropriées.
