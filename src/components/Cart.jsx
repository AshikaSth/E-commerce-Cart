import React, { useContext } from "react";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import { CartContext } from "./context/CartContext";
import { Button } from "@/components/ui/button";
import CartItem from '@/components/CartItem'

function Cart() {
  const {cartItems, getTotalPrice, getTotalCount, incrementCartItem, decrementCartItem, removeFromCart, clearCart} = useContext(CartContext);

  return (
    <div className="cart">
      <Drawer>
        <DrawerTrigger asChild>
          <div className="relative cursor-pointer">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth="1.5"
              stroke="currentColor"
              className="size-6"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 0 0-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 0 0-16.536-1.84M7.5 14.25 5.106 5.272M6 20.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Zm12.75 0a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z"
              />
            </svg>
            {getTotalCount() > 0 && (
              <span className="absolute -top-1.5 -right-1.5 bg-red-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                {getTotalCount()}
              </span>
            )}
          </div>
        </DrawerTrigger>

        <DrawerContent className="h-screen max-w-md ml-auto overflow-hidden flex flex-col">
          <DrawerHeader>
            <DrawerTitle>Cart</DrawerTitle>
          </DrawerHeader>

          <div className="flex-1 overflow-y-auto px-4">
            {cartItems.length === 0 ? (
              <p className="text-sm text-muted-foreground text-center mt-4">
                Your cart is empty.
              </p>
            ) : (
              cartItems.map((item) => <CartItem key={item.id} item={item} />)
            )}
          </div>


          {cartItems.length > 0 && (
            <div className="px-4 py-2 font-semibold text-right">
              Total: ${getTotalPrice().toFixed(2)}
            </div>
          )}

          <DrawerFooter>
            <Button variant="ghost" onClick={clearCart}>
              Clear Cart
            </Button>
            <Button>Check Out</Button>
            <DrawerClose>
              <Button variant="ghost">Cancel</Button>
            </DrawerClose>
          </DrawerFooter>
        </DrawerContent>
      </Drawer>
    </div>
  );
}

export default Cart;
