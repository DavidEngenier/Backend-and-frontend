
import { Search } from "lucide-react";
import {
  InputGroup, InputGroupAddon, InputGroupInput,
} from "@/components/ui/input-group";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { CartIcon } from "@/components/ui/CarIcon";


function Navbar() {
    return (
      <div className="w-full">
<div className="flex items-center justify-between gap-3 w-full p-4 border-b">
  <div className="font-bold text-center text-3xl whitespace-nowrap">
    
        E-COMMERCE
        
  </div>


     
      <InputGroup className="flex-1 max-w-md mx-4">
            
            <InputGroupInput 
              placeholder="Buscar..." 
               
            />
            <InputGroupAddon className="shrink-0">
                <Search  />
            </InputGroupAddon>
        </InputGroup>
      


      <div className="flex items-center gap-6">
          {/* Aquí inyectamos el indicador que acabamos de crear */}
          <CartIcon />
        </div>

      </div>
   <div className="flex items-center justify-between gap-3 w-full" >
        <div className=" p-4 rounded">
          
        </div>
        <div className=" p-4 rounded">
      </div>
        <div className=" p-4 rounded"></div>
      </div>
  
      </div>
         );
}

export { Navbar };