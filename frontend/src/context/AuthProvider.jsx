import React, { useContext, useState, createContext } from 'react';





export const AuthContext = createContext();
export const AuthProvider = ({ children }) => {
    const rawUser = localStorage.getItem('users');
    const [authUser, setAuthUser] = useState(rawUser ? JSON.parse(rawUser) : undefined);

    return (
        <AuthContext.Provider value={[authUser, setAuthUser]}>
            {children}
        </AuthContext.Provider>
    );
};
export const useAuth = () => useContext(AuthContext);

