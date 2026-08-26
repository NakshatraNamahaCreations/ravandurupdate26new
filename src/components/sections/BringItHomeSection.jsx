import Image from "next/image";
import Link from "next/link";
import { Flourish, TornEdge } from "@/components/ornaments";

const copy = {
  headline: "Take A Piece Of Ravanduru Home",
  sub: "Every pack carries the flavours, traditions, and memories that have lived in our village for generations.",
  cta: { label: "Bring Them Home", href: "/products" },
};

function Copy({ overlay = false }) {
  return (
    <div className="text-center">
      <h2
        className={`font-serif font-semibold text-bark ${
          overlay
            ? "text-[clamp(1rem,2.9vw,3.2rem)] leading-tight"
            : "text-3xl leading-tight sm:text-4xl"
        }`}
      >
        {copy.headline}
      </h2>

      <Flourish
        className={`mx-auto text-accent-600/80 ${
          overlay ? "mt-[0.5em] w-[18%]" : "mt-4 w-40"
        }`}
      />

      <p
        className={`mx-auto text-bark/85 ${
          overlay
            ? "mt-[0.6em] max-w-[62%] text-[clamp(0.6rem,1.35vw,1.15rem)] leading-snug"
            : "mt-4 max-w-xl text-base sm:text-lg"
        }`}
      >
        {copy.sub}
      </p>

      <Link
        href={copy.cta.href}
        className={`group inline-flex items-center gap-2 rounded-sm border border-accent-600/70 bg-accent-600 text-white shadow-md shadow-black/25 transition hover:bg-accent ${
          overlay
            ? "mt-[0.8em] px-[1.1em] py-[0.5em] text-[clamp(0.6rem,1.5vw,1.25rem)]"
            : "mt-6 px-6 py-3 text-base"
        }`}
      >
        {copy.cta.label}
        <span className="transition-transform group-hover:translate-x-1">&rarr;</span>
      </Link>
    </div>
  );
}

export default function BringItHomeSection() {
  return (
    <section className="bg-[#f5eade] pb-20 sm:pb-28">
      {/* md+ : copy sits in the mist, above the packets */}
      <div className="relative hidden aspect-[1686/933] w-full md:block">
        <Image
          src="/river-products-2.png"
          alt="Ravanduru Special packs standing in morning mist on the bank of the village river at sunrise"
          fill
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-x-0 top-[41%]">
          <Copy overlay />
        </div>

        {/* the parchment above tears away to reveal the river */}
        <TornEdge side="top" tone="paper" />
      </div>

      {/* below md the mist band is too shallow for the copy — stack instead */}
      <div className="md:hidden">
        <div className="relative aspect-[1686/933] w-full overflow-hidden">
          <Image
            src="/river-products-2.png"
            alt="Ravanduru Special packs standing in morning mist on the bank of the village river"
            fill
            sizes="100vw"
            className="object-cover"
          />
          <TornEdge side="top" tone="paper" />
        </div>
        <div className="px-4 pt-6">
          <Copy />
        </div>
      </div>
    </section>
  );
}
