import React, { useContext } from "react";
import { UserContext } from "../Context/UserContext";

export default function DisplayUserData(){
    const {user}  = useContext(UserContext);

    if(!user)return <h6>No user data</h6>

    return (
        <>
        <h1>Welcome : {user.name}</h1>
        <h3>Your email is : {user.email}</h3>
        </>
    )
}