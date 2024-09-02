Pour bien formater les logs Git, vous pouvez utiliser différentes options et personnalisations pour obtenir des informations claires et organisées. Voici quelques façons de le faire :

### 1. **Affichage de base**
```bash
git log
```
Cette commande affiche la liste des commits dans l'ordre chronologique inverse.

### 2. **Affichage compact avec une seule ligne par commit**
```bash
git log --oneline
```
Chaque commit est affiché sur une seule ligne avec son hash court et le message de commit.

### 3. **Affichage avec une visualisation de l'arborescence**
```bash
git log --oneline --graph --decorate
```
Cette commande affiche les commits avec une représentation graphique de l'arborescence des branches et des merges.

### 4. **Format personnalisé**
Vous pouvez utiliser `--pretty=format:` pour personnaliser l'affichage des logs. Voici quelques exemples :

- **Afficher le hash complet et le message de commit :**
  ```bash
  git log --pretty=format:"%H - %s"
  ```

- **Afficher le hash court, la date, l'auteur et le message de commit :**
  ```bash
  git log --pretty=format:"%h - %an, %ar : %s"
  ```
  - `%h` : Hash court du commit
  - `%an` : Nom de l'auteur
  - `%ar` : Date relative (par exemple, "2 weeks ago")
  - `%s` : Sujet (message) du commit

- **Afficher un log plus détaillé :**
  ```bash
  git log --pretty=format:"%C(yellow)%h%C(reset) - %C(cyan)%an%C(reset) - %C(green)%ar%C(reset)%n%s%n%b%n"
  ```
  - `%C(color)` : Ajouter de la couleur (par exemple, `%C(red)` pour rouge, `%C(reset)` pour réinitialiser la couleur)
  - `%b` : Corps du message de commit

### 5. **Afficher un nombre spécifique de commits**
```bash
git log -n 5
```
Cela affiche uniquement les 5 derniers commits.

### 6. **Filtrage des commits par auteur**
```bash
git log --author="Nom de l'auteur"
```
Affiche uniquement les commits faits par un auteur spécifique.

### 7. **Filtrage par date**
```bash
git log --since="2 weeks ago" --until="yesterday"
```
Affiche les commits faits dans un intervalle de temps spécifique.

### 8. **Afficher les fichiers modifiés dans chaque commit**
```bash
git log --name-only
```
Affiche les fichiers modifiés pour chaque commit.

### 9. **Afficher le diff pour chaque commit**
```bash
git log -p
```
Affiche les modifications en ligne pour chaque commit.

### 10. **Combinaison de plusieurs options**
```bash
git log --oneline --graph --decorate --all
```
Cette commande combine plusieurs options pour afficher un log compact, avec une représentation graphique et des décorations de branches.

### 11. **Alias Git pour un log personnalisé**
Vous pouvez créer un alias pour un log fréquemment utilisé dans votre fichier `.gitconfig` :

```bash
git config --global alias.lg "log --color --graph --pretty=format:'%C(yellow)%h%C(reset) - %C(cyan)%an%C(reset) %C(green)%ar%C(reset) %C(red)%d%C(reset)%n''%C(white)%s%C(reset)' --abbrev-commit"
```

Ensuite, utilisez simplement `git lg` pour afficher un log formaté.

### 12. **Utilisation des templates de log**
Si vous souhaitez une personnalisation poussée, vous pouvez également créer un fichier de configuration spécifique à votre projet où vous définissez votre propre format de log.

### Conclusion
Le formatage des logs Git vous permet d’adapter l'affichage des commits à vos besoins, que ce soit pour un aperçu rapide ou une analyse détaillée. N'hésitez pas à expérimenter avec les options `--pretty=format:` pour obtenir le résultat qui vous convient le mieux. 