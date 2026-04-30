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
    type: mongoose.Schema.Types.ObjectId,
    ref:'Stock',
    required:true
  },
  qty: {
    type: Number
  },
  unitcost: {
    type: Number
  },
  delivery: {
    type: Number
  },
  total: {
    type: Number
  },
  attendant: {
    type: mongoose.Schema.Types.ObjectId,
    ref:'Registration'
  },
  date: {
    type: Date,
    default:Date.now
  }
})

module.exports = mongoose.model('Sale',saleSchema);
