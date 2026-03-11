import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

import "./index.css";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");
  let navigate = useNavigate();

  const onLoginForm = async (e) => {
    e.preventDefault();
    try {
      const formData = { email, password };
      const res = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      console.log(data);
      if (res.ok) {
        const token = data.token;
        localStorage.setItem("token", token);
        localStorage.setItem("user", JSON.stringify(data));
        navigate("/");
      } else {
        setMsg(data.message);
      }
    } catch (err) {
      console.log("Error: ", err);
    }
  };

  return (
    <div className="login-container">
      <h1 className="login-heading">Login Form</h1>
      <form className="form-container" onSubmit={onLoginForm}>
        <div className="input-container">
          <label htmlFor="email">Email:</label>
          <input
            id="email"
            placeholder="Enter Your Email..."
            type="text"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="input-box"
          />
        </div>
        <div className="input-container">
          <label htmlFor="password">Password:</label>
          <input
            id="password"
            placeholder="Enter your Password..."
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="input-box"
          />
        </div>
        <button className="Submit-btn" type="submit">
          Submit
        </button>
        <p className="ques-text">
          Not Registered yet? Register{" "}
          <Link to="/register" className="nav-link">
            here
          </Link>
        </p>
      </form>
      <p className="error-msg">{msg}</p>
    </div>
  );
};

export default Login;
