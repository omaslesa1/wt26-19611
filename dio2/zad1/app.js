const express = require('express');
const app = express();

// Statičke datoteke iz foldera public
app.use(express.static('public'));

app.listen(8080, () => console.log('Server pokrenut na http://localhost:8080'));