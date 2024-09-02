# Nom du répertoire de l'exercice
EXERCISE_NAME ?= IntOperations

# Dossier de build
BUILD_DIR = $(EXERCISE_NAME)/build

# Fichiers sources
SOURCES = $(wildcard $(EXERCISE_NAME)/*.java)

# Commandes
JAVAC = javac
JAVA = java
GIT = git

# Tâches Makefile
all: compile run

compile:
	@mkdir -p $(BUILD_DIR)
	$(JAVAC) $(SOURCES) -d $(BUILD_DIR)

run:
	$(JAVA) -cp $(BUILD_DIR) ExerciseRunner

clean:
	@rm -rf $(BUILD_DIR)

git:
	$(GIT) add $(EXERCISE_NAME)/
	$(GIT) commit -m "Add $(EXERCISE_NAME) exercise solution"
	$(GIT) push

.PHONY: all create compile run clean git
