
import { Card, CardContent,CardAction,CardDescription,CardFooter,CardHeader,CardTitle}from "@/components/ui/card";
import { ProducTForm } from "./product-form";



function Productnew() {
  return (
    <div className="h-screen flex items-center justify-center">
      <Card>
        <CardHeader>
          <CardTitle>Create Product</CardTitle>
        </CardHeader>
        <CardContent>
         <ProducTForm />
        </CardContent>
      </Card>
    </div>
  )
}

export default Productnew;