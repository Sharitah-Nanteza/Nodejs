//1.Dependencies
const express = require('express');
const expressSession = require('express-session')
const path =require('path')

//2.Instantiations
const app = express();
const port = 3000;

//3.Configurations
//Set templating engine to pug
app.set('view engine','pug');
app.set('views',path.join(__dirname,'views'))
//4.Middleware
// Simple request time logger
// app.use((req, res, next) => {
//    console.log("A new request received at " + Date.now());

   // This function call tells that more processing is
   // required for the current request and is in the next middleware
  //  function/route handler.
//    next();  
// });

app.use(express.urlencoded({ extended: false }));
app.use(expressSession({
  secret:'secret',
  resave: false,
  saveUninitialized: false
}))
app.use(express.static(path.join(__dirname,'public')));
//Simple request time logger for a specific route
app.use('/about', (req, res, next) => {
  console.log('A new request received at ' + Date.now());
  next();
});

//5.Routes

// ROUTING
// Structure of a route
// app.method(Path,handler)
// app.get('/', (req, res) => { // new
//   res.send('Homepage! This is my about page.');
// });
// This is routing
app.get('/about', (req, res) => { // new
  res.send('Homepage! This is my about page.');
});
// app.get('/',(req,res)=>{
//   res.sendFile(__dirname + '/index.html')
// });
app.post('/quotes',(req,res)=>{
  res.send("You have posted a quote")
})

app.post('/coding',(req,res)=>{
  res.send("Write your first code")
})

app.post('tech',(req,res)=>{
  res.send("You are lucky to be in tech")
})
//PUT METHOD
app.put('/Nitah',(req,res)=>{
  res.send('You can be better in code ,just be persistent')
})
//DELETE METHOD
app.delete('/Ritah',(req,res)=>{
  res.send('can we start on it today?')
})
//Path parameters
app.get('/students/:firstname',(req,res)=>{
  res.send('My first name is ' + req.params.firstname)
})
//  Query strings/ query parameters
app.get('/dog',(req,res)=>{
  res.send('I am looking for a dog from ' + req.query.origin + ' which is a ' + req.query.breed 
    +' and is ' + req.query.colour + ' in colour'  )
})

// serving html files
// app.get('/',(req,res)=>{
//   res.sendFile(__dirname + '/index.html')
// })

app.get('/register',(req,res)=>{
  res.sendFile(__dirname + '/registrations.html')
})
// user registration
app.get('/registration',(req,res)=>{
  res.sendFile(__dirname + '/html/user_registration_form.html')
});

app.post('/registration',(req,res)=>{
  console.log (req.body)
})
// stock registration
app.get('/stock',(req,res)=>{
  res.sendFile(__dirname + '/html/stock_reg_form.html')
})

app.post('/stock',(req,res)=>{
  console.log (req.body)
})




// This is the second last chunk of code
// Handling non-existent route
app.use((req,res)=>{
  res.status(404).send('oops!Route not found.');
});

//6.Bootstrapping Server
// This must be the last line of code in this file!
app.listen(port, () => console.log(`listening on port ${port}`)); // new
