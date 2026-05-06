const express = require("express");
const router = express.Router();
const multer = require('multer');

const Stock = require("../models/Stock");
const { isSalesAttendant, isAdmin, isManager,isManagerOrAdmin,isSalesAttendantOrAdmin} = require("../middleware/auth");

// Image configurations
let storage = multer.diskStorage({
    destination: function (req, file, cb) {
      cb(null, 'public/uploads')
    },
    filename: function (req, file, cb) {
      cb(null, file.originalname)
    }
})
let upload = multer({ storage: storage })

//Stock list
// router.get("/stock", (req, res) => {
//   res.render("stock");
// });

// router.post("/stock", (req, res) => {
//   console.log(req.body);
// });

//Add stock to the Db
router.get("/add_stock",(req, res) => {
  res.render("stock_reg_form");
});
router.post("/add_stock",upload.single('image'), async (req, res) => {
  try {
    const {
      productname,
      // category,
      quantity,
      unit,
      suppliername,
      buyingprice,
      sellingprice,
      tpcost,
      image
    } = req.body;
    const total = parseInt(quantity) * parseFloat(buyingprice);
    const newProduct = new Stock({
      productname,
      // category,
      quantity,
      unit,
      suppliername,
      buyingprice,
      sellingprice,
      image:req.file.path,
      tpcost,
      total,
    });
    await newProduct.save();
    res.redirect("/stock");
  } catch (error) {
    console.error(error);
    res.render("stock_reg_form", { error: error.message });
  }
});
//Get stock from the Db
router.get("/stock", async (req, res) => {
  try {
    const dbStock = await Stock.find()
      .populate("productname category")
      .sort({ date: -1 });
      console.log('dbStock:', dbStock)
    res.render("stock", { dbStock });
  } catch (error) {
    console.error(error.message);
    res.status(400).send("Unable to pick product from the db");
  }
});


// Update stock
router.get("/stock/edit/:id", async (req,res) => {
  try {
    const stock = await Stock.findById(req.params.id);
    if (!stock) return res.status(404).send('Product not found');
    console.log(stock)
    res.render('stock_edit',{stock})
  } catch (error) {
    console.log(error);
  }
});
router.post('/stock/edit/:id', async (req,res) => {
  try {
    const{buyingprice,sellingprice,quantity,suppliername} = req.body;
    await Stock.findByIdAndUpdate(req.params.id,{
    buyingprice,
    sellingprice,
    quantity,
    suppliername
    });
    res.redirect('/stock');
  } catch (error) {
    console.error(error.message);
    const stock = await Stock.findById(req.params.id);
    res.render('stock_edit',{ stock});
  }
});
// Delete route
router.post('/delete/:id', async (req,res)=>{
  try {
    await Stock.findByIdAndDelete(req.params.id);
      res.redirect("/stock");
  } catch (error) {
    console.error(error)
  }
})

module.exports = router;
