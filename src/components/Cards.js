
export default function Cards(props){
    return (
        <div className="card">
           <div className="cardimgwala" style={{height:"220px"}}>
        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ2RKA2kBPHrzLg972h38ARsb5tECCzwNsgBdpBTCg8Dg&s=10"  className="cardcss" style={{width:"100%" ,height:"100%"}} />
       </div>
        <div className="lowercard" >
            <h2>{props.category}</h2>
            <h2 style={{fontSize:"30px"}}> {props.offer.min}-{props.offer.max}% OFF</h2>
            <h2>₹{props.price}</h2>
        </div>

        </div>
    )
}
