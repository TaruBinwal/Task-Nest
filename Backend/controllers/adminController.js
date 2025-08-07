export const adminDashboardController = (req, res) => {
  res.json({
    message: "Welcome, Admin!",
    user: req.user, // Info injected by protect middleware
  });
};
