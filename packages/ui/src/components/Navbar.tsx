"use client";

import Link from "next/link";
import { cn } from "../lib/cn";

export interface NavItem {
  href: string;
  label: string;
  active?: boolean;
}

export interface NavbarProps {
  logo?: React.ReactNode;
  items?: NavItem[];
  actions?: React.ReactNode;
  className?: string;
}

export function Navbar({ logo, items = [], actions, className }: NavbarProps) {
  return (
    <header
      className={cn(
        "sticky top-0 z-40 w-full border-b border-border bg-bg/80 backdrop-blur-md",
        className
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-14 flex items-center gap-6">
        {logo && <div className="shrink-0">{logo}</div>}
        {items.length > 0 && (
          <nav className="hidden md:flex items-center gap-1">
            {items.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "px-3 py-1.5 text-sm rounded-md transition-colors",
                  item.active
                    ? "text-text bg-elevated"
                    : "text-muted hover:text-silver hover:bg-surface"
                )}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        )}
        {actions && <div className="ml-auto flex items-center gap-3">{actions}</div>}
      </div>
    </header>
  );
}
