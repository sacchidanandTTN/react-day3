import React, { createContext, useEffect, useState } from "react";

export  const ThemeContext = createContext();

export function ThemeChanger({children}){
    const [theme,setTheme] = useState('light')

    useEffect(()=>{document.body.className = theme})

    return (
        <ThemeContext.Provider value={{setTheme,theme}}>
            {children}
        </ThemeContext.Provider>
    )
}