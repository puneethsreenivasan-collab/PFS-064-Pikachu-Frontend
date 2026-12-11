import React from "react";
import "../styles/components/nav.css";
const Nav = () => {
  return (
    <div>
      <nav className="navbar">
        <div className="nav-logo">
          <h1>Logo</h1>
        </div>

        <ul className="nav-links">
          <li>
            <a href="#">MEN</a>
          </li>
          <li>
            <a href="#">WOMEN</a>
          </li>
          <li>
            <a href="#">KIDS</a>
          </li>
          <li>
            <a href="#">HOME</a>
          </li>
          <li>
            <a href="#">BEAUTY</a>
          </li>
          <li>
            <a href="#">GENZ</a>
          </li>
          <li>
            <a href="#">
              STUDIO <sup>NEW</sup>
            </a>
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

          <div className="nav-item">
            <span>🔑</span>
            <p>Login</p>
          </div>
          <div className="nav-item">
            <span>😊</span>

            <p>Reg</p>
          </div>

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
