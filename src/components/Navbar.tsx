"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import {
  motion,
  AnimatePresence,
  useScroll,
  useMotionValueEvent,
} from "framer-motion";
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import { SERVICES } from "@/lib/data";

export function Navbar() {
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() ?? 0;
    setScrolled(latest > 40);
    if (latest > 160 && latest > previous && !mobileOpen) {
      setHidden(true);
      setServicesOpen(false);
    } else {
      setHidden(false);
    }
  });

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setServicesOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <motion.header
        variants={{
          visible: { y: 0 },
          hidden: { y: "-100%" },
        }}
        animate={hidden ? "hidden" : "visible"}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="fixed top-0 left-0 right-0 z-50 px-4 pt-4 md:px-8"
      >
        <div
          className={`mx-auto flex h-16 max-w-[1400px] items-center justify-between rounded-full px-6 transition-all duration-300 ${
            scrolled
              ? "border border-white/12 bg-obsidian/80 shadow-2xl backdrop-blur-xl"
              : "border border-white/10 bg-obsidian/45 backdrop-blur-md"
          }`}
        >
          {/* Logo */}
          <Link
            href="/"
            className="group flex items-center gap-2.5 font-display text-lg font-bold tracking-tight text-ink-light"
          >
            <span className="inline-block h-2 w-2 rounded-full bg-accent transition-transform duration-300 group-hover:scale-125" />
            <span>VALENCE®</span>
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-8 md:flex"
          >
            <Link
              href="/work"
              className="text-[13px] font-medium tracking-wide text-ink-light/75 transition-colors hover:text-ink-light"
            >
              Work
            </Link>

            {/* Services Dropdown */}
            <div className="relative" ref={dropdownRef}>
              <button
                type="button"
                onClick={() => setServicesOpen((prev) => !prev)}
                aria-expanded={servicesOpen}
                className="flex items-center gap-1 text-[13px] font-medium tracking-wide text-ink-light/75 transition-colors hover:text-ink-light cursor-pointer"
              >
                <span>Services</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-200 ${
                    servicesOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              <AnimatePresence>
                {servicesOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 12, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.98 }}
                    transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute left-1/2 top-full mt-5 w-[340px] -translate-x-1/2 rounded-2xl border border-white/12 bg-elevated/95 p-3 shadow-2xl backdrop-blur-xl"
                  >
                    <div className="flex flex-col gap-1">
                      {SERVICES.map((service) => (
                        <Link
                          key={service.id}
                          href={`/#${service.id}`}
                          onClick={() => setServicesOpen(false)}
                          className="group flex items-start gap-3 rounded-xl p-3 transition-colors hover:bg-white/5"
                        >
                          <span className="font-mono text-xs text-accent pt-0.5">
                            {service.number}
                          </span>
                          <div>
                            <p className="text-sm font-medium text-ink-light group-hover:text-accent transition-colors">
                              {service.title}
                            </p>
                            <p className="text-xs text-ink-light-muted line-clamp-1 mt-0.5">
                              {service.subtitle}
                            </p>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <Link
              href="/about"
              className="text-[13px] font-medium tracking-wide text-ink-light/75 transition-colors hover:text-ink-light"
            >
              About
            </Link>
            <Link
              href="/process"
              className="text-[13px] font-medium tracking-wide text-ink-light/75 transition-colors hover:text-ink-light"
            >
              Process
            </Link>
            <Link
              href="/contact"
              className="text-[13px] font-medium tracking-wide text-ink-light/75 transition-colors hover:text-ink-light"
            >
              Contact
            </Link>
          </nav>

          {/* Primary CTA & Mobile Toggle */}
          <div className="flex items-center gap-3">
            <Link
              href="/contact"
              className="hidden md:inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2 text-xs font-semibold uppercase tracking-wider text-white transition-all duration-300 hover:bg-accent-hover"
            >
              <span>Start a Project</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-ink-light md:hidden cursor-pointer"
            >
              {mobileOpen ? (
                <X className="h-4 w-4" />
              ) : (
                <Menu className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Full-Screen Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-obsidian px-6 pb-10 pt-28 md:hidden"
          >
            <nav
              aria-label="Mobile Navigation"
              className="flex flex-col gap-6"
            >
              {[
                { label: "Work", href: "/work" },
                { label: "Services", href: "/services" },
                { label: "About", href: "/about" },
                { label: "Process", href: "/process" },
                { label: "Contact", href: "/contact" },
              ].map((item, idx) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * idx, duration: 0.3 }}
                >
                  <Link
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="font-display text-4xl font-bold tracking-tight text-ink-light hover:text-accent transition-colors"
                  >
                    {item.label}
                  </Link>
                </motion.div>
              ))}
            </nav>

            <div className="border-t border-white/10 pt-6">
              <Link
                href="/#contact"
                onClick={() => setMobileOpen(false)}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-accent py-4 text-sm font-semibold uppercase tracking-wider text-white"
              >
                <span>Start a Project</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
