const express = require('express');
const router = express.Router();
const Stock = require('../models/Stock');
//Stock list
router.get('/stock',(req,res)=>{
res.render('stock')
});

router.post('/stock',(req,res)=>{
    console.log(req.body);
});

//Add stock to the Db
router.get('/add_stock',(req,res)=>{
    res.render('stock_reg_form');
});
router.post('/add_stock', async (req,res)=>{
    try {
        const {  productname,category,quantity,unit, suppliername,unitcost, tpcost,sellingprice} =req.body; 
        const total = parseInt(quantity)*parseFloat(unitcost);
    const newProduct = new Stock({
       productname,
       category,
       quantity,
       unit,
       suppliername,
       unitcost, 
       tpcost,
       sellingprice,
       total
    });
    await newProduct.save();
    res.redirect('/stock')
} catch (error) {
 console.error(error);
 res.render('stock_reg_form', {error:error.message});
}
});
module.exports = router;