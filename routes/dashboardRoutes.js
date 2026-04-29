const express = require('express');
const router = express.Router();

//Get index page
router.get('/dashboard',(req,res)=>{
res.render('dashboard')
})

router.get('/admin-dashboard',(req,res)=>{
res.render('admin')
})
router.get('/sales-dashboard',(req,res)=>{
res.render('sales_dashboard')
})
router.get('/manager-dashboard',(req,res)=>{
res.render('store_dashboard')
})

module.exports = router;

