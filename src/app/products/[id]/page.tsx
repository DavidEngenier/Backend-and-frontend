import { SearchProducts } from "@/app/products/products.api";
import { Button, buttonVariants } from "@/components/ui/button";
import { Card, CardTitle, CardHeader, CardContent } from "@/components/ui/card";
import  Link  from "next/link";
import { ProducTForm } from "../new/product-form";


interface Props {   params: {
        id: string;
    }
}
 async function ProductDetail({params}: Props

) {
    
    const {id} = await params;
    
    const product = await SearchProducts(id);
     

    return(
        <div className="h-screen flex items-center justify-center gap-3">
            <div className="">
            <Card>
                <CardHeader>
                    <CardTitle className="flex justify-between"> {product.name}
                        <Link className={buttonVariants()}href="/">
                        Go back
                        </Link>
                    </CardTitle>

                </CardHeader>
                <CardContent >
                    <p>{product.descripcion}</p>
                    <p>${product.price}</p>
                    <img src={product.image} alt="" />
                    <p>{product.categorie}</p>
                </CardContent>
            </Card>
            </div>
            
          <div className=" ">
            <ProducTForm product={product}/>
            </div>

        </div>    



        )
}
export default ProductDetail;
