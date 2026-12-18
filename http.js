const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = process.env.PORT || 2000;

const pages = {
    '/': 'home.html',
    '/about': 'about.html',
};

function sendHtml(res, fileName, statusCode = 200) {
    const filePath = path.join(__dirname, fileName);

    fs.readFile(filePath, 'utf8', (error, html) => {
        if (error) {
            console.error(`Could not read ${fileName}:`, error.message);
            res.writeHead(500, { 'Content-Type': 'text/html; charset=utf-8' });
            res.end('<h1>500 - Internal Server Error</h1>');
            return;
        }

        res.writeHead(statusCode, { 'Content-Type': 'text/html; charset=utf-8' });
        res.end(html);
    });
}

const server = http.createServer((req, res) => {
    const page = pages[req.url];

    if (page) {
        sendHtml(res, page);
        return;
    }

    sendHtml(res, '404.html', 404);
});

server.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});
