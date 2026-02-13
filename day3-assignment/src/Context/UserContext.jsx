import React, { createContext, useState } from "react";

export const UserContext = createContext();

export function UserProvider({children}){
    const [user,setUser] = useState(null)
    return(
        <UserContext.Provider value={{setUser,user}}>
            {children}
        </UserContext.Provider>
    )
} 