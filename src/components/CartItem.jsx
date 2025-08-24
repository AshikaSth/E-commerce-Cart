import React, { useContext } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { CartContext } from "/src/components/context/CartContext";

function CartItem({ item }) {
  const { incrementCartItem, decrementCartItem, removeFromCart } =
    useContext(CartContext);

  return (
    <Card className="w-full max-w-md flex gap-4 p-4 items-start min-h-[8rem]">

      <div className="flex-[3]">
        <img
          src={item.thumbnail}
          alt={item.title}
          className="w-full h-32 object-cover rounded-md"
        />
      </div>

      <div className="flex-[6] flex flex-col gap-2 justify-between">
        <CardTitle className="text-base font-semibold">{item.title}</CardTitle>
        <CardDescription className="line-clamp-2 text-sm">
          {item.description}
        </CardDescription>
        <div className="font-bold text-sm">${item.price}</div>

        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            onClick={() => decrementCartItem(item.id)}
            className="h-7 w-7 p-0"
            aria-label="Decrease quantity"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke-width="1.5"
              stroke="currentColor"
              class="size-6"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M5 12h14"
              />
            </svg>
          </Button>
          <span className="text-sm font-medium">{item.quantity}</span>
          <Button
            variant="outline"
            onClick={() => incrementCartItem(item.id)}
            className="h-7 w-7 p-0"
            aria-label="Increase quantity"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke-width="1.5"
              stroke="currentColor"
              class="size-6"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M12 4.5v15m7.5-7.5h-15"
              />
            </svg>
          </Button>
        </div>
      </div>

      <div className="flex-[1] flex flex-col justify-between items-end h-full">
        <Button
          variant="ghost"
          onClick={() => removeFromCart(item.id)}
          aria-label="Remove item"
          className="p-0"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="currentColor"
            class="size-6"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0"
            />
          </svg>
        </Button>

        <div className="mt-auto text-xs font-semibold pb-1">
          ${Number(item.price) * Number(item.quantity)}
        </div>
      </div>
    </Card>
  );
}

export default CartItem;
