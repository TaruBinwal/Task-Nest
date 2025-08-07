import User from "../models/user.model.js";
import jwt from "jsonwebtoken";

const generateToken = (userId) => {
  return jwt.sign({id:userId}, process.env.JWT_SECRET,{
    expiresIn: "7d",
  });
};

export const registerUserController = async ( req, res) => {
  try {
    const {name, email, password } = req.body;
    //validation 
    if(!email || !email || !password)  {
      return res.Status(400).json({message: "All fields are required . "});
    }

    //check if user exits

    const userExits = await User.findOne({email});

    if(userExits){
            return res.status(400).json({message: "Email alredy registered"});
    }

    // Create User 

    const user = await User.create({name, email, password});


    res.status(201).json({
      _id: user._id,
      name:user.name,
      email:user.email,
      token:generateToken(user._id),
    });
} catch (error) {
    res.status(500).json({message: "Server Eror ", error: error.message});
  }
};


