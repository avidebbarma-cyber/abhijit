"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import ThemeButton from "./ThemeButton";

// account: null when logged out, else { email, isAdmin }.
export default function SiteNav({ brand, account }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  useEffect(() => setOpen(false), [pathname]);

  return (
    <header className="top">
      <div className="wrap">
        <Link className="brand" href="/">
          <i aria-hidden="true" />
          {brand}
        </Link>
        <button className="menu-btn" type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="nav">
          Menu
        </button>
        <nav id="nav" className={`nav ${open ? "open" : ""}`} aria-label="Main" onClick={(e) => e.target.closest("a") && setOpen(false)}>
          <Link className="link" href="/#curriculum">Curriculum</Link>
          <Link className="link" href="/#instructor">Instructor</Link>
          <Link className="link" href="/#pricing">Pricing</Link>
          <Link className="link" href="/#faq">FAQ</Link>
          <ThemeButton />
          {!account && (
            <>
              <Link className="btn ghost sm" href="/login">Log in</Link>
              <Link className="btn primary sm" href="/apply">Apply now</Link>
            </>
          )}
          {account && (
            <>
              <form className="nav-form" action="/auth/signout" method="post">
                <button className="link" type="submit">Log out</button>
              </form>
              {account.isAdmin ? (
                <Link className="btn primary sm" href="/admin">Dashboard</Link>
              ) : (
                <>
                  <Link className="btn ghost sm" href="/app">My portal</Link>
                  <Link className="btn primary sm" href="/apply">Apply now</Link>
                </>
              )}
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
