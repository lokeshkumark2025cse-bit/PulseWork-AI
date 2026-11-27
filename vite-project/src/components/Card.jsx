function Card(props){
    console.log(props)
    return(
        <>
        <div className="box">
            <h1>{props.name}</h1>
            <img src={props.image} alt="" />
            <div id="pr">
            <h3>{props.price}</h3>
           <a href={props.link} target="_blank" rel="noopener noreferrer"  >VIEW</a>
        </div>


        </div>
        </>
    )
}
export default Card;