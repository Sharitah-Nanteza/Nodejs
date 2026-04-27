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
    type: String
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
  }
})

module.exports = mongoose.model('Stock',stockSchema);
