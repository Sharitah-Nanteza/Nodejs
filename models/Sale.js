const mongoose = require("mongoose");
//
const saleSchema = new mongoose.Schema({
  customername: {
    type: String,
  },
  customercontact: {
    type: String,
  },
  product: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Stock",
    required: true,
  },
  qty: {
    type: Number,
  },
  unit: {
    type: String,
    required: true,
  },
  buyingprice: {
    type: Number,
  },
  sellingprice: {
    type: Number,
  },
  total: {
    type: Number,
  },
  attendant: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Registration",
  },
  date: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("Sale", saleSchema);
