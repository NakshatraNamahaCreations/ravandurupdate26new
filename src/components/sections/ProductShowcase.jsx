"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ChevronIcon } from "@/components/icons";
import { Flourish } from "@/components/ornaments";
import { products } from "@/lib/products";

/* how far a pack sits from the centre, and how it is treated at that distance */
function stageStyle(offset) {
  const abs = Math.abs(offset);
  if (abs > 2) {
    return { opacity: 0, transform: `translateX(${offset * 30}%) scale(0.5)` };
  }
  const scale = abs === 0 ? 1 : abs === 1 ? 0.62 : 0.46;
  const shift = offset * (abs === 1 ? 34 : 56);
  return {
    opacity: abs === 0 ? 1 : abs === 1 ? 0.42 : 0.16,
    transform: `translateX(${shift}%) scale(${scale})`,
    filter: abs === 0 ? "none" : "saturate(0.55)",
  };
}

export default function ProductShowcase() {
  const [active, setActive] = useState(0);
  const product = products[active];
  const step = (n) => setActive((i) => (i + n + products.length) % products.length);

  return (
    <section className="parchment relative overflow-hidden py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <header className="text-center">
          <p className="font-serif text-xl font-bold tracking-wide text-accent-600">
            {product.kicker}
          </p>
          <h2 className="mt-1 font-serif text-3xl leading-tight font-semibold text-balance text-wood sm:text-4xl">
            Our Products
          </h2>
          <Flourish className="mx-auto mt-4 w-56 text-accent-600/70" />
        </header>

        <div className="mt-12 grid items-center gap-10 lg:grid-cols-12 lg:gap-6">
          {/* the story of the pack on the stage */}
          <div className="order-2 text-center lg:order-1 lg:col-span-3 lg:text-left">
            <h3 className="font-serif text-2xl font-semibold text-wood">
              {product.name}
            </h3>
            <span className="mt-3 block h-px w-12 bg-accent-600/50 max-lg:mx-auto" />
            <p
              key={product.slug}
              className="mt-4 animate-[fadeIn_500ms_ease-out] text-sm leading-relaxed text-wood/80"
            >
              {product.blurb}
            </p>
          </div>

          {/* stage — centre pack large, neighbours falling away either side */}
          <div className="order-1 lg:order-2 lg:col-span-6">
            <div className="relative mx-auto flex h-[22rem] w-full max-w-lg items-center justify-center sm:h-[26rem]">
              <button
                type="button"
                onClick={() => step(-1)}
                aria-label="Previous pack"
                className="absolute top-1/2 left-0 z-30 grid size-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-accent-600/40 bg-paper/80 text-accent-600 shadow-md shadow-wood/15 transition hover:-translate-x-[55%] hover:border-accent-600 hover:bg-paper sm:-translate-x-3/4"
              >
                <ChevronIcon className="size-5" />
              </button>

              <button
                type="button"
                onClick={() => step(1)}
                aria-label="Next pack"
                className="absolute top-1/2 right-0 z-30 grid size-11 translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-accent-600/40 bg-paper/80 text-accent-600 shadow-md shadow-wood/15 transition hover:translate-x-[55%] hover:border-accent-600 hover:bg-paper sm:translate-x-3/4"
              >
                <ChevronIcon className="size-5 rotate-180" />
              </button>

              {products.map((p, i) => {
                const offset = i - active;
                const isActive = offset === 0;
                return (
                  <button
                    key={p.slug}
                    type="button"
                    aria-label={`Show ${p.name}`}
                    aria-current={isActive}
                    onClick={() => setActive(i)}
                    tabIndex={isActive ? -1 : 0}
                    style={stageStyle(offset)}
                    className={`absolute h-full transition-all duration-700 ease-out ${
                      isActive ? "z-20 cursor-default" : "z-10 cursor-pointer"
                    }`}
                  >
                    <Image
                      src={p.image}
                      alt={p.name}
                      width={p.width}
                      height={p.height}
                      quality={95}
                      loading={i === 0 ? "eager" : "lazy"}
                      className="h-full w-auto drop-shadow-[0_18px_30px_rgba(58,42,35,0.35)]"
                    />
                  </button>
                );
              })}
            </div>
          </div>

          {/* what is in the pack */}
          <div className="order-3 text-center lg:col-span-3 lg:text-right">
            <h3 className="text-xs font-bold tracking-[0.28em] text-accent-600 uppercase">
              In The Pack
            </h3>
            <ul key={product.slug} className="mt-4 animate-[fadeIn_500ms_ease-out] space-y-2.5">
              {product.details.map((d) => (
                <li key={d} className="text-sm text-wood/80">
                  {d}
                </li>
              ))}
            </ul>
            <Link
              href="/products"
              className="group mt-6 inline-flex items-center gap-2 rounded-sm border border-accent-600/70 bg-accent-600 px-6 py-2.5 text-sm text-white shadow-md shadow-wood/25 transition hover:bg-accent"
            >
              Shop This Pack
              <span className="transition-transform group-hover:translate-x-1">&rarr;</span>
            </Link>
          </div>
        </div>

        {/* pick a pack */}
        <div className="mt-12 text-center">
          <p className="text-[11px] font-bold tracking-[0.3em] text-wood/60 uppercase">
            Select Pack
          </p>
          <div className="mt-4 flex items-center justify-center gap-4">
            {products.map((p, i) => (
              <button
                key={p.slug}
                type="button"
                onClick={() => setActive(i)}
                aria-label={p.name}
                aria-current={i === active}
                className={`size-7 rounded-full transition-all duration-300 ${
                  i === active
                    ? "scale-110 ring-2 ring-accent-600 ring-offset-4 ring-offset-transparent"
                    : "opacity-70 hover:scale-105 hover:opacity-100"
                }`}
                style={{ backgroundColor: p.swatch }}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
