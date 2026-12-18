import React, { useContext, useEffect, useState } from "react";
import "../styles/components/nav.css";

import { Link } from "react-router";
import { UserContext } from "../pages/UserContext";
const Nav = () => {
  // const { username, logout } = useContext(UserContext);

  const [userName, setUserName] = useState("");
  useEffect(() => {
    let name = localStorage.getItem("userName");
    setUserName(name);
  }, []);

  const logout = () => {
    localStorage.removeItem("userName");
  };
  // console.log("user name ", username);

  return (
    <div>
      <nav className="navbar">
        <div className="nav-logo">
          <h1>logo</h1>
        </div>

        <ul className="nav-links">
          <li>
            <Link to={"/Mens"}>MEN'S</Link>
          </li>
          <li>
            <Link to={"/Womens"}>WOMEN'S</Link>
          </li>
          <li>
            <Link to={"/Kids"}>KID'S</Link>
          </li>
          <li>
            <Link to={"/"}>HOME</Link>
          </li>
          <li>
            <Link to={"/Beauty"}>BEAUTY</Link>
          </li>
          <li>
            <Link to={"/Genz"}>GENZ</Link>
          </li>
        </ul>

        <div className="nav-search">
          <span>🔍</span>
          <input
            type="text"
            placeholder="Search for products, brands and more"
          />
        </div>

        <div className="nav-icons">
          <div className="nav-item">
            <span>♙</span>

            {userName ? <p>{userName}</p> : <p>Profile</p>}
          </div>

          {userName ? (
            <Link
              to="/login"
              className="nav-item"
              onClick={() => {
                logout();
              }}
            >
              <span>🔑</span>
              <p> logout</p>
            </Link>
          ) : (
            <Link to="/login" className="nav-item">
              <span>🔑</span>
              <p>Login</p>
            </Link>
          )}

          <Link to="/reg" className="nav-item">
            <span>😊</span>

            <p>Reg</p>
          </Link>

          <Link to={"/cart"} className="nav-item">
            <span>♧</span>
            <p>cart</p>
          </Link>
        </div>
      </nav>
    </div>
  );
};

export default Nav;
