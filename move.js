#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

const _questData = fs.readFileSync("allQuests.json", 'utf-8');

const questData = JSON.parse(_questData);

const sourceDir = './';
const destinationDir = './';

function moveExerciseFiles(questName, exercises) {
     const questPath = path.join(destinationDir, questName);
     fs.mkdirSync(questPath, { recursive: true });

     exercises.forEach(exercise => {
          const sourceFilePath = path.join(sourceDir, `${exercise}`);
          const destinationFilePath = path.join(questPath, `${exercise}`);

          if (fs.existsSync(sourceFilePath)) {
               fs.renameSync(sourceFilePath, destinationFilePath);
               console.log(`Moved ${exercise}.java to ${questPath}`);
          } else {
               console.error(`File ${exercise}.java not found in ${sourceDir}`);
          }
     });
}

for (const questName in questData) {
     if (questData.hasOwnProperty(questName)) {
          const exercises = questData[questName];
          moveExerciseFiles(questName, exercises);
     }
}

console.log('All files have been moved successfully.');
