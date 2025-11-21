const mongoose = require("mongoose");

const userSchema = mongoose.Schema({
  title: {
    type: String,
    required: true,
  },

  description: {
    type: String,
    required: true,
  },

  incredients: {
    type: String,
    required: true,
  },

  preparation: {
    type: String,
    required: true,
  },
});
module.exports = mongoose.model("users", userSchema);
