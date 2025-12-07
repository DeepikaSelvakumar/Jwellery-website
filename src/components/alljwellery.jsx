import truck from "../assets/Frontpage/right.png"
import box from "../assets/Frontpage/left.png"
import logo from "../assets/Frontpage/download.svg"
export default function AllJwellery(){
    return(
        <div>
                   <div className="flex bg-red-50 p-2  items-center  justify-center space-x-5">
                               <img src={box} className="h-10 w-10"/>
                              <h3>Pre-Book for Dhanteras is Live Now!</h3>
                              <img src={truck} className="h-10 w-10" />
                    </div>
                    <div className="flex justify-evenly items-center mt-3">
                    <img src={logo} className="h-20 w-20"/>
                    <div>
                       
                       <input 
                       type="search" 
                       placeholder="Search for Gold Jwellery, Diamond Jwellery and more....." 
                       className="w-1/3 p-3 border-2 rounded-3xl text-center"/>
                    </div>
                    </div>
                   <nav className="bg-gray-100 px-4 py-2">
      
    </nav> 
        
                </div>
    )
}