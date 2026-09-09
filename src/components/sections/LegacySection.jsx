import Image from "next/image";

export default function LegacySection() {
  return (
    <section className="relative overflow-hidden bg-ajji-brown">
      {/* brown band above, torn sheet below — anchored to the top so the diagonal
          tear always meets the title block at the same point */}
      <Image
        src="/legacy-bg.png"
        alt=""
        aria-hidden
        fill
        sizes="100vw"
        className="object-cover object-top"
      />

      {/* the title sits on the brown, which runs about 9vw deep in the artwork */}
      <div className="relative flex min-h-24 items-center justify-center px-6 py-6 sm:min-h-[9vw]">
        <h2 className="text-center font-serif text-3xl font-semibold text-legacy-paper sm:text-4xl lg:text-5xl">
          The Legacy of Ravanduru
        </h2>
      </div>

      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-6 pt-10 pb-16 sm:pt-16 sm:pb-24 lg:grid-cols-2 lg:gap-12 lg:px-8">
        <div className="max-lg:text-center">
          <h3 className="font-serif text-3xl leading-snug font-semibold text-balance text-ajji-brown sm:text-4xl">
            A Village That Lives Through Its Traditions
          </h3>

          <div className="mt-6 space-y-4 text-ajji-brown/85 sm:text-lg">
            <p>
              Nestled along the banks of a serene lake, Ravanduru is home to
              around 1,500 families who have lived in harmony with nature for
              generations.
            </p>
            <p>
              Here, life moves with the seasons, mornings begin with birdsong,
              and every home carries stories passed down through time.
            </p>
            <p>
              Ravanduru isn&rsquo;t just the place our brand comes from &mdash;
              it&rsquo;s the soul that gives every recipe its meaning.
            </p>
          </div>
        </div>

        <Image
          src="/legacy-photo-2.png"
          alt="Families of Ravanduru gathered on the lake bank at sunrise, hands folded in namaste"
          width={1533}
          height={992}
          quality={95}
          className="w-full"
        />
      </div>
    </section>
  );
}
