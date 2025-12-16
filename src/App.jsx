


import { createBrowserRouter, RouterProvider } from "react-router";
import { About } from "./pages/About";
import { Contact } from "./pages/Contact";
import { Country } from "./pages/Country";
import { Home } from "./pages/Home";
import { AppLayout } from "./components/Applayout";
import { Errorpage } from "./components/Errorpage";
import { Countrydetils } from "./components/Countrydetails";



const router=createBrowserRouter([
  // lets manlo ki footer or header is same in of all pages into same than using one parent cpm and make the object to pass all this page under pass
  {
    path:"/",
    element:<AppLayout/>,
    //  ERROR SHOW KARNE KE LIYE USING ERRORRLEMENT 
    errorElement:<Errorpage/>,
    children: [       
{
  path:"/",
  element:<Home/>
},
{
  path:"/about",
  element:<About/>
},
{
  path:"/country",
  element:<Country/>
},
{
  path:"/country/:id",
  element:<Countrydetils/>
},
{
  path:"/contact",
  element:<Contact/>,
},
 ]} 

]);
const App=()=>{

  return <RouterProvider router={router}></RouterProvider>

}
export default App;