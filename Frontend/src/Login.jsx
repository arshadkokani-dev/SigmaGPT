import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import "./Login.css";

function Login() {
    const navigate = useNavigate();
    const [email,setEmail] = useState("");
    const [password,setPassword] = useState("");
    
    const handleLogin = async () => {
        try{
            const response = await fetch("https://sigmagpt-backend-u30q.onrender.com/api/auth/login", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({email, password}),
        });

    const data = await response.json();

    if(!response.ok) {
        console.log(data);
        return;
    }
    localStorage.setItem("token", data.token);
    console.log(data);
    navigate("/");
    } catch(err) {
        console.log(err);
    }
    
    };


    return (
        <div className= "auth-page">
            <div className="auth-\card">
            <h1>Welcome Back</h1>

            <p>Login to continue to SigmaGPT</p>

            <input type="email" placeholder="Email" value={email} autoComplete="email" onChange={(e) => setEmail(e.target.value)} />

            <br /><br/>
            <input type="password" placeholder="Password" value={password} autoComplete="current-password" onChange={(e) => setPassword(e.target.value)} />
            <br /><br/>
            <button onClick={handleLogin}>Login</button>
            </div>
        </div>
    )
}
export default Login;
