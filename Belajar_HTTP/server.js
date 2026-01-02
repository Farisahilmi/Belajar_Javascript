import http from "http";


const port = 3000
const server = http.createServer((req, res) => {
    if (req.url === "/" && req.method === "GET") {
        res.end("Home");
    } else if (req.url === "/contact" && req.method === "GET") {
        res.end("Contact");
    } else if (req.url === "/api" && req.method === "GET") {
        res.end("hello API");
    } else {
        res.statusCode = 404;
        res.end("404");
    }
});


server.listen(port, () => {
    console.log(`server running in http://localhost:${port}`)
});