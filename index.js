const http = require('http');
const fs = require('fs');

// create server
const server = http.createServer(
  (request, response) => {

    // log incoming request
    console.log(request.url);

    console.log(request.method);

    let filePath = '';
    let statusCode = 200;
    let contentType = 'text/html';

    // find path according to url
    switch (request.url) {
      case '/':
        filePath = 'index.html';
        break;
      case '/about':
        filePath = 'about.html';
        break;
      case '/contact':
        filePath = 'contact.html';
        break;
      case '/style.css':
        filePath = 'style.css';
        contentType = 'text/css';
        break;
      default:
        filePath = 'error.html';
        statusCode = 404;
        break;
    }

    // read file
    fs.readFile(filePath, 'utf8', (error, data) => {
      if (error) {
        console.log('Server error');
      }
      else {
        console.log(data);
        response.setHeader('Content-Type', 'text/html');
        response.statusCode = statusCode;
        response.end(data);
      }
    })
  }
)

server.listen(3000, () => console.log('server running'));