const mongoose = require("mongoose");

const userSchema = mongoose.Schema({
  userName: {
    type: String,
    required: true,
  },

  deadline: {
    type: String,
  },

  description: {
    type: String,
  },
});

module.exports = mongoose.model("Users", userSchema);
