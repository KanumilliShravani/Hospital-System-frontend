import { useState } from "react";

import { useNavigate, Link } from "react-router-dom";

import "./index.css";

const Register = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("");
  const [msg, setMsg] = useState("");
  let navigate = useNavigate();

  const onRegisterForm = async (e) => {
    e.preventDefault();
    try {
      const formDetails = { name, email, password, role };
      const res = await fetch("http://localhost:5000/api/auth/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formDetails),
      });
      const data = await res.json();
      console.log(data);
      if (res.ok) {
        navigate("/login");
      } else {
        setMsg(data.message);
      }
    } catch (err) {
      console.log("Error: ", err);
    }
  };

  return (
    <div className="register-container">
      <h1 className="register-heading">Register Form</h1>
      <form className="form-container" onSubmit={onRegisterForm}>
        <div className="input-container">
          <label htmlFor="fullname">Full Name:</label>
          <input
            id="fullname"
            placeholder="Enter Your Full Name..."
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="input-box"
          />
        </div>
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
        <div className="input-container">
          <label htmlFor="role">Role:</label>
          <input
            id="role"
            placeholder="Enter Role such as doctor,admin etc..,"
            type="text"
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="input-box"
          />
        </div>
        <button className="Submit-btn" type="submit">
          Submit
        </button>
        <p className="ques-text">
          Already registered? Click{" "}
          <Link className="nav-link" to="/login">
            here
          </Link>{" "}
          to login!!
        </p>
      </form>
      <p className="error-msg">{msg}</p>
    </div>
  );
};

export default Register;
