// const mongoose = require("mongoose");
import mongoose from "mongoose";

const productsSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, "Product Name is Required"],
  },
  weight: {
    type: String,
    required: [true, "Weight must be Entered"],
  },
  age: {
    type: String,
    required: [true, "Age is Required"],
  },
});

export const productModel = mongoose.model("productModel", productsSchema);
