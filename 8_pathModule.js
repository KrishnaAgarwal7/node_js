const path = require("path");
const filePath = path.join('/content' , 'subContent' , 'file.txt') //nnwe will get normalized path
console.log(filePath)
const base = path.basename(filePath);
console.log(base)
const absolute = path.resolve(__dirname,'content','subContent','file.txt')
console.log(absolute)