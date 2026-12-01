import  { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { useAuth } from "/src/auth/AuthContext";

export default function Login() {
    const { user, login } = useAuth();
    const navigate = useNavigate();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    if (user) return <Navigate to="/" replace />;

    async function handleSubmit(e){
        e.preventDefault();
        setError("");
        try {
            const u = await login(email, password);
            navigate(u.role === "Manager" ? "/jobs" : "/my-jobs");
        } catch (err) {
            setError(err.message);
        }
    }

    return (
        <main className="container">
            <h1>Log ind</h1>
            <form onSubmit={handleSubmit}>
                <label>
                    Email
                    <input type="email" value={email}
                        onChange={(e) => setEmail(e.target.value)} required />
                </label>
                <label>
                    Password
                    <input type="password" value={password}
                        onChange={(e) => setPassword(e.target.value)} required />
                </label>
                {error && <p className="error">{error}</p>}
                <button type="submit">Log ind</button>
            </form>
        </main>
    );
}