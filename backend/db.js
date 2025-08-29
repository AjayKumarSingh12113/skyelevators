// const mongoose = require('mongoose');

// const locationSchema = new mongoose.Schema({
//   userId: String,
//   type: String, // "login" or "logout"
//   lat: Number,
//   lng: Number,
//   address: String,
//   timestamp: String
// });

// module.exports = mongoose.model('Location', locationSchema);

const mongoose = require('mongoose');

const locationSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  username: {
    type: String,
    required: true
  },
  type: {
    type: String,
    enum: ['start', 'end'],
    required: true
  },
  lat: {
    type: Number,
    required: true
  },
  lng: {
    type: Number,
    required: true
  },
  address: String,
  timestamp: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Location', locationSchema);
