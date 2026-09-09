import Image from "next/image";
import Link from "next/link";
import { FloralSpray } from "@/components/ornaments";


export default function AjjiSection() {
  return (
    <section className="relative overflow-hidden bg-ajji-brown">
      {/* The paper is cropped to start exactly at its brushed edge and anchored to
          the right, so that edge always lands at the same point across the page —
          whatever the section's height. The brown behind it is the section itself. */}
      <div className="absolute inset-y-0 right-0 hidden w-[52%] overflow-hidden md:block lg:w-[47%]">
        <Image
          src="/ajji-paper.png"
          alt=""
          aria-hidden
          fill
          sizes="(min-width: 1024px) 47vw, 52vw"
          className="object-cover object-left"
        />
      </div>

      {/* floral spray resting in the corner of the brown field */}
      <FloralSpray className="pointer-events-none absolute bottom-6 left-4 w-64 text-ajji-cream/30 sm:left-8 sm:w-80 lg:w-96" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 pt-20 pb-32 sm:pt-24 sm:pb-36 md:grid-cols-2 md:gap-8 lg:gap-10 lg:px-8">
        {/* her story */}
        <div className="max-md:text-center">
          <p className="font-serif text-3xl font-bold tracking-wide text-accent sm:text-4xl">
            Meet Ajji
          </p>

          <h2 className="mt-4 inline-block bg-ajji-cream px-4 py-2 font-serif text-2xl leading-tight font-semibold text-wood sm:text-3xl lg:text-4xl">
            The Heart Behind Every Recipe
          </h2>

          <div className="mt-6 space-y-5 text-ajji-cream/85 sm:text-lg">
            <p>To us, our Ajji was never just an excellent cook.</p>
            <p>
              She was the keeper of traditions, the storyteller of our childhood,
              and the quiet guardian of recipes that were shaped by seasons,
              family, and generations before her.
            </p>
            <p>
              Every recipe at Ravanduru carries her patience, her wisdom, and the
              belief that food should nourish not only the body, but also the
              memories we create around it.
            </p>
          </div>

          <Link
            href="/our-story"
            className="group mt-8 inline-flex items-center gap-2 rounded-sm bg-accent-600 px-6 py-3 text-sm font-medium text-white transition hover:bg-accent"
          >
            Discover Her Legacy
            <span className="transition-transform group-hover:translate-x-1">&rarr;</span>
          </Link>
        </div>

        {/* Ajji */}
        <div className="relative">
          <Image
            src="/ajji-cut.png"
            alt="Ajji, the grandmother whose recipes Ravanduru Stores is built on"
            width={1296}
            height={1213}
            quality={95}
            className="mx-auto w-full max-w-md drop-shadow-[0_18px_28px_rgba(30,14,10,0.5)] md:ml-auto md:w-[85%] md:max-w-none md:translate-x-[22%]"
          />
        </div>
      </div>

    </section>
  );
}
