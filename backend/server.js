import express from "express";
import mongoose from "mongoose";
import bodyParser from "express"
import userRouter from "./Routes/user.js";
import recipeRouter from "./Routes/recipe.js";
import cors from "cors"
import dotenv from "dotenv";




// ✅ Load environment variables
dotenv.config();   



const app = express();

// Middleware: Take the data from User as Json format & send it to req.body
app.use(bodyParser.json())

//CORS
app.use(cors({
  origin:true,
  methods:["GET","POST","PUT","DELETE"],
  credentials:true
 
}))

//All Routers

//1.userRouter
app.use("/api" , userRouter)

//2. Recipe Router
app.use('/api' , recipeRouter )







// Database connectiom
mongoose.connect(process.env.MONGO_URI, {
  dbName: process.env.DB_NAME
})
  .then(() => console.log("MongoDB is  connected !!"))
  .catch((err) => console.log(err.message));

//Start the  Server
const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`Server is running on port ${port}`));
