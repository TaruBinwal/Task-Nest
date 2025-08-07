// @desc   Get current logged-in user
// @route  GET /api/auth/me
// @access Private
import User from "../models/user.model.js";

export const getCurrentUserController = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select("-password");
    res.json(user);
  } catch (error) {
     res.status(500).json({message: "Server Error", error: error.message});
  }
};
