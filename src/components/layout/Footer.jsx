import Image from "next/image";
import Link from "next/link";
import BackToTop from "@/components/layout/BackToTop";
import NewsletterForm from "@/components/layout/NewsletterForm";
import { Flourish } from "@/components/ornaments";
import { site } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="relative mt-auto bg-maroon text-white">
      {/* the village at dusk, fading into the footer band */}
      <div className="relative aspect-[1684/934] max-h-[62vh] w-full">
        <Image
          src="/village-street.png"
          alt="Children playing in a village street at dusk while grandparents watch from the doorstep"
          fill
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-maroon to-transparent" />
      </div>

      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-14 lg:grid-cols-3 lg:items-center lg:gap-8 lg:px-8">
        {/* stories QR */}
        <div className="text-center">
          <h2 className="font-serif text-lg tracking-wide uppercase italic sm:text-xl">
            Watch Our Ravanduru
            <br />
            Stories Here
          </h2>
          <Flourish className="mx-auto mt-3 w-36 text-accent/70" />
          <a
            href={site.instagram.url}
            target="_blank"
            rel="noreferrer"
            className="mt-4 inline-block rounded-md bg-white p-2 shadow-lg shadow-black/30 transition hover:scale-105"
          >
            <Image
              src="/qr-instagram.png"
              alt={`QR code linking to ${site.instagram.handle} on Instagram`}
              width={110}
              height={110}
              className="block size-[110px]"
            />
            <span className="mt-1 block text-center text-[9px] font-bold tracking-wider text-accent-600 uppercase">
              {site.instagram.handle}
            </span>
          </a>
        </div>

        {/* newsletter */}
        <div className="text-center">
          <h2 className="font-serif text-xl tracking-wide uppercase italic sm:text-2xl">
            Stay Connected To Us
          </h2>
          <Flourish className="mx-auto mt-3 w-40 text-accent/70" />
          <p className="mt-2 text-sm text-white/80">
            Get stories, recipes &amp; special offers.
          </p>
          <div className="mt-5">
            <NewsletterForm />
          </div>
        </div>

        {/* wordmark */}
        <div className="flex flex-col items-center gap-4 text-center">
          <span className="block size-24 overflow-hidden rounded-full bg-white">
            <Image
              src="/emblem-hd.png"
              alt=""
              width={288}
              height={288}
              quality={100}
              className="size-full object-contain p-1"
            />
          </span>
          <span className="font-serif leading-none italic">
            <span className="block text-3xl">{site.wordmark.top}</span>
            <span className="mt-1.5 block text-2xl tracking-[0.14em]">
              {site.wordmark.bottom}
            </span>
          </span>
        </div>
      </div>

      <div className="relative border-t border-accent/20">
        <div className="absolute right-4 bottom-4 sm:right-6 lg:right-8">
          <BackToTop />
        </div>

        <div className="mx-auto flex max-w-7xl flex-col items-center gap-4 px-6 pt-5 pb-20 text-xs text-white/70 sm:flex-row sm:justify-start sm:gap-10 sm:pb-5 sm:pr-56 lg:px-8 lg:pr-60">
          <p>
            &copy;{new Date().getFullYear()} {site.name}. All rights reserved.
          </p>
          <ul className="flex flex-wrap items-center justify-center gap-x-7 gap-y-2">
            {site.legal.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="transition hover:text-accent">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
