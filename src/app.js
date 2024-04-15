/* eslint-disable no-console */
'use strict';

const readline = require('node:readline');
const fs = require('fs/promises');

const terminal = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

const createFile = () => {
  terminal.question('What is a name of file?', (fileName) => {
    if (!fileName.trim()) {
      createFile();
    } else {
      terminal.question('Enter content of file:', async(content) => {
        try {
          await fs.writeFile(fileName, content);
          console.log('Success');
        } catch (_) {
          console.log('Error');
        } finally {
          terminal.close();
        }
      });
    }
  });
};

createFile();
