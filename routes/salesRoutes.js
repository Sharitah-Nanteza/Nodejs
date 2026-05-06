const express = require("express");
const router = express.Router();
const Sale = require("../models/Sale");
const Stock = require("../models/Stock");
const { isSalesAttendant, isAdmin, isManager,isSalesAttendantOrAdmin} = require("../middleware/auth");

//Add sale to the Db
router.get("/addsale",isSalesAttendantOrAdmin, async (req, res) => {
  try {
    const items = await Stock.find({ quantity: { $gt: 0 } });
    console.log(items);
    res.render("new_sale_form", { items });
  } catch (error) {
    res.status(500).send("server error");
    console.error("error", error.message);
  }
});

router.post("/addsale",isSalesAttendantOrAdmin, async (req, res) => {
  // console.log(req.body)
  try {
    const {
      customername,
      customercontact,
      productId,
      qty,
      unit,
      buyingprice,
      sellingprice,
    } = req.body;
    const product = await Stock.findById(productId);
    if (!product) return res.status(404).send("Product not found");
    if (product.quantity < qty) {
      return res.status(400).send("Not enough stock available");
    }
    // Deduct quantity sold from stock quantity and save the new quantity to the stock collection
    product.quantity -= qty;
    await product.save();
    const total = parseInt(qty) * parseFloat(sellingprice);
    // Record the sale
    const newSale = new Sale({
      customername,
      customercontact,
      product: productId,
      qty,
      unit,
      buyingprice,
      sellingprice,
      // delivery:delivery || 0,
      attendant: req.user._id,
      total,
    });
    console.log(newSale);
    await newSale.save();
    res.redirect("/sales-list");
  } catch (error) {
    console.error(error);
    res.render("new_sale_form", { error: error.message });
  }
});
//Get sales from the Db
router.get("/sales-list", async (req, res) => {
  try {
    const dbSales = await Sale.find()
      .populate("product", "productname category")
      .populate("attendant", "fullname")
      .sort({ date: -1 });
    res.render("sales", { dbSales, user:req.user });
  } catch (error) {
    console.error(error.message);
    res.status(400).send("Unable to pick sales from the db");
  }
});

// Update sale
router.get("/sale/edit/:id", async (req, res) => {
  try {
    const sale = await Sale.findById(req.params.id);
    if (!sale) return res.status(404).send("Sale not found");
    console.log(sale)
    res.render("sale_edit", { sale });
  } catch (error) {
    console.log(error);
    // res.status(400).send("Unable to find sale in the Db");
  }
});
router.post("/sale/edit/:id", async (req, res) => {
  try {
    const {qty,buyingprice,sellingprice,customername,customercontact} = req.body;
    const total = parseInt(qty) * parseFloat(sellingprice);
    await Sale.findByIdAndUpdate(req.params.id, {
      total,
      qty,
      buyingprice,
      sellingprice,
      customername,
      customercontact
    });
    res.redirect("/sales-list");
  } catch (error) {
    console.error(error.message);
    const sale = await Sale.findById(req.params.id);
    res.render("sale_edit", { sale });
  }
});
// Delete route
router.post('/delete/:id', async (req,res)=>{
  try {
    await Sale.findByIdAndDelete(req.params.id);
      res.redirect("/sales-list");
  } catch (error) {
    console.error(error)
  }
})

module.exports = router;
