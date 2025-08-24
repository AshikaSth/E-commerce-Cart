import React, { useContext } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { CartContext } from "/src/components/context/CartContext";

function Item({ product }) {
  const { addToCart } = useContext(CartContext); 

  return (
    <div className="item-card">
      <Card className="max-w-sm mx-auto bg-white shadow-lg rounded-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
        <CardHeader>
          <CardTitle>
            <img
              src={product.thumbnail}
              alt={product.title}
              className="w-full h-40 object-contain"
            />
            <div className="mt-2 font-semibold">{product.title}</div>
          </CardTitle>
          <CardDescription>{product.description}</CardDescription>
        </CardHeader>
        <CardContent>
          <p>Price: ${product.price}</p>
        </CardContent>
        <CardFooter>
          <Button onClick={() => addToCart(product)} className="w-full">Add To Cart</Button>
        </CardFooter>
      </Card>
    </div>
  );
}

export default Item;
