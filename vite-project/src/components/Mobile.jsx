import Card from "./Card";
function Mobile(){

    return(
        <>
         <div id="mbl">
            <h1>Mobiles</h1>
            </div>    
         <div className="mob">
        <Card name="Mivi" image="https://rukminim2.flixcart.com/image/480/640/xif0q/mobile/2/r/c/-original-imahrgb9phze6sm3.jpeg?q=90" price="₹10,000" link="https://www.mivi.in/collections/all?utm_source=chatgpt.com"/>
        <Card name="Nothing" image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQOg9sCgMq7pDIArYgoj87cc3fyeqI506MAoanYUOHTOg&s=10" price="₹21,000" link="https://in.nothing.tech/collections/phones?utm_source=chatgpt.com"/>
        <Card name="OnePlus" image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQnCwmbLmsOMvd6wy-8rD3G_xc0tPeV0-9H4GZifnYX7FaLt9SNOzgesWg&s=10" price="₹50,000" link="https://www.oneplus.in/?utm_source=chatgpt.com" />
        <Card name="Apple" image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSgjoyUIe2i1YN6x6LigLrvWiHtUZ6mkNiPWtgM3CTtiw&s=10" price="₹1,00,000" link="https://www.apple.com/in/shop/buy-iphone?utm_source=chatgpt.com" />
        </div> 
        </>
    )
}
export default Mobile;