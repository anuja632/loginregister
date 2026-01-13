import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./assets/Login.css";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");

  const navigate = useNavigate(); // ✅ navigation hook

  const submit = async (e) => {
    e.preventDefault();
    setMessage("");
    setMessageType("");

    try {
      const res = await axios.post("http://localhost:5000/login", {
        email,
        password,
      });

      if (res.data.status === "success") {
        setMessage("Login Successful!");
        setMessageType("success");

        // ✅ Optional: save login info
        // localStorage.setItem("user", JSON.stringify(res.data.user));

        // ✅ Redirect to Home after 1.5 seconds
        setTimeout(() => {
          navigate("/");
        }, 1500);
      } else {
        setMessage(res.data.message || "Login Failed!");
        setMessageType("danger");
      }
    } catch (error) {
      setMessage("Network error: Could not reach backend");
      setMessageType("danger");
    }
  };

  return (
    <div className="login-container">
      <div className="login-overlay">
        <div className="login-card">
          <h2 className="login-title">Welcome Back</h2>

          {message && (
            <div className={`alert alert-${messageType}`} role="alert">
              {message}
            </div>
          )}

          <form onSubmit={submit}>
            <div className="form-floating mb-3">
              <input
                type="email"
                className="form-control"
                id="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <label htmlFor="email">Email</label>
            </div>

            <div className="form-floating mb-4">
              <input
                type="password"
                className="form-control"
                id="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <label htmlFor="password">Password</label>
            </div>

            <button type="submit" className="btn login-btn w-100">
              Login
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Login;
