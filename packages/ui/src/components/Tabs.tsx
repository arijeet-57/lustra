"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { cn } from "../lib/cn";

export interface Tab {
  key: string;
  label: React.ReactNode;
  content: React.ReactNode;
}

export interface TabsProps {
  tabs: Tab[];
  defaultKey?: string;
  className?: string;
}

export function Tabs({ tabs, defaultKey, className }: TabsProps) {
  const [active, setActive] = useState(defaultKey ?? tabs[0]?.key);
  const current = tabs.find((t) => t.key === active);

  return (
    <div className={cn("flex flex-col gap-4", className)}>
      <div className="flex gap-1 p-1 rounded-lg bg-surface border border-border w-fit">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActive(tab.key)}
            className={cn(
              "relative px-4 py-1.5 text-sm font-medium rounded-md transition-colors",
              active === tab.key ? "text-text" : "text-muted hover:text-silver"
            )}
          >
            {active === tab.key && (
              <motion.div
                layoutId="tab-bg"
                className="absolute inset-0 rounded-md bg-elevated border border-border"
                transition={{ type: "spring", stiffness: 400, damping: 30 }}
              />
            )}
            <span className="relative z-10">{tab.label}</span>
          </button>
        ))}
      </div>
      <div className="animate-fade-in">{current?.content}</div>
    </div>
  );
}
