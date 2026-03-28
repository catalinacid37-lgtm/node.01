const http = require('http');

const PORT = 3000;

// 🔹 Función para palabra aleatoria
function generarPalabra() {
    const letras = 'abcdefghijklmnopqrstuvwxyz';
    const largo = Math.floor(Math.random() * 8) + 3;
    let palabra = '';

    for (let i = 0; i < largo; i++) {
        palabra += letras.charAt(Math.floor(Math.random() * letras.length));
    }

    return palabra;
}

// 🔹 Crear servidor
const server = http.createServer((req, res) => {

    // =========================
    // 🟢 ENDPOINT PRINCIPAL (/)
    // =========================
    if (req.url === '/' && req.method === 'GET') {

        const fecha = new Date();
        const dias = ['Domingo','Lunes','Martes','Miércoles','Jueves','Viernes','Sábado'];

        const html = `
        <!DOCTYPE html>
        <html>
        <head>
            <meta charset="UTF-8">
            <title>Anime Server</title>
            <style>
                body {
                    background: linear-gradient(135deg, #ff7eb3, #8e44ad, #3498db);
                    font-family: 'Trebuchet MS', sans-serif;
                    color: white;
                    text-align: center;
                    padding: 50px;
                }

                .card {
                    background: rgba(0,0,0,0.6);
                    padding: 40px;
                    border-radius: 20px;
                    display: inline-block;
                    box-shadow: 0px 10px 40px rgba(0,0,0,0.7);
                }

                h1 {
                    font-size: 32px;
                    margin-bottom: 20px;
                }

                p {
                    font-size: 18px;
                    margin: 8px 0;
                }
            </style>
        </head>
        <body>
            <div class="card">
                <h1>🎌 Anime Time Server</h1>
                <p>✨ ⏰ ✨</p>
                <p>Día: ${dias[fecha.getDay()]}</p>
                <p>Número de día: ${fecha.getDate()}</p>
                <p>Mes: ${fecha.getMonth() + 1}</p>
                <p>Año: ${fecha.getFullYear()}</p>
                <p>Hora: ${fecha.getHours()}</p>
                <p>Minutos: ${fecha.getMinutes()}</p>
                <p>Segundos: ${fecha.getSeconds()}</p>
            </div>
        </body>
        </html>
        `;

        res.writeHead(200, { 'Content-Type': 'text/html' });
        res.end(html);
    }

    // =========================
    // 🔵 ENDPOINT /random-data
    // =========================
    else if (req.url === '/random-data') {

        // GET → palabra anime
        if (req.method === 'GET') {

            const palabra = generarPalabra();

            res.writeHead(200, { 'Content-Type': 'text/html' });
            res.end(`
            <!DOCTYPE html>
            <html>
            <body style="background:black; color:#00ffcc; text-align:center; font-family:Arial;">
                <h1>✨ Palabra secreta ✨</h1>
                <h2>${palabra}</h2>
            </body>
            </html>
            `);
        }

        // PUT → número poder
        else if (req.method === 'PUT') {

            const numero = Math.floor(Math.random() * (50000 - 10 + 1)) + 10;

            res.writeHead(200, { 'Content-Type': 'text/html' });
            res.end(`
            <!DOCTYPE html>
            <html>
            <body style="background:black; color:#ff4d6d; text-align:center; font-family:Arial;">
                <h1>🔥 Poder desbloqueado 🔥</h1>
                <h2>${numero}</h2>
            </body>
            </html>
            `);
        }

        // Otros métodos
        else {
            res.writeHead(405, { 'Content-Type': 'text/plain' });
            res.end(`Aún no estoy preparado para responder al método ${req.method}`);
        }
    }

    // =========================
    // 🔴 RUTA NO EXISTE
    // =========================
    else {
        res.writeHead(404, { 'Content-Type': 'text/plain' });
        res.end('Ruta no encontrada');
    }

});

// 🔹 Iniciar servidor
server.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
}); 