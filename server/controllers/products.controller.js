import Express from "express";
import { productModel } from "../models/products.model.js";

// ? Get All Products
export const getProducts = async (req, resp) => {
  const data = await productModel.find();
  try {
    return resp.status(200).json(data);
  } catch (error) {
    return resp.status(500).json({ message: "Error: Couldnt get Products" });
  }
};

// ? Insert New Product
export const addProduct = async (req, resp) => {
  const { newName, newWeight, newAge } = req.body;

  try {
    const prod = await productModel.create({
      name: newName,
      weight: newWeight,
      age: newAge,
    });

    return resp.status(201).json(prod);
  } catch (error) {
    return resp.status(500).json({ message: error.message });
  }
};
