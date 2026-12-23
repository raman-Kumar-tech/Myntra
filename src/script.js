import React, {useState} from "react"
import ReactDOM from "react-dom/client"
import Header  from "./components/Header.js"
import Cards from "./components/Cards.js"
import arr from "./utils/DumyData.js"
import Footer from "./components/Footer.js"


function App(){
   let [A,sortarray] = useState(arr);

  function  sortfunction(){
    A.sort((a,b)=>a.price - b.price);
// sort se jo data ayega usko ui me dikhna hain mtlb dom manupulation karni hain, toh new data ko function me pass karna pdega 
sortarray([...A]);

  }

  function filterfunction(){
   let B =  arr.filter((element)=> element.price >=2000);
//  isko bi ui me display krana hain toh jo data hain usko function me pass kardo
sortarray(B); 
  }

  function discountfunction(){
    let C =    arr.filter((element)=>element.offer.min >=50);
    // ab jo data aiya hain usko ui me display krana hain toh hum new data ko function me pass kar denge  
    sortarray(C); 
  }


    return(
        <>
    {/* header */}
    <Header/> 

<div className="bodypart">
<button className="sortbutton" onClick={sortfunction}>SORT</button>
<button className="sortbutton" onClick={filterfunction}>Above ₹2000</button>
<button className="sortbutton" onClick={discountfunction}>50% + Discount</button>



<div className="allcards">

    {/* // body, arr.map ek array ko return krega jo ki js ka expresion hain, js ke expression ko curley braces ke andhar leekha jata hain jsx mein.  */}  
    {
    A.map((data,index) =>  <Cards key={index} category={data.category} offer={data.offer} price={data.price}/>)
}
</div>
</div>
    {/*footer */}
    <Footer />
    </>
    )
   
}




const ans = ReactDOM.createRoot(document.getElementById('root'));
ans.render(<App/>);

