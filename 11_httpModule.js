const http = require('http');
const server = http.createServer((req,res)=>{
  if(req.url === '/') {
    res.end('welcome to our home page')
    return;
  }
  if(req.url === '/about') {
    res.end('about')
    return;
  }
  res.end(
    `<h1>Problem!</h1>
    <a href="/">back home</a>`
  )
})

server.listen(5000)