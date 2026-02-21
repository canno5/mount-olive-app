import { createContext, useContext, useState } from "react";
const AuthContext = createContext();
export const AuthProvider = ({children}) => {
    // const [token, setToken] = useState(null);
    const [token, setToken] = useState(localStorage.getItem("token"));
    const stroageInToken = (serverToken) => {
        // setToken(token);
        setToken(serverToken);
        return localStorage.setItem('token', serverToken);
    }
    const isLoggedIn = token;
    // console.log('isLogging '+token);
    const removeInToken = () => {
        setToken(null);
        return localStorage.removeItem('token');
    }
    return <AuthContext.Provider value={{stroageInToken, isLoggedIn, removeInToken}} children={children}>
    </AuthContext.Provider>
}
export const useAuth = ()=>{
    const contextVal = useContext(AuthContext);
    if(!contextVal){
        throw new Error("useAuth use outside of the Provider");
    }
    return contextVal;
}

// const strageInToekn  = (serverToken)=>{
//     const [token, setToken] = useState();
// }