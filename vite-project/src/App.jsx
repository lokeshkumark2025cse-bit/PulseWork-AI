import Watches from "./components/Watches";
//import Card from "./components/Card";
import Mobile from "./components/mobile";
function App(){
  return(
    <>
    <div id="top">
        <h1>NetShop</h1> 
    </div>
        <h2>Online Shopping</h2>
      <p>NetShop is an online shopping platform where customers can explore and purchase a wide range of products, including mobiles, watches, electronics, and accessories. It provides an easy-to-use interface with product images, descriptions, and prices, making shopping simple, convenient, and enjoyable. NetShop brings your favourite products together in one place at affordable prices.</p>
      <Watches/>
       
<Mobile/>
      
    
    
    </>
  )
}
export default App;



/*
import Watches from "./components/Watches";
import Mobile from "./components/mobile";
import { useState } from "react";
function App()
{
  //always js content should be above return
  
  let[student,setStudent]=useState("Kumar");
  let[agge,setAgge]=useState(18);
  let name="LK";
 function change()
 {
    setStudent("Lokesh");
    setAgge(19);
  name="Loki";
  agge=18;
console.log(name);
 }
  return(
      <>
      <h1>{student}</h1>
      <h1>{agge}</h1>
     
      <button onClick={change}>Change Name</button>
      
      
      
      
      </>
  )
}
export default App;

*/