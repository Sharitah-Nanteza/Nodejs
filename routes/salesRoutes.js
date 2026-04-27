const express = require('express');
const router = express.Router();
const Sale = require('../models/Sale')

//Add sale to the Db
router.get('/addsale',(req,res)=>{
    res.render('new_sale_form')
})
router.post('/addsale', async (req,res)=>{
    // console.log(req.body)
    try {
     const {customername,contactnumber,product,qty,subtotal,delivery,total} =req.body;
const newSale = new Sale({
    customername,
    contactnumber,
    product,
    qty,
    subtotal,
    delivery,
    total
});
console.log(newSale);
await newSale.save();
res.redirect('/sales-list')
} catch (error) {
    console.error(error);
    res.render('new_sale_form', {error:error.message});
}
});
//Get sales from the Db
router.get('/sales-list',(req,res)=>{
res.render('sales')
})

module.exports = router;