// // src/context/AuthContext.jsx
import { createContext, useState, useEffect } from "react";
import { getToken, removeToken } from "../utils/auth";
import axios from "axios";
import { children } from "react";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const fetchUser = async ()=> {
    try {
       const token = getToken();
       if(!token) return;

       const { data } = await axios.get("/api/v1/auth/current-user", {
  headers: {Authorization:`Bearer ${token}`},
});

       setUser(data.user);

    } catch (error) {
      console.log("Auth error", error);
      removeToken();
      setUser(null);
    }
  };

  useEffect(()=>{
    fetchUser();
  }, []);

  return (
    <AuthContext.Provider value={{ user, setUser }}>
      {children}
    </AuthContext.Provider>
  );
  
};


