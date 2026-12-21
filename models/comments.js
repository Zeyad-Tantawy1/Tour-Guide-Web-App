const mongoose = require("mongoose");
const commentSchema = new mongoose.Schema({
    author: { type: mongoose.Schema.Types.ObjectId, ref: "user" },
    package: { type: mongoose.Schema.Types.ObjectId, ref: "package" },
    content: {
      type: String,
      required: true,
      minlength:10,
    },
    stars: {
      type: Number,
      required: true,
    },
    date: {
      type: Date,
      default: Date.now,
      required: true,
    },
  });
  const Comment = mongoose.model("comment",commentSchema);
module.exports = { Comment }