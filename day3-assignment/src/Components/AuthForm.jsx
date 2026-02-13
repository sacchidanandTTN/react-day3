import React, { useContext, useState } from "react";
import { UserContext } from "../Context/UserContext";

export default function AuthForm() {
    const [email, setEmail] = useState('')
    const [name, setName] = useState('');
    const [password, setPassword] = useState('');

    const { setUser } = useContext(UserContext)

    function handelSubmit(e) {
        e.preventDefault()
if(!name || !email || !password){
    alert("All the details are required")
return;
}

        
        const userData = {
            name,
            email,
            
        }

        setUser(userData);
        setName("")
        setEmail("")
        setPassword("")
    }

    return (
        <>
            <form className="auth-form" onSubmit={handelSubmit}>
                <label >Name</label>
                <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Enter Your Name" />
                <label>Email</label>
                <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Enter Your Email" />

                <label>Password</label>
                <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Enter Your Password" />

                <button type="submit">Submit</button>

            </form>

        </>
    )
}