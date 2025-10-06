const fs = require('fs');

const content = fs.readFileSync('./README.md', 'utf-8')

const words = content.split(' ');

const wordCountReact = content.match(/react/gi ?? []).length


console.log("El documento tiene: " ,wordCountReact, " palabras react");
