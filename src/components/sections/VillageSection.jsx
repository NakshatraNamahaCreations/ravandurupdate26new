import Image from "next/image";
import Link from "next/link";
import { Flourish } from "@/components/ornaments";

const copy = {
  headline: ["From Our Village", "To Your Kitchen"],
  sub: "Every packet holds more than ingredients.",
  cta: { label: "Bring Ravanduru Home", href: "/products" },
};

function Copy({ overlay = false }) {
  return (
    <div className={overlay ? "" : "text-center"}>
      <h2
        className={`font-serif font-semibold text-bark ${
          overlay
            ? "text-[clamp(1.1rem,2.85vw,3.1rem)] leading-[1.2] tracking-tight"
            : "text-3xl leading-tight sm:text-4xl"
        }`}
      >
        {copy.headline.map((line) => (
          <span key={line} className="block">
            {line}
          </span>
        ))}
      </h2>

      <Flourish
        className={`text-accent-600/80 ${
          overlay ? "mt-[0.5em] w-[55%]" : "mx-auto mt-4 w-40"
        }`}
      />

      <p
        className={`text-bark/85 ${
          overlay
            ? "mt-[0.7em] text-[clamp(0.65rem,1.75vw,1.5rem)] leading-snug"
            : "mx-auto mt-4 max-w-md text-base sm:text-lg"
        }`}
      >
        {copy.sub}
      </p>

      <Link
        href={copy.cta.href}
        className={`group inline-flex items-center gap-2 rounded-sm border border-accent-600/70 bg-accent-600 font-medium text-white shadow-md shadow-black/20 transition hover:bg-accent ${
          overlay
            ? "mt-[0.9em] px-[1.1em] py-[0.55em] text-[clamp(0.6rem,1.55vw,1.3rem)]"
            : "mt-6 px-6 py-3 text-base"
        }`}
      >
        {copy.cta.label}
        <span className="transition-transform group-hover:translate-x-1">&rarr;</span>
      </Link>
    </div>
  );
}

export default function VillageSection() {
  return (
    <section>
      {/* md+ : copy sits inside the painted cloud on the left of the artwork */}
      <div className="relative hidden aspect-[1672/941] w-full md:block">
        <Image
          src="/village.png"
          alt="Ravanduru Special packets floating above a village lane at sunrise, a bullock cart on the path and the river beyond"
          fill
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute top-[47%] left-[5.5%] w-[40%]">
          <Copy overlay />
        </div>
      </div>

      {/* below md the cloud is too small to hold text — stack instead */}
      <div className="md:hidden">
        <div className="relative aspect-[1672/941] w-full overflow-hidden">
          <Image
            src="/village.png"
            alt="Ravanduru Special packets floating above a village lane at sunrise"
            fill
            sizes="100vw"
            className="object-cover"
          />
        </div>
        <div className="bg-cream px-4 py-10">
          <Copy />
        </div>
      </div>
    </section>
  );
}
