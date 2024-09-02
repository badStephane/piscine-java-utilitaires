#!/usr/bin/env node

const fs = require('fs');
const https = require('https');

const EXERCISE_NAME = process.argv[2];
const BASE_URL = `https://learn.zone01dakar.sn/git/root/public/raw/branch/master/subjects/java/piscine/${EXERCISE_NAME}/`;
const README_FILE = 'README.md';
const EXERCISE_FILE = `${EXERCISE_NAME}.java`;
const RUNNER_FILE = 'ExerciseRunner.java';

function downloadFile(url, dest, cb) {
    const file = fs.createWriteStream(dest);
    https.get(url, (response) => {
        response.pipe(file);
        file.on('finish', () => {
            file.close(cb);
        });
    }).on('error', (err) => {
        fs.unlink(dest);
        if (cb) cb(err.message);
    });
}

function extractContent(fileName, pattern, outputFile) {
    const data = fs.readFileSync(fileName, 'utf8');
    const regex = new RegExp(`${pattern}[\\s\\S]*?\\n}`, 'g');
    const match = data.match(regex);
    if (match) {
        fs.writeFileSync(outputFile, match[0]);
    } else {
        console.error(`Failed to extract content matching pattern: ${pattern}`);
    }
}

function extractFilesFromREADME(readmeData) {
    const fileCreationRegex = /Create a file `([^`]+)` and paste the following code inside it:/g;
    let match;
    while ((match = fileCreationRegex.exec(readmeData)) !== null) {
        const fileName = match[1];
        console.log(`Detected instruction to create ${fileName}...`);

        // Extract the code block associated with this file
        const codeBlockRegex = new RegExp("```java\\n([\\s\\S]*?)```", "g");
        const codeBlockMatch = codeBlockRegex.exec(readmeData);
        if (codeBlockMatch) {
            const fileContent = codeBlockMatch[1];
            fs.writeFileSync(`${EXERCISE_NAME}/${fileName}`, fileContent.trim());
            console.log(`${fileName} created successfully.`);
        } else {
            console.error(`Failed to find code block for ${fileName}.`);
        }
    }
}

// Create directory
if (!fs.existsSync(EXERCISE_NAME)) {
    fs.mkdirSync(EXERCISE_NAME);
}

// Download README.md
console.log(`Downloading ${README_FILE}...`);
downloadFile(`${BASE_URL}${README_FILE}`, `${EXERCISE_NAME}/${README_FILE}`, (err) => {
    if (err) {
        console.error(`Failed to download ${README_FILE}: ${err}`);
        return;
    }

    // Extract content for the exercise file
    console.log(`Extracting content for ${EXERCISE_FILE}...`);
    extractContent(`${EXERCISE_NAME}/${README_FILE}`, `public class ${EXERCISE_NAME}`, `${EXERCISE_NAME}/${EXERCISE_FILE}`);

    // Extract content for the ExerciseRunner.java
    console.log(`Extracting content for ${RUNNER_FILE}...`);
    extractContent(`${EXERCISE_NAME}/${README_FILE}`, 'public class ExerciseRunner', `${EXERCISE_NAME}/${RUNNER_FILE}`);

    // Check for additional file creation instructions in README.md
    const readmeData = fs.readFileSync(`${EXERCISE_NAME}/${README_FILE}`, 'utf8');
    extractFilesFromREADME(readmeData);

    console.log('Extraction complete.');
});
