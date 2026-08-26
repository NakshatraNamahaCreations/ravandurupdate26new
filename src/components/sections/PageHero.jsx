import { Flourish } from "@/components/ornaments";

export default function PageHero({ title, subtitle }) {
  return (
    <>
      <section className="parchment relative">
        <div className="mx-auto max-w-7xl px-6 pt-36 pb-16 text-center lg:px-8">
          <h1 className="font-serif text-4xl leading-tight font-semibold text-balance text-wood sm:text-5xl">
            {title}
          </h1>
          <Flourish className="mx-auto mt-5 w-56 text-accent-600/75" />
          {subtitle && (
            <p className="mx-auto mt-4 max-w-xl text-base text-wood/80">{subtitle}</p>
          )}
        </div>
      </section>
    </>
  );
}
