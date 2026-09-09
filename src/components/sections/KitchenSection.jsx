import Image from "next/image";

export default function KitchenSection() {
  return (
    <section className="relative overflow-hidden bg-ajji-brown">
      {/* torn sheet with the brown showing along the top and bottom edges */}
      <Image
        src="/kitchen-bg.png"
        alt=""
        aria-hidden
        fill
        sizes="100vw"
        className="object-cover"
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-6 py-16 sm:py-20 lg:grid-cols-2 lg:gap-14 lg:px-8">
        <Image
          src="/kitchen-photo-2.png"
          alt="Ajji frying chakli over the wood fire in her kitchen while the rain falls outside"
          width={1370}
          height={1136}
          quality={95}
          className="mx-auto w-full max-w-lg lg:max-w-none"
        />

        <div className="max-lg:text-center">
          <h2 className="font-serif text-3xl leading-snug font-semibold text-balance text-ajji-brown sm:text-4xl">
            A Kitchen That Was More Than a Kitchen
          </h2>

          <div className="mt-6 space-y-4 text-ajji-brown/85 sm:text-lg">
            <p>
              In Ravanduru, Ajji&rsquo;s kitchen was never just a place to cook
              &mdash; it was the family&rsquo;s first pharmacy.
            </p>
            <p>
              Every meal was thoughtfully prepared with an understanding of what
              each person needed.
            </p>
            <p>
              Strength for children returning from play, nourishment for elders,
              warmth during the rains, or comfort during illness &mdash; every
              ingredient had a purpose, and every recipe was made with care.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
