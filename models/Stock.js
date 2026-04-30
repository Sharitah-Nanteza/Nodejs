const mongoose = require("mongoose");
//
const stockSchema = new mongoose.Schema({
  productname: {
    type: String
  },
  category: {
    type: String
  },
quantity: {
    type: Number
  },
  date: {
    type: Date,
    default: Date.now
  },
  unit: {
    type: String
  },
  suppliername: {
    type: String
  },
  unitcost: {
    type: Number
  },
  tpcost: {
    type: Number
  },
  total: {
    type: Number
  },
  sellingprice: {
    type: Number,
    required: true,
  }
})

module.exports = mongoose.model('Stock',stockSchema);
