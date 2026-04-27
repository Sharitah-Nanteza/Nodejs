const mongoose = require("mongoose");
//
const saleSchema = new mongoose.Schema({
  customername: {
    type: String
  },
  contactnumber: {
    type: Number
  },
product: {
    type: String
  },
  qty: {
    type: Number
  },
  subtotal: {
    type: Number
  },
  delivery: {
    type: Number
  },
  total: {
    type: Number
  }
})

module.exports = mongoose.model('Sale',saleSchema);
