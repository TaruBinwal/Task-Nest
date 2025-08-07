// @desc   Get user profile
// @route  GET /api/user/profile
// @access Private

import User from "../models/user.model";

export const userProfileController = async (req , res)=> {
  try {
    const user = await User.findById(req.user._id).select("-password");
    if(!user) return res.status(404).json({ error: "User  not found "});

    res.json({
      message: "User profile fetched successfully. ",
      user,
    });
  } catch (error) {
    res.status(500).json({ message: " Server Error  ", error: error.message});
  }
} 

// @desc   Update user profile
// @route  PUT /api/user/update
// @access Private
export const updateProfileController = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);

    if (!user) return res.status(404).json({ error: "User not found" });

    // Update fields if provided
    user.name = req.body.name || user.name;
    user.email = req.body.email || user.email;

    await user.save();

    res.json({
      message: "Profile updated successfully.",
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};


// @desc   Change user password
// @route  PUT /api/user/change-password
// @access Private
export const changePasswordController = async (req, res) => {
  try {
    const { oldPassword, newPassword } = req.body;

    if (!oldPassword || !newPassword)
      return res.status(400).json({ error: "Both old and new passwords are required" });

    const user = await User.findById(req.user._id).select("+password");

    const isMatch = await user.matchPassword(oldPassword);
    
    if (!isMatch)
      return res.status(400).json({ error: "Old password is incorrect" });

    user.password = newPassword;
    await user.save();

    res.json({ message: "Password changed successfully." });
  } catch (error) {
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};
