const express = require('express');
const router = express.Router();

//Get index page
router.get('/dashboard',(req,res)=>{
res.render('dashboard')
})

// router.post('/',(req,res)=>{
//     console.log(req.body)
// })

module.exports = router;

