const express = require("express");
const router = express.Router();

const passport = require("passport")
//Users register
router.get("/registration", (req, res) => {
  res.render("user_registration_form");
});

router.post("/registration", async (req, res) => {
  try {
    const { fullname, email, phonenumber, nin, userrole, password } = req.body;
    // Check if user already exists
    let existingUser = await Registration.findOne({
      email: email.toLowerCase(),
    });
    if (existingUser) {
      return res.render("user_registration_form", {
        error: "Email is already registered",
      });
    }
    // Create a new email
    const newUser = new Registration({
      fullname,
      email: email.toLowerCase(),
      phonenumber,
      nin: nin.toUpperCase(),
      userrole
      // password,
    });
    console.log(newUser);
    await Registration.register(newUser,req.body.password, (err)=>{
    if(error){
      return res.redirect('/registration')
    }
    })
        res.redirect("/signin");
    // await newUser.save();
  } catch (error) {
    console.error(error);
    res.render("user_registration_form", { error: error.message });
  }
});

//Importing a model
const Registration = require("../models/Registration");
//Users login

router.get('/signin',(req,res)=>{
res.render('login');
})

router.post("/signin", passport.authenticate('local',{failureRedirect:'/signin'}), (req, res) => {
if(req.user.userrole === 'admin') {
  res.redirect('/admin-dashboard')
} else if(req.user.userrole === 'salesattendant'){
  res.redirect('/sales-dashboard')
}else if(req.user.userrole === 'stockmanager'){
  res.redirect('/manager-dashboard')
}else{
  res.redirect('/')
}
});

//Log out route
router.get('/', (req,res) => {
  res.render('index');
});

router.get('/logout', (req, res, next) =>{
  req.logout( (err)=>{
    if(err) {
      return next(err);
    }
    res.redirect('/')
  })
});



module.exports = router;
// Full path in routing
// full path applies to browser user url , form action in the pug file and redirect in the routes
