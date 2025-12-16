import { Headers } from "./ui/Header"
import { Outlet } from "react-router"
import {  Footers } from "./ui/Footer"


export const AppLayout=()=>{
    return(
      <>
      
        <Headers/>


        {/* maily used to body of content show using this component */}
      

         <Outlet/>
      
        <Footers/>
</>
    )
}