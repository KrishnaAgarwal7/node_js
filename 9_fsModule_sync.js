// const fs = require('fs')
// fs.readFileSync()

const { readFileSync , writeFileSync } = require('fs')

const first = readFileSync('./content/first.txt' , 'utf8');
const second = readFileSync('./content/second.txt' , 'utf8');
writeFileSync('./content/third.txt' , 'Hello,this is third text file' , {flag: 'a'});

console.log(first , second);