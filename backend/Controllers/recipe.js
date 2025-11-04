import { Recipe } from "../Models/Recipe.js";
import { SavedRecipe } from "../Models/SavedRecipe.js";


//Create Recipe
export const add = async (req , res)=>{
    const {title,inst ,ing1 ,ing2,ing3,ing4,qty1,qty2,qty3, qty4 , imgUrl} = await req.body;

    try {
        const recipe = await Recipe.create({
            title,inst ,ing1 ,ing2,ing3,ing4,qty1,qty2,qty3, qty4 , imgUrl ,user:req.user,//(jo user login hoga uska Id automatic DB me store ho jayega)
        });

        res.json({message:"Recipe created succesfully!" , recipe})
    } catch (error) {
        res.json({ message: error });
    }
}

//Get All Recipe
export const getAllRecipe = async (req , res)=>{
    const recipe = await Recipe.find() ;
     res.json({recipe });
}


//Get Recipe by Id
export const getRecipeById = async (req,res)=>{
    const id = req.params.id
    try { 
        let recipe = await Recipe.findById(id)

        if(!recipe) res.json({message:'recipe not exist'})

        res.json({message:"recipe by id", recipe})
        
    } catch (error) {
        res.json({message:error})
    }
}


// Get Recipe by userId
export const getRecipeByUserId = async (req,res) =>{
 const userId = req.params.id;
 try {
   let recipe = await Recipe.find({user:userId});

   if (!recipe) res.json({ message: "recipe not exist" });

   res.json({ message: "recipe by userId", recipe });
 } catch (error) {
   res.json({ message: error });
 }
}

//SavedRecipe By Id
export const savedRecipeById = async (req,res) =>{
    const id = req.params.id

    let recipe = await SavedRecipe.findOne({recipe:id}) // SavedRecipe is DB schema

    if(recipe) return res.json({message:"recipe already saved"})

    recipe = await SavedRecipe.create({recipe:id})
    
    res.json({message:"Recipe saved Successfully..!"})
}

//Get Saved Recipe
export const getSavedRecipe  = async (req,res) =>{
    const recipe = await SavedRecipe.find()
    res.json({recipe})
}