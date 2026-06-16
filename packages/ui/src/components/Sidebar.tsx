"use client";

import Link from "next/link";
import { cn } from "../lib/cn";

export interface SidebarItem {
  href: string;
  label: string;
  icon?: React.ReactNode;
  active?: boolean;
  badge?: string | number;
}

export interface SidebarSection {
  title?: string;
  items: SidebarItem[];
}

export interface SidebarProps {
  sections: SidebarSection[];
  header?: React.ReactNode;
  footer?: React.ReactNode;
  className?: string;
}

export function Sidebar({ sections, header, footer, className }: SidebarProps) {
  return (
    <aside
      className={cn(
        "flex flex-col w-60 shrink-0 border-r border-border bg-surface h-screen sticky top-0",
        className
      )}
    >
      {header && (
        <div className="px-4 h-14 flex items-center border-b border-border shrink-0">{header}</div>
      )}
      <nav className="flex-1 overflow-y-auto px-3 py-4 flex flex-col gap-6">
        {sections.map((section, i) => (
          <div key={i} className="flex flex-col gap-0.5">
            {section.title && (
              <p className="px-2 mb-1 text-[10px] font-semibold uppercase tracking-widest text-muted">
                {section.title}
              </p>
            )}
            {section.items.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 px-2 py-2 rounded-md text-sm transition-colors",
                  item.active
                    ? "bg-elevated text-text"
                    : "text-muted hover:text-silver hover:bg-elevated/50"
                )}
              >
                {item.icon && <span className="w-4 h-4 shrink-0">{item.icon}</span>}
                <span className="flex-1">{item.label}</span>
                {item.badge !== undefined && (
                  <span className="text-[10px] bg-elevated border border-border px-1.5 py-0.5 rounded text-silver">
                    {item.badge}
                  </span>
                )}
              </Link>
            ))}
          </div>
        ))}
      </nav>
      {footer && (
        <div className="px-4 py-3 border-t border-border shrink-0">{footer}</div>
      )}
    </aside>
  );
}
