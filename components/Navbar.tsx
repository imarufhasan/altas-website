"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

import Container from "./Container";
import Button from "./Button";
import { CONTACT_HREF, NAV_ITEMS } from "@/lib/nav";

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-bg/95 backdrop-blur">
      <Container wide className="flex items-center justify-between py-5">
        {/* LMCS Text Brand */}
        <Link
          href="/"
          className="shrink-0 font-serif text-2xl font-semibold tracking-[0.08em] text-cream transition-colors hover:text-gold"
          aria-label="LMCS Home"
        >
          LMCS
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-x-6 xl:flex 2xl:gap-x-8">
          {NAV_ITEMS.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`whitespace-nowrap px-1 py-1 text-[14px] transition-colors hover:text-gold ${
                  active ? "border-b border-gold text-gold" : "text-cream"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Contact Button */}
        <div className="hidden xl:block">
          <Button
            href={CONTACT_HREF}
            variant="primary"
            className="whitespace-nowrap px-6"
          >
            Contact Us
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <button
          aria-label="Toggle menu"
          aria-expanded={open}
          className="flex flex-col gap-1.5 xl:hidden"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="h-[1.5px] w-6 bg-cream" />
          <span className="h-[1.5px] w-6 bg-cream" />
          <span className="h-[1.5px] w-4 bg-cream" />
        </button>
      </Container>

      {/* Mobile Menu */}
      {open && (
        <div className="border-t border-border xl:hidden">
          <Container wide className="flex flex-col gap-1 py-4">
            {NAV_ITEMS.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={`rounded-sm px-2 py-3 text-[15px] transition-colors hover:text-gold ${
                    active ? "bg-white/5 text-gold" : "text-cream"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}

            <Link
              href={CONTACT_HREF}
              onClick={() => setOpen(false)}
              className="mt-2 inline-block rounded-[3px] bg-gold px-6 py-3 text-center text-[13px] font-semibold uppercase tracking-[0.08em] text-[#171613]"
            >
              Contact Us
            </Link>
          </Container>
        </div>
      )}
    </header>
  );
}
