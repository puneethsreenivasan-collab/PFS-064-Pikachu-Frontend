import React, { useEffect, useState } from 'react'
import "../../styles/users/womens.css"
import axios from 'axios';
const Womens = () => {
  //1 store the address/url in the variable
  //2 create a state to store the data make the state a []
  // 3 create a function to get the Mensdata
  // 4 using axios/fetch get the data
  // 5 handle the responce from then or try is try(await ,async)
  // 6 handle the error with catch block
  // 7 call the function with the help of useEffect where he as 2 things call back()=>{} function and dependency []
  // 7 display the data using the map()

  let ProductCoverIMG_url = "https://pfs-064-pikachu-backend.onrender.com/productsCoverIMG";

  const [ProductCoverImg, setProductCoverImg] = useState([]);

  const Get_ProductCoverImg = () => {
    axios
      .get(ProductCoverIMG_url)
      .then((res) => {
        console.log(res.data);
        
        setProductCoverImg(res.data);
      })
      .catch((err) => {});
  };
  useEffect(() => {
    Get_ProductCoverImg();
  }, []);

  return (
    <div className="womens-container">
      {ProductCoverImg.filter((x)=>x.category === "womens").map((x) => {
        return (
          <article className="womens-card" key={x.id}>
            <img src={x.imgUrl} alt=""  height={"100%"} width={"100%"}/>
          </article>
        );
      })}
    </div>
  );
};

export default Womens
