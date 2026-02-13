import React, { useContext, useState } from "react";
import { ThemeContext } from "../Context/ThemeContext";
import AuthForm from "./AuthForm";
import DisplayUserData from "./DisplayUserData";
import { UserContext } from "../Context/UserContext";

export default function AuthUIToggler(){
    const [flag,setFlag] = useState(false);
    const {theme,setTheme} = useContext(ThemeContext)
    const {user,setUser} = useContext(UserContext)

    function handelClick(){
        if(theme ==='light'){
            setTheme('dark')
        }
        else
            setTheme('light')
    }
    return (

       <>
       <button className="change-btn" onClick={handelClick}>Change Theme</button>

       {!user && <h1>{flag === true ? "On Login Page":"Please log in"}</h1>}

       

       {!user && <button onClick={()=>
        {setFlag(!flag);
            setUser(null)
        }

        }> {flag == true  ? "Click to Logout":"Click to Login"} </button>
}
         {flag && !user && <AuthForm/>}
        { user &&  <DisplayUserData/>}
        <br />
        
       </>
    )

}