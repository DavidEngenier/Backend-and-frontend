'use client'

import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import{Controller ,useForm} from "react-hook-form";
import { createProduct, updateProduct } from "../products.api";
import { useRouter } from "next/navigation";
import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@/components/ui/combobox"


const frameworks = [
  "VIDEO",
  "LAPTOPS",
  "AUDIO",
  "CARGADORES",
  "OTROS",
] as const

export function ProducTForm({product}: any) {
    const {register, handleSubmit} = useForm({
        defaultValues: {
            name:product?.name,
            descripcion: product?.descripcion,
            price: product?.price,
            image: product?.image,
            categorie: product?.categorie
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
            
            <Label>Categoria</Label>
            <Combobox items={frameworks}>
      <ComboboxInput placeholder="Selecciona una categoria" {...register("categorie")}/>
      <ComboboxContent>
        <ComboboxEmpty>No items found.</ComboboxEmpty>
        <ComboboxList>
          {(item) => (
            <ComboboxItem key={item} value={item}>
              {item}
            </ComboboxItem>
          )}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>

           <Button className="mt-5">
            {product ? "Update Product" : "Create Product"}
           </Button>
           </form>
    )
}
