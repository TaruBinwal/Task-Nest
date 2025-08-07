export const getTheme = (role) => {
  const isUser = role === "user";

  return {
    bg: isUser ? "bg-blue-50" : "bg-gray-900",
    cardBg: isUser ? "bg-white" : "bg-gray-800",
    text: isUser ? "text-blue-900" : "text-white",
    input: isUser
      ? "border-gray-800 focus:ring-blue-400"
      : "border-gray-600 bg-gray-700 text-white focus:ring-yellow-400",
    button: isUser
      ? "bg-blue-600 hover:bg-blue-700"
      : "bg-yellow-500 hover:bg-yellow-600 text-black",
    toggle: isUser ? "bg-blue-600" : "bg-yellow-500",
    sidebar: isUser ? "bg-white" : "bg-gradient-to-b from-gray-800 to-gray-900",
    topbar: isUser ? "bg-white" : "bg-gray-900",
  };
};
