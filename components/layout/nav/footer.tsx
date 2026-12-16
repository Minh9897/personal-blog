"use client";

import React from "react";
import Link from "next/link";
import { Icon } from "../../icon";
import { useLayout } from "../layout-context";
import { PixelLogo } from "../../pixel/art";

export const Footer = () => {
  const { globalSettings } = useLayout();
  const { header, footer } = globalSettings!;

  return (
    <footer className="border-t-4 border-cream/20 bg-dusk">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 md:px-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/"
              aria-label="Go home"
              className="inline-flex size-11 items-center justify-center border-[3px] border-cream/40 bg-night text-cream transition-colors duration-100 hover:border-gold hover:text-gold"
            >
              <PixelLogo className="h-6 w-9" />
            </Link>
            <div>
              <p className="font-pixel text-[10px] uppercase leading-[1.6] text-gold">
                {header?.name}
              </p>
              <p className="mt-1 text-base leading-none text-cream/60">
                © {new Date().getFullYear()} {header?.name}. All rights reserved.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <p className="hidden font-pixel text-[9px] uppercase tracking-wide text-cream/60 sm:block">
              Thanks for playing
            </p>
            <div className="flex items-center gap-3">
              {footer?.social?.map((link, index) => (
                <Link
                  key={`${link!.icon}${index}`}
                  href={link!.url!}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={link!.icon?.name ? `${link!.icon.name} profile` : "Social profile"}
                  className="inline-flex size-11 items-center justify-center border-[3px] border-cream/40 bg-panel text-cream shadow-[3px_3px_0_0_var(--color-violet)] transition-all duration-100 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:border-gold hover:text-gold hover:shadow-[4px_4px_0_0_var(--color-violet)]"
                >
                  <Icon
                    data={{ ...link!.icon, size: "small" }}
                    className="block size-5 text-current"
                  />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
