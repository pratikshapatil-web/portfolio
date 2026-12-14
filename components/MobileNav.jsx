"use client";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import Link from "next/link";

export default function MobileNav({ sections }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        className="mobile-menu-button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-label="Toggle menu"
      >
        {open ? <X size={20} strokeWidth={2} /> : <Menu size={20} strokeWidth={2} />}
      </button>
      {open && (
        <nav className="mobile-menu" aria-label="Sections">
          {sections.map((s) => (
            <Link
              key={s.id}
              href={"#" + s.id}
              className="mobile-menu-link"
              onClick={() => setOpen(false)}
            >
              {s.title}
            </Link>
          ))}
        </nav>
      )}
    </>
  );
}
