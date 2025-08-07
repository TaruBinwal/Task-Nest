import { useState } from "react";
import { Link } from "react-router-dom";

const Register = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

    const [role,setRole] = useState("user");
    

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };
   
  const handleRole = ()=> {
    setRole((prev)=>(prev==="user"? "admin": "user"));
  };
 


  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(formData);
    // TODO: Call backend register API here
  };

   const isUser = role === "user";

       const theme= {
        bg: isUser ? "bg-blue-50": "bg-grey-900",
        cardBg: isUser ? "bg-white": "bg-gray-800",
        text: isUser ? "bg-blue-50" : "text-white",
        input:isUser ? "border-gray-800 focus:ring-blue 400":
        "border-gray-600 bg-gray-700 text-white focus:ring-yellow-400",
        button:isUser ? "bg-blue-600 hover:bg-blue-700" : "bg-yellow-500 hover:bg-yellow-600 text-black",
         
         toggle: isUser ? "bg-blue-600 " : "bg-yellow-500",

        };


  return (
    <div className ={`min-h-screen flex items-center justify-center px-4 ${theme.bg}`}>
      <div className={`w-full max-w-md rounded-2xl shadow-md p-8 ${theme.cardBg}`}>
        <h2 className={`text-2xl font-bold text-center mb-6 ${theme.text}`}> 
           Create a {role === "admin" ? "Admin" : "User"} Account</h2>
           {/* Role toggle switch  "*/}
          <div className="flex items-center justify-center mb-4 space-x-2">
         <span className="text-sm font-medium text-gray-700 dark:text-gray-200">
           Registering as: <span className="font-bold">{role}</span>
       </span>
      <button
    type="button"
    onClick={handleRole}
    className={`relative inline-flex items-center h-6 rounded-full w-11 transition-colors duration-300 ${
      role === "user" ? "bg-blue-500" : "bg-slate-500"
    }`}
     >
         <span
      className={`inline-block w-4 h-4 transform bg-white rounded-full transition-transform duration-300 ${
        role === "user" ? "translate-x-6" : "translate-x-1"
      }`}
        />
        </button>
            </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
           type="text"
            name="name"
            placeholder="Full Name"
            value={formData.name}
            onChange={handleChange}
            className={`w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 ${theme.input}`}
            required
          />
          <input
        type="email"
            name="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={handleChange}
            className={`w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 ${theme.input}`}
            required
          />
          <input
         type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            className={`w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 ${theme.input}`}
            required
          />
          <input
                type="password"
            name="confirmPassword"
            placeholder="Confirm Password"
            value={formData.confirmPassword}
            onChange={handleChange}
            className={`w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 ${theme.input}`}
            required
          />

          <button
            type="submit"
            className={`w-full py-2 rounded-md transition duration-300 ${theme.button}`}
          >
            Register
          </button>
        </form>

        
        <p className={`text-center text-sm mt-4 ${theme.text}`}>
          Already have an account?{" "}
          <Link
            to="/login"
            className={`underline ${isUser ? "text-blue-600" : "text-yellow-400"}`}
          >
            Log in
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
