const http = require('http');
const url = require('url');
const main_fun = (req, res) => {
if(req.url === '/favicon.ico'){return;}
const my_url = url.parse(req.url, true)
console.log(req.method);
const name = my_url.query.name;
switch(my_url.pathname){
    case '/':
        res.end("Well come to home page");
        break;
    case '/about':
        res.end(`Hello! ${name}, i am glad to see you ..`)
        break;
    case '/user' :
        const age = my_url.query.age;
        const id = my_url.query.id
        res.end(`userId = ${id},  name = ${name},  age = ${age}.`)
        break;

    case '/search':
        const search = my_url.query.search_res;
        res.end(`The search result of yours is ${search}`)
    default:
        res.end("Error 404, The Data Not Found ..");
        break;
}}

// Creating HTTP Server
const server = http.createServer(main_fun);


server.listen(2000, () => console.log("Server is running ! in http//localhost:2000/"));