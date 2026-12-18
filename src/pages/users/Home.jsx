import React from 'react'
import "../../styles/users/home.css"
import Mens from './Mens'
import Womens from './Womens'
import Kids from './Kids'
const Home = () => {

  
  return (
    <div>
      <h1 style={{backgroundColor:"black" , color:"wheat", textAlign:"center" , padding:"20px"}}>Mens</h1>
<Mens/>
      <h1 style={{backgroundColor:"black" , color:"wheat", textAlign:"center" , padding:"20px"}}>Womens</h1>
<Womens/>
      <h1 style={{backgroundColor:"black" , color:"wheat", textAlign:"center" , padding:"20px"}}>kids</h1>
<Kids/>
    </div>
  )
}

export default Home
