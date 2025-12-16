// import { Card } from "../components/ui/Card";

import { useEffect, useState, useTransition } from "react"
import { getdatacountry } from "../api/Axiosdata";
import { Card } from "../components/ui/Card";
import { Searchfilter } from "../components/ui/Searchfilter";

export const Country=()=>{

// usetansition state hook is used to that helps you updata the state without blocking the url
const [isPending, startTransition] = useTransition();

// using the use state 
const[countries,setcountries]=useState([]);

// create usestate two use state
const [search, setsearch]=useState();
const[filter,setfilter]=useState("all");


// using the useeffect in react js
useEffect(()=>{

    startTransition(async()=>{
      const res= await getdatacountry()
      // console.log(res.data);
      setcountries(res.data)

    })
},[])

if (isPending){
 return <h1>loading .....</h1>
}
   


// this line of country means one by one milta hai 
// main logic is this 

const searchCountry=(country)=>{
  if(search){
    return country.name.common.toLowerCase().includes(search.toLowerCase());
  }
  return country;
};

// to search according to occiean related 
const fiterallcountry=(country)=>{
  if(filter=="all"){
    // true hai to all ot country return karo 
    return country;
  }
  return country.region==filter;
}

//here is the main logic both ot logic like all bala filter or search bala tboth un single 
const filtercountry=countries.filter((country)=>searchCountry(country) && fiterallcountry(country));

   return(
    <div className="countrycolor">
    <div className="searchop">

    <Searchfilter search={search} setsearch={setsearch} filter={filter} setfilter={setfilter} />
    </div>
  
  <div className="containercountry">
    <ul className=" grid gridfourcol cch">
        {
            filtercountry.map((currelm, index)=>{
                return <Card country={currelm} key={index}/>

            })
        }
    </ul>;
  </div>
  </div>
    


)}