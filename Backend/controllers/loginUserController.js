// // @desc   Login user
// // @route  POST /api/auth/login
// // @access Public
import User from "../models/user.model.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";


export const loginUserController =async (req,res) => {

  try {
    const { email, password} = req.body;

    //validation 

    if(!email || !password){
      return res.status(400).json({message:" Email and password required"});
    }
    const user = await User.findOne({ email });

    if(!user){
      return res.status(400).json({message: "Invalid credentials"});
    }

    const isMatch  = await user.comparePassword(password);

    if(!isMatch){
        return res.status(400).json({
          message: "Invalid password"
        });
    }
  } catch (error) {
    res.status(500).json({ message: "Server Error", error: err.message });
  }
};


export const logoutUserController = (req, res) => {
  // Nothing to do server-side with stateless JWT
  res.json({ message: "Logout successful. Please clear the token on frontend." });
};