const http = require('http');
const port = 8080;
const server = http.createServer((req, res) => {
    console.log(`Request received for: ${req.url}`);
    res.writeHead(200, { 'Content-Type': 'text/plain' });
    res.end('Hello World');
});

server.listen(port, () => {
    console.log(`Server is listening on http://localhost:${port}`);
});