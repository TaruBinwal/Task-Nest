import jwt from "jsonwebtoken";
import User from "../models/user.model.js";

const protect = async (req , res , next )=> {
  try {
    const authHeader = req.headers.authorization;

    if(!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({ success: false , message: " NO token Provided"});
    }

    const token = authHeader.split(" ")[1];

    //Verify token 
        const decode = jwt.verify(token, process.env.JWT_SECRET);
     // Find user and attach to req 
     
     const user = await User.findById(decode.id).select(-password);

     if(!user){
      return res.status(401).json({success: false, message: "User not found"});
     }

     req.user = user;
     next();

  } catch (error) {
    return res.status(401).json({ success: false, message: "Invalid or expired token" });
  }
};

export default protect;



