import React from "react";
import "../styles/components/nav.css";
import { Link } from "react-router";
const Nav = () => {
  return (
    <div>
      <nav className="navbar">
        <div className="nav-logo">
          <h1>Logo</h1>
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
            <p>Profile</p>
          </div>

          <Link to="/login" className="nav-item">
            <span>🔑</span>
            <p>Login</p>
          </Link>
          <Link Link to="/reg" className="nav-item">
            <span>😊</span>

            <p>Reg</p>
          </Link>

          <div className="nav-item">
            <span>♧</span>
            <p>cart</p>
          </div>
        </div>
      </nav>
    </div>
  );
};

export default Nav;
