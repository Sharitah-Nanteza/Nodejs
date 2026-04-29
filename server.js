//1.Dependencies
const express = require('express');
const expressSession = require('express-session')
const path =require('path')
const mongoose = require('mongoose');
const passport = require('passport');

require('dotenv').config();
const connectDb = require('./config/db')

// import user model
const Registration = require('./models/Registration')
//2.Instantiations
const app = express();
const port = 3000;

//3.Configurations
connectDb();
//Set templating engine to pug
app.set('view engine','pug');
app.set('views',path.join(__dirname,'views'))

//4.Middleware


app.use(express.urlencoded({ extended: false }));

// Express session configurations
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

app.use(passport.initialize());
app.use(passport.session());

// Passport configurations
passport.use(Registration.createStrategy());
passport.serializeUser(Registration.serializeUser());
passport.deserializeUser(Registration.deserializeUser());

// Global variable to make the logged in user available to all pug templates
app.use((req,res,next)=>{
  res.locals.user = req.user || null
  next();
})
//5.Routes
app.use('/',require('./routes/authRoutes'))
app.use('/',require('./routes/stockRoutes '))
app.use('/',require('./routes/salesRoutes'))
app.use('/',require('./routes/dashboardRoutes'))




// This is the second last chunk of code
// Handling non-existent route
app.use((req,res)=>{
  res.status(404).send('oops!Route not found.');
});

//6.Bootstrapping Server
// This must be the last line of code in this file!
app.listen(port, () => console.log(`listening on port ${port}`)); // new
