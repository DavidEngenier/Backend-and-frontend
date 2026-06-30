"use client"

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { useRouter } from "next/navigation";
import { useCartStore } from '@/components/ui/useCartStore';

interface ProductProps {
  id: string;
  name: string;
  price: number;
  image?: string;
}

export function Productshop({ product }: { product: ProductProps }) {
  const router = useRouter();
  const addItem = useCartStore((state) => state.addItem);

  return (
    <div className="p-2">
      <Card key={product.id} className="w-full max-w-sm flex flex-col items-center justify-between p-4" >
        
        {/* Título Centrado */}
        <CardHeader className="text-center w-full">
          <CardTitle className=" flex justify-center scroll-m-20 border-b pb-2 text-3xl font-semibold tracking-tight first:mt-0">
            {product.name}
          </CardTitle>
        </CardHeader>

        {/* Imagen Centrada */}
        <CardContent className="flex justify-center w-full JSON-cover">
          <img 
            src={product.image || "/placeholder.jpg"} 
            alt={product.name} 
            className="w-70 h-60 object-cover rounded-md" 
          />
        </CardContent>

        {/* Footer Centrado: Muestra el precio y abajo el botón centrado */}
        <CardFooter className="flex flex-col items-center gap-3 w-full mt-2">
          <p className="text-2xl font-bold">${product.price.toFixed(2)}</p>
          
          <Button
            onClick={() => addItem({
              id: product.id,
              name: product.name,
              price: product.price,
              imageUrl: product.image || null
            })}
            className="w-full py-4 px-4 hover:bg-blue-700  text-center "
          >
            Agregar al carrito
          </Button>
        </CardFooter>

      </Card>
    </div>
  )
}