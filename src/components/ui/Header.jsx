import { NavLink } from "react-router-dom"
import { GiHamburgerMenu } from "react-icons/gi";
import { useState } from "react";


export const Headers=()=>{
    const[menushow,setmenushow]=useState( false);
 const handlebuttontogle=()=>{
    setmenushow(!menushow);

 }

    return <header>
        <div className="container">
        <div className="grid navbargrid"> 
        <div className="logo">
            <h1>WorldAtles</h1>
        </div>
        <nav className={menushow? "menmobile":"mobileweb"}>
            <ul>
              <NavLink to="/"><li>Home</li> </NavLink>  
              <NavLink to="/about"><li>About</li> </NavLink>  
              <NavLink to="/country"><li>country</li> </NavLink>  
              <NavLink to="/contact"><li>contact</li> </NavLink>  
            </ul>
        </nav>
        <div className="menu-design">
            <button onClick={handlebuttontogle} className="logo1">
             <GiHamburgerMenu />
            </button>
        </div>
        </div>

        </div>
    </header>

}