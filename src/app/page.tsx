import { Button } from "@/components/ui/button";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import{Input} from "@/components/ui/input";

import { ProductCards} from "@/components/product-hoverl";
import { GetProducts } from "./products/products.api";


export const dynamic = "force-dynamic";

async function HomePage() {

const products = await GetProducts();



  return (
    <>
    <div className="flex justify-between" >
      <h1 className="font-bold text-3xl">
        NextNestApp
      </h1>

      <form action="">
        <Input type="text" id="search" placeholder="Search products..."  /> 
      </form>

      <Link href="/products/new"
      className={buttonVariants()}> 
      Create Product
      </Link>
      
    </div>

    <div className="grid grid-cols-4 gap-3 mt-8">
      {products.map((product: any) => (
        <ProductCards key={product.id} product={product} />
      ))}
    
    </div>
    

    </>)
}

export default HomePage;