import { useState } from "react";
import "./Auth.css";

const API_BASE_URL = "http://localhost:8080/api/auth";

function Auth({ onAuthSuccess }) {
  const [isLoginMode, setIsLoginMode] = useState(true);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const resetForm = () => {
    setName("");
    setEmail("");
    setPassword("");
    setError("");
  };

  const toggleMode = () => {
    setIsLoginMode((prev) => !prev);
    resetForm();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!email.trim() || !password.trim() || (!isLoginMode && !name.trim())) {
      setError("Please fill all required fields");
      return;
    }

    setLoading(true);

    try {
      const endpoint = isLoginMode ? "login" : "signup";
      const payload = isLoginMode
        ? { email: email.trim(), password }
        : { name: name.trim(), email: email.trim(), password };

      const response = await fetch(`${API_BASE_URL}/${endpoint}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Authentication failed");
      }

      onAuthSuccess(data);
      resetForm();
    } catch (err) {
      setError(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="authPage">
      <form className="authCard" onSubmit={handleSubmit}>
        <h2>{isLoginMode ? "Login" : "Create Account"}</h2>

        {!isLoginMode && (
          <input
            type="text"
            placeholder="Full name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        )}

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        {error && <p className="authError">{error}</p>}

        <button className="authBtn" type="submit" disabled={loading}>
          {loading ? "Please wait..." : isLoginMode ? "Login" : "Sign Up"}
        </button>

        <p className="authSwitch">
          {isLoginMode ? "New user?" : "Already have an account?"}{" "}
          <span onClick={toggleMode}>{isLoginMode ? "Sign up" : "Login"}</span>
        </p>
      </form>
    </div>
  );
}

export default Auth;
