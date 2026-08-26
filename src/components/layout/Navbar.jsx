"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { site } from "@/lib/site";
import {
  CartIcon,
  CloseIcon,
  MenuIcon,
  SearchIcon,
  UserIcon,
} from "@/components/icons";

const CART_COUNT = 2;

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isActive = (href) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 text-white backdrop-blur-xl backdrop-saturate-150 transition-colors duration-300 ${
        scrolled || open ? "bg-black/55" : "bg-black/25"
      }`}
    >
      <nav className="mx-auto flex h-24 max-w-7xl items-center gap-6 px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex shrink-0 items-center gap-2.5 pr-5"
        >
          <span className="block size-18 overflow-hidden rounded-full bg-white">
            <Image
              src="/emblem-hd.png"
              alt=""
              width={288}
              height={288}
              quality={100}
              priority
              className="size-full object-contain p-px"
            />
          </span>
          <span className="font-serif leading-none italic">
            <span className="block text-[21px] tracking-wide">
              {site.wordmark.top}
            </span>
            <span className="mt-0.5 block text-[16px] tracking-[0.14em] opacity-90">
              {site.wordmark.bottom}
            </span>
          </span>
        </Link>

        <ul className="mx-auto hidden items-center gap-7 lg:flex xl:gap-9">
          {site.nav.map((item) => {
            const active = isActive(item.href);
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className="group relative block py-1.5 text-[13px] tracking-[0.08em] uppercase transition-colors hover:text-accent"
                >
                  {item.label}
                  <span
                    className={`absolute inset-x-0 -bottom-1 h-[1.5px] origin-center rounded-full bg-gradient-to-r from-transparent via-accent to-transparent transition-all duration-300 ${
                      active
                        ? "scale-x-100 opacity-100"
                        : "scale-x-50 opacity-0 group-hover:scale-x-100 group-hover:opacity-100"
                    }`}
                  />
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="ml-auto flex items-center gap-3 sm:gap-5 lg:ml-0">
          <button
            type="button"
            aria-label="Search"
            className="p-1 transition hover:text-accent"
          >
            <SearchIcon className="size-5" />
          </button>

          <Link
            href="/cart"
            aria-label={`Cart, ${CART_COUNT} items`}
            className="relative p-1 transition hover:text-accent"
          >
            <CartIcon className="size-5" />
            {CART_COUNT > 0 && (
              <span className="absolute -top-1 -right-1.5 grid size-4.5 place-items-center rounded-full bg-accent text-[11px] leading-none font-semibold text-brand">
                {CART_COUNT}
              </span>
            )}
          </Link>

          <Link
            href="/account"
            aria-label="Account"
            className="p-1 transition hover:text-accent"
          >
            <UserIcon className="size-5" />
          </Link>

          <button
            type="button"
            aria-label="Toggle menu"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="p-1 transition hover:text-accent lg:hidden"
          >
            {open ? <CloseIcon className="size-6" /> : <MenuIcon className="size-6" />}
          </button>
        </div>
      </nav>

      {open && (
        <ul className="px-6 pt-1 pb-4 lg:hidden">
          {site.nav.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                onClick={() => setOpen(false)}
                className={`block py-3 text-sm tracking-[0.12em] uppercase ${
                  isActive(item.href) ? "text-accent" : ""
                }`}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
