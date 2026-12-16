import React from "react";
import "../../styles/users/cart.css";
import { useDispatch, useSelector } from "react-redux";
import { removeFromCart } from "../../Redux/cartSlice";
const Cart = () => {
  let cartData = useSelector((state) => state.cart.cartItems);

  console.log(cartData);
  let dispatch = useDispatch();

  const removeCard = (id) => {
    dispatch(removeFromCart(id));
  };

  return (
    <div
      style={{
        height: "100vh",
        width: "100%",
        backgroundColor: "black",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "column",
        gap: "20px",
      }}
    >
      {cartData ? (
        cartData.map((x) => {
          return (
            <article
              key={x.id}
              style={{
                height: "200px",
                width: "60%",
                backgroundColor: "gray",
                display: "flex",
                gap: "20px",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <img src={x.imgUrl} alt="" height={"150px"} width={"150px"} />
              {x.productName}

              <button
                onClick={() => {
                 removeCard(x.id) 
                }}
              >
                Remove
              </button>
            </article>
          );
        })
      ) : (
        <h1>Loading...</h1>
      )}
    </div>
  );
};

export default Cart;
