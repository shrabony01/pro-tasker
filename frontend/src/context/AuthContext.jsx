import { createContext, useContext,useState,useEffect } from "react";
import { apiRequest } from "../services/api";

//Create the context object
const AuthContext = createContext();

// AuthProvider
// Wraps the entire app to manage global user authentication state and JWT persistence.

 export const AuthProvider = ({children}) =>{
    const [user, setUser] = useState(null);
    const [token, setToken] = useState (() => localStorage.getItem('token'));
    const [loading, setLoading] = useState(true);

    // On initial page load or refresh, verify the stored token with GET /api/users/me
    useEffect(()=>{
        const verifyUser = async () =>{
            if(!token){
                setLoading(false);
                return;
            }
            try{
                const userData = await apiRequest('/api/users/me');
                setUser(userData);
            } catch(error){
                // Token expired or invalid: clear storage
                localStorage.removeItem('token');
                setToken(null);
                setUser(null);
            }finally{
                setLoading(false);
            }
        };
        verifyUser();
    },[token]);

    // Register a new account and save the returned JWT
    const register = async (username, email, password) =>{
        const data = await apiRequest('/api/users/register',{
            method: 'POST' ,
            body : JSON.stringify({ username, email, password}),
        });
        localStorage.setItem('token',data.token);
        setToken(data.token);
        setUser(data.user);
    };
    // Log in an existing user and save the returned JWT
    const login = async (email, password) =>{
        const data = await apiRequest('/api/users/login',{
            method: 'POST',
            body: JSON.stringify({email, password}),
        });
        localStorage.setItem('token',data.token);
        setToken(data.token);
        setUser(data.user);
    };
    // Log out by clearing localStorage and resetting global user state
    const logout = () =>{
        localStorage.removeItem('token');
        setToken(null);
        setUser(null);
    };

    return(
        <AuthContext.Provider value={{user, token, loading, register,login, logout}}>
            {children}
        </AuthContext.Provider>
    );
 };
 // Custom hook for easy access to auth state in any component
 export const useAuth = ()=> useContext(AuthContext);