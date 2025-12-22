import dotenv from "dotenv";
dotenv.config(); //load the env variables

// ? Set-up Express and Mongoose
import Express from "express";
import Mongoose from "mongoose";
const app = Express();

// ? Connect MongoDB ( on Localhost )
Mongoose.connect(process.env.DATABASE_URL);
const database = Mongoose.connection;

database.on("error", () => console.error("Error : Connecting Database"));
database.once("connected", () => console.log("Success : Database connected"));

// ! Connect To Routes
app.use(Express.json());

import productsRoute from "./routes/products.js";
app.use("/products", productsRoute);

// ? Start Server Listening
app.listen(3000, () => console.log("Server Running"));
