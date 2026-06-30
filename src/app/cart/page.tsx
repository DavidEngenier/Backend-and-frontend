'use client';
import { useEffect, useState } from 'react';
import { useCartStore } from '@/components/ui/useCartStore';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import Link from 'next/link';

import { Button } from "@/components/ui/button"

export default function CartPage() {
  const { items, updateQuantity, removeItem, getTotalPrice, clearCart } = useCartStore();
  const [mounted, setMounted] = useState(false);

  // Prevenir errores de hidratación cargando el estado solo en el cliente
  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return <div className="p-8 text-center">Cargando carrito...</div>;

  if (items.length === 0) {
    return (
      <div className="p-8 text-center space-y-4">
        <h2 className="text-2xl font-bold">Tu carrito está vacío 🛒</h2>
          <Button size="sm"> 
            
          <Link href="/" className="text-blue-600 underline">Volver a la tienda</Link>
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="lucide lucide-house-icon lucide-house"><path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg>
         </Button>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto p-6 grid grid-cols-1 md:grid-cols-3 gap-8">
      {/* Lista de productos */}
      <div className="md:col-span-2 space-y-4">
        <h1 className="text-2xl font-bold mb-4">Tu Carrito</h1>
        {items.map((item) => (
              <div className="p-2">
      <Card  className="w-full flex flex-row items-center justify-between p-4 gap-4 shadow-sm" >
         
        {/* Título Centrado */}
        <CardHeader className=" w-full">
          <CardTitle className="text-2xl font-bold uppercase tracking-wide text-gray-950">
            {item.name}
          </CardTitle>
        </CardHeader>

        {/* Imagen Centrada */}
        <CardContent className="w-20 h-20 flex-shrink-0">
          <img 
            src={item.imageUrl || "/placeholder.jpg"} 
            alt={item.name} 
            className=" w-full h-full object-cover rounded-md" 
          />
        </CardContent>

        {/* Footer Centrado: Muestra el precio y abajo el botón centrado */}
        <CardFooter className="flex flex-col items-center gap-3 w-full mt-2">
          <p className="text-2xl font-bold">${item.price.toFixed(2)}</p>
          
          
        </CardFooter>
        <div className='flex flex-col items-end gap-3 min-w-[120px]'>
       
                {/* Contador de cantidad */}
                
            <div className='flex items-center gap-2 bg-gray-50  p-1'>
                {/** menos */}
             <Button variant="outline" size="icon"
              onClick={() => updateQuantity(item.id, item.quantity - 1)}>
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="lucide lucide-minus-icon lucide-minus"><path d="M5 12h14"/></svg>
              </Button>
              <span className="text-2xl font-bold uppercase tracking-wide text-gray-950">{item.quantity}</span>


              {/** Mas */}
              <Button variant="outline" size="icon"
              onClick={() => updateQuantity(item.id, item.quantity + 1)}>
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="lucide lucide-plus-icon lucide-plus"><path d="M5 12h14"/><path d="M12 5v14"/></svg>

              </Button>
              {/**onClick={() => updateQuantity(item.id, item.quantity + 1)} */}
              </div>
               {/* Botn de elimar */}
               <div className='flex justify-center'>
        <Button variant="destructive" size="icon"onClick={() => removeItem(item.id)} className="mt-2">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="lucide lucide-trash2-icon lucide-trash-2"><path d="M10 11v6"/><path d="M14 11v6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M3 6h18"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
        </Button>
        </div>
            </div>
            
      </Card>
    
      </div>
        ))}

         <div className='flex justify-center mt-5'>
      <Button onClick={clearCart} className="text-sm  hover:underline " variant="destructive">
          Vaciar carrito
        </Button>
        
        </div>
        <div className='flex justify-center mt-5'>
          <Button size="sm"> 
            
          <Link href="/" className="text-blue-600 underline">Volver a la tienda</Link>
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="lucide lucide-house-icon lucide-house"><path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg>
         </Button>
         </div>
      </div>
       {/** separador */}

      {/* Resumen del Pedido (Checkout box) */}
     <div className="mt-5 bg-white p-6 rounded-2xl border border-gray-100 shadow-xl shadow-gray-100/50 h-fit space-y-5 relative overflow-hidden">
  {/* Sutil línea decorativa superior que da aspecto premium */}
  <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-green-500 to-emerald-600" />

  <h2 className="text-xl font-extrabold text-gray-900 tracking-tight flex items-center gap-2">
    Resumen del Pedido
  </h2>
  
  <div className="space-y-3 pt-2">
    {/* Subtotal */}
    <div className="flex justify-between items-center text-sm text-gray-500">
      <span>Subtotal productos</span>
      <span className="font-semibold text-gray-800">${getTotalPrice().toFixed(2)}</span>
    </div>

    {/* Envío con etiqueta dinámica */}
    <div className="flex justify-between items-center text-sm text-gray-500">
      <span>Envío estimado</span>
      <span className="bg-green-50 text-green-700 text-xs px-2 py-0.5 rounded-full font-bold uppercase tracking-wider">
        Gratis
      </span>
    </div>
  </div>

  <hr className="border-gray-100 my-2" />

  {/* Total destacado */}
  <div className="flex justify-between items-baseline pt-1">
    <span className="text-base font-bold text-gray-900">Total a pagar</span>
    <div className="text-right">
      <span className="text-3xl font-black text-gray-950 tracking-tight">
        ${getTotalPrice().toFixed(2)}
      </span>
      <p className="text-[10px] text-gray-400 mt-0.5">IVA incluido (si aplica)</p>
    </div>
  </div>

  {/* Botón de Pago Optimizando la experiencia de clic */}
  <div className='flex justify-center'>
  <Button 
    onClick={() => alert('¡Próximo paso: Procesar pago!')}
    className="py-6 transition-all duration-300 shadow-md shadow-green-200 hover:shadow-lg hover:shadow-green-300 hover:-translate-y-0.5 text-base"
  >
    Proceder al Pago
  </Button>
  </div>

  {/* Badge de seguridad (Clave en e-commerce para subir la conversión) */}
  <div className="flex items-center justify-center gap-2 text-xl text-gray-400 pt-1">
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="lucide lucide-lock-icon lucide-lock"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
    <span>Pago 100% encriptado y seguro</span>
  </div>
</div>
    </div>
  );
}