import React from "react";
import { Routes, Route } from "react-router";
import Home from "./pages/users/Home";
import Mens from "./pages/users/Mens";
import Profile from "./pages/users/Profile";
import Womens from "./pages/users/Womens";
import Kids from "./pages/users/Kids";
import Genz from "./pages/users/Genz";
import Cart from "./pages/users/Cart";
import Beauty from "./pages/users/Beauty";
import Login from "./pages/Login";
import Reg from "./pages/Reg";
import MensPro from "./pages/products/MensPro";
const AllRoutes = () => {
  return (
    <div>
      <Routes>
        {/* admin */}

        {/* users */}
        <Route path="/" element={<Home />} />
        <Route path="/Mens" element={<Mens />} />
        <Route path="/Profile" element={<Profile />} />
        <Route path="/Womens" element={<Womens />} />
        <Route path="/Kids" element={<Kids />} />
        <Route path="/Genz" element={<Genz />} />
        <Route path="/Cart" element={<Cart />} />
        <Route path="/Beauty" element={<Beauty />} />

        {/* products */}
        <Route path="/products/MensPro" element={<MensPro />} />

        {/* auth */}
        <Route path="/login" element={<Login />} />
        <Route path="/Reg" element={<Reg />} />
      </Routes>
    </div>
  );
};

export default AllRoutes;
