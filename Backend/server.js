import colors from "colors";
import express from "express";
import dotenv from "dotenv";
import morgan from "morgan";
import connectDB from "./config/db.js";

// Load env variables
dotenv.config();

//Connect to MongoDB

connectDB();

// Initilize Express app 

  const app = express();

  //Middleware 

  app.use(express.json()); // To Parse JSON request bodies


if (process.env.NODE_ENV === "development") {
  app.use(morgan("dev")); // Logging middleware in dev mode
}

// Routes
app.get("/",(req,res) => {
  res.send("Api is working");
});

// Server setup
const PORT = process.env.port || 5000;
app.listen(PORT,()=>{
  console.log(
    `Server running in ${process.env.NODE_ENV} mode on port ${PORT}`.yellow.bold
  );
});