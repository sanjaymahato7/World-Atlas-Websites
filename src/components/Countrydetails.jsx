import { NavLink } from "react-router-dom";
import { useEffect, useState, useTransition } from "react";
import { useParams } from "react-router"
import { getdatacountryindividualdata } from "../api/Axiosdata";

export const  Countrydetils=()=>{

    // this all the data come on in param under 
    
    const param=useParams();
    console.log(param);


    // usetansition state hook is used to that helps you updata the state without blocking the url
    const [isPending, startTransition] = useTransition();
    
    // using the use state 
    const[country,setcountry]=useState();
    
    
    // using the useeffect in react js
    useEffect(()=>{
    
        startTransition(async()=>{
          const res= await getdatacountryindividualdata(param.id)
          console.log(res.data);

          if(res.status==200){


              setcountry(res.data[0]);
          }
    
        })
    },[param.id])
    
    if (isPending){
     return <h1>loading .....</h1>
    }

    
return(

    <div className="fulldetails">
    {/*  this condition is means country data milta hai to dekho data nahi to nahi show karo s */}
       { country && (
    <div className="containercard grid gridtwocol">
 
    
    <div className="image">
        <img src={country.flags.svg} alt="alt" />
    </div>
    <div className="details">
    <div className="paracont"><p> <span>Country: </span> {country.name.official}</p></div>

    <div className="paracont"> <p><span>Native Names :</span>
   
    {Object.keys(country.name.nativeName)
   .map((key) => country.name.nativeName[key].common)
   .join(", ")}
</p></div>
    <div className="paracont"><p> <span>  population :   </span> {country.population.toLocaleString()}</p></div>
    <div className="paracont"><p> <span>  region :   </span>{country.region} </p></div>
    <div className="paracont"><p> <span>  Subregion  :  </span> {country.subregion} </p></div>
    <div className="paracont"><p> <span>  Top level Domain :   </span> {country.tld[0]} </p></div>
<div className="paracont">    <p><span>Currencies :</span>

    {Object.keys(country.currencies).map((currelm)=>country.currencies[currelm].name).join(", ")}

</p></div>
<div className="paracont">  <p><span>Languages :</span>
  
    {Object.keys(country.languages).map((currelm)=>country.languages[currelm]).join(", ")};
</p></div>
    </div>
    </div>
   
)};

<NavLink to="/country" className="backbtn"><button>Go Back</button></NavLink>
    
        </div>
   
)
};