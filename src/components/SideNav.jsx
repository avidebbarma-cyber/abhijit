"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function SideNav({ items, who }) {
  const pathname = usePathname();
  return (
    <nav className="side" aria-label="Sections">
      {who && <div className="who">{who}</div>}
      {items.map(([href, label]) => {
        const on = href === pathname || (href !== items[0][0] && pathname.startsWith(href));
        return (
          <Link key={href} href={href} className={on ? "on" : ""} aria-current={on ? "page" : undefined}>
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
