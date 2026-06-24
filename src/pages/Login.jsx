import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { FaEye, FaEyeSlash } from "react-icons/fa";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleLogin = () => {
    const user = JSON.parse(localStorage.getItem("user"));

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!email.trim()) {
      toast.error("Email is required");
      return;
    }

    if (!emailRegex.test(email)) {
      toast.error("Please enter a valid email");
      return;
    }

    if (!password.trim()) {
      toast.error("Password is required");
      return;
    }

    if (
      user &&
      email === user.email &&
      password === user.password
    ) {
      setLoading(true);

      setTimeout(() => {
        localStorage.setItem("isLoggedIn", "true");

        toast.success("Login Successful");

        navigate("/account");
      }, 1000);
    } else {
      toast.error("Invalid Email or Password");
    }
  };

  return (
    <div className="login-container">
        <button
  className="back-btn"
  onClick={() => navigate("/")}
>
  ← Back
</button>

      <h1>
        Signin to your
        <br />
        PopX account
      </h1>

      <p>
        Lorem ipsum dolor sit amet,
        <br />
        consectetur adipiscing elit.
      </p>

      <div className="input-group">
        <label>Email Address</label>

        <input
          type="email"
          placeholder="Enter email address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </div>

      <div className="input-group">
        <label>Password</label>

        <div style={{ position: "relative" }}>
          <input
            type={showPassword ? "text" : "password"}
            placeholder="Enter password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={{ width: "100%" }}
          />

          <span
            onClick={() => setShowPassword(!showPassword)}
            style={{
              position: "absolute",
              right: "15px",
              top: "50%",
              transform: "translateY(-50%)",
              cursor: "pointer",
            }}
          >
            {showPassword ? <FaEyeSlash /> : <FaEye />}
          </span>
        </div>
      </div>

      <button
        className="login-submit-btn"
        onClick={handleLogin}
        disabled={loading}
      >
        {loading ? "Logging In..." : "Login"}
      </button>
    </div>
  );
}

export default Login;