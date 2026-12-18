import React, { useEffect, useState } from "react";
import "../../styles/users/cart.css";
import { useDispatch, useSelector } from "react-redux";
import { removeFromCart } from "../../Redux/cartSlice";
import axios from "axios";

const Cart = () => {
  const cartData = useSelector((state) => state.cart.cartItems);
  const dispatch = useDispatch();
  let Cart_url = "  https://pfs-064-pikachu-backend.onrender.com/cart";

  const [Date, SetDate] = useState([]);

  const getCartData = () => {
    axios
      .get(Cart_url)
      .then((res) => {
        SetDate(res.data);
      })
      .catch((err) => {
        console.log(err);
      });
  };

  const removeCard = (id) => {
    dispatch(removeFromCart(id));
    axios
      .delete(`${Cart_url}/${id}`)
      .then(() => {
        alert("item removed ");
        getCartData();
      })
      .catch(() => {
        alert("try again ");
      });
  };

  useEffect(() => {
    getCartData();
  }, []);

  return (
    <div className="cart-container">
      <div className="cart-wrapper">
        <h1 className="cart-heading">
          My Shopping Cart
          <span> ({cartData.length} Items)</span>
        </h1>

        {Date.length > 0 ? (
          <div className="cart-list">
            {Date.map((x) => (
              <article className="cart-card" key={x.id}>
                <div className="cart-product">
                  <img
                    src={x.imgUrl}
                    alt={x.productName}
                    className="cart-image"
                  />

                  <div className="cart-details">
                    <h2>{x.productName}</h2>
                    <p>Available for purchase</p>
                  </div>
                </div>

                <button className="remove-btn" onClick={() => removeCard(x.id)}>
                  Remove
                </button>
              </article>
            ))}
          </div>
        ) : (
          <div className="empty-cart">
            <h2>Your cart is empty!</h2>
            <p>Looks like you haven't added anything yet.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Cart;
