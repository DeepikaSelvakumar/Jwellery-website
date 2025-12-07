import AllJwellery from "./components/alljwellery";
import HomePage from "./components/home";

import {BrowserRouter,Routes,Route} from "react-router-dom";

export default function App(){
    return(
        <div>
           <BrowserRouter >
             <Routes>
                <Route path="/" element={<HomePage />}/>
                <Route path="/alljwellery" element={<AllJwellery />} />


             </Routes>
             </BrowserRouter>
             
        </div>
    )
}

