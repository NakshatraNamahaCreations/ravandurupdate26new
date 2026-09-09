import Image from "next/image";
import Link from "next/link";
import AjjiSection from "@/components/sections/AjjiSection";
import KitchenSection from "@/components/sections/KitchenSection";
import LegacySection from "@/components/sections/LegacySection";
import ProductShowcase from "@/components/sections/ProductShowcase";
import VillageSection from "@/components/sections/VillageSection";

export default function Home() {
  return (
    <>
      {/* Hero — the painting starts below the header so nothing in it is covered.
          A blurred slice of the same painting fills the strip behind the glass bar. */}
      <section className="relative bg-ink pt-24">
        <div className="absolute inset-x-0 top-0 h-24 overflow-hidden">
          <Image
            src="/hero-banner.png"
            alt=""
            aria-hidden
            fill
            loading="eager"
            sizes="100vw"
            className="scale-110 object-cover object-[center_top] blur-lg brightness-[0.55]"
          />
        </div>

        <div className="relative flex aspect-[2560/1256] min-h-[420px] w-full items-end justify-center overflow-hidden">
          <Image
            src="/hero-banner.png"
            alt="Grandmother frying chakli over a wood fire while her grandchildren watch"
            fill
            preload
            sizes="100vw"
            className="object-cover object-[center_top]"
          />
          {/* two layers keep the copy legible without flattening the painting:
              a bottom-weighted wash, then a soft pool of shade behind the text */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 to-black/15" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_45%_at_50%_88%,rgba(0,0,0,0.6),transparent_70%)]" />

          <div className="relative w-full max-w-4xl px-4 pb-10 text-center sm:px-6 sm:pb-16">
            <h1 className="font-serif text-4xl leading-tight font-semibold text-balance text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.8)] sm:text-5xl lg:text-6xl">
              Every Snack Has A Story To Tell
            </h1>

            <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-white/90 drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)] sm:text-lg lg:text-xl">
              Before they reached your plate, they first filled our childhood
              with stories, laughter, and togetherness.
            </p>

            <Link
              href="/our-story"
              className="group mt-8 inline-flex items-center gap-2 rounded-md border border-accent/60 bg-accent px-8 py-3.5 text-base font-medium text-white shadow-lg shadow-black/40 transition hover:border-accent hover:bg-accent-600 sm:text-lg"
            >
              Step Into Our Village
              <span className="transition-transform group-hover:translate-x-1">&rarr;</span>
            </Link>
          </div>
        </div>
      </section>

      <VillageSection />
      <AjjiSection />
      <LegacySection />
      <ProductShowcase />
      <KitchenSection />
    </>
  );
}
