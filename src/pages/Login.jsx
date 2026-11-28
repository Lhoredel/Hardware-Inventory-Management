import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Boxes } from "lucide-react";
import { useAuth } from "../context/AuthContext";
export default function Login() {
  const [username, setUsername] = useState("admin");
  const [password, setPassword] = useState("admin123");
  const [error, setError] = useState("");
  const { login } = useAuth(); const navigate = useNavigate();
  function submit(event) { event.preventDefault(); if (login(username, password)) navigate("/"); else setError("Invalid username or password."); }
  return <form className="login-card" onSubmit={submit}><div className="login-mobile"><Boxes size={34}/></div><h1>Welcome Back</h1><p className="muted">Login to your account</p>{error && <div className="error-text">{error}</div>}<label>Username<input value={username} onChange={e => setUsername(e.target.value)} required/></label><label>Password<input type="password" value={password} onChange={e => setPassword(e.target.value)} required/></label><button className="btn primary full">Login</button><small className="demo-note">Demo account: admin / admin123</small></form>;
}
