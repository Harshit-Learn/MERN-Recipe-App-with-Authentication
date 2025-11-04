import express from  "express";
import { add, getAllRecipe, getRecipeById, getRecipeByUserId, getSavedRecipe, savedRecipeById } from "../Controllers/recipe.js";
import { Authenticate } from "../Middleware/auth.js";

const router = express.Router();

// create Recipe
router.post("/add", Authenticate  ,add)  // Autheticate is middleware

// Get All Recipe
router.get("/" , getAllRecipe)

//Get Saved Recipe
router.get("/saved" , getSavedRecipe)

// Get Recipe Id
router.get("/:id" , getRecipeById)

// Get Recipe by UserId
router.get("/user/:id" , getRecipeByUserId)

//SavedRecipr by Id
router.post("/:id" , Authenticate,  savedRecipeById)




export default router;
