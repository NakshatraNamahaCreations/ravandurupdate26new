import Image from "next/image";
import Link from "next/link";
import { MortarIcon, PotIcon, SprigIcon } from "@/components/icons";
import { Flourish, TornEdge } from "@/components/ornaments";

const features = [
  {
    Icon: MortarIcon,
    title: "Traditional Recipes",
    text: "Passed down through generations",
  },
  {
    Icon: SprigIcon,
    title: "Natural Ingredients",
    text: "Sourced from farms we trust",
  },
  {
    Icon: PotIcon,
    title: "Made in Small Batches",
    text: "Because quality takes time",
  },
];

export default function AjjiSection() {
  return (
    <section className="tear-band relative">
      <div className="parchment relative overflow-hidden">
        <TornEdge side="top" />

        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-24 sm:py-28 lg:grid-cols-12 lg:items-center lg:gap-12 lg:px-8">
          {/* portrait */}
          <div className="lg:col-span-3">
            <div className="relative mx-auto aspect-[1010/1080] w-60 drop-shadow-[0_12px_22px_rgba(58,42,35,0.3)] sm:w-72 lg:mx-0 lg:w-full">
              <Image
                src="/ajji-cutout.png"
                alt="Ajji, the grandmother whose recipes Ravanduru Stores is built on"
                fill
                sizes="(min-width: 1024px) 24vw, 18rem"
                className="object-contain"
              />
            </div>
          </div>

          {/* copy */}
          <div className="text-center lg:col-span-3 lg:text-left">
            <p className="font-serif text-2xl font-bold tracking-wide text-accent-600">
              Meet Ajji
            </p>
            <h2 className="mt-2 font-serif text-3xl leading-tight font-semibold text-balance text-wood sm:text-4xl">
              The Heart Behind Every Recipe
            </h2>
            <Flourish className="mt-4 w-44 text-accent-600/70 max-lg:mx-auto" />
            <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-wood/85 lg:mx-0">
              Long before Ravanduru Stores existed, there was our Ajji. Her
              recipes brought our family together, and today, we continue her
              legacy by sharing those same authentic flavours with every home.
            </p>
            <Link
              href="/our-story"
              className="group mt-6 inline-flex items-center gap-2 rounded-sm border border-accent-600/70 bg-accent-600 px-6 py-2.5 text-base text-white shadow-md shadow-wood/30 transition hover:bg-accent"
            >
              Discover Her Legacy
              <span className="transition-transform group-hover:translate-x-1">&rarr;</span>
            </Link>
          </div>

          {/* what makes it hers */}
          <ul className="grid gap-8 sm:grid-cols-3 lg:col-span-6 lg:gap-6">
            {features.map(({ Icon, title, text }) => (
              <li
                key={title}
                className="group px-2 text-center"
              >
                <Icon className="mx-auto h-16 w-16 text-accent-600 transition-transform duration-300 group-hover:-translate-y-1" />
                <h3 className="mt-4 text-base font-bold text-wood">{title}</h3>
                <span className="mx-auto mt-2 block h-px w-10 bg-accent-600/50" />
                <p className="mx-auto mt-2 max-w-[15rem] text-sm text-accent-600/90">
                  {text}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
