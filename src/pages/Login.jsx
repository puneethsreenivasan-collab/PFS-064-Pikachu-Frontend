import React, { useContext, useState } from "react";
import "../styles/login.css";
import axios from "axios";
import { UserContext } from "./UserContext";
const Login = () => {
  let User_url = "  https://pfs-064-pikachu-backend.onrender.com/Users";

  const { login } = useContext(UserContext);

  const [userName, setUserName] = useState("");
  const [Password, setPassword] = useState("");

  const userLogin = (e) => {
    e.preventDefault();
    // validate

    // axios.get

    axios.get(User_url).then((res) => {
      // console.log(res.data)
      let data = res.data;
      let user = data.find(
        (x) => x.Email === userName && x.Password === Password,
      );
      console.log("ny user",user);
      if (!user) {
        alert("invalid userName and padword");
      } else {
        alert("login ");
        localStorage.setItem("userName" ,user.FullName )
        // login(user.FullName);
      }
    });
    // compare if user is login then block
  };

  return (
    <div className="login-container">
      <form className="login-form" onSubmit={userLogin}>
        <h2>Welcome Back!</h2>
        <p className="login-subtitle">Login to your account</p>

        {/* Email */}
        <div className="login-group">
          <label>Email Address</label>
          <input
            type="email"
            placeholder="Enter your email"
            required
            onChange={(x) => {
              setUserName(x.target.value);
            }}
          />
        </div>

        {/* Password */}
        <div className="login-group">
          <label>Password</label>
          <input
            type="password"
            placeholder="Enter your password"
            required
            onChange={(x) => {
              setPassword(x.target.value);
            }}
          />
        </div>

        {/* Remember Me */}
        <div className="login-options">
          <label>
            <input type="checkbox" />
            Remember Me
          </label>

          <a href="#">Forgot Password?</a>
        </div>

        {/* Buttons */}
        <button type="submit" className="login-btn">
          Login
        </button>

        <p className="register-link">
          Don't have an account?
          <a href="/register"> Register Now</a>
        </p>
      </form>
    </div>
  );
};

export default Login;
