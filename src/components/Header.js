function Header(){
    return (
    <div className="headpart">
        <div className="logo">
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRpWPe4c4ZlyKoCHovT8i2ZTangW6zJVWZ-lA1X_X0L8w&s=10" className="imglogo" />
        </div>
        <div className="secondhead">
        <button className="but">Men</button>
        <button className="but">Women</button>
        <button className="but">Kids</button>
        <button className="but">Home</button>
        <button className="but">Beauty</button>
        <button className="but">Genz</button>


        </div>

        <input placeholder="Serach for products brands and more " className="serachbar"/>
        
          <div className="secondhead">
        <button className="but">Profile</button>
        <button className="but">Wishlist</button>
        <button className="but">Bag</button>
       

        </div>
    </div>
    )
}

export default Header;