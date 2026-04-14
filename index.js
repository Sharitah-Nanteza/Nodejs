

const express = require('express');
const app = express();


// This is routing
app.get('/', (req, res) => { // new
  res.send('Homepage! Hello world.');
});



// This must be the last line of code in this file!
app.listen(3000, () => console.log('listening on port 3000')); // new
