import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { media } from "@/lib/catalog";

export const metadata: Metadata = { title: "Nuestra historia", description: "Metal Amorfo: joyería en plata forjada a mano por Mandi Land." };

const TIMELINE = [
  { y: "2021", t: "Primero fueron los hilos", d: "Aretes de macramé con barro negro de Oaxaca y jade guatemalteco. Las manos ya pedían crear.", img: null },
  { y: "2022", t: "La primera clase", d: "Un anillo de plata .950 media caña con una malaquita. “Fue todo por esa clase.”", img: "fundicion" },
  { y: "2023", t: "Forjar un anillo", d: "“Desde secundaria he amado la plata… jamás imaginé que podría llegar a forjar un anillo.” Llegan los ópalos, la crisocola y los primeros encargos.", img: "opalos-mano" },
  { y: "2024", t: "Un taller propio", d: "Una pausa en los pedidos para montar el taller: un espacio para ser libremente y exhibir piezas (y plantas).", img: "taller-mesa" },
  { y: "2025", t: "Agenda abierta y ferias", d: "Amealco, el Festival del Pulque… Brazaletes y dijes de doble piedra.", img: "feria" },
  { y: "2026", t: "El sueño crece", d: "Primer festival medieval, expansores de plata, nuevas herramientas en el taller. “Vamos tomando vuelo.”", img: "stand-medieval" },
];

export default function NosotrosPage() {
  return (
    <>
      <section className="dark relative isolate overflow-hidden">
        <Image src={media["mandi-piedras"].src} alt="Mandi Land en su taller" fill priority sizes="100vw" className="kenburns -z-10 object-cover object-[70%_30%] opacity-70" />
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,#2f3529_25%,rgba(47,53,41,.2))]" />
        <div className="wrap flex min-h-[78svh] flex-col justify-end py-20">
          <p className="eyebrow hero-in text-salvia">Metal Amorfo · Mandi Land</p>
          <h1 className="display h1 hero-in mt-4 max-w-3xl" style={{ ["--d" as string]: ".35s" }}>Descubrir la joyería me cambió la existencia</h1>
          <p className="hero-in mt-6 max-w-xl text-salvia" style={{ ["--d" as string]: ".5s" }}>Tengo un espacio donde puedo ser libremente y plasmar en cada pieza algo de esa esencia que nos caracteriza. Que ustedes lo elijan… es lo máximo.</p>
        </div>
      </section>

      <section className="section">
        <div className="wrap grid gap-12 lg:grid-cols-2">
          <div>
            <h2 className="display h2 reveal">¿Por qué amorfo?</h2>
            <p className="reveal mt-6 text-lg opacity-80">El ópalo es sílice hidratada con una estructura <i>amorfa</i>: no cristaliza en una forma fija y por eso juega con la luz distinto en cada ángulo. Así trabajo la plata: sin moldes, siguiendo la forma que pide cada piedra.</p>
            <p className="reveal mt-4 text-lg opacity-80">Estilo rústico, texturas orgánicas, alambre entorchado, polvo de plata y pavonado. Ninguna pieza se repite.</p>
          </div>
          <div className="reveal relative aspect-[4/5] overflow-hidden rounded-[6px]">
            <Image src={media["taller"].src} alt="Herramientas en el taller de Metal Amorfo" fill sizes="(min-width:1024px) 45vw, 100vw" className="object-cover" />
          </div>
        </div>
      </section>

      <section className="paper section">
        <div className="wrap">
          <h2 className="display h2 reveal text-center">El camino</h2>
          <ol className="relative mx-auto mt-14 max-w-4xl before:absolute before:left-[11px] before:top-2 before:h-full before:w-px before:bg-black/15 md:before:left-1/2">
            {TIMELINE.map((e, i) => (
              <li key={e.y} className={`reveal relative mb-14 pl-10 md:w-1/2 md:pl-0 ${i % 2 ? "md:ml-auto md:pl-12" : "md:pr-12 md:text-right"}`}>
                <span className={`absolute left-0 top-1.5 h-[23px] w-[23px] rounded-full border border-black/20 bg-hueso md:left-auto ${i % 2 ? "md:-left-[11.5px]" : "md:-right-[11.5px]"}`} />
                <p className="font-display text-5xl text-laton">{e.y}</p>
                <p className="mt-1 text-xl font-medium">{e.t}</p>
                <p className="mt-2 opacity-75">{e.d}</p>
                {e.img && (
                  <div className={`relative mt-4 aspect-[4/3] w-full max-w-sm overflow-hidden rounded-[4px] ${i % 2 ? "" : "md:ml-auto"}`}>
                    <Image src={media[e.img].src} alt="" fill sizes="384px" className="object-cover" />
                  </div>
                )}
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="dark section text-center">
        <div className="wrap">
          <blockquote className="serif-i reveal mx-auto max-w-3xl text-[clamp(1.8rem,3.4vw,3rem)] leading-tight">“Practica cualquier arte, no para obtener dinero y fama, sino para experimentar el proceso de convertirte, para descubrir qué hay dentro de ti.”</blockquote>
          <Link href="/tienda" className="btn btn--light reveal mt-12">Ver las piezas</Link>
        </div>
      </section>
    </>
  );
}
