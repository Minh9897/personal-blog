"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { PixelHeart, PixelLogo } from "../../pixel/art";
import { useLayout } from "../layout-context";

const navLinkClass =
  "group relative inline-flex items-center gap-2 px-3 py-2 font-pixel text-[10px] uppercase leading-[1.6] text-cream/75 transition-colors duration-100 hover:text-gold focus-visible:text-gold";

export const Header = () => {
  const { globalSettings } = useLayout();
  const header = globalSettings!.header!;
  const pathname = usePathname();
  const [menuState, setMenuState] = React.useState(false);

  React.useEffect(() => {
    setMenuState(false);
  }, [pathname]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header>
      <nav
        data-state={menuState ? "active" : undefined}
        aria-label="Main navigation"
        className="fixed inset-x-0 top-0 z-40 border-b-4 border-cream bg-night"
      >
        <div className="mx-auto flex h-[68px] max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 md:px-8">
          <Link
            href="/"
            aria-label="Home"
            className="flex shrink-0 items-center gap-3 text-cream transition-colors duration-100 hover:text-gold"
          >
            <PixelLogo className="h-8 w-12 shrink-0" />
            <span className="font-pixel text-[11px] uppercase leading-[1.5] sm:text-sm">
              {header.name}
            </span>
          </Link>

          <div className="hidden items-center gap-2 lg:flex">
            <div
              aria-hidden="true"
              className="mr-3 flex items-center gap-1.5 text-pink"
            >
              <PixelHeart className="size-4" />
              <PixelHeart className="size-4" />
              <PixelHeart className="size-4" />
            </div>
            <ul className="flex items-center gap-1">
              {header.nav!.map((item, index) => {
                const href = item!.href!;
                const active = isActive(href);
                return (
                  <li key={index}>
                    <Link
                      href={href}
                      aria-current={active ? "page" : undefined}
                      className={`${navLinkClass} ${
                        active
                          ? "border-b-4 border-gold text-gold"
                          : "border-b-4 border-transparent"
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className={`text-[8px] ${active ? "text-pink" : "text-cyan/60 group-hover:text-cyan"}`}
                      >
                        ▸
                      </span>
                      {item!.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>

          <button
            type="button"
            onClick={() => setMenuState((open) => !open)}
            aria-expanded={menuState}
            aria-controls="mobile-menu"
            aria-label={menuState ? "Close menu" : "Open menu"}
            className="inline-flex size-11 items-center justify-center border-[3px] border-cream bg-panel text-cream shadow-[3px_3px_0_0_var(--color-cyan)] transition-transform duration-100 active:translate-x-[2px] active:translate-y-[2px] active:shadow-none lg:hidden"
          >
            {menuState ? (
              <X className="size-5" aria-hidden="true" />
            ) : (
              <Menu className="size-5" aria-hidden="true" />
            )}
          </button>
        </div>

        <div
          id="mobile-menu"
          hidden={!menuState}
          className="border-t-4 border-cream bg-panel lg:hidden"
        >
          <ul className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-5 sm:px-6">
            {header.nav!.map((item, index) => {
              const href = item!.href!;
              const active = isActive(href);
              return (
                <li key={index}>
                  <Link
                    href={href}
                    aria-current={active ? "page" : undefined}
                    className={`flex items-center justify-between border-[3px] px-4 py-3 font-pixel text-[11px] uppercase leading-[1.6] transition-colors duration-100 ${
                      active
                        ? "border-gold bg-gold text-night"
                        : "border-cream/30 text-cream hover:border-cream hover:bg-cream hover:text-night"
                    }`}
                  >
                    <span>{item!.label}</span>
                    <span aria-hidden="true" className="text-[9px]">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </nav>
    </header>
  );
};
