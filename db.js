const mongoose = require("mongoose");

const connectDb = () => {
  mongoose
    .connect("mongodb://localhost:27017/express")
    .then(() => {
      console.log("connectedd");
    })
    .catch((err) => {
      console.log(err);
    });
};
module.exports = { connectDb };
