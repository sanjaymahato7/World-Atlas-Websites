
import footerContact from "../../api/reacticondata.json"
import { FaPhone } from "react-icons/fa";
import { IoIosContact } from "react-icons/io";
import { FaLocationDot } from "react-icons/fa6";

export const Footers=()=>{
 const iconMap={
     FaPhone:<FaPhone/>,
     IoIosContact:<IoIosContact/>,
     FaLocationDot:<FaLocationDot/>


 }

    return (
<div className="footersection">
 <div className="footergrid grid footercontaint">
 {
    footerContact.map((curelm,index)=>{
        const{title,details,icons}=curelm;
        return(
            <div className="footerjson" key={index}>
                <div className="icon">{iconMap[icons]}</div>
                <div className="ftext">
                    <h1>{title}</h1>
                    <p>{details}</p>
                </div>
            </div>
        )
    })
 }
        </div>
</div>
       
    )
    
}