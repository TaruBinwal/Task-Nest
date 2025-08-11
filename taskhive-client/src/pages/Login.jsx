import { useState , useContext } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/authContext";
import { setToken } from "../utils/auth";


const Login =  ()=> {

  const { setUser } = useContext(AuthContext);
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [ password, setPassword] = useState("");
  

     const handleSubmit = async (e)=> {
      e.preventDefault();
      // try {
      //   const {data} = await axios.post("/api/login", {
      //     email, 
      //     password
      //   });

      //   setToken(data.token);
      //   setUser(data.user);
      //   navigate("/dashboard");
      // } catch (error) {
      //     console.error("Login failed:", error);
      //    alert("Invalid credentials");
      // }
     // navigate("/dashboard/user");
     navigate("/dashboard"); //

     };


  return (
     <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="bg-white shadow-lg rounded-xl p-8 w-full  max-w-md">
        <h2 className="text-2xl font-semibold mb-6 text-center text-gray-800">
          Login to TaskNest
        </h2>
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
             <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
              Email Address
             </label>
             <input 
               id="email"
             type="email"
             value={email}
             onChange={(e)=> setEmail(e.target.value)}
             required
             className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline:none focus:ring-2 focus:ring-blue-500"
             placeholder="you@example.com"
             />
               </div>
                 <div>
            <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
              Password
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="********"
            />
          </div>
              <button
              type= "submit"
                className = "w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg font-semibold transition duration-200">
                  Login 
              </button>
                <p className="text-sm text-gray-600 mt-4 text-center">
                 Don't have an account?{" "}
          <a href="/register" className="text-blue-600 hover:underline font-medium">
            Register here
          </a>
        </p>
        </form>
      </div>

  </div>
  );
 
};

export default Login;