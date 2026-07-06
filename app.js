import { createServer } from "node:http";

const server = createServer( (request, response) =>{ 
    console.log("Response")
})

server.listen(3000)
console.log("Executing Node server")