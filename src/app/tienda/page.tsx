import type { Metadata } from "next";
import { Suspense } from "react";
import { Shop } from "@/components/shop";
import { ProductCard } from "@/components/product-card";
import { products } from "@/lib/catalog";

export const metadata: Metadata = { title: "Tienda", description: "Anillos, dijes y brazaletes de plata con piedras naturales, hechos a mano." };

export default function TiendaPage() {
  return (
    <Suspense
      fallback={
        <section className="wrap py-14">
          <h1 className="display h2 text-center">Todas las piezas</h1>
          <div className="mt-12 grid grid-cols-2 gap-x-3.5 gap-y-10 lg:grid-cols-4">
            {products.slice(0, 12).map((p) => (<ProductCard key={p.id} p={p} />))}
          </div>
        </section>
      }
    >
      <Shop />
    </Suspense>
  );
}
