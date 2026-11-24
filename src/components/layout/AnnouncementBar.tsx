"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Sunburst } from "@/components/ui/icons";

export default function AnnouncementBar({ messages }: { messages: readonly string[] }) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (messages.length < 2 || paused) return;
    const t = window.setInterval(() => setI((n) => (n + 1) % messages.length), 4800);
    return () => window.clearInterval(t);
  }, [messages.length, paused]);

  return (
    <div
      className="relative z-50 bg-brown text-cream"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-label="Announcements"
      role="region"
    >
      <div className="mx-auto flex h-10 max-w-7xl items-center justify-center gap-3 overflow-hidden px-3 text-center text-[0.7rem] font-medium tracking-normal min-[400px]:text-[0.75rem] sm:px-4 sm:text-[0.82rem] sm:tracking-[0.04em]">
        <Sunburst className="hidden size-3.5 shrink-0 text-peach sm:block" petals={10} />
        <div className="relative h-5 flex-1 sm:flex-none sm:min-w-[32rem]">
          <AnimatePresence mode="wait" initial={false}>
            <motion.p
              key={i}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.45 }}
              className="absolute inset-0 truncate"
            >
              {messages[i]}
            </motion.p>
          </AnimatePresence>
        </div>
        <Sunburst className="hidden size-3.5 shrink-0 text-peach sm:block" petals={10} />
      </div>
    </div>
  );
}
