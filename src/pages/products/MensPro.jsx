import React, { useEffect, useState } from "react";
import "../../styles/Products/menspro.css";
import axios from "axios";
import { addToCart } from "../../Redux/cartSlice";
import { useDispatch } from "react-redux";
const MensPro = () => {
  //1 store the address/url in the variable
  //2 create a state to store the data make the state a []
  // 3 create a function to get the mensProdata
  // 4 using axios/fetch get the data
  // 5 handle the responce from then or try is try(await ,async)
  // 6 handle the error with catch block
  // 7 call the function with the help of useEffect where he as 2 things call back()=>{} function and dependency []
  // 8 display the state data using the map()

  let Products_url = "  https://pfs-064-pikachu-backend.onrender.com/products";

  let Cart_url = "https://pfs-064-pikachu-backend.onrender.com/cart"
  const [Products, setProducts] = useState([]);

  const Dispatch = useDispatch();

  const mensProdata = () => {
    axios
      .get(Products_url)
      .then((res) => {
        setProducts(res.data);
      })
      .catch((err) => {
        console.log(err);
      });
  };

  const AddToCartItem = (Product) => {
    console.log("fun call", Product);
    Dispatch(addToCart(Product));
    axios
      .post(Cart_url, Product)
      .then(() => {
        alert("added to cart");
      })
      .catch((err) => {
        alert("try again");
      });
  };

  console.log(Products);
  useEffect(() => {
    mensProdata();
  }, []);

  return (
    <div className="MensPro-container">
      {Products.filter((x) => x.category === "mens").map((x) => {
        return (
          <article className="MensPro-card">
            <img src={x.imgUrl} alt="" height={"60%"} width={"100%"} />

            <div className="MensPro-card-body">
              <p>
                {" "}
                <b>productName</b> <i>{x.productName}</i>{" "}
              </p>
              <p>
                {" "}
                <b>brand</b> <i></i> {x.brand}{" "}
              </p>
              <p>
                {" "}
                <b>Sizes:</b>
                {x.sizes.map((y, index) => (
                  <span key={index}> {y} </span>
                ))}{" "}
              </p>
              <p>
                {" "}
                <b>rating</b> <i>{x.rating} </i>{" "}
              </p>
              <p>
                {" "}
                <b>price</b> <del>" {x.price} " </del> <b> discount% </b>{" "}
                <i
                  style={{
                    color: "red",
                  }}
                >
                  {" "}
                  {x.discount}{" "}
                </i>{" "}
                <b>discountPrice</b> {x.discountPrice}{" "}
              </p>

              <button
                onClick={() => {
                  AddToCartItem(x);
                }}
              >
                AddToCart{" "}
              </button>
              <button>Buy Now </button>
            </div>
          </article>
        );
      })}
    </div>
  );
};

export default MensPro;
