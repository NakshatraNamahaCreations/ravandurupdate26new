import { Flourish } from "@/components/ornaments";

export default function Section({ id, title, subtitle, children, className = "" }) {
  return (
    <section
      id={id}
      className={`mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 lg:px-8 ${className}`}
    >
      {title && (
        <>
          <h2 className="font-serif text-3xl font-semibold text-balance text-brand sm:text-4xl">
            {title}
          </h2>
          <Flourish className="mt-4 w-48 text-accent-600/70" />
        </>
      )}
      {subtitle && <p className="mt-4 max-w-2xl text-foreground/70">{subtitle}</p>}
      {children && <div className="mt-10">{children}</div>}
    </section>
  );
}
