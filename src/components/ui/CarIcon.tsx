"use client"

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useCartStore } from "@/components/ui/useCartStore"; // Ajusta la ruta a tu store

export function CartIcon() {
  const router = useRouter();
  const items = useCartStore((state) => state.items);
  const [mounted, setMounted] = useState(false);

  // Aseguramos que el componente solo renderice el estado del cliente para evitar errores
  useEffect(() => {
    setMounted(true);
  }, []);

  const totalItems = mounted ? items.reduce((acc,items)=>acc+items.quantity, 0):0;

  return (
    <button 
      onClick={() => router.push("/cart")} 
       className="size-9.5 relative flex justify-center items-center rounded-xl bg-layer  text-layer-foreground hover:bg-muted-hover focus:outline-hidden focus:bg-muted-focus disabled:opacity-50 disabled:pointer-events-none"
    >
      {/* Icono de Carrito de Compras (SVG nativo para no requerir librerías extra) */}
      <svg  width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"   className="lucide lucide-shopping-bag-icon lucide-shopping-bag"><path d="M16 10a4 4 0 0 1-8 0"/><path d="M3.103 6.034h17.794"/><path d="M3.4 5.467a2 2 0 0 0-.4 1.2V20a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6.667a2 2 0 0 0-.4-1.2l-2-2.667A2 2 0 0 0 17 2H7a2 2 0 0 0-1.6.8z"/></svg>

      {/* Burbuja de Notificación Dinámica */}
      {totalItems > 0 && (
        <span className="shrink-0 size-4 ml-3" >
          {totalItems}
        </span>
      )}
    </button>
    
  );
}