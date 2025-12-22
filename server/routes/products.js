// ? Get Express and use Express Router
import Express from "express";
const router = Express.Router();

// ? Link to APIs
import { getProducts, addProduct } from "../controllers/products.controller.js";

// ! Routing
router.get("/", getProducts);
router.post("/addproduct", addProduct);

// ? Export the routes
export default router;
