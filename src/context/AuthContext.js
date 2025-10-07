"use client"
import { createContext, useContext, useState, useEffect } from "react"

const AuthContext = createContext()

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  // ✅ ADDITION: State to hold the token
  const [token, setToken] = useState(localStorage.getItem("authToken") || null);

  useEffect(() => {
    verifyAuth()
  }, [])

  const verifyAuth = async () => {
    // We already have the token from state, so we use that.
    if (!token) {
      setUser(null)
      setLoading(false)
      return
    }

    try {
      const response = await fetch("http://localhost:5000/api/verify", {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`,
        },
      })

      if (response.ok) {
        const data = await response.json()
        setUser(data.user)
      } else {
        localStorage.removeItem("authToken")
      setToken(null); // ✅ ADDITION: Clear token from state
        setUser(null)
      }
    } catch (error) {
      console.error("Token verification failed:", error)
      setToken(null); // ✅ ADDITION: Clear token from state on error
      setUser(null)
    } finally {
      setLoading(false)
    }
  }

  const login = async (credentials) => {
    try {
      const response = await fetch("http://localhost:5000/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(credentials),
      });
      const data = await response.json();
      if (response.ok) {
        localStorage.setItem("authToken", data.token);
        setToken(data.token); // ✅ ADDITION: Set token in state on login
        setUser(data.user);
        return { success: true };
      } else {
        return { success: false, error: data.message };
      }
    } catch (error) {
      return { success: false, error: "Network error occurred" };
    }
  }
  
  const register = async (userData) => {
    // ... (no changes needed in register function)
    try {
      const response = await fetch("http://localhost:5000/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(userData),
      });

      const data = await response.json();

      if (response.ok) {
        return { success: true };
      } else {
        return { success: false, error: data.message || "Registration failed" };
      }
    } catch (error) {
      console.error("Registration network error:", error);
      return { success: false, error: "A network error occurred." };
    }
  }

  const logout = async () => {
    try {
      // Optional: await fetch(...) to call a backend logout endpoint
    } catch (error) {
      console.error("Logout error:", error);
    } finally {
      localStorage.removeItem("authToken");
      setToken(null); // ✅ ADDITION: Clear token from state on logout
      setUser(null);
    }
  }

  // ✅ CHANGE: Add the token to the value provided by the context
  const value = { user, token, login, register, logout, loading }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
