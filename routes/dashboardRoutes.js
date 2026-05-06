const express = require("express");
const router = express.Router();
const Sale = require("../models/Sale");
const Stock = require("../models/Stock");
const Registration = require("../models/Registration");

//Get index page
router.get("/dashboard", (req, res) => {
  res.render("dashboard");
});

router.get("/admin-dashboard", async (req, res) => {
  try {
    let stats = {
      salesRevenue: 0,
      inventoryValue: 0,
    };
    // Calculate total sales revenue.
    const salesAgg = await Sale.aggregate([
      { $group: { _id: null, grandTotal: { $sum: "$total" } } },
    ]);
    stats.salesRevenue = salesAgg.length > 0 ? salesAgg[0].grandTotal : 0;

    //  Calculate total inventory value.
    const inventoryAgg = await Stock.aggregate([
      { $group: { _id: null, grandExpenditure: { $sum: "$total" } } },
    ]);
    stats.inventoryValue =
      inventoryAgg.length > 0 ? inventoryAgg[0].grandExpenditure : 0;
    res.render("admin", {stats});

  } catch (error) {
    console.log(error.message)
    res.status(400).send('Oops! Stats not found!')
  }
});

router.get("/sales-dashboard", (req, res) => {
  res.render("sales_dashboard");
});
router.get("/manager-dashboard", (req, res) => {
  res.render("store_dashboard");
});

module.exports = router;
