const mongoose = require("mongoose");

const blogSchema = mongoose.Schema(
  {
    title: {
      type: String,
      unique: true,
      required: true,
    },
    img: {
      type: String,
      unique: true,
      required: true,
    },
    desc: {
      type: String,
      unique: true,
      required: true,
    },
  },
  { timestamps: true },
);

const blogModel = mongoose.model("blog", blogSchema);

module.exports = blogModel;
