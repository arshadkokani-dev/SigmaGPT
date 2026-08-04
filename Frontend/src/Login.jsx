import { useState } from 'react'

function Login() {
    const [email,setEmail] = useState("");
    const [password,setPassword] = useState("");
    const handleLogin = async () => {
        try{
            const response = await fetch("http://localhost:8080/api/auth/login", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({email, password}),
        });

    const data = await response.json();
    console.log(data);
    
    localStorage.setItem("token", data.token);
    } catch(err) {
        console.log(err);
    }
    
    };


    return (
        <div>
            <h1>Login</h1>
            <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />

            <br /><br/>
            <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />
            <br /><br/>
            <button onClick={handleLogin}>Login</button>


        </div>
    )
}
export default Login
