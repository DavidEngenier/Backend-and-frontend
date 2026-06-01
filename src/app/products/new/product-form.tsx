'use client'

import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import{useForm} from "react-hook-form";
import { createProduct, updateProduct } from "../products.api";
import { useRouter } from "next/navigation";

export function ProducTForm({product}: any) {
    const {register, handleSubmit} = useForm({
        defaultValues: {
            name:product?.name,
            descripcion: product?.descripcion,
            price: product?.price,
            image: product?.image,
        }
    });
    const router = useRouter();


    const onSubmit = handleSubmit (async (data) => {

   if(product) {
    //update product logic here
    await updateProduct(product.id, {...data
        , price: parseFloat(data.price)
    });

   } else {
    //create product logic here
     await createProduct({...data,
        price: parseFloat(data.price),

       });
   }

    
      
       router.push('/');
       router.refresh();
    });
    
    
    return(
             <form onSubmit={onSubmit}>
            <Label > Product Name</Label>
            <Input  {...register("name")} />

           <Label > Product Description</Label>
            <Input {...register("descripcion")} />
           
           <Label > Product Price</Label>
            <Input  {...register("price")}  />
           
           <Label >Image</Label>
            <Input  
            {...register("image")} />
           
           <Button className="mt-5">
            {product ? "Update Product" : "Create Product"}
           </Button>
           </form>
    )
}
