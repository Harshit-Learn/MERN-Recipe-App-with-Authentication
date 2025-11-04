import { User } from "../Models/User.js";
import bcrypt from "bcryptjs";
import jwt from 'jsonwebtoken';

//User Register Logic
export const register = async (req, res) => {
  const { name, email, password } = req.body;
  try {
    let user = await User.findOne({ email }); // check user exist or not
    if (user) return res.json({ message: "User already exist!" });

    //encrypt the password using bcryptjs (db password & Store in DB ,  10 means 10 digit encrypted)
    const haspassword = await bcrypt.hash(password, 10);

    // registering User & encrypt the password
    user = await User.create({ name, email, password: haspassword });
    res.json({ message: "User Created Successfully..!", user, success: true });

  } catch (error) {
    res.json({ message: error });
  }
};

//User login logic
export const login = async (req, res) => {
  //1.Logic: User can't enter wrong email & password
  const { email, password } = req.body;
  if (email == "" || password == "")
    return res.json({ message: " All fields are required!!" });

  //2.Logic: to check email is correct or not
  let user = await User.findOne({ email });
  if (!user) return res.json({ message: "User not exist", success: false });

  // 3.Logic: To compare password from Database & current enter password
  const validPass = await bcrypt.compare(password,user.password);
  if(!validPass) return res.json({message:"Invalid Password" , success:false}) ;

// JWT Token

    // For JWT Token > after login 
    const token = jwt.sign({userID:user._id},"!@#$%^&*()",{
      expiresIn:'2d'
    })
  res.json({message:`Welcome ${user.name}` , token , success: true})
  }


  // Profile
  export const profile = async (req,res) =>{
    res.json({user : req.user})
}