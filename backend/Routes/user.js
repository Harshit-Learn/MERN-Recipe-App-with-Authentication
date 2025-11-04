import express from "express";
import { register , login, profile } from "../Controllers/user.js";
import { Authenticate } from "../Middleware/auth.js";

const router = express.Router();

// register route
router.post("/register" , register )


// login route
router.post("/login" , login )

// profile
router.get('/user',Authenticate,profile)

export default router;