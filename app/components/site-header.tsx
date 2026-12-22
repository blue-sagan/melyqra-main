"use client";

import { useState } from "react";

const links = [
  ["Services", "#services"],
  ["Products", "#products"],
  ["Insights", "/insights"],
  ["Approach", "#approach"],
  ["About", "#about"],
  ["Contact", "#contact"],
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[#dce0d7] bg-[#f5f4ef]/95 backdrop-blur-md">
      <div className="container-shell flex h-[76px] items-center justify-between gap-5">
        <a href="#top" aria-label="Melyqra Tech home" className="focus-ring flex items-center gap-3 rounded-sm">
          <span className="grid h-9 w-9 grid-cols-2 gap-[3px] rounded-[3px] bg-forest p-[6px]" aria-hidden="true">
            <span className="rounded-[1px] bg-lime" />
            <span className="rounded-[1px] bg-white/90" />
            <span className="rounded-[1px] bg-white/90" />
            <span className="rounded-[1px] bg-lime" />
          </span>
          <span className="text-[15px] font-extrabold tracking-[-.055em] text-ink">melyqra<span className="font-medium text-muted">tech</span></span>
        </a>

        <nav aria-label="Main navigation" className="hidden items-center gap-8 md:flex">
          {links.map(([label, href]) => (
            <a key={href} href={href} className="nav-link focus-ring rounded-sm">{label}</a>
          ))}
        </nav>

        <div className="hidden items-center gap-4 md:flex">
          <span className="text-[10px] font-semibold uppercase tracking-[.12em] text-muted">Nairobi · EAT</span>
          <a href="#contact" className="button-dark focus-ring">Start a project <span aria-hidden="true">↗</span></a>
        </div>

        <button
          type="button"
          className="focus-ring grid h-11 w-11 place-items-center rounded border border-line text-ink md:hidden"
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
          aria-controls="mobile-navigation"
          onClick={() => setOpen((value) => !value)}
        >
          <span className="text-xl leading-none" aria-hidden="true">{open ? "×" : "☰"}</span>
        </button>
      </div>

      {open && (
        <nav id="mobile-navigation" aria-label="Mobile navigation" className="border-t border-line bg-paper px-[18px] py-4 md:hidden">
          <div className="container-shell flex flex-col gap-1">
            {links.map(([label, href]) => (
              <a key={href} href={href} onClick={() => setOpen(false)} className="focus-ring rounded px-2 py-3 text-sm font-semibold text-ink">{label}</a>
            ))}
            <a href="#contact" onClick={() => setOpen(false)} className="button-dark mt-2">Start a project <span aria-hidden="true">↗</span></a>
          </div>
        </nav>
      )}
    </header>
  );
}
