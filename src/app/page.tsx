
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";


import { Productshop} from "@/components/pageProducts";
import { GetProducts } from "./products/products.api";
import { Navbar } from "@/components/navbar";




export const dynamic = "force-dynamic";

async function HomePage() {

const products = await GetProducts();



  return (
    <>
    <div className="" >
      
      <Navbar/>
      
    </div>

    <div className="grid grid-cols-4 gap-3 mt-8">
      {products.map((product: any) => (
        <Productshop key={product.id} product={product} />
      ))}
    
    </div>

    <div>

    </div>
    

    </>)
}

export default HomePage;