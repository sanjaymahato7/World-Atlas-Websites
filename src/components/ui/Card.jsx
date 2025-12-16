import { NavLink } from "react-router-dom"

import { FaLongArrowAltRight } from "react-icons/fa";
export const Card=({country})=>{
    const{flags,name,population,region,capital}=country;
    return(
        <li className="ccard">
                        <div className="countrydetials">
                       
                        <img src={flags.svg} alt="" />

                      <div className="contdetl">
                    <h1>Country :<span>{name.common}</span></h1>
                    <p> capital :<span>{capital}</span></p>
                    <p> population : <span>{population}</span></p>
                    <p> region :<span>{region}</span></p>


                    {/* to click explore more details */}
                    {/* that us create dynamic page  */}
                    <NavLink to ={`/country/${name.common}`}>

                    <button>Read more <span>  <FaLongArrowAltRight /> </span></button>

                    </NavLink>
                   


                    </div>

                </div>

                </li>
         
     

    )
    
}