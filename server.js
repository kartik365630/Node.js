const http = require("http");

const server = http.createServer((req,res)=>{
    res.writeHead(200,{"content-type":"text/plain"});
    res.end("Hello broo server is running");
});

server.listen(3000, ()=>{
    console.log("Server is listening on port 3000");
});