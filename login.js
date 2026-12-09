const http = require('http');
const fs = require('fs');
const url = require('url');
const querystring = require('querystring');

const PORT = 3000;

// Funkcija za hashiranje password-a
// Hash = (ASCII kod karaktera % 16) + 55 za svaki karakter
function hashPassword(password) {
    let hash = '';
    for (let i = 0; i < password.length; i++) {
        const asciiCode = password.charCodeAt(i);
        const hashChar = String.fromCharCode((asciiCode % 16) + 55);
        hash += hashChar;
    }
    return hash;
}

// Funkcija za validaciju korisnika
function validateUser(username, password, users) {
    const passwordHash = hashPassword(password);
    
    for (let user of users) {
        if (user.username === username && user.passwordHash === passwordHash) {
            return {
                success: true,
                user: user
            };
        }
    }
    
    return {
        success: false,
        username: username
    };
}

// Funkcija za kreiranje XML odgovora
function createXMLResponse(loginResult, timestamp) {
    let xml = '<?xml version="1.0" encoding="UTF-8"?>\n';
    xml += '<loginResponse>\n';
    xml += `  <success>${loginResult.success}</success>\n`;
    xml += `  <timestamp>${timestamp}</timestamp>\n`;
    
    if (loginResult.success) {
        xml += '  <user>\n';
        xml += `    <username>${loginResult.user.username}</username>\n`;
        xml += `    <name>${loginResult.user.name}</name>\n`;
        xml += `    <surname>${loginResult.user.surname}</surname>\n`;
        xml += `    <role>${loginResult.user.role}</role>\n`;
        xml += '  </user>\n';
    } else {
        xml += `  <attemptedUsername>${loginResult.username}</attemptedUsername>\n`;
    }
    
    xml += '</loginResponse>';
    return xml;
}

// Kreiranje HTTP servera
const server = http.createServer((req, res) => {
    const parsedUrl = url.parse(req.url, true);
    
    // Rukovanje GET zahtjevom za HTML formu i CSS
    if (req.method === 'GET') {
        if (parsedUrl.pathname === '/' || parsedUrl.pathname === '/signIn.html') {
            fs.readFile('signIn.html', (err, data) => {
                if (err) {
                    res.writeHead(404);
                    res.end('File not found');
                    return;
                }
                res.writeHead(200, { 'Content-Type': 'text/html' });
                res.end(data);
            });
        } else if (parsedUrl.pathname === '/stil.css') {
            fs.readFile('stil.css', (err, data) => {
                if (err) {
                    res.writeHead(404);
                    res.end('File not found');
                    return;
                }
                res.writeHead(200, { 'Content-Type': 'text/css' });
                res.end(data);
            });
        } else {
            res.writeHead(404);
            res.end('Not found');
        }
    }
    // Rukovanje POST zahtjevom za login
    else if (req.method === 'POST' && parsedUrl.pathname === '/login') {
        let body = '';
        
        // Prikupljanje podataka iz zahtjeva
        req.on('data', chunk => {
            body += chunk.toString();
        });
        
        req.on('end', () => {
            // Parsiranje x-www-form-urlencoded podataka
            const postData = querystring.parse(body);
            const username = postData.username;
            const password = postData.password;
            
            // Čitanje korisnika iz CSV datoteke
            fs.readFile('users.csv', (err, data) => {
                if (err) {
                    res.writeHead(500, { 'Content-Type': 'text/xml' });
                    res.end('<?xml version="1.0"?><error>Internal server error</error>');
                    return;
                }
                
                // Parsiranje CSV datoteke
                const lines = data.toString('utf-8').trim().split('\n');
                const users = lines.map(line => {
                    const parts = line.split(',');
                    return {
                        username: parts[0],
                        passwordHash: parts[1],
                        name: parts[2],
                        surname: parts[3],
                        role: parts[4]
                    };
                });
                
                // Validacija korisnika
                const loginResult = validateUser(username, password, users);
                
                // Trenutno vrijeme
                const timestamp = new Date().toISOString();
                
                // Kreiranje XML odgovora
                const xmlResponse = createXMLResponse(loginResult, timestamp);
                
                // Slanje odgovora
                res.writeHead(200, { 'Content-Type': 'text/xml; charset=utf-8' });
                res.end(xmlResponse);
                
                // Log u konzolu
                console.log(`\n--- Login pokušaj ---`);
                console.log(`Username: ${username}`);
                console.log(`Success: ${loginResult.success}`);
                console.log(`Timestamp: ${timestamp}`);
                console.log(`-------------------\n`);
            });
        });
    } else {
        res.writeHead(405, { 'Content-Type': 'text/plain' });
        res.end('Method not allowed');
    }
});

// Pokretanje servera
server.listen(PORT, () => {
    console.log(`╔════════════════════════════════════════╗`);
    console.log(`║   ETF Login Server pokrenut!          ║`);
    console.log(`╠════════════════════════════════════════╣`);
    console.log(`║   URL: http://localhost:${PORT}          ║`);
    console.log(`╠════════════════════════════════════════╣`);
    console.log(`║   Test korisnici:                      ║`);
    console.log(`║   - vokanovic / vokanovic              ║`);
    console.log(`║   - iprazina / iprazina1               ║`);
    console.log(`║   - ekovac / edina123                  ║`);
    console.log(`║   - zramic / zerina456                 ║`);
    console.log(`║   - dpozderac / damir789               ║`);
    console.log(`╚════════════════════════════════════════╝`);
});
