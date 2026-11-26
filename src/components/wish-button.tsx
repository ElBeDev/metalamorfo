"use client";

import { useCart } from "./cart";
import { Heart } from "./icons";

export function WishButton({ id, className = "" }: { id: number; className?: string }) {
  const { wish, toggleWish } = useCart();
  const on = wish.includes(id);
  return (
    <button
      onClick={() => toggleWish(id)}
      aria-label={on ? "Quitar de favoritos" : "Agregar a favoritos"}
      aria-pressed={on}
      className={`grid h-9 w-9 place-items-center rounded-[4px] bg-papel/90 text-tinta transition-transform hover:scale-110 ${className}`}
    >
      <Heart size={18} className={on ? "fill-laton text-laton" : ""} />
    </button>
  );
}
