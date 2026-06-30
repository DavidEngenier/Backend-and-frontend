"use client"

import { Button } from "@/components/ui/button";
import { Card, CardContent,CardDescription,CardFooter,CardHeader,CardTitle } from "@/components/ui/card"
import{ deleteProduct } from "@/app/products/products.api";
import { useRouter } from "next/navigation";

export  function ProductCards({product}: any) {
  const router = useRouter();

  async function handleremove(id) {
    console.log("removing product with id: ", id);
    await deleteProduct(id);
    router.refresh();
  }




  return (
    <div >
        <Card key={product.id} className="" >
          <CardTitle className="mx-auto text-2xl">
            <p> {product.name}</p>
          </CardTitle>
          <div className="flex justify-center w-full">
  <img src={product.image} className="w-70 h-60 object-cover" />
</div>
          <CardDescription className="mx-8 flex justify-between">
            <Button className="mt-5" variant="secondary" onClick={()=> 
          router.push(`/products/${product.id}`)
        }>Editar</Button>
            <Button className=" mt-5" variant="destructive" onClick={()=> handleremove(product.id)}>
              Eliminar
            </Button>
          </CardDescription>
          
          <CardFooter>
            <p className="text-2xl font-bold mx-auto">${product.price.toFixed(2)}</p>
            
          </CardFooter>
        </Card>
      
    </div>

  )
}
