import { createContext, useState } from "react";
import { jwtDecode } from "jwt-decode";

const AuthContext = createContext(null);

const ROLE_CLAIM =
    "http://schemas.microsoft.com/ws/2008/06/identity/claims/role";

function userFromToken(token) {
    if (!token) return null;
    try {
        const p = jwtDecode(token);
        if (p.exp && p.exp * 1000 < Date.now()) return null;
        return {
            role: p.role ?? p[ROLE_CLAIM],
            modelId: p.ModelId ?? p.modelId,
            payload: p,
        };
    }   catch {
        return null;
    }
}

export function AuthProvider({ children }) {
    const [user, setUser] = useState(() =>
        userFromToken(localStorage.getItem("token"))
);

async function login(email, password) {
    const res = await fetch("/api/account/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
    });
    if (!res.ok) throw new Error("Forkert email eller password");

    const data = await res.json();
    localStorage.setItem("token", data.jwt);
    const u = userFromToken(data.jwt);
    setUser(u);
    return u;
}

function logout() {
    localStorage.removeItem("token");
    setUser(null);
}

return(
    <AuthContext.Provider value={{ user, login, logout }}>
        {children}
    </AuthContext.Provider>
);
}

export function useAuth() {
    return useContext(AuthContext);
}