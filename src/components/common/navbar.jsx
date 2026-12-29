"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Compass, LogOut, Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { signOut, useSession } from "@/lib/auth-client";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/destinations", label: "Destinations" },
  { href: "/add-destination", label: "Add Destination" },
  { href: "/my-bookings", label: "My Bookings" },
];

function isActive(pathname, href) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

function initialsOf(user) {
  const source = (user?.name || user?.email || "?").trim();
  return source.charAt(0).toUpperCase() || "?";
}

export function Navbar() {
  const pathname = usePathname();
  const { data: session } = useSession();
  const user = session?.user;
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  const handleSignOut = async () => {
    closeMenu();
    await signOut();
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4">
      <div
        className={cn(
          "mx-auto w-full max-w-6xl rounded-2xl border border-zinc-200/70 shadow-[0_12px_40px_-12px_rgba(0,0,0,0.25)] backdrop-blur-xl transition-colors duration-300 supports-[backdrop-filter]:bg-white/75",
          menuOpen ? "bg-white/95" : "bg-white/85",
        )}
      >
        <nav
          aria-label="Primary"
          className="flex h-14 items-center justify-between gap-3 px-3 sm:h-16 sm:px-5"
        >
          {/* Brand */}
          <Link
            href="/"
            onClick={closeMenu}
            className="group flex shrink-0 items-center gap-2.5 rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-cyan-600/40"
          >
            <span className="flex size-9 items-center justify-center rounded-xl bg-cyan-600 text-white shadow-sm shadow-cyan-600/40 transition-transform duration-300 group-hover:-rotate-12">
              <Compass className="size-5" aria-hidden="true" />
            </span>
            <span className="font-serif text-lg leading-none tracking-tight text-zinc-900 sm:text-xl">
              Wanderlast
            </span>
          </Link>

          {/* Desktop navigation */}
          <ul className="hidden items-center gap-1 lg:flex">
            {NAV_LINKS.map((link) => {
              const active = isActive(pathname, link.href);
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "relative rounded-full px-4 py-2 text-sm font-medium transition-colors duration-200 outline-none focus-visible:ring-2 focus-visible:ring-cyan-600/40",
                      "after:absolute after:inset-x-4 after:bottom-1 after:h-0.5 after:origin-left after:rounded-full after:bg-cyan-600 after:transition-transform after:duration-300",
                      active
                        ? "text-zinc-900 after:scale-x-100"
                        : "text-zinc-600 after:scale-x-0 hover:text-zinc-900 hover:after:scale-x-100",
                    )}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* Desktop account actions */}
          <div className="hidden items-center gap-2 lg:flex">
            {user ? (
              <>
                <span className="flex max-w-52 items-center gap-2 rounded-full border border-zinc-200/80 bg-white/70 py-1 pl-1 pr-3">
                  <span className="flex size-7 items-center justify-center rounded-full bg-cyan-600 text-xs font-semibold text-white">
                    {initialsOf(user)}
                  </span>
                  <span className="truncate text-sm font-medium text-zinc-700">
                    {user.name || user.email}
                  </span>
                </span>
                <button
                  type="button"
                  onClick={handleSignOut}
                  className="inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-900/5 hover:text-zinc-900"
                >
                  <LogOut className="size-4" aria-hidden="true" />
                  Sign Out
                </button>
              </>
            ) : (
              <>
                <Link
                  href="/sign-in"
                  className="rounded-full px-4 py-2 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-900/5 hover:text-zinc-900"
                >
                  Login
                </Link>
                <Link
                  href="/sign-up"
                  className="group inline-flex items-center gap-1.5 rounded-full bg-cyan-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm shadow-cyan-600/30 transition-all duration-200 hover:bg-cyan-700 hover:shadow-md hover:shadow-cyan-600/30"
                >
                  Sign Up
                  <ArrowUpRight
                    className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </>
            )}
          </div>

          {/* Mobile menu toggle */}
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            className="inline-flex size-10 items-center justify-center rounded-xl text-zinc-700 transition-colors hover:bg-zinc-900/5 lg:hidden"
          >
            {menuOpen ? (
              <X className="size-5" aria-hidden="true" />
            ) : (
              <Menu className="size-5" aria-hidden="true" />
            )}
          </button>
        </nav>

        {/* Mobile menu panel */}
        {menuOpen && (
          <div
            id="mobile-menu"
            className="animate-in fade-in-0 slide-in-from-top-2 border-t border-zinc-200/70 px-3 pb-4 pt-3 duration-200 lg:hidden"
          >
            <ul className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => {
                const active = isActive(pathname, link.href);
                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      onClick={closeMenu}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "flex items-center justify-between rounded-xl px-3 py-3 text-base font-medium transition-colors",
                        active
                          ? "bg-cyan-50 text-cyan-700"
                          : "text-zinc-700 hover:bg-zinc-900/5",
                      )}
                    >
                      {link.label}
                      <ArrowUpRight
                        className={cn(
                          "size-4",
                          active ? "text-cyan-600" : "text-zinc-400",
                        )}
                        aria-hidden="true"
                      />
                    </Link>
                  </li>
                );
              })}
            </ul>

            <div className="mt-2 border-t border-zinc-200/70 px-1 pt-3">
              {user ? (
                <div className="flex flex-col gap-2">
                  <div className="flex items-center gap-2 px-2 py-1">
                    <span className="flex size-8 items-center justify-center rounded-full bg-cyan-600 text-xs font-semibold text-white">
                      {initialsOf(user)}
                    </span>
                    <span className="min-w-0 flex-1 truncate text-sm font-medium text-zinc-700">
                      {user.name || user.email}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={handleSignOut}
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-zinc-200 bg-white px-4 py-3 text-sm font-semibold text-zinc-800 transition-colors hover:bg-zinc-50"
                  >
                    <LogOut className="size-4" aria-hidden="true" />
                    Sign Out
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-2">
                  <Link
                    href="/sign-in"
                    onClick={closeMenu}
                    className="inline-flex items-center justify-center rounded-xl border border-zinc-200 bg-white px-4 py-3 text-sm font-semibold text-zinc-800 transition-colors hover:bg-zinc-50"
                  >
                    Login
                  </Link>
                  <Link
                    href="/sign-up"
                    onClick={closeMenu}
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-cyan-600 px-4 py-3 text-sm font-semibold text-white shadow-sm shadow-cyan-600/30 transition-colors hover:bg-cyan-700"
                  >
                    Sign Up
                    <ArrowUpRight className="size-4" aria-hidden="true" />
                  </Link>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
