// ESTE SERVIDOR RESPONDE CON UN MENSAJE SIMPLE
import http from 'http';

const server = http.createServer((req, res) => {
    res.writeHead(200, { 'Content-Type': 'text/plain' });
    res.end('Hola desde tu primer servidor Node dentro de Docker!');
});

// PUERTO EN EL QUE ESCUCHA
const PORT = 3000;

server.listen(PORT, () => {
    console.log(`Servidor corriendo en el puerto ${PORT}`);
});

