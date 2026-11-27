import Card from "./Card";
function Watches(){
    return(
        <>
        <div id="wth">
         <h1>Watches</h1>
         </div>
        <div className="watch">

        <Card name="Casio" image="https://watchtopia.in/cdn/shop/files/Screenshot2025-08-27at8.38.43PM.png?v=1762510038" price="₹1500"  link="https://www.casio.com/in/watches/" />
        <Card name="Timex" image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSMiC-Ai35PgyNAJIyH3Om38hw16hIhJvYMrFIyuQdIXQ&s=10" price="₹2000" link="https://shop.timexindia.com/" />
        <Card name="Titn" image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSWzbdn_OTWHMsbUbv0MCZVka_eMdiWypaTQasmPIg5Zg&s=10" price="₹3000" link="https://www.titan.co.in/shop/watches" />
        </div> 

        
       </>
    )
    
}
export default Watches;