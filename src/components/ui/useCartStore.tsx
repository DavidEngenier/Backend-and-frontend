import { create } from 'zustand';
import { persist } from 'zustand/middleware';

// Definimos la estructura de un producto dentro del carrito
export interface CartItem {
  id: string;
  name: string;
  price: number;
  imageUrl?: string | null;
 // stock: number;
  quantity: number;
}

interface CartState {
  items: CartItem[];
  addItem: (product: Omit<CartItem, 'quantity'>) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  getTotalItems: () => number;
  getTotalPrice: () => number;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],

      // Agregar producto o incrementar cantidad si ya existe
      addItem: (product) => {
        const currentItems = get().items;
        const existingItem = currentItems.find((item) => item.id === product.id);

        if (existingItem) {
          // Validamos que no supere el stock disponible
          //if (existingItem.quantity >= product.stock) return;
          
          set({
            items: currentItems.map((item) =>
              item.id === product.id
                ? { ...item, quantity: item.quantity + 1 }
                : item
            ),
          });
        } else {
          set({ items: [...currentItems, { ...product, quantity: 1 }] });
        }
      },

      // Eliminar un producto por completo
      removeItem: (id) => {
        set({ items: get().items.filter((item) => item.id !== id) });
      },

      // Actualizar la cantidad manualmente (ej. desde un input o select)
      updateQuantity: (id, quantity) => {
        if (quantity <= 0) {
          get().removeItem(id);
          return;
        }
        set({
          items: get().items.map((item) =>
            item.id === id ? { ...item, quantity } : item
          ),
        });
      },

      // Vaciar todo el carrito
      clearCart: () => set({ items: [] }),

      // Helpers para obtener totales de forma reactiva
      getTotalItems: () => get().items.reduce((acc, item) => acc + item.quantity, 0),
      getTotalPrice: () => get().items.reduce((acc, item) => acc + (item.price * item.quantity), 0),
    }),
    {
      name: 'shopping-cart-storage', // Nombre de la clave en el localStorage (Persistencia automatica)
    }
  )
);