const mongoose = require('mongoose');

const registrationSchema = new mongoose.Schema({
  fullname: {
    type: String
  },
  email: {
    type: String,
    trim: true
  },
 phonenumber: {
  type: Number,
 },
 nin: {
  type: String,
  trim: true
 },
 userrole: {
  type: String
 },
 password: {
  type: String
}
})

module.exports = mongoose.model('Registration', registrationSchema);