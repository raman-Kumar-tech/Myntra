import React from "react"
import ReactDOM from "react-dom/client"
import Header  from "./components/Header.js"
import Cards from "./components/Cards.js"
import arr from "./utils/DumyData.js"
import Footer from "./components/Footer.js"


function App(){
    return(
        <>
    {/* header */}
    <Header/> 
    
<div className="allcards">
    {/* // body, arr.map ek array ko return krega jo ki js ka expresion hain, js ke expression ko curley braces ke andhar leekha jata hain jsx mein.  */}  
    {
    arr.map((data,index) =>  <Cards key={index} category={data.category} offer={data.offer} price={data.price}/>)
}
</div>
    {/*footer */}
    <Footer />
    </>
    )
   
}




const ans = ReactDOM.createRoot(document.getElementById('root'));
ans.render(<App/>);

